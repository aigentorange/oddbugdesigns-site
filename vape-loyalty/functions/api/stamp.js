/*
  POST /api/stamp   —  staff adds a stamp to a customer's card.
  POST /api/stamp   with {action:"redeem", rewardId} — staff hands over a reward.

  Both need the staff passcode. This is the endpoint that must not be
  abusable from a customer's own phone, which is why stamping is a
  STAFF action against a customer's code — never a customer self-scan.

  A cooldown stops the same card being stamped repeatedly in one visit.
*/

import { getSettings, getMember, putMember, publicMember, staffPasscode, str, json } from "./_store.js";

export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: "Could not read the request." }, 400);
  }

  const expectedPasscode = staffPasscode(env);
  if (!expectedPasscode) {
    return json({ ok: false, error: "The staff passcode isn't set up on this deployment yet." }, 503);
  }
  if (str(body && body.passcode, "") !== expectedPasscode) {
    return json({ ok: false, error: "That staff passcode isn't right." }, 401);
  }

  if (!env.LOYALTY) {
    return json({ ok: false, error: "Storage isn't connected yet (KV binding 'LOYALTY' missing)." }, 500);
  }

  const code = str(body && body.code, "").toUpperCase();
  if (!code) return json({ ok: false, error: "Enter the customer's card code." }, 400);

  const member = await getMember(env, code);
  if (!member) return json({ ok: false, error: "No card with that code." }, 404);

  const settings = await getSettings(env);
  const action = str(body && body.action, "stamp");

  // ---- Hand over a reward ----------------------------------------
  if (action === "redeem") {
    const target = settings.stampsPerReward;
    if (member.stamps < target) {
      return json({ ok: false, error: `Not enough stamps yet (${member.stamps} of ${target}).` }, 400);
    }

    const reward = settings.rewards.find((r) => r.id === str(body.rewardId, ""));
    if (!reward) return json({ ok: false, error: "Pick a reward from the list." }, 400);

    member.stamps -= target;
    member.redemptions = (member.redemptions || []).concat([{
      reward: reward.name,
      at: new Date().toISOString()
    }]).slice(-20);

    await putMember(env, member);
    return json({
      ok: true,
      action: "redeem",
      message: `Gave ${member.name}: ${reward.name}`,
      member: publicMember(member, settings),
      settings
    });
  }

  // ---- Add a stamp -----------------------------------------------
  const cooldownMs = settings.cooldownHours * 60 * 60 * 1000;
  if (cooldownMs > 0 && member.lastStampAt) {
    const since = Date.now() - new Date(member.lastStampAt).getTime();
    if (since < cooldownMs) {
      const hoursLeft = Math.ceil((cooldownMs - since) / (60 * 60 * 1000));
      return json({
        ok: false,
        error: `${member.name} was already stamped recently. Try again in about ${hoursLeft}h.`,
        member: publicMember(member, settings)
      }, 429);
    }
  }

  member.stamps += 1;
  member.lifetimeStamps = (member.lifetimeStamps || 0) + 1;
  member.lastStampAt = new Date().toISOString();
  await putMember(env, member);

  const pm = publicMember(member, settings);
  return json({
    ok: true,
    action: "stamp",
    message: pm.rewardsReady > 0
      ? `${member.name} has a reward ready!`
      : `Stamped ${member.name} — ${pm.toNextReward} to go.`,
    member: pm,
    settings
  });
}
