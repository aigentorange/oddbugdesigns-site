/*
  qr.js — a tiny, exact QR encoder for one job: our 6-character card codes.

  Why hand-rolled instead of a library: a shop counter can't depend on a CDN
  reaching it, and a full QR library is ~40KB to encode six characters. Card
  codes are always 6 chars from "23456789ABCDEFGHJKLMNPQRSTUVWXYZ", which all
  live in QR's alphanumeric set, so a **version 1** symbol (21x21) at error
  correction level **H** holds them with room to spare. Fixing the version and
  level removes almost all of the complexity of a general encoder.

  Exposes:
    qrModules(text)  → 21x21 array of booleans (true = dark)
    qrSvg(text, px)  → an <svg> string, quiet zone included

  Verified module-for-module against the reference `qrcode` npm package.
*/

(function (root) {
  "use strict";

  var SIZE = 21;            // version 1
  var DATA_CODEWORDS = 9;   // version 1-H
  var ECC_CODEWORDS = 17;   // version 1-H
  var ALNUM = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";

  // ---- GF(256) arithmetic, primitive polynomial 0x11D -----------------
  var EXP = new Uint8Array(512), LOG = new Uint8Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      EXP[i] = x; LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11D;
    }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  // Generator polynomial for `n` ECC codewords.
  function genPoly(n) {
    var g = [1];
    for (var i = 0; i < n; i++) {
      var next = new Array(g.length + 1).fill(0);
      for (var j = 0; j < g.length; j++) {
        next[j] ^= g[j];
        next[j + 1] ^= gfMul(g[j], EXP[i]);
      }
      g = next;
    }
    return g;
  }

  function reedSolomon(data, eccLen) {
    var gen = genPoly(eccLen);
    var res = new Array(eccLen).fill(0);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ res[0];
      res.shift(); res.push(0);
      for (var j = 0; j < eccLen; j++) res[j] ^= gfMul(gen[j + 1], factor);
    }
    return res;
  }

  // ---- bit stream ------------------------------------------------------
  function encodeAlphanumeric(text) {
    var bits = [];
    function push(value, len) {
      for (var i = len - 1; i >= 0; i--) bits.push((value >> i) & 1);
    }

    push(0b0010, 4);        // alphanumeric mode
    push(text.length, 9);   // char count, 9 bits at version 1

    var i = 0;
    for (; i + 1 < text.length; i += 2) {
      var a = ALNUM.indexOf(text[i]), b = ALNUM.indexOf(text[i + 1]);
      if (a < 0 || b < 0) throw new Error("qr: character not in alphanumeric set");
      push(a * 45 + b, 11);
    }
    if (i < text.length) {
      var c = ALNUM.indexOf(text[i]);
      if (c < 0) throw new Error("qr: character not in alphanumeric set");
      push(c, 6);
    }

    var capacity = DATA_CODEWORDS * 8;
    if (bits.length > capacity) throw new Error("qr: text too long for version 1-H");

    // terminator, then pad to a byte boundary
    for (var t = 0; t < 4 && bits.length < capacity; t++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    var bytes = [];
    for (var k = 0; k < bits.length; k += 8) {
      var v = 0;
      for (var m = 0; m < 8; m++) v = (v << 1) | bits[k + m];
      bytes.push(v);
    }
    // alternating pad codewords
    var pad = [0xEC, 0x11], p = 0;
    while (bytes.length < DATA_CODEWORDS) bytes.push(pad[p++ % 2]);
    return bytes;
  }

  // ---- matrix ----------------------------------------------------------
  function blank() {
    var m = [], reserved = [];
    for (var r = 0; r < SIZE; r++) {
      m.push(new Array(SIZE).fill(false));
      reserved.push(new Array(SIZE).fill(false));
    }
    return { m: m, reserved: reserved };
  }

  function placeFinder(g, row, col) {
    for (var r = -1; r <= 7; r++) {
      for (var c = -1; c <= 7; c++) {
        var rr = row + r, cc = col + c;
        if (rr < 0 || rr >= SIZE || cc < 0 || cc >= SIZE) continue;
        var dark = (r >= 0 && r <= 6 && (c === 0 || c === 6)) ||
                   (c >= 0 && c <= 6 && (r === 0 || r === 6)) ||
                   (r >= 2 && r <= 4 && c >= 2 && c <= 4);
        g.m[rr][cc] = dark;
        g.reserved[rr][cc] = true;
      }
    }
  }

  function buildFunctionPatterns(g) {
    placeFinder(g, 0, 0);
    placeFinder(g, 0, SIZE - 7);
    placeFinder(g, SIZE - 7, 0);

    // timing patterns
    for (var i = 8; i < SIZE - 8; i++) {
      var dark = (i % 2 === 0);
      g.m[6][i] = dark; g.reserved[6][i] = true;
      g.m[i][6] = dark; g.reserved[i][6] = true;
    }

    // dark module — always at (4 * version + 9, 8)
    g.m[4 * 1 + 9][8] = true;
    g.reserved[4 * 1 + 9][8] = true;

    // reserve the two format-information strips
    for (var k = 0; k <= 8; k++) {
      if (!g.reserved[8][k]) g.reserved[8][k] = true;
      if (!g.reserved[k][8]) g.reserved[k][8] = true;
    }
    for (var q = 0; q < 8; q++) {
      g.reserved[8][SIZE - 1 - q] = true;
      g.reserved[SIZE - 1 - q][8] = true;
    }
  }

  function placeData(g, codewords) {
    var bits = [];
    codewords.forEach(function (byte) {
      for (var i = 7; i >= 0; i--) bits.push((byte >> i) & 1);
    });

    var idx = 0, upward = true;
    for (var right = SIZE - 1; right > 0; right -= 2) {
      if (right === 6) right = 5;          // skip the vertical timing column
      for (var v = 0; v < SIZE; v++) {
        var row = upward ? (SIZE - 1 - v) : v;
        for (var c = 0; c < 2; c++) {
          var col = right - c;
          if (g.reserved[row][col]) continue;
          g.m[row][col] = idx < bits.length ? bits[idx] === 1 : false;
          idx++;
        }
      }
      upward = !upward;
    }
  }

  function maskBit(pattern, r, c) {
    switch (pattern) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
    return false;
  }

  // BCH(15,5) format information, ECC level H = 0b10.
  function formatBits(mask) {
    var data = (0b10 << 3) | mask;
    var rem = data;
    for (var i = 0; i < 10; i++) {
      rem = (rem << 1) ^ (((rem >> 9) & 1) * 0b10100110111);
    }
    return (((data << 10) | rem) ^ 0b101010000010010);
  }

  function placeFormat(g, mask) {
    var bits = formatBits(mask);
    function bit(i) { return ((bits >> i) & 1) === 1; }

    // Copy 1 wraps the top-left finder: bits 0-5 climb column 8, then the
    // run turns the corner at (8,8) and heads left along row 8.
    for (var i = 0; i <= 5; i++) g.m[i][8] = bit(i);
    g.m[7][8] = bit(6);
    g.m[8][8] = bit(7);
    g.m[8][7] = bit(8);
    for (var j = 9; j <= 14; j++) g.m[8][14 - j] = bit(j);

    // Copy 2 is split: bits 0-7 run along row 8 left of the top-right
    // finder, bits 8-14 climb column 8 above the bottom-left finder. The
    // vertical run starts at row 14 — row 13 is the mandatory dark module.
    for (var k = 0; k <= 7; k++) g.m[8][SIZE - 1 - k] = bit(k);
    for (var q = 8; q <= 14; q++) g.m[SIZE - 15 + q][8] = bit(q);
  }

  // ---- mask selection (standard penalty rules) -------------------------
  function penalty(m) {
    var score = 0, r, c, i;

    // rule 1: runs of five or more same-colour modules
    for (r = 0; r < SIZE; r++) {
      for (var pass = 0; pass < 2; pass++) {
        var run = 1, prev = pass ? m[0][r] : m[r][0];
        for (i = 1; i < SIZE; i++) {
          var cur = pass ? m[i][r] : m[r][i];
          if (cur === prev) { run++; }
          else { if (run >= 5) score += 3 + (run - 5); run = 1; prev = cur; }
        }
        if (run >= 5) score += 3 + (run - 5);
      }
    }

    // rule 2: 2x2 blocks of one colour
    for (r = 0; r < SIZE - 1; r++)
      for (c = 0; c < SIZE - 1; c++)
        if (m[r][c] === m[r][c+1] && m[r][c] === m[r+1][c] && m[r][c] === m[r+1][c+1])
          score += 3;

    // rule 3: finder-like 1:1:3:1:1 patterns
    var A = [true,false,true,true,true,false,true,false,false,false,false];
    var B = [false,false,false,false,true,false,true,true,true,false,true];
    function matches(get, start, pat) {
      for (var t = 0; t < 11; t++) if (get(start + t) !== pat[t]) return false;
      return true;
    }
    for (r = 0; r < SIZE; r++) {
      for (c = 0; c + 11 <= SIZE; c++) {
        var rowGet = (function(rr){ return function(x){ return m[rr][x]; }; })(r);
        if (matches(rowGet, c, A) || matches(rowGet, c, B)) score += 40;
        var colGet = (function(cc){ return function(x){ return m[x][cc]; }; })(r);
        if (matches(colGet, c, A) || matches(colGet, c, B)) score += 40;
      }
    }

    // rule 4: deviation from an even balance of dark and light
    var dark = 0;
    for (r = 0; r < SIZE; r++) for (c = 0; c < SIZE; c++) if (m[r][c]) dark++;
    var pct = (dark * 100) / (SIZE * SIZE);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function qrModules(text) {
    text = String(text || "").toUpperCase();
    var data = encodeAlphanumeric(text);
    var ecc = reedSolomon(data, ECC_CODEWORDS);
    var all = data.concat(ecc);   // version 1 is a single block

    var best = null;
    for (var mask = 0; mask < 8; mask++) {
      var g = blank();
      buildFunctionPatterns(g);
      placeData(g, all);
      for (var r = 0; r < SIZE; r++)
        for (var c = 0; c < SIZE; c++)
          if (!g.reserved[r][c] && maskBit(mask, r, c)) g.m[r][c] = !g.m[r][c];
      placeFormat(g, mask);
      var p = penalty(g.m);
      if (!best || p < best.p) best = { p: p, m: g.m };
    }
    return best.m;
  }

  // Quiet zone of 4 modules is part of the spec — without it scanners
  // struggle, especially against a dark UI.
  function qrSvg(text, px) {
    var m = qrModules(text);
    var quiet = 4, dim = SIZE + quiet * 2;
    var path = "";
    for (var r = 0; r < SIZE; r++)
      for (var c = 0; c < SIZE; c++)
        if (m[r][c]) path += "M" + (c + quiet) + " " + (r + quiet) + "h1v1h-1z";

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + dim + ' ' + dim +
      '" width="' + (px || 168) + '" height="' + (px || 168) + '" shape-rendering="crispEdges" role="img">' +
      '<rect width="' + dim + '" height="' + dim + '" fill="#ffffff"/>' +
      '<path d="' + path + '" fill="#000000"/></svg>';
  }

  root.qrModules = qrModules;
  root.qrSvg = qrSvg;
})(typeof window !== "undefined" ? window : globalThis);
