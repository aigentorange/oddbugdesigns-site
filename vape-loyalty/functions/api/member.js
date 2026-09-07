/*
  GET /api/member?code=ABC123  —  read one member's card.

  The code IS the credential. It's short enough to read out at a counter,
  which means it is NOT a password — so this returns only what's needed to
  draw the card, and nothing sensitive. Knowing a code lets you SEE a card;
  it never lets you add stamps (that needs the staff passcode).
*/

import { getSettings, getMember, publicMember, json } from "./_store.js";

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const code = (url.searchParams.get("code") || "").toUpperCase().trim();

  if (!code) return json({ ok: false, error: "No card code given." }, 400);

  const settings = await getSettings(env);
  const member = await getMember(env, code);
  if (!member) return json({ ok: false, error: "We couldn't find that card." }, 404);

  return json({ ok: true, member: publicMember(member, settings), settings });
}
