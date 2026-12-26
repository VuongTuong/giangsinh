import {
  r as W, j as d, P as Yt, a as Xt, M as Qt,
  C as ee, I as ne, c as oe, X as se, d as Wt,
  D as ae, e as ie, f as re, g as ce, G as le, i as he
} from "./ui-vendor-CXJ7NuQz.js";

import {
  G as Z, M as v, a as rt, D as Lt, b as h, B as G, C as ht, c as Dt,
  S as ct, d as lt, A as dt, e as Q, V as it, T as Pt, f as vt, g as gt,
  h as K, P as bt, O as qt, I as mt, i as Rt, j as ue, E as fe, k as ot,
  l as st, R as yt, F as pe, H as we, m as me, n as $t, o as Nt, p as ge,
  q as Gt, r as kt, s as Ht, t as be, u as ye, v as xe, w as Me, W as Se,
  x as Ce, y as Pe, z as ve, J as Ee, K as Te, L as Re, N as je, Q as Ae
} from "./three-engine-CcZqdHPU.js";

import { S as It, C as Ne } from "./user-photos-CdhRaaLZ.js";

(function () {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const a of document.querySelectorAll('link[rel="modulepreload"]')) n(a);
  new MutationObserver((a) => {
    for (const o of a)
      if (o.type === "childList")
        for (const l of o.addedNodes)
          l.tagName === "LINK" && l.rel === "modulepreload" && n(l);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(a) {
    const o = {};
    if (a.integrity) o.integrity = a.integrity;
    if (a.referrerPolicy) o.referrerPolicy = a.referrerPolicy;
    o.crossOrigin =
      a.crossOrigin === "use-credentials"
        ? "include"
        : a.crossOrigin === "anonymous"
        ? "omit"
        : "same-origin";
    return o;
  }
  function n(a) {
    if (a.ep) return;
    a.ep = !0;
    fetch(a.href, s(a));
  }
})();

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function makeGlowTex(inner = "rgba(255,225,140,1)", mid = "rgba(255,195,90,0.4)") {
  const c = makeCanvas(64, 64);
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, inner);
  g.addColorStop(0.32, mid);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new ot(c);
  tex.colorSpace = st;
  return tex;
}

function makeSmokeTex() {
  const c = makeCanvas(64, 64);
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, "rgba(242,246,255,0.82)");
  g.addColorStop(0.45, "rgba(210,220,238,0.38)");
  g.addColorStop(1, "rgba(200,210,230,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new ot(c);
  tex.colorSpace = st;
  return tex;
}

function makeNeedleTex() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 512, 512);
  ctx.strokeStyle = "#3a2414";
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(256, 16);
  ctx.lineTo(256, 480);
  ctx.stroke();

  const greens = [
    "#042314", "#06311b", "#094024", "#0c4f2c",
    "#116035", "#17703e", "#1e8048", "#279153"
  ];
  for (let layer = 0; layer < 2; layer++) {
    const rows = layer === 0 ? 36 : 42;
    for (let r = 0; r < rows; r++) {
      const t = r / (rows - 1);
      const y = 26 + t * 448;
      const span = Math.sin(Math.min(1, t * 1.1) * Math.PI * 0.88) * 218 + 28;
      const twigs = layer === 0 ? 12 : 14;
      for (const side of [-1, 1]) {
        if (layer === 0) {
          ctx.strokeStyle = "#2b1d12";
          ctx.lineWidth = 5.2 * (1 - t * 0.42);
          ctx.beginPath();
          ctx.moveTo(256, y);
          ctx.lineTo(256 + side * span * 0.86, y + 32 + t * 18);
          ctx.stroke();
        }
        for (let k = 0; k < twigs; k++) {
          const u = k / (twigs - 1);
          const bx = 256 + side * span * 0.86 * u;
          const by = y + (32 + t * 18) * u;
          const len = (layer === 0 ? 38 : 32) + ((r * 17 + k * 11) % 24);
          const ang = Math.PI / 2 + side * (0.4 + u * 0.58) + ((k % 3) - 1) * 0.22;
          const ex = bx + Math.sin(ang) * len;
          const ey = by + Math.cos(ang) * len * 0.74;
          const idx = layer === 0 ? (r + k) % 3 : 2 + ((r + k) % 6);
          ctx.strokeStyle = greens[idx];
          ctx.lineWidth = layer === 0 ? 4.8 : 3.1;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(ex, ey);
          ctx.stroke();
          if (layer === 1 && (r + k) % 3 === 0 && u > 0.34) {
            ctx.strokeStyle = "rgba(236,246,255,0.82)";
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(bx + (ex - bx) * 0.5, by + (ey - by) * 0.5);
            ctx.lineTo(ex, ey);
            ctx.stroke();
          }
        }
      }
    }
  }
  const tex = new ot(c);
  tex.colorSpace = st;
  tex.anisotropy = 8;
  return tex;
}

function makeStoneTex(baseHex = "#c2cdd9", mortarHex = "#5c687a") {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext("2d");
  ctx.fillStyle = mortarHex;
  ctx.fillRect(0, 0, 512, 512);
  const b = makeCanvas(512, 512);
  const bctx = b.getContext("2d");
  bctx.fillStyle = "#262626";
  bctx.fillRect(0, 0, 512, 512);
  const rows = 12, rh = 512 / rows, base = new Rt(baseHex);
  for (let r = 0; r < rows; r++) {
    const off = r % 2 === 0 ? 0 : 48;
    const cols = 5, cw = 512 / cols;
    for (let k = -1; k <= cols; k++) {
      const sh = 0.8 + ((r * 19 + k * 37) % 13) * 0.025;
      const col = base.clone().multiplyScalar(sh);
      const x = k * cw + off, y = r * rh;
      ctx.fillStyle = `#${col.getHexString()}`;
      ctx.beginPath();
      ctx.roundRect(x + 2, y + 2, cw - 4, rh - 4, 4);
      ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,0.08)";
      for (let d2 = 0; d2 < 12; d2++) {
        ctx.fillRect(x + 6 + ((d2 * 23 + r * 11) % (cw - 16)), y + 5 + ((d2 * 17) % (rh - 10)), 4, 3);
      }
      const bv = Math.round(192 * sh);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.beginPath();
      bctx.roundRect(x + 3, y + 3, cw - 6, rh - 6, 4);
      bctx.fill();
    }
  }
  const map = new ot(c);
  map.wrapS = map.wrapT = yt;
  map.colorSpace = st;
  map.anisotropy = 8;
  const bumpMap = new ot(b);
  bumpMap.wrapS = bumpMap.wrapT = yt;
  return { map, bumpMap };
}

function makeRoofTex(baseHex = "#293a5e", snowChance = 0.42) {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#121b2d";
  ctx.fillRect(0, 0, 512, 512);
  const rows = 14, cols = 12, rh = 512 / rows, cw = 512 / cols;
  const base = new Rt(baseHex);
  for (let r = 0; r < rows; r++) {
    const off = r % 2 === 0 ? 0 : cw / 2;
    for (let k = -1; k <= cols; k++) {
      const sh = 0.8 + ((r * 13 + k * 23) % 10) * 0.036;
      const col = base.clone().multiplyScalar(sh);
      const x = k * cw + off, y = r * rh;
      ctx.fillStyle = `#${col.getHexString()}`;
      ctx.beginPath();
      ctx.roundRect(x + 1.5, y + 1.5, cw - 3, rh - 3, [2, 2, 6, 6]);
      ctx.fill();
      if (((r * 7 + k * 11) % 10) / 10 < snowChance) {
        ctx.fillStyle = "rgba(236,244,255,0.72)";
        ctx.fillRect(x + 2, y + 2, cw - 4, rh * 0.34);
      }
    }
  }
  const tex = new ot(c);
  tex.wrapS = tex.wrapT = yt;
  tex.colorSpace = st;
  tex.anisotropy = 8;
  return tex;
}

function makeLogWallTex(baseHex = "#7a4a24") {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext("2d");
  const b = makeCanvas(512, 512);
  const bctx = b.getContext("2d");
  const base = new Rt(baseHex);
  ctx.fillStyle = "#241308";
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#181818";
  bctx.fillRect(0, 0, 512, 512);

  const logs = 8;
  const lh = 512 / logs;
  for (let i = 0; i < logs; i++) {
    const y = i * lh;
    const tone = 0.86 + ((i * 17) % 5) * 0.06;
    const col = base.clone().multiplyScalar(tone);
    const light = col.clone().multiplyScalar(1.22);
    const dark = col.clone().multiplyScalar(0.62);
    const grad = ctx.createLinearGradient(0, y, 0, y + lh);
    grad.addColorStop(0, `#${dark.getHexString()}`);
    grad.addColorStop(0.28, `#${light.getHexString()}`);
    grad.addColorStop(0.62, `#${col.getHexString()}`);
    grad.addColorStop(1, `#${dark.getHexString()}`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, y + 2, 512, lh - 4);

    ctx.strokeStyle = "rgba(38,18,6,0.22)";
    ctx.lineWidth = 1.6;
    for (let g = 0; g < 6; g++) {
      ctx.beginPath();
      const gy = y + 8 + g * ((lh - 16) / 5);
      ctx.moveTo(0, gy);
      for (let x = 32; x <= 512; x += 48) {
        ctx.lineTo(x, gy + Math.sin(x * 0.03 + i * 2 + g) * 2.2);
      }
      ctx.stroke();
    }
    
    ctx.fillStyle = "rgba(220,205,180,0.32)";
    ctx.fillRect(0, y + lh - 2, 512, 2);

    const bg = bctx.createLinearGradient(0, y, 0, y + lh);
    bg.addColorStop(0, "#202020");
    bg.addColorStop(0.5, "#e6e6e6");
    bg.addColorStop(1, "#202020");
    bctx.fillStyle = bg;
    bctx.fillRect(0, y + 2, 512, lh - 4);
  }
  const map = new ot(c);
  map.wrapS = map.wrapT = yt;
  map.colorSpace = st;
  map.anisotropy = 8;
  const bumpMap = new ot(b);
  bumpMap.wrapS = bumpMap.wrapT = yt;
  return { map, bumpMap };
}

function makeWoodTex(baseHex = "#6b4426") {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext("2d");
  const base = new Rt(baseHex);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) {
    const col = base.clone().multiplyScalar(0.82 + (i % 3) * 0.09);
    ctx.fillStyle = `#${col.getHexString()}`;
    ctx.fillRect(0, i * 32, 256, 30);
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.fillRect(0, i * 32 + 30, 256, 2);
  }
  const tex = new ot(c);
  tex.wrapS = tex.wrapT = yt;
  tex.colorSpace = st;
  tex.anisotropy = 4;
  return tex;
}

function makeSnowTex() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#e2ebf8";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 950; i++) {
    const x = (i * 53) % 256, y = (i * 97) % 256;
    ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,0.88)" : "rgba(176,196,226,0.34)";
    ctx.fillRect(x, y, i % 3 === 0 ? 2 : 4, i % 3 === 0 ? 2 : 3);
  }
  const tex = new ot(c);
  tex.wrapS = tex.wrapT = yt;
  tex.repeat.set(16, 16);
  tex.colorSpace = st;
  tex.anisotropy = 4;
  return tex;
}

function makeSkyDome() {
  const c = makeCanvas(32, 256);
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#030712");
  g.addColorStop(0.4, "#081432");
  g.addColorStop(0.76, "#142d5e");
  g.addColorStop(1, "#254a80");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 256);
  const tex = new ot(c);
  tex.colorSpace = st;
  return new h(new Q(95, 32, 24), new rt({ map: tex, side: ye, fog: !1 }));
}

function makeBow(colorHex) {
  const g = new Z();
  const mat = new v({ color: colorHex, metalness: 0.45, roughness: 0.22 });
  [-1, 1].forEach((side) => {
    const loop = new h(new gt(0.11, 0.032, 8, 12), mat);
    loop.position.set(side * 0.1, 0.06, 0);
    loop.rotation.y = side * 0.3;
    loop.scale.set(1.25, 0.78, 1);
    g.add(loop);
    const tail = new h(new G(0.055, 0.16, 0.015), mat);
    tail.position.set(side * 0.07, 0.01, 0.06);
    tail.rotation.z = side * 0.45;
    g.add(tail);
  });
  const knot = new h(new Q(0.052, 8, 8), mat);
  knot.position.y = 0.045;
  g.add(knot);
  return g;
}

function makeGiftBox(size, boxColor, ribbonColor) {
  const g = new Z();
  const hh = size * 0.78;
  const body = new h(
    new G(size, hh, size),
    new v({ color: boxColor, roughness: 0.36, metalness: 0.12 })
  );
  body.position.y = hh / 2;
  body.castShadow = !0;
  body.receiveShadow = !0;
  g.add(body);

  const lid = new h(
    new G(size * 1.06, hh * 0.24, size * 1.06),
    new v({ color: boxColor, roughness: 0.3 })
  );
  lid.position.y = hh * 0.92;
  g.add(lid);

  const rMat = new v({ color: ribbonColor, metalness: 0.75, roughness: 0.2 });
  const r1 = new h(new G(size * 1.08, hh * 1.05, size * 0.14), rMat);
  r1.position.y = hh * 0.52;
  g.add(r1);
  const r2 = new h(new G(size * 0.14, hh * 1.05, size * 1.08), rMat);
  r2.position.y = hh * 0.52;
  g.add(r2);

  const bow = makeBow(ribbonColor);
  bow.position.y = hh * 1.04;
  bow.scale.setScalar(size * 1.15);
  g.add(bow);
  return g;
}

function buildChristmasTree(needleTex, barkTex, glowTex) {
  const group = new Z();

  const trunk = new h(
    new K(0.46, 0.92, 2.7, 14),
    new v({ map: barkTex, color: 0x6b3e22, roughness: 0.92 })
  );
  trunk.position.y = 1.35;
  trunk.castShadow = !0;
  group.add(trunk);

  const core = new h(
    new ht(2.85, 9.8, 18),
    new v({ color: 0x042312, roughness: 0.95 })
  );
  core.position.y = 6.2;
  core.castShadow = !0;
  group.add(core);

  const boughGeo = new bt(1, 1, 2, 2);
  const posAttr = boughGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const y = posAttr.getY(i), x = posAttr.getX(i);
    posAttr.setZ(i, -Math.pow(y, 2) * 0.42 - Math.abs(x) * 0.2);
  }
  boughGeo.computeVertexNormals();
  const boughMat = new v({
    map: needleTex,
    alphaTest: 0.34,
    side: Lt,
    roughness: 0.74,
    metalness: 0.04
  });

  const dummy = new qt();
  const matrices = [];
  const tiers = 20;
  for (let f = 0; f < tiers; f++) {
    const t = f / (tiers - 1);
    const y = 1.65 + t * 9.15;
    const rad = (1 - t * 0.85) * 2.75 + 0.14;
    const count = Math.max(8, Math.round((1 - t * 0.62) * 32));
    const sx = (1 - t * 0.6) * 2.7 + 0.72;
    const sy = (1 - t * 0.56) * 2.85 + 0.78;
    for (let m = 0; m < count; m++) {
      const jit = Math.sin(f * 7.3 + m * 13.7) * 0.12;
      const ang = (m / count) * Math.PI * 2 + f * 0.43 + jit;
      const rr = rad + Math.cos(f * 3.1 + m * 5.7) * 0.24;
      dummy.position.set(Math.cos(ang) * rr, y + Math.sin(m * 4.1) * 0.12, Math.sin(ang) * rr);
      dummy.lookAt(Math.cos(ang) * (rr + 5), y - 2.35 + t * 1.4, Math.sin(ang) * (rr + 5));
      dummy.rotateZ(Math.sin(f * 5 + m * 3) * 0.16);
      dummy.scale.set(sx, sy, 1);
      dummy.updateMatrix();
      matrices.push(dummy.matrix.clone());
    }
  }
  for (let f = 0; f < 7; f++) {
    dummy.position.set(0, 10.95, 0);
    dummy.rotation.set(0, (f / 7) * Math.PI, 0);
    dummy.scale.set(1.2, 1.65, 1);
    dummy.updateMatrix();
    matrices.push(dummy.matrix.clone());
  }
  const boughs = new mt(boughGeo, boughMat, matrices.length);
  matrices.forEach((m, idx) => boughs.setMatrixAt(idx, m));
  boughs.instanceMatrix.needsUpdate = !0;
  boughs.castShadow = !0;
  boughs.receiveShadow = !0;
  group.add(boughs);

  const goldPts = [];
  const pearlPts = [];
  for (let f = 0; f <= 140; f++) {
    const t = f / 140;
    const y = 1.85 + t * 8.75;
    const r = (1 - t * 0.85) * 4.08 + 0.36;
    const a1 = t * Math.PI * 10;
    const a2 = t * Math.PI * 10 + Math.PI;
    goldPts.push(new it(Math.cos(a1) * r, y + Math.sin(a1 * 3) * 0.14, Math.sin(a1) * r));
    pearlPts.push(new it(Math.cos(a2) * (r * 0.96), y + Math.cos(a2 * 3) * 0.12, Math.sin(a2) * (r * 0.96)));
  }
  group.add(
    new h(
      new Pt(new vt(goldPts), 140, 0.062, 6, !1),
      new v({ color: 0xffd166, emissive: 0xffa500, emissiveIntensity: 0.4, metalness: 0.92, roughness: 0.16 })
    )
  );
  group.add(
    new h(
      new Pt(new vt(pearlPts), 140, 0.042, 6, !1),
      new v({ color: 0xffeef0, emissive: 0xff8fa3, emissiveIntensity: 0.25, metalness: 0.8, roughness: 0.22 })
    )
  );

  const lightCount = 260;
  const lightPalette = [0xffe082, 0xff7070, 0x62d4ff, 0x3ef0a0, 0xfff5d4, 0xffb3c6];
  const lightsMesh = new mt(new Q(0.088, 7, 7), new rt({ color: 0xffffff }), lightCount);
  const lightsData = [];
  const tmpColor = new Rt();
  for (let f = 0; f < lightCount; f++) {
    const t = f / lightCount;
    const y = 1.65 + t * 9.05;
    const r = (1 - t * 0.85) * 4.12 + 0.36 + Math.sin(f * 3.7) * 0.14;
    const ang = t * Math.PI * 19;
    const x = Math.cos(ang) * r, z = Math.sin(ang) * r;
    const colHex = lightPalette[f % lightPalette.length];
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    lightsMesh.setMatrixAt(f, dummy.matrix);
    lightsMesh.setColorAt(f, tmpColor.setHex(colHex));
    lightsData.push({ x, y, z, phase: Math.random() * Math.PI * 2 });
    if (f % 5 === 0) {
      const sp = new ct(
        new lt({ map: glowTex, color: colHex, transparent: !0, opacity: 0.65, blending: dt, depthWrite: !1 })
      );
      sp.position.set(x, y, z);
      sp.scale.set(0.78, 0.78, 1);
      group.add(sp);
    }
  }
  lightsMesh.instanceMatrix.needsUpdate = !0;
  if (lightsMesh.instanceColor) lightsMesh.instanceColor.needsUpdate = !0;
  group.add(lightsMesh);

  const baubleCount = 76;
  const baublePalette = [0xd62828, 0xffbe0b, 0x2ec4b6, 0x4895ef, 0x9b5de5, 0xe07a5f, 0xff006e];
  const baubles = new mt(
    new Q(0.21, 14, 14),
    new v({ color: 0xffffff, metalness: 0.9, roughness: 0.1 }),
    baubleCount
  );
  const caps = new mt(
    new K(0.055, 0.06, 0.085, 8),
    new v({ color: 0xffd166, metalness: 0.92, roughness: 0.18 }),
    baubleCount
  );
  for (let f = 0; f < baubleCount; f++) {
    const t = (f + 0.5) / baubleCount;
    const y = 1.85 + t * 8.35;
    const r = (1 - t * 0.84) * 3.98 + 0.4;
    const ang = f * 2.39996 + 0.9;
    const x = Math.cos(ang) * r, z = Math.sin(ang) * r;
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(0.85 + (f % 3) * 0.16);
    dummy.updateMatrix();
    baubles.setMatrixAt(f, dummy.matrix);
    baubles.setColorAt(f, tmpColor.setHex(baublePalette[f % baublePalette.length]));
    dummy.position.set(x, y + 0.2, z);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    caps.setMatrixAt(f, dummy.matrix);
  }
  baubles.instanceMatrix.needsUpdate = !0;
  if (baubles.instanceColor) baubles.instanceColor.needsUpdate = !0;
  caps.instanceMatrix.needsUpdate = !0;
  group.add(baubles);
  group.add(caps);

  const starGroup = new Z();
  const starShape = new ue();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? 1.05 : 0.42;
    const ang = (i * Math.PI) / 5 - Math.PI / 2;
    if (i === 0) starShape.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    else starShape.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
  }
  starShape.closePath();
  const starGeo = new fe(starShape, { depth: 0.22, bevelEnabled: !0, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 });
  const starMat = new v({
    color: 0xffe599,
    emissive: 0xffb703,
    emissiveIntensity: 1.15,
    metalness: 0.85,
    roughness: 0.14
  });
  const starMesh = new h(starGeo, starMat);
  starMesh.position.z = -0.11;
  starGroup.add(starMesh);
  const starCross = starMesh.clone();
  starCross.rotation.y = Math.PI / 2;
  starCross.scale.setScalar(0.75);
  starGroup.add(starCross);

  const starHalo = new ct(
    new lt({ map: glowTex, color: 0xffd166, transparent: !0, blending: dt, depthWrite: !1 })
  );
  starHalo.scale.set(5.2, 5.2, 1);
  starGroup.add(starHalo);
  starGroup.position.y = 11.75;
  group.add(starGroup);

  const giftColors = [
    [0xb81d24, 0xffd166], [0x1d6b52, 0xe63946], [0x274c77, 0xf8f9fa],
    [0x7b2cbf, 0xffd166], [0xc93b2b, 0xfff3b0], [0x9e2a2b, 0xffd166],
    [0x0f4c5c, 0xf4a261], [0xe09f3e, 0xb81d24]
  ];
  const baseGifts = [
    [2.1, 1.5, 1.0], [-2.2, 1.45, 0.96], [0.9, 2.65, 0.86], [-1.25, -2.25, 0.9],
    [2.45, -1.2, 1.04], [-2.55, -0.35, 0.82], [0.2, -2.65, 0.94], [-0.45, 2.75, 0.8],
    [1.65, 2.35, 0.78], [3.05, 0.35, 0.72], [-3.1, 0.65, 0.74], [-1.6, 2.45, 0.76],
    [1.45, -2.55, 0.76], [-2.4, -1.85, 0.72], [2.75, 1.85, 0.68], [0.15, 3.25, 0.7]
  ];
  baseGifts.forEach(([x, z, sz], i) => {
    const [bc, rc] = giftColors[i % giftColors.length];
    const box = makeGiftBox(sz, bc, rc);
    box.position.set(x, 0, z);
    box.rotation.y = i * 0.68;
    group.add(box);
  });

  function updateFairyLights(time) {
    for (let i = 0; i < lightsData.length; i++) {
      const ld = lightsData[i];
      const pulse = 0.58 + 0.48 * Math.sin(time * 3.8 + ld.phase);
      dummy.position.set(ld.x, ld.y, ld.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(0.68 + pulse * 0.6);
      dummy.updateMatrix();
      lightsMesh.setMatrixAt(i, dummy.matrix);
    }
    lightsMesh.instanceMatrix.needsUpdate = !0;
  }

  return { treeGroup: group, starGroup, updateFairyLights };
}

function buildCathedral(stoneTex, roofTex, woodTex, glowTex) {
  const castle = new Z();
  const sm = stoneTex.map.clone();
  sm.needsUpdate = !0;
  sm.repeat.set(3, 2);
  const sb = stoneTex.bumpMap.clone();
  sb.needsUpdate = !0;
  sb.repeat.set(3, 2);

  const stoneMat = new v({ map: sm, bumpMap: sb, bumpScale: 0.14, roughness: 0.84 });
  const trimMat = new v({ color: 0xd4dde8, roughness: 0.68 });
  const roofMat = new v({ map: roofTex, roughness: 0.58, metalness: 0.08 });
  const snowMat = new v({ color: 0xf4f8ff, roughness: 0.52 });
  const goldMat = new v({ color: 0xffd166, emissive: 0xaa7700, emissiveIntensity: 0.18, metalness: 0.9, roughness: 0.18 });
  const glassMat = new rt({ color: 0xffe49e });
  const darkWoodMat = new v({ map: woodTex, color: 0x4b2e19, roughness: 0.85 });
  const bannerMat = new v({ color: 0xc1121f, side: Lt, roughness: 0.6 });
  const flags = [];

  function addArchedWindow(parent, x, y, z, w, h2, rotY = 0) {
    const win = new Z();
    
    const frame = new h(new G(w + 0.22, h2 + 0.18, 0.24), trimMat);
    win.add(frame);
    
    const pane = new h(new G(w, h2, 0.28), glassMat);
    win.add(pane);
    
    const arch = new h(new Dt(w / 2, 16), glassMat);
    arch.position.set(0, h2 / 2, 0.145);
    win.add(arch);
    const archTrim = new h(new gt(w / 2 + 0.05, 0.07, 6, 16, Math.PI), trimMat);
    archTrim.position.set(0, h2 / 2, 0.16);
    win.add(archTrim);
    
    const mv = new h(new G(0.08, h2 + w * 0.45, 0.34), darkWoodMat);
    mv.position.y = w * 0.18;
    win.add(mv);
    const mh = new h(new G(w + 0.05, 0.07, 0.34), darkWoodMat);
    mh.position.y = h2 * 0.08;
    win.add(mh);
    const mh2 = new h(new G(w + 0.05, 0.06, 0.34), darkWoodMat);
    mh2.position.y = -h2 * 0.22;
    win.add(mh2);
    
    const sill = new h(new G(w + 0.42, 0.18, 0.38), snowMat);
    sill.position.set(0, -h2 / 2 - 0.1, 0.08);
    win.add(sill);

    win.position.set(x, y, z);
    win.rotation.y = rotY;
    parent.add(win);
  }

  function addTower(x, z, radius, height, spireH, withFlag = !0) {
    const t = new Z();
    
    const plinth = new h(new K(radius * 1.14, radius * 1.2, 2.2, 20), trimMat);
    plinth.position.y = 1.1;
    t.add(plinth);
    
    const body = new h(new K(radius, radius * 1.06, height, 22), stoneMat);
    body.position.y = height / 2;
    body.castShadow = !0;
    body.receiveShadow = !0;
    t.add(body);
    
    [height * 0.35, height * 0.68].forEach((ry) => {
      const band = new h(new K(radius * 1.1, radius * 1.1, 0.38, 22), trimMat);
      band.position.y = ry;
      t.add(band);
    });
    
    const crown = new h(new K(radius * 1.18, radius * 1.06, 1.0, 22), trimMat);
    crown.position.y = height - 0.1;
    t.add(crown);
    const merlons = 10;
    for (let i = 0; i < merlons; i++) {
      const a = (i / merlons) * Math.PI * 2;
      const m = new h(new G(0.62, 0.72, 0.55), trimMat);
      m.position.set(Math.cos(a) * radius * 1.06, height + 0.68, Math.sin(a) * radius * 1.06);
      m.lookAt(0, height + 0.68, 0);
      t.add(m);
    }
    
    const spire = new h(new ht(radius * 1.34, spireH, 22), roofMat);
    spire.position.y = height + spireH / 2 + 0.28;
    spire.castShadow = !0;
    t.add(spire);
    const rim = new h(new gt(radius * 1.24, 0.14, 8, 24), snowMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = height + 0.34;
    t.add(rim);
    
    const finial = new h(new Q(0.28, 12, 12), goldMat);
    finial.position.y = height + spireH + 0.4;
    t.add(finial);
    
    const levels = Math.max(2, Math.floor(height / 4.8));
    for (let lv = 0; lv < levels; lv++) {
      const wy = 4.2 + lv * 4.3;
      if (wy > height - 2) continue;
      [-0.5, 0, 0.5].forEach((ang, idx) => {
        if (idx === 1 || lv % 2 === 0) {
          addArchedWindow(
            t,
            Math.sin(ang) * (radius + 0.04),
            wy,
            Math.cos(ang) * (radius + 0.04),
            0.66,
            1.35,
            ang
          );
        }
      });
    }
    
    if (withFlag) {
      const pole = new h(new K(0.055, 0.055, 2.5, 6), goldMat);
      pole.position.y = height + spireH + 1.45;
      t.add(pole);
      const flag = new h(new bt(1.6, 0.8, 4, 1), bannerMat);
      flag.position.set(0.8, height + spireH + 2.25, 0);
      flag.userData = { phase: Math.random() * Math.PI * 2 };
      t.add(flag);
      flags.push(flag);
    }
    t.position.set(x, 0, z);
    castle.add(t);
  }

  const base = new h(new G(30, 0.9, 14), trimMat);
  base.position.set(0, 0.45, 0);
  base.receiveShadow = !0;
  castle.add(base);

  const nave = new h(new G(23, 10.6, 7.8), stoneMat);
  nave.position.set(0, 5.7, 0);
  nave.castShadow = !0;
  nave.receiveShadow = !0;
  castle.add(nave);

  [-8.2, -5.8, 5.8, 8.2].forEach((wx) => {
    addArchedWindow(castle, wx, 5.8, 3.95, 1.05, 2.8, 0);
  });

  [-9.8, -6.9, -4.6, 4.6, 6.9, 9.8].forEach((bx) => {
    const butt = new h(new G(0.65, 10.8, 1.15), trimMat);
    butt.position.set(bx, 5.8, 4.15);
    castle.add(butt);
    const cap = new h(new ht(0.58, 1.4, 4), snowMat);
    cap.rotation.y = Math.PI / 4;
    cap.position.set(bx, 11.8, 4.15);
    castle.add(cap);
  });

  for (let px = -11; px <= 11; px += 2) {
    const m = new h(new G(1.05, 0.95, 0.85), trimMat);
    m.position.set(px, 11.4, 3.6);
    castle.add(m);
  }

  const keep = new h(new G(9.6, 16.2, 8.4), stoneMat);
  keep.position.set(0, 8.5, -1.2);
  keep.castShadow = !0;
  castle.add(keep);
  
  [-2.6, 0, 2.6].forEach((kx) => {
    addArchedWindow(castle, kx, 14.0, 3.05, 0.85, 2.3, 0);
  });
  
  const keepRoof = new h(new ht(7.6, 9.2, 4), roofMat);
  keepRoof.rotation.y = Math.PI / 4;
  keepRoof.position.set(0, 21.1, -1.2);
  castle.add(keepRoof);
  const keepCross = new h(new K(0.08, 0.08, 2.6, 8), goldMat);
  keepCross.position.set(0, 26.5, -1.2);
  castle.add(keepCross);
  const keepCrossBar = new h(new G(1.2, 0.14, 0.14), goldMat);
  keepCrossBar.position.set(0, 26.9, -1.2);
  castle.add(keepCrossBar);

  const portal = new h(new G(6.2, 6.8, 1.6), trimMat);
  portal.position.set(0, 3.8, 4.0);
  castle.add(portal);
  const portalArch = new h(new G(3.6, 4.5, 0.35), darkWoodMat);
  portalArch.position.set(0, 2.7, 4.72);
  castle.add(portalArch);
  const portalGlow = new h(new G(3.1, 4.1, 0.25), glassMat);
  portalGlow.position.set(0, 2.7, 4.58);
  castle.add(portalGlow);
  
  [-2.5, 2.5].forEach((lx) => {
    const lGlow = new h(new Q(0.22, 10, 10), glassMat);
    lGlow.position.set(lx, 3.2, 4.95);
    castle.add(lGlow);
    const lHal = new ct(
      new lt({ map: glowTex, color: 0xffd166, transparent: !0, opacity: 0.78, blending: dt, depthWrite: !1 })
    );
    lHal.scale.set(1.8, 1.8, 1);
    lHal.position.copy(lGlow.position);
    castle.add(lHal);
  });

  const roseGroup = new Z();
  const roseOuter = new h(new gt(1.85, 0.2, 8, 32), trimMat);
  roseGroup.add(roseOuter);
  const roseGlass = new h(new Dt(1.75, 32), glassMat);
  roseGroup.add(roseGlass);
  const roseInner = new h(new gt(0.85, 0.1, 8, 24), darkWoodMat);
  roseInner.position.z = 0.08;
  roseGroup.add(roseInner);
  for (let s = 0; s < 12; s++) {
    const spoke = new h(new G(0.08, 3.45, 0.1), darkWoodMat);
    spoke.rotation.z = (s / 12) * Math.PI;
    spoke.position.z = 0.07;
    roseGroup.add(spoke);
  }
  const roseHalo = new ct(
    new lt({ map: glowTex, color: 0xffd166, transparent: !0, opacity: 0.68, blending: dt, depthWrite: !1 })
  );
  roseHalo.scale.set(9.2, 9.2, 1);
  roseHalo.position.z = 0.3;
  roseGroup.add(roseHalo);
  roseGroup.position.set(0, 10.6, 3.95);
  castle.add(roseGroup);

  addTower(-11.8, 2.6, 2.45, 14.0, 6.8, !0);
  addTower(11.8, 2.6, 2.45, 14.0, 6.8, !0);
  addTower(-8.1, -2.5, 2.7, 18.0, 8.4, !0);
  addTower(8.1, -2.5, 2.7, 18.0, 8.4, !0);
  addTower(-4.5, -3.5, 1.85, 21.0, 7.2, !0);
  addTower(4.5, -3.5, 1.85, 21.0, 7.2, !0);

  castle.position.set(0, 0, -24.5);
  return { castle, flags };
}

function buildLogCabin(cfg, logTex, roofTex, darkWoodTex, glowTex, smokeTex) {
  const { tintHex = 0xffffff, x, z, rotY, scale = 1 } = cfg;
  const g = new Z();

  const lm = logTex.map.clone();
  lm.needsUpdate = !0;
  lm.repeat.set(2, 1);
  const lb = logTex.bumpMap.clone();
  lb.needsUpdate = !0;
  lb.repeat.set(2, 1);

  const wallMat = new v({ color: tintHex, map: lm, bumpMap: lb, bumpScale: 0.14, roughness: 0.8 });
  const logEndMat = new v({ color: 0xa47148, roughness: 0.88 });
  const darkWoodMat = new v({ map: darkWoodTex, color: 0x472814, roughness: 0.85 });
  const roofMat = new v({ map: roofTex, roughness: 0.62 });
  const snowMat = new v({ color: 0xf4f8ff, roughness: 0.5 });
  const baseMat = new v({ color: 0x5c6675, roughness: 0.9 });
  const glassMat = new rt({ color: 0xffe096 });
  const brassMat = new v({ color: 0xffd166, metalness: 0.9, roughness: 0.22 });

  const plinth = new h(new G(5.1, 0.42, 4.35), baseMat);
  plinth.position.y = 0.21;
  plinth.receiveShadow = !0;
  g.add(plinth);

  const body = new h(new G(4.8, 3.1, 4.0), wallMat);
  body.position.y = 1.97;
  body.castShadow = !0;
  body.receiveShadow = !0;
  g.add(body);

  const endGeo = new K(0.18, 0.18, 0.52, 8);
  for (let row = 0; row < 7; row++) {
    const ly = 0.65 + row * 0.42;
    [[-2.4, -2.0], [2.4, -2.0], [-2.4, 2.0], [2.4, 2.0]].forEach(([cx, cz]) => {
      const logX = new h(endGeo, logEndMat);
      logX.rotation.z = Math.PI / 2;
      logX.position.set(cx + (cx < 0 ? -0.18 : 0.18), ly, cz);
      g.add(logX);
      const logZ = new h(endGeo, logEndMat);
      logZ.rotation.x = Math.PI / 2;
      logZ.position.set(cx, ly + 0.16, cz + (cz < 0 ? -0.18 : 0.18));
      g.add(logZ);
    });
  }

  const roof = new h(new ht(4.25, 3.05, 4), roofMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 4.88;
  roof.castShadow = !0;
  g.add(roof);
  const snowCap = new h(new ht(3.85, 1.45, 4), snowMat);
  snowCap.rotation.y = Math.PI / 4;
  snowCap.position.y = 5.72;
  g.add(snowCap);

  const chimney = new h(new G(0.86, 2.5, 0.86), baseMat);
  chimney.position.set(1.25, 5.2, -0.55);
  chimney.castShadow = !0;
  g.add(chimney);
  const chCap = new h(new G(1.08, 0.24, 1.08), snowMat);
  chCap.position.set(1.25, 6.5, -0.55);
  g.add(chCap);

  const smokePuffs = [];
  for (let p = 0; p < 8; p++) {
    const sp = new ct(new lt({ map: smokeTex, transparent: !0, opacity: 0.52, depthWrite: !1 }));
    sp.userData = { age: p / 8, driftX: (Math.random() - 0.5) * 0.45, driftZ: (Math.random() - 0.5) * 0.4 };
    sp.position.set(1.25, 6.65, -0.55);
    g.add(sp);
    smokePuffs.push(sp);
  }

  const deck = new h(new G(2.4, 0.24, 1.15), darkWoodMat);
  deck.position.set(0, 0.14, 2.55);
  g.add(deck);
  const porchRoof = new h(new G(2.55, 0.18, 1.25), roofMat);
  porchRoof.position.set(0, 2.38, 2.52);
  porchRoof.rotation.x = 0.26;
  g.add(porchRoof);
  const porchSnow = new h(new G(2.6, 0.12, 1.28), snowMat);
  porchSnow.position.set(0, 2.48, 2.52);
  porchSnow.rotation.x = 0.26;
  g.add(porchSnow);
  [-1.08, 1.08].forEach((px) => {
    const post = new h(new K(0.08, 0.09, 2.15, 8), darkWoodMat);
    post.position.set(px, 1.25, 2.95);
    g.add(post);
  });

  const doorFrame = new h(new G(1.24, 1.98, 0.16), darkWoodMat);
  doorFrame.position.set(0, 1.32, 2.02);
  g.add(doorFrame);
  const door = new h(new G(1.02, 1.82, 0.18), new v({ color: 0x6f3c1e, roughness: 0.78 }));
  door.position.set(0, 1.28, 2.03);
  g.add(door);
  const knob = new h(new Q(0.055, 8, 8), brassMat);
  knob.position.set(0.35, 1.24, 2.15);
  g.add(knob);
  const wreath = new h(new gt(0.24, 0.075, 8, 16), new v({ color: 0x1b7a43, roughness: 0.8 }));
  wreath.position.set(0, 1.62, 2.15);
  g.add(wreath);
  const wBow = new h(new Q(0.06, 8, 8), new v({ color: 0xd62828, roughness: 0.4 }));
  wBow.position.set(0, 1.86, 2.17);
  g.add(wBow);

  const porchLantern = new h(new Q(0.14, 10, 10), glassMat);
  porchLantern.position.set(0.76, 1.92, 2.65);
  g.add(porchLantern);
  const pHalo = new ct(
    new lt({ map: glowTex, color: 0xffd166, transparent: !0, opacity: 0.8, blending: dt, depthWrite: !1 })
  );
  pHalo.scale.set(1.5, 1.5, 1);
  pHalo.position.copy(porchLantern.position);
  g.add(pHalo);

  function addCabinWindow(wx, wy, wz, ry) {
    const wg = new Z();
    const pane = new h(new G(0.98, 0.98, 0.14), glassMat);
    wg.add(pane);
    const fv = new h(new G(0.08, 1.02, 0.18), darkWoodMat);
    wg.add(fv);
    const fh = new h(new G(1.02, 0.08, 0.18), darkWoodMat);
    wg.add(fh);
    
    [-0.64, 0.64].forEach((sx) => {
      const sh = new h(new G(0.28, 1.02, 0.09), new v({ color: 0x1d5b42, roughness: 0.8 }));
      sh.position.set(sx, 0, 0.04);
      wg.add(sh);
    });
    
    const sill = new h(new G(1.22, 0.14, 0.3), snowMat);
    sill.position.set(0, -0.54, 0.08);
    wg.add(sill);
    const halo = new ct(
      new lt({ map: glowTex, color: 0xffd57e, transparent: !0, opacity: 0.36, blending: dt, depthWrite: !1 })
    );
    halo.scale.set(2.0, 2.0, 1);
    halo.position.z = 0.25;
    wg.add(halo);
    wg.position.set(wx, wy, wz);
    wg.rotation.y = ry;
    g.add(wg);
  }
  addCabinWindow(-1.45, 2.08, 2.02, 0);
  addCabinWindow(1.45, 2.08, 2.02, 0);
  addCabinWindow(-2.42, 2.08, 0, -Math.PI / 2);
  addCabinWindow(2.42, 2.08, 0, Math.PI / 2);

  const bulbCols = [0xffe082, 0xff6b6b, 0x62d4ff, 0x6ee7b7];
  for (let i = 0; i < 7; i++) {
    const bx = -2.1 + i * 0.7;
    const bulb = new h(new Q(0.065, 6, 6), new rt({ color: bulbCols[i % bulbCols.length] }));
    bulb.position.set(bx, 3.42, 2.18);
    g.add(bulb);
  }

  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  g.scale.setScalar(scale);
  return { group: g, smokePuffs };
}

function buildSantaAndReindeer(glowTex) {
  const rig = new Z();

  const redMat = new v({ color: 0xb81d24, roughness: 0.36, metalness: 0.16 });
  const goldMat = new v({ color: 0xffd166, metalness: 0.92, roughness: 0.16 });
  const furMat = new v({ color: 0xf8f9fc, roughness: 0.85 });
  const skinMat = new v({ color: 0xfad2b8, roughness: 0.6 });
  const cheekMat = new v({ color: 0xf28482, roughness: 0.7 });
  const darkMat = new v({ color: 0x161922, roughness: 0.45 });
  const deerMat = new v({ color: 0x8b5a2b, roughness: 0.78 });
  const deerLightMat = new v({ color: 0xd9bfa3, roughness: 0.82 });
  const antlerMat = new v({ color: 0x5c3c24, roughness: 0.72 });
  const hoofMat = new v({ color: 0x221a14, roughness: 0.6 });

  const sleigh = new Z();
  const sBody = new h(new G(2.45, 1.05, 1.65), redMat);
  sBody.position.y = 0.78;
  sleigh.add(sBody);
  
  const sBack = new h(new G(0.32, 1.55, 1.65), redMat);
  sBack.position.set(-1.16, 1.38, 0);
  sBack.rotation.z = 0.28;
  sleigh.add(sBack);
  
  const sTrim = new h(new G(2.58, 0.14, 1.76), goldMat);
  sTrim.position.y = 1.3;
  sleigh.add(sTrim);
  
  [-0.78, 0.78].forEach((rz) => {
    const pts = [
      new it(-1.55, 0.32, rz),
      new it(-0.5, 0.08, rz),
      new it(1.2, 0.08, rz),
      new it(1.88, 0.72, rz),
      new it(1.68, 0.96, rz)
    ];
    sleigh.add(new h(new Pt(new vt(pts), 28, 0.082, 8, !1), goldMat));
    [-0.75, 0.65].forEach((sx) => {
      const strut = new h(new K(0.055, 0.055, 0.45, 8), goldMat);
      strut.position.set(sx, 0.28, rz);
      sleigh.add(strut);
    });
  });
  
  const sLantern = new h(new Q(0.15, 10, 10), new rt({ color: 0xffe599 }));
  sLantern.position.set(1.32, 1.25, 0.85);
  sleigh.add(sLantern);
  const sLHalo = new ct(
    new lt({ map: glowTex, color: 0xffd166, transparent: !0, opacity: 0.78, blending: dt, depthWrite: !1 })
  );
  sLHalo.scale.set(1.3, 1.3, 1);
  sLHalo.position.copy(sLantern.position);
  sleigh.add(sLHalo);

  const sack = new h(new Q(0.92, 14, 14), new v({ color: 0x8d5f2d, roughness: 0.9 }));
  sack.scale.set(0.95, 1.18, 0.88);
  sack.position.set(-0.62, 1.84, 0);
  sleigh.add(sack);
  [
    [0xe63946, -0.46, 2.68, 0.28],
    [0x2ec4b6, -0.84, 2.58, -0.25],
    [0xffd166, -0.42, 2.54, -0.38]
  ].forEach(([c, px, py, pz]) => {
    const gift = new h(new G(0.42, 0.42, 0.42), new v({ color: c, roughness: 0.32, metalness: 0.14 }));
    gift.position.set(px, py, pz);
    gift.rotation.set(0.28, 0.5, 0.18);
    sleigh.add(gift);
  });

  const santa = new Z();
  
  const torso = new h(new Q(0.7, 16, 16), redMat);
  torso.scale.set(0.96, 1.14, 0.94);
  torso.position.y = 1.66;
  santa.add(torso);
  
  const belt = new h(new gt(0.6, 0.09, 8, 20), darkMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 1.48;
  santa.add(belt);
  const buckle = new h(new G(0.14, 0.24, 0.28), goldMat);
  buckle.position.set(0.6, 1.48, 0);
  santa.add(buckle);
  
  const collar = new h(new gt(0.4, 0.125, 8, 16), furMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 2.3;
  santa.add(collar);
  
  const head = new h(new Q(0.44, 18, 18), skinMat);
  head.position.y = 2.7;
  santa.add(head);
  
  [-0.14, 0.14].forEach((ez) => {
    const eye = new h(new Q(0.055, 8, 8), darkMat);
    eye.position.set(0.39, 2.78, ez);
    santa.add(eye);
    const cheek = new h(new Q(0.075, 8, 8), cheekMat);
    cheek.scale.set(0.55, 0.75, 1);
    cheek.position.set(0.38, 2.66, ez * 1.45);
    santa.add(cheek);
  });
  
  const sNose = new h(new Q(0.085, 10, 10), new v({ color: 0xe63946, roughness: 0.45 }));
  sNose.position.set(0.44, 2.69, 0);
  santa.add(sNose);
  
  [-0.12, 0.12].forEach((mz) => {
    const must = new h(new Q(0.12, 10, 10), furMat);
    must.scale.set(0.7, 0.65, 1.35);
    must.position.set(0.39, 2.58, mz);
    santa.add(must);
  });
  const beard = new h(new Q(0.38, 14, 14), furMat);
  beard.scale.set(0.88, 1.25, 0.96);
  beard.position.set(0.24, 2.34, 0);
  santa.add(beard);
  
  const hatBrim = new h(new gt(0.42, 0.115, 8, 20), furMat);
  hatBrim.rotation.x = Math.PI / 2;
  hatBrim.position.y = 2.98;
  santa.add(hatBrim);
  const hatCone = new h(new ht(0.41, 1.0, 14), redMat);
  hatCone.position.set(-0.2, 3.4, 0);
  hatCone.rotation.z = 0.45;
  santa.add(hatCone);
  const pom = new h(new Q(0.15, 10, 10), furMat);
  pom.position.set(-0.42, 3.82, 0);
  santa.add(pom);
  
  const waveArm = new Z();
  waveArm.position.set(0.18, 2.18, 0.58);
  const armMesh = new h(new K(0.16, 0.18, 0.88, 10), redMat);
  armMesh.position.set(0, 0.38, 0.2);
  armMesh.rotation.x = 0.45;
  waveArm.add(armMesh);
  const cuff = new h(new gt(0.16, 0.05, 8, 12), furMat);
  cuff.position.set(0, 0.72, 0.35);
  cuff.rotation.x = Math.PI / 2 + 0.45;
  waveArm.add(cuff);
  const mitten = new h(new Q(0.165, 10, 10), darkMat);
  mitten.position.set(0, 0.82, 0.4);
  waveArm.add(mitten);
  santa.add(waveArm);
  santa.position.set(0.38, 0.1, 0);
  sleigh.add(santa);
  rig.add(sleigh);

  function makeReindeer(isRudolph) {
    const r = new Z();
    
    const body = new h(new K(0.34, 0.38, 1.38, 12), deerMat);
    body.rotation.z = Math.PI / 2;
    body.position.y = 1.08;
    r.add(body);
    
    const chest = new h(new Q(0.32, 12, 12), deerLightMat);
    chest.position.set(0.55, 1.08, 0);
    r.add(chest);
    
    const tail = new h(new Q(0.14, 8, 8), deerLightMat);
    tail.position.set(-0.74, 1.24, 0);
    r.add(tail);
    
    const neck = new h(new K(0.18, 0.26, 0.78, 10), deerMat);
    neck.position.set(0.7, 1.52, 0);
    neck.rotation.z = -0.38;
    r.add(neck);
    
    const collar2 = new h(new gt(0.24, 0.055, 8, 16), redMat);
    collar2.position.set(0.64, 1.36, 0);
    collar2.rotation.y = Math.PI / 2;
    collar2.rotation.x = 0.38;
    r.add(collar2);
    const bell = new h(new Q(0.085, 8, 8), goldMat);
    bell.position.set(0.86, 1.24, 0);
    r.add(bell);
    
    const head2 = new h(new Q(0.26, 14, 14), deerMat);
    head2.scale.set(1.22, 0.92, 0.85);
    head2.position.set(0.95, 1.86, 0);
    r.add(head2);
    const snout = new h(new K(0.1, 0.16, 0.4, 10), deerLightMat);
    snout.rotation.z = -Math.PI / 2;
    snout.position.set(1.22, 1.8, 0);
    r.add(snout);
    
    [-0.14, 0.14].forEach((ez) => {
      const eye = new h(new Q(0.048, 8, 8), darkMat);
      eye.position.set(1.06, 1.94, ez);
      r.add(eye);
      const ear = new h(new Q(0.09, 8, 8), deerMat);
      ear.scale.set(0.55, 1.25, 0.45);
      ear.position.set(0.76, 2.02, ez * 1.45);
      ear.rotation.x = ez * 2.5;
      r.add(ear);
    });
    
    [-0.13, 0.13].forEach((az) => {
      const mainA = new h(new K(0.026, 0.048, 0.68, 6), antlerMat);
      mainA.position.set(0.86, 2.26, az);
      mainA.rotation.x = az * 2.6;
      mainA.rotation.z = 0.25;
      r.add(mainA);
      const tine1 = new h(new K(0.018, 0.026, 0.3, 6), antlerMat);
      tine1.position.set(0.95, 2.34, az * 1.45);
      tine1.rotation.z = -0.65;
      r.add(tine1);
      const tine2 = new h(new K(0.016, 0.024, 0.26, 6), antlerMat);
      tine2.position.set(0.78, 2.42, az * 1.55);
      tine2.rotation.z = 0.5;
      r.add(tine2);
    });
    
    if (isRudolph) {
      const rn = new h(new Q(0.105, 12, 12), new rt({ color: 0xff2a44 }));
      rn.position.set(1.42, 1.82, 0);
      r.add(rn);
      const rh = new ct(
        new lt({ map: glowTex, color: 0xff3b52, transparent: !0, blending: dt, depthWrite: !1 })
      );
      rh.scale.set(1.3, 1.3, 1);
      rh.position.copy(rn.position);
      r.add(rh);
    } else {
      const dn = new h(new Q(0.068, 8, 8), darkMat);
      dn.position.set(1.41, 1.82, 0);
      r.add(dn);
    }
    
    const legs = [];
    [[0.46, 0.2], [0.46, -0.2], [-0.46, 0.2], [-0.46, -0.2]].forEach(([lx, lz], i) => {
      const legPivot = new Z();
      legPivot.position.set(lx, 0.92, lz);
      const legMesh = new h(new K(0.075, 0.055, 0.78, 8), deerMat);
      legMesh.position.y = -0.36;
      legPivot.add(legMesh);
      const hoof = new h(new K(0.058, 0.062, 0.14, 8), hoofMat);
      hoof.position.y = -0.74;
      legPivot.add(hoof);
      legPivot.rotation.z = i < 2 ? -0.5 : 0.5;
      r.add(legPivot);
      legs.push(legPivot);
    });
    r.userData = { legs };
    return r;
  }

  const reindeerCoords = [
    [3.0, -0.35, -0.9, !1],
    [3.0, -0.35, 0.9, !1],
    [5.5, -0.1, 0, !0]
  ];
  const reindeerList = [];
  reindeerCoords.forEach(([x, y, z, isR]) => {
    const rd = makeReindeer(isR);
    rd.position.set(x, y, z);
    rig.add(rd);
    reindeerList.push(rd);
  });

  const reinPts = [new it(1.15, 1.48, -0.45), new it(3.2, 1.28, -0.9), new it(5.6, 1.52, 0)];
  rig.add(new h(new Pt(new vt(reinPts), 24, 0.036, 6, !1), goldMat));
  rig.add(new h(new Pt(new vt(reinPts.map((p) => new it(p.x, p.y, -p.z))), 24, 0.036, 6, !1), goldMat));

  const aura = new ct(
    new lt({ map: glowTex, color: 0xffe099, transparent: !0, opacity: 0.45, blending: dt, depthWrite: !1 })
  );
  aura.scale.set(8.6, 5.2, 1);
  aura.position.set(0.6, 1.9, 0);
  rig.add(aura);

  rig.scale.setScalar(1.38);
  return { rig, wavingArm: waveArm, reindeerList };
}

function buildPineForest(needleTex, barkTex, spots) {
  const g = new Z();
  const trunkMat = new v({ map: barkTex, color: 0x5c3821, roughness: 0.9 });
  const trunkGeo = new K(0.18, 0.3, 1.4, 8);
  const boughGeo = new bt(1, 1);
  const boughMat = new v({ map: needleTex, alphaTest: 0.35, side: Lt, roughness: 0.85 });
  const dummy = new qt();
  const mats = [];
  spots.forEach(([x, z, sc]) => {
    const tr = new h(trunkGeo, trunkMat);
    tr.position.set(x, 0.7 * sc, z);
    tr.scale.setScalar(sc);
    g.add(tr);
    for (let y = 0; y < 7; y++) {
      const t = y / 6;
      const py = (1.1 + t * 3.4) * sc;
      const rad = (1.22 - t * 0.9) * sc;
      const cnt = 8 - Math.floor(t * 3);
      for (let k = 0; k < cnt; k++) {
        const a = (k / cnt) * Math.PI * 2 + y * 0.5;
        dummy.position.set(x + Math.cos(a) * rad, py, z + Math.sin(a) * rad);
        dummy.lookAt(x + Math.cos(a) * (rad + 3), py - 0.9 * sc, z + Math.sin(a) * (rad + 3));
        dummy.scale.set(1.62 * (1 - t * 0.5) * sc, 1.72 * (1 - t * 0.48) * sc, 1);
        dummy.updateMatrix();
        mats.push(dummy.matrix.clone());
      }
    }
  });
  const inst = new mt(boughGeo, boughMat, mats.length);
  mats.forEach((m, i) => inst.setMatrixAt(i, m));
  inst.instanceMatrix.needsUpdate = !0;
  g.add(inst);
  return g;
}

function buildLamppost(x, z, glowTex) {
  const g = new Z();
  const ironMat = new v({ color: 0x1a2232, metalness: 0.82, roughness: 0.3 });
  const base = new h(new K(0.18, 0.32, 0.58, 10), ironMat);
  base.position.y = 0.29;
  g.add(base);
  const pole = new h(new K(0.075, 0.11, 3.9, 10), ironMat);
  pole.position.y = 2.2;
  pole.castShadow = !0;
  g.add(pole);
  
  const bar = new h(new G(0.65, 0.06, 0.06), ironMat);
  bar.position.y = 3.55;
  g.add(bar);
  const wreath = new h(new gt(0.22, 0.06, 6, 14), new v({ color: 0x1b7a43, roughness: 0.8 }));
  wreath.position.set(0, 3.22, 0.12);
  g.add(wreath);
  const redBow = new h(new Q(0.065, 8, 8), new v({ color: 0xd62828, roughness: 0.4 }));
  redBow.position.set(0, 3.44, 0.14);
  g.add(redBow);
  
  const cap = new h(new ht(0.38, 0.26, 6), ironMat);
  cap.position.y = 4.4;
  g.add(cap);
  const bulb = new h(new Q(0.25, 14, 14), new rt({ color: 0xffe8a3 }));
  bulb.position.y = 4.12;
  g.add(bulb);
  const halo = new ct(
    new lt({ map: glowTex, color: 0xffd166, transparent: !0, opacity: 0.88, blending: dt, depthWrite: !1 })
  );
  halo.scale.set(3.2, 3.2, 1);
  halo.position.y = 4.12;
  g.add(halo);
  g.position.set(x, 0, z);
  return g;
}

function makeStripedAwningTex(colorA, colorB) {
  const c = makeCanvas(256, 128);
  const ctx = c.getContext("2d");
  const stripes = 8;
  const sw = 256 / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.fillRect(i * sw, 0, sw, 128);
  }
  ctx.fillStyle = "rgba(240,248,255,0.65)";
  ctx.fillRect(0, 0, 256, 22);
  const tex = new ot(c);
  tex.colorSpace = st;
  return tex;
}

function makeCandyTex() {
  const c = makeCanvas(128, 256);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, 128, 256);
  ctx.fillStyle = "#d62828";
  for (let i = -2; i < 10; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * 42);
    ctx.lineTo(128, i * 42 + 48);
    ctx.lineTo(128, i * 42 + 68);
    ctx.lineTo(0, i * 42 + 20);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new ot(c);
  tex.wrapS = tex.wrapT = yt;
  tex.colorSpace = st;
  return tex;
}

function buildMarketStall(x, z, rotY, colorA, colorB, woodTex, glowTex) {
  const g = new Z();
  const darkWood = new v({ map: woodTex, color: 0x5c3820, roughness: 0.85 });
  const counterWood = new v({ map: woodTex, color: 0x7a4a24, roughness: 0.8 });
  const snowMat = new v({ color: 0xf4f8ff, roughness: 0.5 });
  const awningMat = new v({ map: makeStripedAwningTex(colorA, colorB), roughness: 0.65, side: Lt });

  const base = new h(new G(3.4, 1.05, 1.9), counterWood);
  base.position.y = 0.525;
  base.castShadow = !0;
  base.receiveShadow = !0;
  g.add(base);

  const counterTop = new h(new G(3.65, 0.14, 2.2), darkWood);
  counterTop.position.y = 1.08;
  g.add(counterTop);

  [[-1.55, -0.82], [1.55, -0.82], [-1.55, 0.82], [1.55, 0.82]].forEach(([px, pz], idx) => {
    const ph = idx < 2 ? 2.75 : 2.38;
    const post = new h(new G(0.14, ph, 0.14), darkWood);
    post.position.set(px, ph / 2, pz);
    post.castShadow = !0;
    g.add(post);
  });

  const roof = new h(new G(3.9, 0.1, 2.55), awningMat);
  roof.position.set(0, 2.66, 0.05);
  roof.rotation.x = 0.22;
  roof.castShadow = !0;
  g.add(roof);

  const roofSnow = new h(new G(3.94, 0.1, 0.9), snowMat);
  roofSnow.position.set(0, 2.86, -0.62);
  roofSnow.rotation.x = 0.22;
  g.add(roofSnow);

  const lamp = new h(new Q(0.16, 10, 10), new rt({ color: 0xffe49e }));
  lamp.position.set(0, 2.28, 0.35);
  g.add(lamp);
  const halo = new ct(
    new lt({ map: glowTex, color: 0xffd166, transparent: !0, opacity: 0.72, blending: dt, depthWrite: !1 })
  );
  halo.scale.set(2.0, 2.0, 1);
  halo.position.copy(lamp.position);
  g.add(halo);

  [[-1.05, 0.2, 0.42, 0xd62828, 0xffd166], [-0.4, -0.1, 0.36, 0x1b7a43, 0xffe5ec], [0.95, 0.15, 0.4, 0x274c77, 0xffd166]].forEach(([gx, gz, gs, bc, rc]) => {
    const gift = makeGiftBox(gs, bc, rc);
    gift.position.set(gx, 1.15, gz);
    gift.rotation.y = gx * 1.2;
    g.add(gift);
  });

  [0.25, 0.5].forEach((jx, idx) => {
    const jar = new h(new K(0.11, 0.11, 0.28, 8), new rt({ color: idx === 0 ? 0xffd166 : 0xff758f }));
    jar.position.set(jx, 1.29, 0.42);
    g.add(jar);
  });

  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  return g;
}

function buildParkBench(x, z, rotY, woodTex) {
  const g = new Z();
  const wood = new v({ map: woodTex, color: 0x6f4324, roughness: 0.8 });
  const iron = new v({ color: 0x1e2532, metalness: 0.8, roughness: 0.35 });
  const snow = new v({ color: 0xf4f8ff, roughness: 0.55 });

  [-0.9, 0.9].forEach((lx) => {
    const legF = new h(new G(0.1, 0.52, 0.1), iron);
    legF.position.set(lx, 0.26, 0.22);
    g.add(legF);
    const legB = new h(new G(0.1, 1.02, 0.1), iron);
    legB.position.set(lx, 0.51, -0.24);
    g.add(legB);
    const arm = new h(new G(0.09, 0.08, 0.58), iron);
    arm.position.set(lx, 0.72, 0);
    g.add(arm);
  });

  [0.14, -0.02, -0.18].forEach((sz) => {
    const plank = new h(new G(2.15, 0.08, 0.13), wood);
    plank.position.set(0, 0.52, sz);
    plank.castShadow = !0;
    g.add(plank);
  });
  [0.78, 0.96].forEach((by) => {
    const back = new h(new G(2.15, 0.14, 0.07), wood);
    back.position.set(0, by, -0.25);
    g.add(back);
  });
  const topSnow = new h(new G(1.9, 0.06, 0.12), snow);
  topSnow.position.set(0, 1.05, -0.24);
  g.add(topSnow);

  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  return g;
}

function buildCandyCane(x, z, rotY, candyTex, scale = 1) {
  const g = new Z();
  const mat = new v({ map: candyTex, roughness: 0.28, metalness: 0.08 });
  const pts = [
    new it(0, 0, 0),
    new it(0, 1.9, 0),
    new it(0.18, 2.38, 0),
    new it(0.55, 2.5, 0),
    new it(0.84, 2.28, 0),
    new it(0.86, 1.95, 0)
  ];
  const mesh = new h(new Pt(new vt(pts), 28, 0.14, 12, !1), mat);
  mesh.castShadow = !0;
  g.add(mesh);
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  g.scale.setScalar(scale);
  return g;
}

function buildEntranceArch(x, z, glowTex) {
  const g = new Z();
  const greenMat = new v({ color: 0x0f5c31, roughness: 0.85 });
  const goldMat = new v({ color: 0xffd166, metalness: 0.85, roughness: 0.2 });
  const redMat = new v({ color: 0xd62828, roughness: 0.45 });
  const woodMat = new v({ color: 0x4a2e19, roughness: 0.88 });

  [-2.8, 2.8].forEach((px) => {
    const post = new h(new K(0.16, 0.2, 4.2, 10), woodMat);
    post.position.set(px, 2.1, 0);
    post.castShadow = !0;
    g.add(post);
    const wrap = new h(new K(0.28, 0.3, 3.8, 10), greenMat);
    wrap.position.set(px, 2.0, 0);
    g.add(wrap);
  });

  const arch = new h(new gt(2.8, 0.32, 10, 32, Math.PI), greenMat);
  arch.position.set(0, 4.0, 0);
  g.add(arch);

  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI;
    const bx = Math.cos(a) * 2.85;
    const by = 4.0 + Math.sin(a) * 2.85;
    const bulb = new h(new Q(0.09, 8, 8), new rt({ color: i % 2 === 0 ? 0xffe49e : 0xff7070 }));
    bulb.position.set(bx, by, 0.34);
    g.add(bulb);
    if (i % 3 === 0) {
      const h2 = new ct(
        new lt({ map: glowTex, color: 0xffd166, transparent: !0, opacity: 0.55, blending: dt, depthWrite: !1 })
      );
      h2.scale.set(1.3, 1.3, 1);
      h2.position.set(bx, by, 0.36);
      g.add(h2);
    }
  }

  const bow = makeBow(0xd62828);
  bow.position.set(0, 6.85, 0.32);
  bow.scale.setScalar(2.6);
  g.add(bow);

  [-2.8, 2.8].forEach((bx) => {
    const berry = new h(new Q(0.22, 10, 10), redMat);
    berry.position.set(bx, 3.9, 0.32);
    g.add(berry);
    const finial = new h(new Q(0.18, 10, 10), goldMat);
    finial.position.set(bx, 4.35, 0);
    g.add(finial);
  });

  g.position.set(x, 0, z);
  return g;
}

function buildFenceRing(radius, woodTex, glowTex) {
  const g = new Z();
  const postMat = new v({ map: woodTex, color: 0x5c3a21, roughness: 0.88 });
  const snowMat = new v({ color: 0xf4f8ff, roughness: 0.55 });
  const count = 28;
  for (let i = 0; i < count; i++) {
    const a1 = (i / count) * Math.PI * 2;
    const a2 = ((i + 1) / count) * Math.PI * 2;
    const x1 = Math.cos(a1) * radius, z1 = Math.sin(a1) * radius;
    const x2 = Math.cos(a2) * radius, z2 = Math.sin(a2) * radius;
    const isFrontGap = Math.abs(Math.sin(a1) - 1) < 0.08 || (z1 > radius * 0.85 && Math.abs(x1) < 3.4);
    const isBackGap = z1 < -radius * 0.82 && Math.abs(x1) < 4.5;
    if (isFrontGap || isBackGap) continue;

    const post = new h(new K(0.11, 0.13, 1.15, 8), postMat);
    post.position.set(x1, 0.575, z1);
    g.add(post);
    const cap = new h(new Q(0.13, 8, 8), snowMat);
    cap.scale.set(1.1, 0.55, 1.1);
    cap.position.set(x1, 1.18, z1);
    g.add(cap);

    const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2;
    const len = Math.hypot(x2 - x1, z2 - z1);
    const ang = Math.atan2(x2 - x1, z2 - z1);
    if (!(Math.abs(mx) < 4.2 && (mz > radius * 0.82 || mz < -radius * 0.82))) {
      [0.45, 0.9].forEach((ry) => {
        const rail = new h(new G(0.08, 0.1, len), postMat);
        rail.position.set(mx, ry, mz);
        rail.rotation.y = ang;
        g.add(rail);
      });
      const bulb = new h(new Q(0.075, 6, 6), new rt({ color: i % 2 === 0 ? 0xffe49e : 0xff9b85 }));
      bulb.position.set(mx, 0.86, mz);
      g.add(bulb);
      if (i % 2 === 0) {
        const halo = new ct(
          new lt({ map: glowTex, color: 0xffd166, transparent: !0, opacity: 0.42, blending: dt, depthWrite: !1 })
        );
        halo.scale.set(1.1, 1.1, 1);
        halo.position.set(mx, 0.86, mz);
        g.add(halo);
      }
    }
  }
  return g;
}

function makeEarthTex() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext("2d");
  const b = makeCanvas(512, 512);
  const bctx = b.getContext("2d");
  const g = ctx.createRadialGradient(256, 256, 28, 256, 256, 256);
  g.addColorStop(0, "#5c3e26");
  g.addColorStop(0.6, "#6a482c");
  g.addColorStop(0.84, "#7a5738");
  g.addColorStop(1, "#8d6d4f");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#505050";
  bctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2400; i++) {
    const x = (i * 197 + ((i * i) % 131)) % 512;
    const y = (i * 313 + (i % 97) * 7) % 512;
    const r = 1 + (i % 4) * 1.1;
    const pick = i % 7;
    ctx.fillStyle =
      pick === 0 ? "rgba(44,28,15,0.44)" :
      pick === 1 ? "rgba(126,90,56,0.34)" :
      pick === 2 ? "rgba(88,60,36,0.38)" :
      pick === 3 ? "rgba(155,140,124,0.3)" :
      pick === 4 ? "rgba(62,74,48,0.2)" :
      "rgba(72,48,28,0.28)";
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.3, r, (i % 6) * 0.5, 0, Math.PI * 2);
    ctx.fill();
    const bv = pick === 0 ? 55 : pick === 3 ? 210 : 128;
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 260; i++) {
    const a = (i / 260) * Math.PI * 2 + ((i * 13) % 7) * 0.02;
    const rad = 218 + ((i * 29) % 38);
    ctx.fillStyle = "rgba(226,236,250,0.48)";
    ctx.beginPath();
    ctx.arc(256 + Math.cos(a) * rad, 256 + Math.sin(a) * rad, 3 + (i % 8), 0, Math.PI * 2);
    ctx.fill();
  }
  const map = new ot(c);
  map.colorSpace = st;
  map.anisotropy = 4;
  const bumpMap = new ot(b);
  return { map, bumpMap };
}

function buildMountains() {
  const g = new Z();
  function ridgeNoise(a, seed) {
    const n1 = Math.abs(Math.sin(a * 4 + seed));
    const n2 = Math.abs(Math.sin(a * 9 - seed * 1.7)) * 0.48;
    const n3 = Math.abs(Math.cos(a * 17 + seed * 2.3)) * 0.24;
    const n4 = Math.sin(a * 31 - seed * 0.9) * 0.1;
    const sharp = Math.pow(Math.max(0, 1 - (n1 * 0.56 + n2 * 0.42 + n3 * 0.28)), 1.55);
    return Math.max(0.08, Math.min(1.0, sharp + n4 * 0.5 + 0.14));
  }
  function makeRange(innerR, outerR, maxH, segA, segR, seed, snowLine) {
    const pos = [];
    const cols = [];
    const idx = [];
    const rockLow = new Rt(0x162235);
    const rockMid = new Rt(0x2a3d5a);
    const snowCol = new Rt(0xe2ecfa);
    const tmp = new Rt();
    for (let ir = 0; ir <= segR; ir++) {
      const vFrac = ir / segR;
      const rad = innerR + (outerR - innerR) * vFrac;
      const profile = Math.sin(vFrac * Math.PI);
      for (let ia = 0; ia <= segA; ia++) {
        const a = (ia / segA) * Math.PI * 2;
        const rn = ridgeNoise(a, seed);
        const micro = (Math.sin(a * 23 + ir * 1.9 + seed) * 0.08 + Math.cos(a * 37 - ir * 2.6) * 0.05) * profile;
        const hVal = Math.max(-1.2, maxH * rn * Math.pow(profile, 0.88) + maxH * micro - 0.8);
        const x = Math.cos(a) * rad;
        const z = Math.sin(a) * rad;
        pos.push(x, hVal, z);
        const hNorm = Math.max(0, Math.min(1, (hVal + 0.6) / (maxH * 0.86)));
        const snowPatch = Math.max(0, Math.min(1, (hNorm - snowLine + Math.sin(a * 14 + seed) * 0.08 + micro * 0.6) / 0.22));
        if (snowPatch > 0.01) {
          tmp.copy(rockMid).lerp(snowCol, snowPatch * snowPatch * (3 - 2 * snowPatch));
        } else {
          tmp.copy(rockLow).lerp(rockMid, Math.min(1, hNorm / Math.max(0.1, snowLine)));
        }
        cols.push(tmp.r, tmp.g, tmp.b);
      }
    }
    const stride = segA + 1;
    for (let ir = 0; ir < segR; ir++) {
      for (let ia = 0; ia < segA; ia++) {
        const p0 = ir * stride + ia;
        const p1 = p0 + 1;
        const p2 = (ir + 1) * stride + ia;
        const p3 = p2 + 1;
        idx.push(p0, p2, p1, p1, p2, p3);
      }
    }
    const geo = new Nt();
    geo.setAttribute("position", new ge(pos, 3));
    geo.setAttribute("color", new ge(cols, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mat = new v({ vertexColors: !0, roughness: 0.9, metalness: 0.04, side: Lt });
    const mesh = new h(geo, mat);
    mesh.receiveShadow = !0;
    return mesh;
  }
  g.add(makeRange(42, 62, 16, 128, 12, 1.2, 0.56));
  g.add(makeRange(54, 80, 32, 144, 14, 3.7, 0.42));
  return g;
}

function buildClouds() {
  const c = makeCanvas(256, 128);
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 128);
  const puffs = [
    [64, 72, 42, 0.48], [108, 56, 52, 0.62], [156, 60, 48, 0.58],
    [194, 76, 38, 0.44], [128, 78, 58, 0.42]
  ];
  puffs.forEach(([px, py, pr, op]) => {
    const gr = ctx.createRadialGradient(px, py, 2, px, py, pr);
    gr.addColorStop(0, `rgba(228,238,255,${op})`);
    gr.addColorStop(0.55, `rgba(175,198,235,${op * 0.48})`);
    gr.addColorStop(1, "rgba(120,145,190,0)");
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  });
  const tex = new ot(c);
  tex.colorSpace = st;
  const g = new Z();
  const clouds = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2 + (i % 3) * 0.14;
    const rad = 44 + (i % 4) * 8;
    const y = 14.5 + (i % 5) * 2.4;
    const sp = new ct(
      new lt({ map: tex, transparent: !0, opacity: 0.62 + (i % 3) * 0.12, depthWrite: !1, fog: !1 })
    );
    const w = 19 + (i % 4) * 6;
    sp.scale.set(w, w * 0.42, 1);
    sp.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad);
    sp.userData = { ang, rad, y, speed: 0.008 + (i % 4) * 0.003 };
    g.add(sp);
    clouds.push(sp);
  }
  return { group: g, clouds };
}

function buildAurora() {
  const c = makeCanvas(512, 128);
  const ctx = c.getContext("2d");
  const grd = ctx.createLinearGradient(0, 0, 0, 128);
  grd.addColorStop(0, "rgba(0,0,0,0)");
  grd.addColorStop(0.28, "rgba(64,224,208,0.22)");
  grd.addColorStop(0.55, "rgba(72,255,178,0.34)");
  grd.addColorStop(0.8, "rgba(110,120,255,0.18)");
  grd.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 42; i++) {
    const x = i * 12.5;
    const vg = ctx.createLinearGradient(x, 0, x, 128);
    vg.addColorStop(0, "rgba(255,255,255,0)");
    vg.addColorStop(0.5, i % 2 === 0 ? "rgba(110,255,210,0.26)" : "rgba(140,180,255,0.18)");
    vg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = vg;
    ctx.fillRect(x, 0, 5 + (i % 4), 128);
  }
  const tex = new ot(c);
  tex.colorSpace = st;
  const g = new Z();
  const mat = new lt({ map: tex, transparent: !0, opacity: 0.45, blending: dt, depthWrite: !1, fog: !1 });
  const a1 = new ct(mat);
  a1.scale.set(95, 22, 1);
  a1.position.set(-14, 34, -56);
  g.add(a1);
  const a2 = new ct(mat.clone());
  a2.scale.set(82, 18, 1);
  a2.position.set(22, 31, -52);
  a2.material.opacity = 0.32;
  g.add(a2);
  return { group: g, ribbons: [a1, a2] };
}

function buildCampfire(x, z, glowTex) {
  const g = new Z();
  const stoneMat = new v({ color: 0x5c6470, roughness: 0.9 });
  const logMat = new v({ color: 0x52311a, roughness: 0.88 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const st2 = new h(new Q(0.22, 8, 8), stoneMat);
    st2.scale.set(1.2, 0.72, 1);
    st2.position.set(Math.cos(a) * 0.62, 0.14, Math.sin(a) * 0.62);
    g.add(st2);
  }
  [0, 1.05, 2.1].forEach((ry) => {
    const log = new h(new K(0.09, 0.1, 1.1, 8), logMat);
    log.rotation.z = Math.PI / 2;
    log.rotation.y = ry;
    log.position.y = 0.18;
    g.add(log);
  });
  const flame = new h(new ht(0.28, 0.78, 8), new rt({ color: 0xff8c24 }));
  flame.position.y = 0.45;
  g.add(flame);
  const core = new h(new ht(0.16, 0.48, 8), new rt({ color: 0xffe484 }));
  core.position.y = 0.38;
  g.add(core);
  const halo = new ct(
    new lt({ map: glowTex, color: 0xff9b38, transparent: !0, opacity: 0.82, blending: dt, depthWrite: !1 })
  );
  halo.scale.set(3.2, 3.2, 1);
  halo.position.y = 0.65;
  g.add(halo);
  g.position.set(x, 0, z);
  return { group: g, flame, core, halo };
}

function buildWoodpile(x, z, rotY, woodTex) {
  const g = new Z();
  const logMat = new v({ map: woodTex, color: 0x7b4c28, roughness: 0.86 });
  const snowMat = new v({ color: 0xf4f8ff, roughness: 0.55 });
  const rows = [4, 3, 2];
  rows.forEach((cnt, r) => {
    for (let i = 0; i < cnt; i++) {
      const log = new h(new K(0.12, 0.12, 1.1, 8), logMat);
      log.rotation.x = Math.PI / 2;
      log.position.set((i - (cnt - 1) / 2) * 0.25, 0.12 + r * 0.21, 0);
      log.castShadow = !0;
      g.add(log);
    }
  });
  const snow = new h(new G(1.05, 0.08, 1.0), snowMat);
  snow.position.set(0, 0.68, 0);
  g.add(snow);
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  return g;
}

function buildBoulders() {
  const g = new Z();
  const stoneMat = new v({ color: 0x4b5563, roughness: 0.92 });
  const snowMat = new v({ color: 0xe6effc, roughness: 0.6 });
  const spots = [
    [-20, -4, 1.1], [20, -3.5, 1.05], [-16, -21, 1.4], [16, -21, 1.35],
    [-25, 6, 1.25], [25, 6, 1.2], [-18, 22, 1.15], [18, 22, 1.15],
    [-12, -16, 0.9], [12, -16, 0.95]
  ];
  spots.forEach(([x, z, s], i) => {
    const rock = new h(new Q(s, 7, 6), stoneMat);
    rock.scale.set(1.3, 0.72, 1.0);
    rock.position.set(x, s * 0.3, z);
    rock.rotation.y = i * 1.1;
    g.add(rock);
    const cap = new h(new Q(s * 0.72, 7, 5), snowMat);
    cap.scale.set(1.25, 0.42, 0.95);
    cap.position.set(x, s * 0.68, z);
    g.add(cap);
  });
  return g;
}

function buildSnowMounds() {
  const g = new Z();
  const mat = new v({ color: 0xe6effc, roughness: 0.88 });
  const spots = [
    [-26, -22, 8, 2.8, 7], [26, -22, 9, 3.1, 7],
    [-29, 10, 7.5, 2.2, 6.5], [29, 10, 8, 2.5, 7],
    [-16, 23, 8.5, 2.4, 6.5], [16, 23, 8.5, 2.4, 6.5],
    [0, 29, 11, 2.6, 7], [-28, -5, 6.5, 2.0, 6], [28, -5, 6.5, 2.0, 6]
  ];
  spots.forEach(([x, z, sx, sy, sz]) => {
    const mound = new h(new Q(1, 18, 12), mat);
    mound.scale.set(sx, sy, sz);
    mound.position.set(x, -sy * 0.35, z);
    mound.receiveShadow = !0;
    g.add(mound);
  });
  return g;
}

function buildSnowman(x, z, rotY, scarfColor = 0xd62828, scale = 1) {
  const g = new Z();
  const snowMat = new v({ color: 0xf6f9ff, roughness: 0.62 });
  const coalMat = new v({ color: 0x111827, roughness: 0.5 });
  const scarfMat = new v({ color: scarfColor, roughness: 0.78 });
  const woodMat = new v({ color: 0x4a2f18, roughness: 0.9 });

  [[0.66, 0.58], [0.47, 1.4], [0.34, 2.04]].forEach(([r, y]) => {
    const ball = new h(new Q(r, 20, 20), snowMat);
    ball.position.y = y;
    ball.castShadow = !0;
    g.add(ball);
  });
  
  [-0.1, 0.1].forEach((ex) => {
    const eye = new h(new Q(0.042, 8, 8), coalMat);
    eye.position.set(ex, 2.12, 0.295);
    g.add(eye);
    const ch = new h(new Q(0.048, 8, 8), new v({ color: 0xf4a5a5, roughness: 0.7 }));
    ch.position.set(ex * 1.65, 2.02, 0.28);
    g.add(ch);
  });
  
  [-0.1, -0.05, 0, 0.05, 0.1].forEach((mx) => {
    const dot = new h(new Q(0.022, 6, 6), coalMat);
    dot.position.set(mx, 1.94 + Math.abs(mx) * 0.22, 0.32);
    g.add(dot);
  });
  
  const nose = new h(new ht(0.062, 0.34, 10), new v({ color: 0xf77f00, roughness: 0.55 }));
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 2.03, 0.4);
  g.add(nose);
  
  [1.56, 1.35, 1.14].forEach((by) => {
    const btn = new h(new Q(0.048, 8, 8), coalMat);
    btn.position.set(0, by, 0.44);
    g.add(btn);
  });
  
  const scarf = new h(new gt(0.32, 0.09, 8, 18), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 1.74;
  g.add(scarf);
  const tail = new h(new G(0.14, 0.56, 0.07), scarfMat);
  tail.position.set(0.22, 1.48, 0.32);
  tail.rotation.z = -0.25;
  g.add(tail);
  
  const brim = new h(new K(0.44, 0.44, 0.06, 20), coalMat);
  brim.position.y = 2.3;
  g.add(brim);
  const crown = new h(new K(0.25, 0.27, 0.46, 20), coalMat);
  crown.position.y = 2.55;
  g.add(crown);
  const band = new h(new K(0.275, 0.275, 0.09, 20), scarfMat);
  band.position.y = 2.38;
  g.add(band);
  
  [-1, 1].forEach((side) => {
    const arm = new h(new K(0.025, 0.04, 0.88, 6), woodMat);
    arm.position.set(side * 0.66, 1.52, 0);
    arm.rotation.z = side * -0.95;
    g.add(arm);
    const twig = new h(new K(0.015, 0.02, 0.26, 6), woodMat);
    twig.position.set(side * 0.96, 1.72, 0);
    twig.rotation.z = side * -0.2;
    g.add(twig);
  });

  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  g.scale.setScalar(scale);
  return g;
}

function createCoverPhotoTexture(imageUrl) {
  const size = 320;
  const c = makeCanvas(size, size);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#162440";
  ctx.fillRect(0, 0, size, size);
  const tex = new ot(c);
  tex.colorSpace = st;
  tex.anisotropy = 4;
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.decoding = "async";
  img.onload = () => {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (iw > 0 && ih > 0) {
      const side = Math.min(iw, ih);
      const sx = (iw - side) / 2;
      const sy = (ih - side) / 2;
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
      ctx.strokeStyle = "rgba(0,0,0,0.08)";
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, size - 4, size - 4);
      tex.needsUpdate = !0;
    }
  };
  img.src = imageUrl;
  return tex;
}

function buildScene(scene) {
  scene.fog = new pe(0x0a1630, 0.0105);
  scene.add(makeSkyDome());

  const glowTex = makeGlowTex("rgba(255,228,145,1)", "rgba(255,195,90,0.4)");
  const smokeTex = makeSmokeTex();
  const needleTex = makeNeedleTex();
  const stoneTex = makeStoneTex("#c2cdd9", "#5c687a");
  const roofTex = makeRoofTex("#25375c", 0.44);
  const cabinRoofTex = makeRoofTex("#4a2d1f", 0.56);
  const logTex = makeLogWallTex("#8b572d");
  const woodTex = makeWoodTex("#6b4426");
  const earthTex = makeEarthTex();
  const snowTex = makeSnowTex();

  scene.add(new we(0xc8dcff, 0x243456, 0.96));
  const moonLight = new me(0xdfe8ff, 1.42);
  moonLight.position.set(18, 32, 22);
  moonLight.castShadow = !0;
  moonLight.shadow.mapSize.set(1024, 1024);
  moonLight.shadow.camera.near = 4;
  moonLight.shadow.camera.far = 80;
  moonLight.shadow.camera.left = -30;
  moonLight.shadow.camera.right = 30;
  moonLight.shadow.camera.top = 30;
  moonLight.shadow.camera.bottom = -30;
  scene.add(moonLight);

  const treeWarm = new $t(0xffd27a, 4.4, 28);
  treeWarm.position.set(0, 6.4, 1.2);
  scene.add(treeWarm);
  const cathedralWarm = new $t(0xffc970, 2.8, 36);
  cathedralWarm.position.set(0, 9, -17);
  scene.add(cathedralWarm);

  const moon = new h(new Q(2.7, 22, 22), new rt({ color: 0xfff8dc, fog: !1 }));
  moon.position.set(-29, 31, -46);
  scene.add(moon);
  const moonHalo = new ct(
    new lt({ map: glowTex, color: 0xe6efff, transparent: !0, opacity: 0.52, blending: dt, depthWrite: !1, fog: !1 })
  );
  moonHalo.scale.set(17, 17, 1);
  moonHalo.position.copy(moon.position);
  scene.add(moonHalo);

  const ground = new h(new Dt(86, 60), new v({ map: snowTex, roughness: 0.92 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = !0;
  scene.add(ground);

  const plaza = new h(new Dt(10.8, 60), new v({ map: earthTex.map, bumpMap: earthTex.bumpMap, bumpScale: 0.16, roughness: 0.94 }));
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.y = 0.025;
  plaza.receiveShadow = !0;
  scene.add(plaza);

  const starPts = [];
  for (let i = 0; i < 820; i++) {
    const a = Math.random() * Math.PI * 2;
    const p = Math.random() * Math.PI * 0.45;
    const r = 62 + Math.random() * 14;
    starPts.push(r * Math.sin(p) * Math.cos(a), r * Math.cos(p) + 4, r * Math.sin(p) * Math.sin(a));
  }
  const starGeo = new Nt();
  starGeo.setAttribute("position", new ge(starPts, 3));
  scene.add(new Gt(starGeo, new kt({ color: 0xffffff, size: 0.38, transparent: !0, opacity: 0.94 })));

  const snowCount = 1500;
  const snowPos = new Float32Array(snowCount * 3);
  const snowVel = new Float32Array(snowCount);
  for (let i = 0; i < snowCount; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 66;
    snowPos[i * 3 + 1] = Math.random() * 32;
    snowPos[i * 3 + 2] = (Math.random() - 0.5) * 66;
    snowVel[i] = 1.15 + Math.random() * 2.5;
  }
  const snowGeo = new Nt();
  snowGeo.setAttribute("position", new Ht(snowPos, 3));
  scene.add(
    new Gt(
      snowGeo,
      new kt({
        size: 0.4,
        map: makeGlowTex("rgba(255,255,255,1)", "rgba(255,255,255,0.48)"),
        transparent: !0,
        opacity: 0.9,
        depthWrite: !1
      })
    )
  );

  const { castle, flags } = buildCathedral(stoneTex, roofTex, woodTex, glowTex);
  scene.add(castle);

  const smokeList = [];
  const cabinConfigs = [
    { tintHex: 0xffffff, x: -15.2, z: -7.5, rotY: 0.62, scale: 1.0 },
    { tintHex: 0xe6c8a8, x: -17.4, z: 1.8, rotY: 1.05, scale: 1.05 },
    { tintHex: 0xd9b38c, x: -14.2, z: 9.8, rotY: 1.55, scale: 0.96 },
    { tintHex: 0xf0d5b8, x: -21.2, z: -14.5, rotY: 0.42, scale: 0.92 },
    { tintHex: 0xffffff, x: 15.2, z: -6.8, rotY: -0.62, scale: 1.02 },
    { tintHex: 0xe8cca8, x: 16.8, z: 2.2, rotY: -1.02, scale: 1.04 },
    { tintHex: 0xd4ae86, x: 13.6, z: 9.8, rotY: -1.5, scale: 0.95 },
    { tintHex: 0xf2d9bc, x: 20.8, z: -14.2, rotY: -0.45, scale: 0.92 },
    { tintHex: 0xebd1b0, x: -12.8, z: 18.2, rotY: 2.38, scale: 0.98 },
    { tintHex: 0xdcb792, x: 12.8, z: 18.2, rotY: -2.38, scale: 0.98 },
    { tintHex: 0xf5ddc2, x: -23.5, z: 14.2, rotY: 2.0, scale: 0.9 },
    { tintHex: 0xe2be98, x: 23.5, z: 14.2, rotY: -2.0, scale: 0.9 }
  ];
  cabinConfigs.forEach((cfg) => {
    const { group, smokePuffs } = buildLogCabin(cfg, logTex, cabinRoofTex, woodTex, glowTex, smokeTex);
    scene.add(group);
    smokeList.push(...smokePuffs);
  });

  const candyTex = makeCandyTex();
  scene.add(buildSnowMounds());
  scene.add(buildMountains());
  scene.add(buildBoulders());
  const aurora = buildAurora();
  scene.add(aurora.group);
  const cloudLayer = buildClouds();
  scene.add(cloudLayer.group);
  const campfires = [
    buildCampfire(-7.8, 1.5, glowTex),
    buildCampfire(7.8, 1.5, glowTex),
    buildCampfire(0, 7.6, glowTex)
  ];
  campfires.forEach((cf) => scene.add(cf.group));
  [
    [-13.5, -5.2, 0.6], [13.5, -4.8, -0.6],
    [-14.8, 4.2, 1.1], [14.6, 4.5, -1.1],
    [-12.2, 12.2, 1.5], [11.8, 12.2, -1.5]
  ].forEach(([wx, wz, wry]) => scene.add(buildWoodpile(wx, wz, wry, woodTex)));
  scene.add(buildFenceRing(12.2, woodTex, glowTex));
  scene.add(buildEntranceArch(0, -13.2, glowTex));

  [
    [-11.2, -1.8, 1.35, "#c1121f", "#f8fafc"],
    [11.2, -1.8, -1.35, "#1b7a43", "#ffd166"],
    [-10.6, 8.2, 2.15, "#274c77", "#f8fafc"],
    [10.6, 8.2, -2.15, "#b81d24", "#ffe5ec"]
  ].forEach(([sx, sz, sry, ca, cb]) => {
    scene.add(buildMarketStall(sx, sz, sry, ca, cb, woodTex, glowTex));
  });

  [
    [-6.2, 6.2, 2.35],
    [6.2, 6.2, -2.35],
    [-6.5, -6.2, 0.78],
    [6.5, -6.2, -0.78]
  ].forEach(([bx, bz, bry]) => scene.add(buildParkBench(bx, bz, bry, woodTex)));

  [
    [-3.6, 12.4, 0, 1.0], [3.6, 12.4, Math.PI, 1.0],
    [-5.8, 14.5, 0.4, 0.88], [5.8, 14.5, Math.PI - 0.4, 0.88],
    [-11.8, -9.8, 0.8, 0.85], [11.8, -9.8, Math.PI - 0.8, 0.85],
    [-7.8, 1.8, 0.2, 0.78], [7.8, 1.8, Math.PI - 0.2, 0.78]
  ].forEach(([cx, cz, cry, cs]) => scene.add(buildCandyCane(cx, cz, cry, candyTex, cs)));

  const { rig: santaRig, wavingArm, reindeerList } = buildSantaAndReindeer(glowTex);
  scene.add(santaRig);
  const trailCount = 56;
  const trailPos = new Float32Array(trailCount * 3);
  const trailGeo = new Nt();
  trailGeo.setAttribute("position", new Ht(trailPos, 3));
  scene.add(
    new Gt(
      trailGeo,
      new kt({
        size: 0.72,
        map: glowTex,
        color: 0xffd166,
        transparent: !0,
        opacity: 0.8,
        blending: dt,
        depthWrite: !1
      })
    )
  );

  [
    [-8.6, 5.4], [8.6, 5.4], [-9.6, -4.4], [9.6, -4.4],
    [-4.8, 9.8], [4.8, 9.8], [-11.5, -13.5], [11.5, -13.5]
  ].forEach(([lx, lz]) => scene.add(buildLamppost(lx, lz, glowTex)));

  scene.add(buildSnowman(-5.2, 4.4, 0.58, 0xd62828, 1.05));
  scene.add(buildSnowman(5.6, 4.8, -0.55, 0x1b7a43, 0.95));
  scene.add(buildSnowman(-10.8, 4.5, 0.88, 0x457b9d, 0.88));
  scene.add(buildSnowman(10.6, 5.2, -0.95, 0xe09f3e, 0.92));
  scene.add(buildSnowman(-0.8, 8.6, 0.12, 0xd62828, 0.82));

  scene.add(
    buildPineForest(needleTex, woodTex, [
      [-22, -13, 1.35], [-19.5, -19, 1.2], [22, -15, 1.3], [-23, 8.5, 1.15],
      [22, 9, 1.32], [-15, -24.5, 1.45], [15, -24.5, 1.45], [-9, -29, 1.55],
      [9, -29, 1.55], [0, -34, 1.7], [-25, -4, 1.25], [25, -4, 1.25],
      [-18, 15, 1.15], [18, 15, 1.15], [-21, 21, 1.45], [21, 21, 1.45],
      [-27, 2, 1.5], [27, 2, 1.5], [-26, -18, 1.55], [26, -18, 1.55],
      [-17, 26, 1.4], [17, 26, 1.4], [-29, -11, 1.35], [29, -11, 1.35],
      [-32, -22, 1.65], [32, -22, 1.65], [-34, 4, 1.6], [34, 4, 1.6],
      [-28, 19, 1.55], [28, 19, 1.55], [-12, -36, 1.75], [12, -36, 1.75]
    ])
  );

  const treePivot = new Z();
  scene.add(treePivot);

  const { treeGroup, starGroup, updateFairyLights } = buildChristmasTree(needleTex, woodTex, glowTex);
  treePivot.add(treeGroup);

  const polaroidGroup = new Z();
  treePivot.add(polaroidGroup);

  const fallingGifts = [];
  const fgColors = [
    [0xd62828, 0xffd166], [0x1b7a43, 0xffe5ec], [0x274c77, 0xffd166],
    [0x9b5de5, 0xf8f9fa], [0xf77f00, 0xffffff], [0xe63946, 0x2ec4b6]
  ];
  for (let i = 0; i < 26; i++) {
    const [bc, rc] = fgColors[i % fgColors.length];
    const sz = 0.42 + (i % 4) * 0.1;
    const box = makeGiftBox(sz, bc, rc);
    const angle = (i / 26) * Math.PI * 2 + Math.random() * 0.4;
    const radius = 4.6 + Math.random() * 5.2;
    const y = Math.random() * 16 + 2;
    box.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    box.userData = {
      angle,
      radius,
      speedY: 1.0 + Math.random() * 1.15,
      rotX: (Math.random() - 0.5) * 1.6,
      rotY: (Math.random() - 0.5) * 1.8,
      rotZ: (Math.random() - 0.5) * 1.4,
      swayPhase: Math.random() * Math.PI * 2
    };
    scene.add(box);
    fallingGifts.push(box);
  }

  let clickableMeshes = [];

  function syncPolaroids(photos) {
    while (polaroidGroup.children.length > 0) {
      polaroidGroup.remove(polaroidGroup.children[0]);
    }
    clickableMeshes = [];
    const total = photos.length;
    const frameMat = new v({ color: 0xffffff, roughness: 0.32 });
    const hookMat = new v({ color: 0xffd166, metalness: 0.9, roughness: 0.18 });
    const frameGeo = new G(1.0, 1.18, 0.052);
    const hookGeo = new K(0.04, 0.04, 0.16, 8);
    const imgGeo = new bt(0.86, 0.86);
    const hitGeo = new bt(1.12, 1.3);
    const hitMat = new rt({ transparent: !0, opacity: 0, depthWrite: !1 });

    photos.forEach((photo, idx) => {
      const t = (idx + 0.6) / (total + 0.8);
      const y = 2.0 + t * 7.8;
      const rad = (1 - t * 0.84) * 4.08 + 0.72;
      const ang = idx * 2.39996;
      const holder = new Z();
      holder.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad);
      holder.lookAt(Math.cos(ang) * (rad + 5), y + 0.22, Math.sin(ang) * (rad + 5));

      const frame = new h(frameGeo, frameMat);
      frame.castShadow = !0;
      holder.add(frame);

      const hook = new h(hookGeo, hookMat);
      hook.position.set(0, 0.62, 0);
      holder.add(hook);

      const tex = createCoverPhotoTexture(photo.imageUrl);
      const pic = new h(imgGeo, new rt({ map: tex }));
      pic.position.set(0, 0.07, 0.032);
      pic.userData = { slotIndex: idx };
      holder.add(pic);

      const hit = new h(hitGeo, hitMat);
      hit.position.z = 0.04;
      hit.userData = { slotIndex: idx };
      holder.add(hit);

      polaroidGroup.add(holder);
      clickableMeshes.push(hit);
    });
  }

  function animate(time, delta = 0.016) {
    const dt2 = Math.min(delta, 0.05);
treePivot.rotation.y = time * 0.1 + Math.sin(time * 0.25) * 0.18;
    const sp = snowGeo.attributes.position;
    for (let i = 0; i < snowCount; i++) {
      let y = sp.getY(i) - snowVel[i] * dt2;
      let x = sp.getX(i) + Math.sin(time * 0.85 + i) * 0.45 * dt2;
      if (y < 0) {
        y = 32;
        x = (Math.random() - 0.5) * 66;
      }
      sp.setY(i, y);
      sp.setX(i, x);
    }
    sp.needsUpdate = !0;

    for (let i = 0; i < fallingGifts.length; i++) {
      const box = fallingGifts[i];
      const u = box.userData;
      box.position.y -= u.speedY * dt2;
      box.position.x = Math.cos(u.angle + time * 0.08) * (u.radius + Math.sin(time + u.swayPhase) * 0.4);
      box.position.z = Math.sin(u.angle + time * 0.08) * (u.radius + Math.cos(time + u.swayPhase) * 0.4);
      box.rotation.x += u.rotX * dt2;
      box.rotation.y += u.rotY * dt2;
      box.rotation.z += u.rotZ * dt2;
      if (box.position.y < -0.5) {
        box.position.y = 17 + Math.random() * 4;
      }
    }

    starGroup.rotation.y = time * 0.9;
    updateFairyLights(time);

    aurora.ribbons.forEach((rb, idx) => {
      rb.position.x = (idx === 0 ? -14 : 22) + Math.sin(time * 0.12 + idx) * 4.5;
      rb.material.opacity = (idx === 0 ? 0.42 : 0.3) + Math.sin(time * 0.4 + idx * 1.5) * 0.08;
    });

    cloudLayer.clouds.forEach((cl) => {
      const u = cl.userData;
      const a = u.ang + time * u.speed;
      cl.position.set(Math.cos(a) * u.rad, u.y + Math.sin(time * 0.2 + u.ang) * 0.45, Math.sin(a) * u.rad);
    });

    campfires.forEach((cf, idx) => {
      const fl = 0.88 + Math.sin(time * 11 + idx * 2.1) * 0.14 + Math.cos(time * 17 + idx) * 0.08;
      cf.flame.scale.set(1, fl, 1);
      cf.core.scale.set(1, fl * 0.95, 1);
      cf.halo.scale.set(3.0 + fl * 0.5, 3.0 + fl * 0.5, 1);
      cf.halo.material.opacity = 0.72 + Math.sin(time * 9 + idx) * 0.12;
    });

    flags.forEach((f) => {
      f.rotation.y = Math.sin(time * 3.4 + f.userData.phase) * 0.24;
    });

    smokeList.forEach((p) => {
      const age = (p.userData.age + time * 0.16) % 1;
      p.position.set(
        1.25 + p.userData.driftX * age * 4.5 + Math.sin(time * 1.4 + age * 6) * 0.22,
        6.65 + age * 5.0,
        -0.55 + p.userData.driftZ * age * 3
      );
      const sc = 0.65 + age * 2.25;
      p.scale.set(sc, sc, 1);
      p.material.opacity = Math.sin(age * Math.PI) * 0.56;
    });

    const pathT = time * 0.16;
    const fx = Math.sin(pathT) * 18.5;
    const fz = Math.sin(pathT * 2) * 9.2 - 6.5;
    const fy = 12.6 + Math.sin(time * 0.95) * 1.35 + Math.cos(pathT) * 0.9;
    const dx = Math.cos(pathT) * 18.5;
    const dz = Math.cos(pathT * 2) * 18.4;

    santaRig.position.set(fx, fy, fz);
    santaRig.rotation.y = Math.atan2(-dz, dx);
    santaRig.rotation.z = Math.sin(time * 1.1) * 0.09;
    wavingArm.rotation.z = Math.sin(time * 4.2) * 0.38;

    reindeerList.forEach((rd, idx) => {
      rd.position.y = (idx === 2 ? -0.1 : -0.35) + Math.sin(time * 5.6 + idx * 1.1) * 0.2;
      rd.rotation.z = Math.cos(time * 5.6 + idx * 1.1) * 0.09;
      const legs = rd.userData.legs || [];
      legs.forEach((leg, li) => {
        const phase = li < 2 ? 0 : Math.PI;
        leg.rotation.z = Math.sin(time * 10 + idx * 1.3 + phase) * 0.52;
      });
    });

    const tp = trailGeo.attributes.position;
    for (let i = 0; i < trailCount; i++) {
      const lag = (i + 1) * 0.045;
      const lt2 = pathT - lag;
      tp.setXYZ(
        i,
        Math.sin(lt2) * 18.5 + Math.sin(time * 3 + i) * 0.45,
        12.6 + Math.sin((time - lag * 6) * 0.95) * 1.35 + Math.cos(lt2) * 0.9 + Math.cos(i * 2.1) * 0.35,
        Math.sin(lt2 * 2) * 9.2 - 6.5
      );
    }
    tp.needsUpdate = !0;
  }

  return { syncPolaroids, animate, getClickableMeshes: () => clickableMeshes };
}

function TreeCanvas({ photos, onSelectPhoto }) {
  const mountRef = W.useRef(null);
  const sceneApiRef = W.useRef(null);
  const selectCbRef = W.useRef(onSelectPhoto);

  W.useEffect(() => {
    selectCbRef.current = onSelectPhoto;
  }, [onSelectPhoto]);

  W.useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const scene = new xe();
    const aspect0 = Math.max(0.45, el.clientWidth / Math.max(1, el.clientHeight));
    const camera = new Me(aspect0 < 0.85 ? 58 : aspect0 < 1.2 ? 52 : 48, aspect0, 0.1, 190);
    camera.position.set(0, aspect0 < 0.85 ? 7.6 : 6.8, aspect0 < 0.85 ? 26.5 : aspect0 < 1.2 ? 23.0 : 20.5);

    const renderer = new Se({ antialias: !0, powerPreference: "high-performance", stencil: !1 });
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = st;
    renderer.shadowMap.enabled = !0;
    renderer.shadowMap.type = Ce;
    renderer.shadowMap.autoUpdate = !1;
    renderer.toneMapping = Pe;
    renderer.toneMappingExposure = 1.18;
    el.appendChild(renderer.domElement);

    const pmrem = new ve(renderer);
    const envRT = pmrem.fromScene(new Ee(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.58;

    const controls = new Te(camera, renderer.domElement);
    controls.enableDamping = !0;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 5.8, 0);
    controls.minDistance = 6.5;
    controls.maxDistance = 32;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.autoRotate = !1; 

    const api = buildScene(scene);
    sceneApiRef.current = api;
    api.syncPolaroids(photos);
    renderer.shadowMap.needsUpdate = !0;

    const raycaster = new je();
    const mouse = new Re();
    let downPos = { x: 0, y: 0 };

    const onDown = (e) => { downPos = { x: e.clientX, y: e.clientY }; };
    const onMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(api.getClickableMeshes(), !1);
      renderer.domElement.style.cursor = hits.length > 0 ? "pointer" : "grab";
    };
    const onUp = (e) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(api.getClickableMeshes(), !1);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.slotIndex;
        if (typeof idx === "number") selectCbRef.current(idx);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("pointerup", onUp);

    const onResize = () => {
      if (!el) return;
      const w = Math.max(1, el.clientWidth);
      const h2 = Math.max(1, el.clientHeight);
      const asp = w / h2;
      camera.fov = asp < 0.85 ? 58 : asp < 1.2 ? 52 : 48;
      camera.aspect = asp;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h2);
    };
    window.addEventListener("resize", onResize);

    const clock = new Ae();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt2 = clock.getDelta();
      api.animate(clock.elapsedTime, dt2);
      controls.update();
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("pointerup", onUp);
      controls.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  W.useEffect(() => {
    if (sceneApiRef.current) sceneApiRef.current.syncPolaroids(photos);
  }, [photos]);

  return d.jsx("div", {
    ref: mountRef,
    className: "canvas-mount",
    "aria-label": "Cây thông Giáng Sinh 3D tương tác"
  });
}

const NOTES = {
  C3: 130.81, F3: 174.61, G3: 196.0, A3: 220.0,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77, C6: 1046.5
};

const JINGLE_BELLS_SCORE = [
  
  ["E5", 1, "C3", ["C4", "E4", "G4"], 1], ["E5", 1], ["E5", 2],
  ["E5", 1, "C3", ["C4", "E4", "G4"], 1], ["E5", 1], ["E5", 2],
  ["E5", 1, "C3", ["C4", "E4", "G4"], 0], ["G5", 1], ["C5", 1.5], ["D5", 0.5],
  ["E5", 4, "C3", ["C4", "E4", "G4"], 1],
  ["F5", 1, "F3", ["F4", "A4", "C5"], 1], ["F5", 1], ["F5", 1.5], ["F5", 0.5],
  ["F5", 1, "C3", ["C4", "E4", "G4"], 0], ["E5", 1], ["E5", 1], ["E5", 0.5], ["E5", 0.5],
  ["E5", 1, "G3", ["G4", "B4", "D5"], 1], ["D5", 1], ["D5", 1], ["E5", 1],
  ["D5", 2, "G3", ["G4", "B4", "D5"], 0], ["G5", 2],
  
  ["E5", 1, "C3", ["C4", "E4", "G4"], 1], ["E5", 1], ["E5", 2],
  ["E5", 1, "C3", ["C4", "E4", "G4"], 1], ["E5", 1], ["E5", 2],
  ["E5", 1, "C3", ["C4", "E4", "G4"], 0], ["G5", 1], ["C5", 1.5], ["D5", 0.5],
  ["E5", 4, "C3", ["C4", "E4", "G4"], 1],
  ["F5", 1, "F3", ["F4", "A4", "C5"], 1], ["F5", 1], ["F5", 1.5], ["F5", 0.5],
  ["F5", 1, "C3", ["C4", "E4", "G4"], 0], ["E5", 1], ["E5", 1], ["E5", 0.5], ["E5", 0.5],
  ["G5", 1, "G3", ["G4", "B4", "D5"], 1], ["G5", 1], ["F5", 1], ["D5", 1],
  ["C5", 4, "C3", ["C4", "E4", "G4"], 1],
  
  ["G4", 1, "C3", ["C4", "E4", "G4"], 1], ["E5", 1], ["D5", 1], ["C5", 1],
  ["G4", 3, "C3", ["C4", "E4", "G4"], 0], ["G4", 0.5], ["G4", 0.5],
  ["G4", 1, "C3", ["C4", "E4", "G4"], 1], ["E5", 1], ["D5", 1], ["C5", 1],
  ["A4", 4, "F3", ["F4", "A4", "C5"], 0],
  ["A4", 1, "F3", ["F4", "A4", "C5"], 1], ["F5", 1], ["E5", 1], ["D5", 1],
  ["G5", 2, "G3", ["G4", "B4", "D5"], 1], ["G5", 2],
  ["A5", 1, "G3", ["G4", "B4", "D5"], 1], ["G5", 1], ["F5", 1], ["D5", 1],
  ["E5", 4, "C3", ["C4", "E4", "G4"], 1],
  ["G4", 1, "C3", ["C4", "E4", "G4"], 1], ["E5", 1], ["D5", 1], ["C5", 1],
  ["G4", 4, "C3", ["C4", "E4", "G4"], 0],
  ["G4", 1, "C3", ["C4", "E4", "G4"], 1], ["E5", 1], ["D5", 1], ["C5", 1],
  ["A4", 4, "F3", ["F4", "A4", "C5"], 0],
  ["A4", 1, "F3", ["F4", "A4", "C5"], 1], ["F5", 1], ["E5", 1], ["D5", 1],
  ["G5", 1, "G3", ["G4", "B4", "D5"], 1], ["G5", 1], ["G5", 1], ["G5", 1],
  ["A5", 1, "G3", ["G4", "B4", "D5"], 1], ["G5", 1], ["F5", 1], ["D5", 1],
  ["C5", 4, "C3", ["C4", "E4", "G4"], 1]
];

class JingleBellsPlayer {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuf = null;
    this.isPlaying = !1;
    this.index = 0;
    this.timer = null;
    this.tempo = 165;
  }

  _ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.knee.value = 18;
      comp.ratio.value = 6;
      this.master = this.ctx.createGain();
      this.master.gain.value = 1.0; 
      this.master.connect(comp);
      comp.connect(this.ctx.destination);

      const len = Math.floor(this.ctx.sampleRate * 0.14);
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
      }
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
  }

  _playCelesta(freq, dur) {
    if (!this.ctx || !freq) return;
    const now = this.ctx.currentTime;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.55, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.35, dur * 1.15));

    const o1 = this.ctx.createOscillator();
    o1.type = "sine";
    o1.frequency.setValueAtTime(freq, now);
    o1.connect(g);

    const o2 = this.ctx.createOscillator();
    o2.type = "triangle";
    o2.frequency.setValueAtTime(freq * 2, now);
    const g2 = this.ctx.createGain();
    g2.gain.value = 0.2;
    o2.connect(g2);
    g2.connect(g);

    const o3 = this.ctx.createOscillator();
    o3.type = "sine";
    o3.frequency.setValueAtTime(freq * 3.005, now);
    const g3 = this.ctx.createGain();
    g3.gain.value = 0.08;
    o3.connect(g3);
    g3.connect(g);

    g.connect(this.master);
    const end = now + Math.max(0.4, dur * 1.2);
    o1.start(now); o2.start(now); o3.start(now);
    o1.stop(end); o2.stop(end); o3.stop(end);
  }

  _playPadChord(bassFreq, chordNotes, dur) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const end = now + dur;
    
    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(0.001, now);
    bg.gain.linearRampToValueAtTime(0.24, now + 0.04);
    bg.gain.exponentialRampToValueAtTime(0.001, end);
    const bo = this.ctx.createOscillator();
    bo.type = "sine";
    bo.frequency.setValueAtTime(bassFreq, now);
    bo.connect(bg);
    bg.connect(this.master);
    bo.start(now);
    bo.stop(end + 0.05);

    (chordNotes || []).forEach((n) => {
      const f = NOTES[n];
      if (!f) return;
      const cg = this.ctx.createGain();
      cg.gain.setValueAtTime(0.001, now);
      cg.gain.linearRampToValueAtTime(0.09, now + 0.06);
      cg.gain.exponentialRampToValueAtTime(0.001, end);
      const co = this.ctx.createOscillator();
      co.type = "triangle";
      co.frequency.setValueAtTime(f, now);
      co.connect(cg);
      cg.connect(this.master);
      co.start(now);
      co.stop(end + 0.05);
    });
  }

  _playSleighBell() {
    if (!this.ctx || !this.noiseBuf) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 6800;
    filter.Q.value = 2.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    src.start(now);
  }

  _step() {
    if (!this.isPlaying) return;
    const [noteName, beats, bass, chord, bell] = JINGLE_BELLS_SCORE[this.index];
    const beatSec = 60 / this.tempo;
    const dur = beats * beatSec;
    this._playCelesta(NOTES[noteName], dur);
    if (bass) this._playPadChord(NOTES[bass], chord, Math.max(beatSec * 3.2, dur * 1.4));
    if (bell) this._playSleighBell();
    this.index = (this.index + 1) % JINGLE_BELLS_SCORE.length;
    this.timer = setTimeout(() => this._step(), dur * 1000);
  }

  play() {
    this._ensureCtx();
    if (!this.isPlaying) {
      this.isPlaying = !0;
      this._step();
    }
  }

  pause() {
    this.isPlaying = !1;
    clearTimeout(this.timer);
  }
}

const musicPlayer = new JingleBellsPlayer();

function MusicPill() {
  const [playing, setPlaying] = W.useState(!1);
  const toggle = () => {
    if (playing) {
      musicPlayer.pause();
      setPlaying(!1);
    } else {
      musicPlayer.play();
      setPlaying(!0);
    }
  };
  return d.jsxs("div", {
    className: "music-player-pill",
    children: [
      d.jsx("button", {
        type: "button",
        className: `music-play-btn ${playing ? "playing" : ""}`,
        onClick: toggle,
        "aria-label": playing ? "Tạm dừng Jingle Bells" : "Phát Jingle Bells",
        children: playing ? d.jsx(Yt, { size: 13 }) : d.jsx(Xt, { size: 13 })
      }),
      d.jsxs("div", {
        className: "music-meta",
        children: [
          d.jsx(Qt, { size: 11, color: "#ffd166" }),
          d.jsx("span", { className: "music-title", children: "Jingle Bells" })
        ]
      })
    ]
  });
}

const FALLBACK_CARDS = [
  { bg: ["#1a3a5c", "#0d1f33"], accent: "#ff4d6d", caption: "Đêm Giáng Sinh lung linh" },
  { bg: ["#2b1e4a", "#140c29"], accent: "#ffd166", caption: "Quà nhỏ dưới gốc thông" },
  { bg: ["#123c2d", "#091f17"], accent: "#ef476f", caption: "Ngọt ngào mùa lễ hội" },
  { bg: ["#3d1828", "#1f0b14"], accent: "#06d6a0", caption: "Cây thông rực rỡ sắc màu" }
];
const FALLBACK_MSGS = [
  "Chúc bạn một mùa Giáng Sinh an lành, ấm áp bên những người thân yêu nhất!",
  "Mong mọi điều tốt đẹp, bình an và may mắn sẽ luôn đồng hành cùng bạn."
];

function createFallbackPhotos(n = 24) {
  return Array.from({ length: n }, (_, i) => {
    const f = FALLBACK_CARDS[i % FALLBACK_CARDS.length];
    const c = makeCanvas(360, 360);
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, 360);
    g.addColorStop(0, f.bg[0]);
    g.addColorStop(1, f.bg[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 360, 360);
    return {
      id: `slot-${i + 1}`,
      index: i,
      caption: `${f.caption} #${i + 1}`,
      message: FALLBACK_MSGS[i % FALLBACK_MSGS.length],
      imageUrl: c.toDataURL("image/png"),
      isCustom: !1
    };
  });
}

function GreetingModal({ photos, selectedIndex, greeting, canEdit, onClose, onNavigate, onReplacePhoto }) {
  const [copied, setCopied] = W.useState(!1);
  if (selectedIndex === null) return null;
  const current = photos[selectedIndex];
  if (!current) return null;
  const bodyMsg = current.message || greeting.message;

  const copyMsg = async () => {
    const txt = `${greeting.title}\n${greeting.recipient}\n“${bodyMsg}”\n— ${greeting.signature}`;
    try {
      await navigator.clipboard.writeText(txt);
      setCopied(!0);
      setTimeout(() => setCopied(!1), 1800);
    } catch {}
  };

  const downloadCard = () => {
    const c = makeCanvas(760, 920);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0d1b33";
    ctx.fillRect(0, 0, 760, 920);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(80, 50, 600, 640, 16);
    ctx.fill();
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      const targetAspect = 540 / 510;
      let sx = 0, sy = 0, sw = iw, sh = ih;
      if (iw / ih > targetAspect) {
        sw = ih * targetAspect;
        sx = (iw - sw) / 2;
      } else {
        sh = iw / targetAspect;
        sy = (ih - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 110, 80, 540, 510);
      ctx.fillStyle = "#1e293b";
      ctx.font = "bold 26px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(current.caption || `Ảnh #${selectedIndex + 1}`, 380, 648);
      ctx.fillStyle = "#ffd166";
      ctx.font = "bold 28px sans-serif";
      ctx.fillText(greeting.title, 380, 745);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "20px sans-serif";
      ctx.fillText(bodyMsg.slice(0, 68), 380, 795);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "italic 18px sans-serif";
      ctx.fillText(`From: ${greeting.signature}`, 380, 850);
      const a = document.createElement("a");
      a.download = `christmas-card-${selectedIndex + 1}.png`;
      a.href = c.toDataURL("image/png");
      a.click();
    };
    img.src = current.imageUrl;
  };

  return d.jsx("div", {
    className: "modal-backdrop",
    onClick: onClose,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Xem ảnh và thiệp Giáng Sinh",
    children: d.jsxs("div", {
      className: "dual-card-container",
      onClick: (e) => e.stopPropagation(),
      children: [
        d.jsxs("div", {
          className: "polaroid-showcase",
          children: [
            d.jsxs("div", {
              className: "polaroid-frame-lg",
              children: [
                d.jsx("div", {
                  className: "polaroid-img-wrap",
                  children: d.jsx("img", { src: current.imageUrl, alt: current.caption })
                }),
                d.jsxs("div", {
                  className: "polaroid-caption-lg",
                  children: [
                    d.jsx("span", { children: current.caption }),
                    d.jsxs("small", { children: [selectedIndex + 1, " / ", photos.length] })
                  ]
                })
              ]
            }),
            d.jsxs("div", {
              className: "polaroid-nav",
              children: [
                d.jsx("button", {
                  type: "button",
                  className: "nav-circle-btn",
                  onClick: () => onNavigate((selectedIndex - 1 + photos.length) % photos.length),
                  "aria-label": "Ảnh trước",
                  children: d.jsx(ee, { size: 20 })
                }),
                canEdit &&
                  d.jsxs("button", {
                    type: "button",
                    className: "pill-action-btn",
                    onClick: () => onReplacePhoto(selectedIndex),
                    children: [d.jsx(ne, { size: 16 }), "Đổi ảnh này"]
                  }),
                d.jsx("button", {
                  type: "button",
                  className: "nav-circle-btn",
                  onClick: () => onNavigate((selectedIndex + 1) % photos.length),
                  "aria-label": "Ảnh tiếp theo",
                  children: d.jsx(oe, { size: 20 })
                })
              ]
            })
          ]
        }),
        d.jsxs("div", {
          className: "greeting-glass-card",
          children: [
            d.jsx("button", {
              type: "button",
              className: "modal-close-btn",
              onClick: onClose,
              "aria-label": "Đóng",
              children: d.jsx(se, { size: 18 })
            }),
            d.jsx("div", {
              className: "card-thumb-badge",
              children: d.jsx("img", { src: current.imageUrl, alt: "" })
            }),
            d.jsxs("div", {
              className: "card-sparkles",
              children: [
                d.jsx(Wt, { size: 16, className: "text-gold" }),
                d.jsx("span", { children: "THƯ CHÚC MỪNG GIÁNG SINH" }),
                d.jsx(Wt, { size: 16, className: "text-gold" })
              ]
            }),
            d.jsx("h2", { className: "card-title-script", children: greeting.title }),
            d.jsx("p", { className: "card-recipient", children: greeting.recipient }),
            d.jsx("div", { className: "card-divider" }),
            d.jsxs("p", { className: "card-body-msg", children: ["“", bodyMsg, "”"] }),
            d.jsxs("p", { className: "card-signature", children: ["From: ", greeting.signature] }),
            d.jsxs("div", {
              className: "card-actions-row",
              children: [
                d.jsxs("button", {
                  type: "button",
                  className: "btn-gold",
                  onClick: downloadCard,
                  children: [d.jsx(ae, { size: 15 }), "Lưu thiệp"]
                }),
                d.jsxs("button", {
                  type: "button",
                  className: "btn-glass",
                  onClick: copyMsg,
                  children: [d.jsx(ie, { size: 15 }), copied ? "Đã chép!" : "Sao chép"]
                }),
                d.jsx("button", {
                  type: "button",
                  className: "btn-glass",
                  onClick: onClose,
                  children: "Đóng"
                })
              ]
            })
          ]
        })
      ]
    })
  });
}

function App() {
  const [photos] = W.useState(() =>
    Array.isArray(It) && It.length > 0 ? It : createFallbackPhotos(24)
  );
  const [greeting] = W.useState(Ne);
  const [selectedIndex, setSelectedIndex] = W.useState(null);
  const [showUI, setShowUI] = W.useState(!0);

  return d.jsxs("div", {
    className: "app-root",
    children: [
      d.jsx(TreeCanvas, {
        photos,
        onSelectPhoto: (idx) => setSelectedIndex(idx)
      }),
      d.jsxs("header", {
        className: "top-header",
        children: [
          d.jsx("h1", { className: "main-title", children: "Giáng Sinh" }),
          d.jsx("p", { className: "sub-title", children: greeting.subtitle })
        ]
      }),
      d.jsxs("div", {
        className: "bottom-ui",
        children: [
          showUI &&
            d.jsxs("div", {
              className: "greeting-banner",
              children: [
                d.jsx("div", { className: "banner-recipient", children: greeting.recipient }),
                d.jsxs("p", { className: "banner-message", children: ["“", greeting.message, "”"] }),
                d.jsxs("div", { className: "banner-signature", children: ["— ", greeting.signature] })
              ]
            }),
          d.jsxs("button", {
            type: "button",
            className: "toggle-controls-btn",
            onClick: () => setShowUI((v2) => !v2),
            children: [
              showUI ? d.jsx(re, { size: 13 }) : d.jsx(ce, { size: 13 }),
              showUI ? "Ẩn điều khiển" : "Hiện điều khiển"
            ]
          }),
          showUI &&
            d.jsxs("div", {
              className: "control-bar",
              children: [
                d.jsx("div", {
                  className: "control-group",
                  children: d.jsxs("button", {
                    type: "button",
                    className: "ctrl-btn",
                    onClick: () => setSelectedIndex(0),
                    children: [d.jsx(le, { size: 14 }), "Lật thiệp"]
                  })
                }),
                d.jsx(MusicPill, {})
              ]
            })
        ]
      }),
      d.jsx(GreetingModal, {
        photos,
        selectedIndex,
        greeting,
        canEdit: !1,
        onClose: () => setSelectedIndex(null),
        onNavigate: (idx) => setSelectedIndex(idx),
        onReplacePhoto: () => {}
      })
    ]
  });
}

he.createRoot(document.getElementById("root")).render(
  d.jsx(W.StrictMode, { children: d.jsx(App, {}) })
);
