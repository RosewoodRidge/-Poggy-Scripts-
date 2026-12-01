/* Built by tools/ui-vue from redm/poggy_screens/ui-src. Edit the source there, not this file. */
(function(ui, vue) {
  "use strict";
  const _hoisted_1$3 = { class: "ps-stepper" };
  const _hoisted_2$3 = {
    key: 0,
    class: "pg-label ps-stepper-label"
  };
  const _hoisted_3$3 = { class: "pg-switch-value pg-num" };
  const _sfc_main$4 = {
    __name: "Stepper",
    props: {
      label: { type: String, default: "" },
      shown: { type: [String, Number], default: "" }
    },
    emits: ["step"],
    setup(__props, { emit: __emit }) {
      const emit = __emit;
      function go(n, e) {
        emit("step", n * (e && e.shiftKey ? 5 : 1));
      }
      return (_ctx, _cache) => {
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$3, [
          __props.label ? (vue.openBlock(), vue.createElementBlock(
            "span",
            _hoisted_2$3,
            vue.toDisplayString(__props.label),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true),
          vue.createElementVNode(
            "div",
            {
              class: "pg-switch",
              onWheel: _cache[4] || (_cache[4] = vue.withModifiers(($event) => go($event.deltaY < 0 ? 1 : -1, $event), ["prevent", "stop"]))
            },
            [
              vue.createElementVNode(
                "button",
                {
                  type: "button",
                  class: "pg-switch-btn",
                  "aria-label": "Less",
                  onMousedown: _cache[0] || (_cache[0] = vue.withModifiers(() => {
                  }, ["prevent"])),
                  onClick: _cache[1] || (_cache[1] = ($event) => go(-1, $event))
                },
                "◀",
                32
                /* NEED_HYDRATION */
              ),
              vue.createElementVNode(
                "span",
                _hoisted_3$3,
                vue.toDisplayString(__props.shown),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "button",
                {
                  type: "button",
                  class: "pg-switch-btn",
                  "aria-label": "More",
                  onMousedown: _cache[2] || (_cache[2] = vue.withModifiers(() => {
                  }, ["prevent"])),
                  onClick: _cache[3] || (_cache[3] = ($event) => go(1, $event))
                },
                "▶",
                32
                /* NEED_HYDRATION */
              )
            ],
            32
            /* NEED_HYDRATION */
          )
        ]);
      };
    }
  };
  const _sfc_main$3 = {
    __name: "WordsBox",
    props: {
      lines: { type: Array, default: () => [] },
      fg: { type: String, default: "" },
      bg: { type: String, default: "" },
      align: { type: String, default: "centre" },
      symbols: { type: Array, default: () => [] }
    },
    emits: ["change", "line"],
    setup(__props, { expose: __expose, emit: __emit }) {
      const props = __props;
      const emit = __emit;
      const box = vue.ref(null);
      let active = [];
      const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const hex = (c) => "#" + [0, 1, 2].map((i) => Math.max(0, Math.min(255, Math.round(Number(c[i]) || 0))).toString(16).padStart(2, "0")).join("");
      function rgb(v) {
        v = String(v || "");
        let m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(v);
        if (m) return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
        m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(v);
        return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
      }
      function symbolHtml(key) {
        const y = props.symbols.find((s) => s.key === key);
        if (!y) return "";
        return '<span class="ps-sym' + (y.flourish ? " is-flourish" : "") + '" contenteditable="false" data-y="' + key + '" style="aspect-ratio:' + y.w + ";-webkit-mask-image:url(sym_" + key + ".png);mask-image:url(sym_" + key + '.png)"></span>';
      }
      function runHtml(r) {
        const inner = r.y ? symbolHtml(r.y) : esc(r.t);
        return r.c ? '<span style="color:' + hex(r.c) + '">' + inner + "</span>" : inner;
      }
      function render(lines) {
        const list = lines && lines.length ? lines : [{ size: 0, runs: [] }];
        box.value.innerHTML = list.map((l) => '<div data-size="' + (Number(l.size) || 0) + '">' + ((l.runs || []).length ? l.runs.map(runHtml).join("") : "<br>") + "</div>").join("");
        active = [];
      }
      const isBlock = (n) => n.nodeType === 1 && (n.tagName === "DIV" || n.tagName === "P");
      function colourOf(node) {
        for (let n = node.parentNode; n && n !== box.value; n = n.parentNode) {
          if (n.nodeType !== 1) continue;
          const c = n.style && n.style.color || n.tagName === "FONT" && n.getAttribute("color");
          if (c) return rgb(c);
        }
        return null;
      }
      function read() {
        const out = [];
        let cur = null;
        const start = (size) => {
          cur = { size, runs: [] };
          out.push(cur);
        };
        function walk(node, size) {
          if (node.nodeType === 3) {
            const t = node.textContent.replace(/​/g, "").replace(/ /g, " ");
            if (!t) return;
            if (!cur) start(size);
            const c = colourOf(node);
            const last = cur.runs[cur.runs.length - 1];
            if (last && String(last.c) === String(c)) last.t += t;
            else cur.runs.push({ t, c });
            return;
          }
          if (node.nodeType !== 1) return;
          if (node.hasAttribute("data-y")) {
            if (!cur) start(size);
            cur.runs.push({ y: node.getAttribute("data-y"), c: colourOf(node) });
            return;
          }
          if (node.tagName === "BR") {
            if (node.nextSibling) {
              if (!cur) start(size);
              cur = null;
              start(size);
            }
            return;
          }
          if (isBlock(node)) {
            const own = node.hasAttribute("data-size") ? Number(node.getAttribute("data-size")) || 0 : size;
            cur = null;
            if (!Array.from(node.childNodes).some(isBlock)) start(own);
            node.childNodes.forEach((child) => walk(child, own));
            cur = null;
            return;
          }
          node.childNodes.forEach((child) => walk(child, size));
        }
        box.value.childNodes.forEach((child) => walk(child, 0));
        return out;
      }
      function tell() {
        const lines = read();
        emit("change", { lines, text: lines.map((l) => l.runs.map((r) => r.y ? "*" : r.t).join("")).join("\n") });
      }
      function selectedLines() {
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount || !box.value || !box.value.contains(sel.anchorNode)) return null;
        const range = sel.getRangeAt(0);
        return Array.from(box.value.children).filter((el) => isBlock(el) && range.intersectsNode(el));
      }
      function onSelection() {
        const lines = selectedLines();
        if (!lines) return;
        active = lines;
        if (lines[0]) emit("line", Number(lines[0].getAttribute("data-size")) || 0);
      }
      function paintSelection(colour) {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || !box.value.contains(sel.anchorNode) || !box.value.contains(sel.focusNode)) return false;
        document.execCommand("styleWithCSS", false, true);
        document.execCommand("foreColor", false, colour);
        tell();
        return true;
      }
      function unpaint() {
        render(read().map((l) => ({ size: l.size, runs: l.runs.map((r) => r.y ? { y: r.y, c: null } : { t: r.t, c: null }) })));
        tell();
      }
      function setSize(n) {
        if (Array.from(box.value.childNodes).some((c) => !isBlock(c))) render(read());
        let lines = active.filter((el) => el.parentNode === box.value);
        if (!lines.length) lines = Array.from(box.value.children);
        lines.forEach((el) => el.setAttribute("data-size", String(n)));
        emit("line", n);
        tell();
      }
      function addSymbol(key) {
        const html = symbolHtml(key);
        if (!html) return;
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount || !box.value.contains(sel.anchorNode)) {
          box.value.focus();
          const range = document.createRange();
          range.selectNodeContents(box.value.lastElementChild || box.value);
          range.collapse(false);
          sel.removeAllRanges();
          sel.addRange(range);
        }
        document.execCommand("insertHTML", false, html);
        tell();
      }
      function onPaste(e) {
        e.preventDefault();
        const text = (e.clipboardData || window.clipboardData).getData("text") || "";
        document.execCommand("insertText", false, text.replace(/\r/g, ""));
      }
      vue.onMounted(() => {
        render(props.lines);
        document.execCommand("defaultParagraphSeparator", false, "div");
        document.addEventListener("selectionchange", onSelection);
      });
      vue.onBeforeUnmount(() => document.removeEventListener("selectionchange", onSelection));
      __expose({ paintSelection, unpaint, setSize, addSymbol });
      return (_ctx, _cache) => {
        return vue.openBlock(), vue.createElementBlock(
          "div",
          {
            id: "ps-words",
            ref_key: "box",
            ref: box,
            class: vue.normalizeClass(["pg-input ps-rich", "is-" + __props.align]),
            contenteditable: "true",
            spellcheck: "false",
            style: vue.normalizeStyle({ color: __props.fg, background: __props.bg }),
            onInput: tell,
            onPaste
          },
          null,
          38
          /* CLASS, STYLE, NEED_HYDRATION */
        );
      };
    }
  };
  function singleTable(bits) {
    const n = 1 << bits;
    const expand = new Uint8Array(n);
    for (let i = 0; i < n; i++) expand[i] = bits === 5 ? i << 3 | i >> 2 : i << 2 | i >> 4;
    const t = new Uint8Array(512);
    for (let v = 0; v < 256; v++) {
      let best = 1e9, ba = 0, bb = 0;
      for (let a = 0; a < n; a++) {
        for (let b = 0; b < n; b++) {
          const mix = (2 * expand[a] + expand[b]) / 3 + 0.5 | 0;
          const err = Math.abs(mix - v) * 100 + Math.abs(expand[a] - expand[b]) * 3;
          if (err < best) {
            best = err;
            ba = a;
            bb = b;
          }
        }
      }
      t[v * 2] = ba;
      t[v * 2 + 1] = bb;
    }
    return t;
  }
  const SINGLE5 = singleTable(5);
  const SINGLE6 = singleTable(6);
  const px = new Float32Array(48);
  const pal = new Float32Array(12);
  const idx = new Uint8Array(16);
  const bestIdx = new Uint8Array(16);
  function to565(r, g, b) {
    let r5 = r * 31 / 255 + 0.5 | 0, g6 = g * 63 / 255 + 0.5 | 0, b5 = b * 31 / 255 + 0.5 | 0;
    if (r5 < 0) r5 = 0;
    else if (r5 > 31) r5 = 31;
    if (g6 < 0) g6 = 0;
    else if (g6 > 63) g6 = 63;
    if (b5 < 0) b5 = 0;
    else if (b5 > 31) b5 = 31;
    return r5 << 11 | g6 << 5 | b5;
  }
  function assign(c0, c1) {
    const r0 = c0 >> 11 << 3 | c0 >> 13, g0 = (c0 >> 5 & 63) << 2 | c0 >> 9 & 3, b0 = (c0 & 31) << 3 | (c0 & 31) >> 2;
    const r1 = c1 >> 11 << 3 | c1 >> 13, g1 = (c1 >> 5 & 63) << 2 | c1 >> 9 & 3, b1 = (c1 & 31) << 3 | (c1 & 31) >> 2;
    pal[0] = r0;
    pal[1] = g0;
    pal[2] = b0;
    pal[3] = r1;
    pal[4] = g1;
    pal[5] = b1;
    pal[6] = (2 * r0 + r1) / 3;
    pal[7] = (2 * g0 + g1) / 3;
    pal[8] = (2 * b0 + b1) / 3;
    pal[9] = (r0 + 2 * r1) / 3;
    pal[10] = (g0 + 2 * g1) / 3;
    pal[11] = (b0 + 2 * b1) / 3;
    let total = 0;
    for (let i = 0; i < 16; i++) {
      const r = px[i * 3], g = px[i * 3 + 1], b = px[i * 3 + 2];
      let best = 1e12, bi = 0;
      for (let k = 0; k < 4; k++) {
        const dr = r - pal[k * 3], dg = g - pal[k * 3 + 1], db = b - pal[k * 3 + 2];
        const e = dr * dr + dg * dg + db * db;
        if (e < best) {
          best = e;
          bi = k;
        }
      }
      idx[i] = bi;
      total += best;
    }
    return total;
  }
  const W0 = [1, 0, 2 / 3, 1 / 3];
  function encodeBC1(rgba, width, height) {
    if (width % 4 || height % 4) throw new Error("BC1 needs a width and height that divide by 4");
    if (rgba.length < width * height * 4) throw new Error("Not enough pixels for " + width + "x" + height);
    const bw = width >> 2, bh = height >> 2;
    const out = new Uint8Array(bw * bh * 8);
    let o = 0;
    for (let by = 0; by < bh; by++) {
      for (let bx = 0; bx < bw; bx++, o += 8) {
        let minR = 255, minG = 255, minB = 255, maxR = 0, maxG = 0, maxB = 0;
        let sumR = 0, sumG = 0, sumB = 0;
        for (let y = 0; y < 4; y++) {
          let s = ((by * 4 + y) * width + bx * 4) * 4;
          for (let x = 0; x < 4; x++, s += 4) {
            const r = rgba[s], g = rgba[s + 1], b = rgba[s + 2];
            const p = (y * 4 + x) * 3;
            px[p] = r;
            px[p + 1] = g;
            px[p + 2] = b;
            if (r < minR) minR = r;
            if (r > maxR) maxR = r;
            if (g < minG) minG = g;
            if (g > maxG) maxG = g;
            if (b < minB) minB = b;
            if (b > maxB) maxB = b;
            sumR += r;
            sumG += g;
            sumB += b;
          }
        }
        let c0, c1, bits = 0;
        if (minR === maxR && minG === maxG && minB === maxB) {
          c0 = SINGLE5[minR * 2] << 11 | SINGLE6[minG * 2] << 5 | SINGLE5[minB * 2];
          c1 = SINGLE5[minR * 2 + 1] << 11 | SINGLE6[minG * 2 + 1] << 5 | SINGLE5[minB * 2 + 1];
          if (c0 === c1) bits = 0;
          else if (c0 > c1) bits = 2863311530;
          else {
            const t = c0;
            c0 = c1;
            c1 = t;
            bits = 4294967295;
          }
        } else {
          const mR = sumR / 16, mG = sumG / 16, mB = sumB / 16;
          let cRR = 0, cRG = 0, cRB = 0, cGG = 0, cGB = 0, cBB = 0;
          for (let i = 0; i < 48; i += 3) {
            const dr = px[i] - mR, dg = px[i + 1] - mG, db = px[i + 2] - mB;
            cRR += dr * dr;
            cRG += dr * dg;
            cRB += dr * db;
            cGG += dg * dg;
            cGB += dg * db;
            cBB += db * db;
          }
          let ax = maxR - minR, ay = maxG - minG, az = maxB - minB;
          if (ax * (cRR * ax + cRG * ay + cRB * az) + ay * (cRG * ax + cGG * ay + cGB * az) + az * (cRB * ax + cGB * ay + cBB * az) < 1e-3) {
            ax = 1;
            ay = 1;
            az = 1;
          }
          for (let it = 0; it < 6; it++) {
            const nx = cRR * ax + cRG * ay + cRB * az;
            const ny = cRG * ax + cGG * ay + cGB * az;
            const nz = cRB * ax + cGB * ay + cBB * az;
            const m = Math.max(Math.abs(nx), Math.abs(ny), Math.abs(nz));
            if (m < 1e-9) break;
            ax = nx / m;
            ay = ny / m;
            az = nz / m;
          }
          const len = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
          ax /= len;
          ay /= len;
          az /= len;
          let lo = 1e9, hi = -1e9;
          for (let i = 0; i < 48; i += 3) {
            const d = (px[i] - mR) * ax + (px[i + 1] - mG) * ay + (px[i + 2] - mB) * az;
            if (d < lo) lo = d;
            if (d > hi) hi = d;
          }
          c0 = to565(mR + ax * hi, mG + ay * hi, mB + az * hi);
          c1 = to565(mR + ax * lo, mG + ay * lo, mB + az * lo);
          let best = assign(c0, c1);
          bestIdx.set(idx);
          {
            const t0 = to565(maxR, maxG, maxB), t1 = to565(minR, minG, minB);
            if (t0 !== c0 || t1 !== c1) {
              const e = assign(t0, t1);
              if (e < best) {
                best = e;
                c0 = t0;
                c1 = t1;
                bestIdx.set(idx);
              }
            }
          }
          for (let pass = 0; pass < 3 && best > 0; pass++) {
            let a00 = 0, a01 = 0, a11 = 0;
            let r0 = 0, g0 = 0, b0 = 0, r1 = 0, g1 = 0, b1 = 0;
            for (let i = 0; i < 16; i++) {
              const w0 = W0[bestIdx[i]], w1 = 1 - w0;
              a00 += w0 * w0;
              a01 += w0 * w1;
              a11 += w1 * w1;
              const r = px[i * 3], g = px[i * 3 + 1], b = px[i * 3 + 2];
              r0 += w0 * r;
              g0 += w0 * g;
              b0 += w0 * b;
              r1 += w1 * r;
              g1 += w1 * g;
              b1 += w1 * b;
            }
            const det = a00 * a11 - a01 * a01;
            if (Math.abs(det) < 1e-6) break;
            const inv = 1 / det;
            const t0 = to565((r0 * a11 - r1 * a01) * inv, (g0 * a11 - g1 * a01) * inv, (b0 * a11 - b1 * a01) * inv);
            const t1 = to565((r1 * a00 - r0 * a01) * inv, (g1 * a00 - g0 * a01) * inv, (b1 * a00 - b0 * a01) * inv);
            if (t0 === c0 && t1 === c1) break;
            const e = assign(t0, t1);
            if (e < best) {
              best = e;
              c0 = t0;
              c1 = t1;
              bestIdx.set(idx);
            } else break;
          }
          if (c0 === c1) {
            bits = 0;
          } else {
            const swap = c0 < c1;
            if (swap) {
              const t = c0;
              c0 = c1;
              c1 = t;
            }
            bits = 0;
            for (let i = 15; i >= 0; i--) {
              let k = bestIdx[i];
              if (swap) k ^= 1;
              bits = bits << 2 | k;
            }
          }
        }
        out[o] = c0 & 255;
        out[o + 1] = c0 >> 8;
        out[o + 2] = c1 & 255;
        out[o + 3] = c1 >> 8;
        out[o + 4] = bits & 255;
        out[o + 5] = bits >>> 8 & 255;
        out[o + 6] = bits >>> 16 & 255;
        out[o + 7] = bits >>> 24 & 255;
      }
    }
    return out;
  }
  function hexToBytes(hex) {
    if (typeof hex !== "string" || hex.length % 2 || /[^0-9a-f]/i.test(hex)) throw new Error("Bad hex string");
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }
  function textureName(mould, index) {
    if (mould.textures.length === 1) return mould.textures[0].name;
    return "f" + String(index).padStart(2, "0");
  }
  function fillMould(mould, bin, textures) {
    if (!mould || !Array.isArray(mould.textures) || !mould.textures.length) throw new Error("Bad mould");
    if (bin.length !== mould.raw_size) throw new Error("Mould " + mould.name + " is " + bin.length + " bytes, expected " + mould.raw_size);
    if (!textures.length) throw new Error("Nothing to write");
    if (textures.length > mould.textures.length) throw new Error("Too many pictures for " + mould.name);
    const byName = /* @__PURE__ */ new Map();
    for (const t of mould.textures) byName.set(t.name, t);
    const raw = new Uint8Array(bin);
    for (let i = 0; i < mould.textures.length; i++) {
      const slot = byName.get(textureName(mould, i));
      if (!slot) throw new Error("Mould " + mould.name + " has no texture " + textureName(mould, i));
      const data = textures[Math.min(i, textures.length - 1)];
      if (data.length !== slot.size) throw new Error("Picture " + i + " is " + data.length + " bytes, the mould needs " + slot.size);
      if (slot.offset < 0 || slot.offset + slot.size > raw.length) throw new Error("Mould " + mould.name + " points outside itself");
      raw.set(data, slot.offset);
    }
    return raw;
  }
  function deflateStored(bytes) {
    const blocks = Math.max(1, Math.ceil(bytes.length / 65535));
    const out = new Uint8Array(bytes.length + blocks * 5);
    let o = 0;
    for (let i = 0; i < blocks; i++) {
      const start = i * 65535;
      const len = Math.min(65535, bytes.length - start);
      out[o++] = i === blocks - 1 ? 1 : 0;
      out[o++] = len & 255;
      out[o++] = len >> 8;
      out[o++] = ~len & 255;
      out[o++] = ~len >> 8 & 255;
      out.set(bytes.subarray(start, start + len), o);
      o += len;
    }
    return out;
  }
  function canCompress() {
    if (typeof CompressionStream === "undefined") return false;
    try {
      new CompressionStream("deflate-raw");
      return true;
    } catch (e) {
      return false;
    }
  }
  async function deflateRaw(bytes) {
    if (!canCompress()) return deflateStored(bytes);
    const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  async function buildDictionary(mould, bin, textures, options) {
    const header = hexToBytes(mould.header);
    if (header.length !== 16) throw new Error("Mould " + mould.name + " has a bad header");
    const raw = fillMould(mould, bin, textures);
    const packed = await deflateRaw(raw);
    const out = new Uint8Array(16 + packed.length);
    out.set(header, 0);
    out.set(packed, 16);
    return out;
  }
  const HEADS = {
    pic512: "AAAAAAAAAADwAABQAAAAAAAAAAAAAAAAAQAAAAAAAAAwAQBQAAAAAAEAAQAAAAAAIAEAUAAAAAABAAEAAAAAALAAkUABAAAAACQAAAgAAAACgAAYAAAAAAACIAEBAAFIDQABAAAAAQBAAQBQAAAAAKgAAFAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgACRQAEAAAAAAAAAAAAAAAEEAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAUAAAAAAAAAAAAAAAAPmAjAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAA",
    pic1024: "AAAAAAAAAADwAABQAAAAAAAAAAAAAAAAAQAAAAAAAAAwAQBQAAAAAAEAAQAAAAAAIAEAUAAAAAABAAEAAAAAALAAkUABAAAAAJAAAAgAAAACgAAYAAAAAAAEQAIBAAFIDQABAAAAAQBAAQBQAAAAAKgAAFAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgACRQAEAAAAAAAAAAAAAAAEEAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAUAAAAAAAAAAAAAAAAPmAjAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAA"
  };
  const MOULDS = {
    "pic512": {
      "name": "pic512",
      "header": "52534338020000005001000002000200",
      "raw_size": 131408,
      "format": "BC1_SRGB",
      "mips": 1,
      "textures": [
        {
          "name": "p",
          "w": 512,
          "h": 288,
          "offset": 336,
          "size": 73728
        }
      ]
    },
    "pic1024": {
      "name": "pic1024",
      "header": "52534338020000005001000002000500",
      "raw_size": 328016,
      "format": "BC1_SRGB",
      "mips": 1,
      "textures": [
        {
          "name": "p",
          "w": 1024,
          "h": 576,
          "offset": 336,
          "size": 294912
        }
      ]
    }
  };
  function mouldBin(name) {
    const m = MOULDS[name];
    const bin = new Uint8Array(m.raw_size);
    const head = atob(HEADS[name]);
    for (let i = 0; i < head.length; i++) bin[i] = head.charCodeAt(i);
    return bin;
  }
  const PIECE = 6e4;
  let table = null;
  function crc32(bytes) {
    if (!table) {
      table = new Uint32Array(256);
      for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
        table[i] = c >>> 0;
      }
    }
    let crc = 4294967295;
    for (let i = 0; i < bytes.length; i++) crc = table[(crc ^ bytes[i]) & 255] ^ crc >>> 8;
    return (crc ^ 4294967295) >>> 0;
  }
  function fromBase64(text) {
    const bin = atob(text);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function toBase64Pieces(bytes) {
    const pieces = [];
    const step = PIECE / 4 * 3;
    for (let at = 0; at < bytes.length; at += step) {
      let bin = "";
      const end = Math.min(bytes.length, at + step);
      for (let i = at; i < end; i += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(end, i + 8192)));
      pieces.push(btoa(bin));
    }
    return pieces;
  }
  async function openPicture(blob) {
    if (typeof createImageBitmap === "function") {
      try {
        return await createImageBitmap(blob);
      } catch (e) {
      }
    }
    const url = URL.createObjectURL(blob);
    try {
      const img = new Image();
      await new Promise((res, rej) => {
        img.onload = res;
        img.onerror = () => rej(new Error("decode"));
        img.src = url;
      });
      return img;
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 3e4);
    }
  }
  function drawWhole(ctx, source, srcW, srcH, dw, dh) {
    const c = { sx: 0, sy: 0, sw: srcW, sh: srcH };
    let sx = c.sx, sy = c.sy, sw = c.sw, sh = c.sh, src = source, k = 0;
    const scratch = [document.createElement("canvas"), document.createElement("canvas")];
    while (sw > dw * 2 && sh > dh * 2 && k < 8) {
      const nw = Math.max(dw, Math.round(sw / 2)), nh = Math.max(dh, Math.round(sh / 2));
      const tmp = scratch[k % 2];
      tmp.width = nw;
      tmp.height = nh;
      const tc = tmp.getContext("2d");
      tc.imageSmoothingEnabled = true;
      tc.imageSmoothingQuality = "high";
      tc.drawImage(src, sx, sy, sw, sh, 0, 0, nw, nh);
      src = tmp;
      sx = 0;
      sy = 0;
      sw = nw;
      sh = nh;
      k++;
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, dw, dh);
    ctx.drawImage(src, sx, sy, sw, sh, 0, 0, dw, dh);
  }
  async function fileFromPixels(quality, rgba, options) {
    const mould = MOULDS[quality];
    if (!mould) throw new Error("quality");
    const t = mould.textures[0];
    const texture = encodeBC1(rgba, t.w, t.h);
    return buildDictionary(mould, mouldBin(quality), [texture]);
  }
  async function makePicture(bytes, mime, quality) {
    const mould = MOULDS[quality];
    if (!mould) throw new Error("quality");
    const t = mould.textures[0];
    const pic = await openPicture(new Blob([bytes], { type: mime || "image/png" }));
    const w = pic.width || pic.naturalWidth, h = pic.height || pic.naturalHeight;
    if (!w || !h) throw new Error("decode");
    const canvas = document.createElement("canvas");
    canvas.width = t.w;
    canvas.height = t.h;
    const ctx = canvas.getContext("2d");
    drawWhole(ctx, pic, w, h, t.w, t.h);
    if (pic.close) pic.close();
    const rgba = ctx.getImageData(0, 0, t.w, t.h).data;
    const ar = Math.max(0.2, Math.min(5, Math.round(w / h * 1e4) / 1e4));
    const file = await fileFromPixels(quality, rgba);
    let preview = "";
    try {
      preview = canvas.toDataURL("image/jpeg", 0.8);
    } catch (e) {
    }
    return { file, size: file.length, crc: crc32(file), pieces: toBase64Pieces(file), preview, ar };
  }
  const _hoisted_1$2 = { class: "pg-stack" };
  const _hoisted_2$2 = { class: "pg-text ps-hint" };
  const _hoisted_3$2 = { class: "pg-line ps-pair" };
  const _hoisted_4$2 = { class: "pg-line ps-pair" };
  const _hoisted_5$2 = { class: "pg-field pg-grow" };
  const _hoisted_6$2 = { class: "pg-label" };
  const _hoisted_7$2 = { class: "pg-field pg-grow" };
  const _hoisted_8$2 = { class: "pg-label" };
  const _hoisted_9$2 = { class: "pg-field" };
  const _hoisted_10$2 = { class: "pg-label" };
  const _hoisted_11$2 = ["src"];
  const _hoisted_12$2 = {
    key: 2,
    class: "pg-text ps-hint"
  };
  const _hoisted_13$2 = {
    key: 3,
    class: "pg-box pg-text ps-pack-note is-bad"
  };
  const _hoisted_14$2 = {
    key: 4,
    class: "pg-box pg-text ps-pack-note"
  };
  const _hoisted_15$2 = {
    key: 5,
    class: "pg-text ps-hint"
  };
  const _hoisted_16$2 = { class: "pg-label" };
  const _hoisted_17$1 = { class: "pg-num" };
  const _hoisted_18$1 = { class: "pg-scroll ps-list" };
  const _hoisted_19$1 = ["title", "disabled", "onClick"];
  const _hoisted_20$1 = { class: "pg-actions ps-wrap" };
  const _sfc_main$2 = {
    __name: "PackMaker",
    setup(__props) {
      const open = vue.ref(false);
      const text = vue.ref({});
      const list = vue.ref([]);
      const limits = vue.reactive({ max: 40, maxMB: 8, large: true });
      const form = vue.reactive({
        url: "",
        id: "",
        title: "",
        quality: "pic512",
        background: "no",
        who: "everyone",
        jobs: "",
        characters: "",
        groups: ""
      });
      const busy = vue.ref(false);
      const stage = vue.ref("");
      const error = vue.ref("");
      const done = vue.ref("");
      const preview = vue.ref("");
      const previewShape = vue.ref("1.7778");
      const removing = vue.ref("");
      const t = (key) => text.value[key] || key;
      const qualityOptions = vue.computed(() => {
        const out = [{ value: "pic512", label: t("ui_pack_q512") }];
        if (limits.large) out.push({ value: "pic1024", label: t("ui_pack_q1024") });
        return out;
      });
      const yesNo = vue.computed(() => [{ value: "no", label: t("ui_no") }, { value: "yes", label: t("ui_yes") }]);
      const whoOptions = vue.computed(() => [{ value: "everyone", label: t("ui_pack_everyone") }, { value: "listed", label: t("ui_pack_listed") }]);
      const full = vue.computed(() => list.value.length >= limits.max);
      function setId(v) {
        form.id = String(v || "");
        const clean = form.id.toLowerCase().replace(/[\s-]+/g, "_").replace(/[^a-z0-9_]/g, "").slice(0, 16);
        if (clean !== form.id) vue.nextTick(() => {
          form.id = clean;
        });
      }
      const words = (s) => String(s || "").split(",").map((w) => w.trim()).filter(Boolean);
      function allowFromForm() {
        const jobs = words(form.jobs).map((w) => {
          const m = /^(.*?)\s*[:=]\s*(\d+)$/.exec(w);
          return m ? { job: m[1].trim(), rank: Number(m[2]) } : { job: w, rank: 0 };
        });
        return { jobs, characters: words(form.characters), groups: words(form.groups) };
      }
      function whoLine(allow) {
        if (!allow) return t("ui_pack_everyone");
        const parts2 = [];
        if (allow.jobs && allow.jobs.length) parts2.push(allow.jobs.map((j) => j.job + (j.rank ? " " + j.rank + "+" : "")).join(", "));
        if (allow.characters && allow.characters.length) parts2.push(allow.characters.join(", "));
        if (allow.groups && allow.groups.length) parts2.push(allow.groups.join(", "));
        return parts2.join(" · ") || t("ui_pack_everyone");
      }
      function rowSub(p) {
        return p.key + " · " + p.w + " x " + p.h + (p.background ? " · " + t("ui_pack_bg_short") : "") + " · " + whoLine(p.allow);
      }
      function takeState(state) {
        if (!state) return;
        list.value = Array.isArray(state.list) ? state.list : [];
        limits.max = Number(state.max) || 40;
        limits.maxMB = Number(state.maxMB) || 8;
        limits.large = state.large !== false;
        if (!limits.large) form.quality = "pic512";
      }
      let parts = null;
      let watchdog = null;
      function alive() {
        clearTimeout(watchdog);
        if (busy.value) watchdog = setTimeout(() => stop2(t("ui_pack_timeout"), true), 15e4);
      }
      function stop2(why, tellServer) {
        clearTimeout(watchdog);
        busy.value = false;
        stage.value = "";
        parts = null;
        if (why) error.value = why;
        if (tellServer) ui.post("pack_cancel");
      }
      function make() {
        if (busy.value) return;
        error.value = "";
        done.value = "";
        preview.value = "";
        if (!form.url.trim() || !form.id) {
          error.value = t("ui_pack_need_link");
          return;
        }
        busy.value = true;
        stage.value = "fetch";
        parts = null;
        alive();
        ui.post("pack_fetch", {
          url: form.url.trim(),
          id: form.id,
          title: form.title.trim(),
          quality: form.quality,
          background: form.background === "yes",
          restricted: form.who === "listed",
          allow: allowFromForm()
        });
      }
      async function convert(got) {
        try {
          const chunks = got.pieces.map(fromBase64);
          let size = 0;
          for (const c of chunks) size += c.length;
          if (size !== got.info.size) throw new Error("size");
          const bytes = new Uint8Array(size);
          let at = 0;
          for (const c of chunks) {
            bytes.set(c, at);
            at += c.length;
          }
          const made = await makePicture(bytes, got.info.mime, got.info.quality);
          if (!busy.value) return;
          preview.value = made.preview;
          previewShape.value = String(made.ar);
          stage.value = "send";
          alive();
          for (let i = 0; i < made.pieces.length; i++) {
            await ui.post("pack_file", {
              job: got.job,
              index: i + 1,
              total: made.pieces.length,
              text: made.pieces[i],
              ar: made.ar,
              size: made.size,
              crc: made.crc
            });
          }
        } catch (e) {
          stop2(t("ui_pack_cannot_open"), true);
        }
      }
      function remove(p) {
        if (busy.value) return;
        if (removing.value !== p.id) {
          removing.value = p.id;
          return;
        }
        removing.value = "";
        error.value = "";
        done.value = "";
        preview.value = "";
        busy.value = true;
        stage.value = "reload";
        alive();
        ui.post("pack_remove", { id: p.id });
      }
      function close() {
        stop2("", false);
        open.value = false;
        ui.post("pack_close");
      }
      ui.onMessage({
        pack_open(msg) {
          text.value = msg.text || {};
          takeState(msg.state);
          error.value = "";
          done.value = "";
          preview.value = "";
          removing.value = "";
          busy.value = false;
          stage.value = "";
          open.value = true;
        },
        pack_state(msg) {
          takeState(msg.state);
          stop2("", false);
        },
        pack_close() {
          stop2("", false);
          open.value = false;
        },
        pack_data(msg) {
          if (!busy.value) return;
          if (!parts || parts.job !== msg.job) parts = { job: msg.job, total: Number(msg.total) || 0, got: 0, pieces: [], info: null };
          const i = Number(msg.index) || 0;
          if (i < 1 || i > parts.total || typeof msg.text !== "string" || parts.pieces[i - 1] !== void 0) return;
          parts.pieces[i - 1] = msg.text;
          parts.got += 1;
          if (msg.info) parts.info = msg.info;
          alive();
          if (parts.got === parts.total && parts.info) {
            const got = parts;
            parts = null;
            stage.value = "convert";
            convert(got);
          }
        },
        pack_status(msg) {
          if (busy.value) {
            stage.value = String(msg.stage || "");
            alive();
          }
        },
        pack_error(msg) {
          stop2(String(msg.words || ""), false);
        },
        pack_done(msg) {
          takeState(msg.state);
          stop2("", false);
          done.value = String(msg.words || "");
          form.url = "";
          form.id = "";
          form.title = "";
        }
      });
      ui.onKey("Escape", () => {
        if (open.value) close();
      });
      return (_ctx, _cache) => {
        const _component_PgInput = vue.resolveComponent("PgInput");
        const _component_PgSwitcher = vue.resolveComponent("PgSwitcher");
        const _component_PgButton = vue.resolveComponent("PgButton");
        const _component_PgRow = vue.resolveComponent("PgRow");
        const _component_PgEmpty = vue.resolveComponent("PgEmpty");
        const _component_PgWindow = vue.resolveComponent("PgWindow");
        return open.value ? (vue.openBlock(), vue.createBlock(_component_PgWindow, {
          key: 0,
          class: "ps-panel",
          title: t("ui_pack_title"),
          width: "430px",
          onClose: close
        }, {
          default: vue.withCtx(() => [
            vue.createElementVNode("div", _hoisted_1$2, [
              vue.createElementVNode(
                "div",
                _hoisted_2$2,
                vue.toDisplayString(t("ui_pack_intro")) + " " + vue.toDisplayString(t("ui_pack_max_size")) + " " + vue.toDisplayString(limits.maxMB) + " MB.",
                1
                /* TEXT */
              ),
              vue.createVNode(_component_PgInput, {
                id: "ps-pack-url",
                modelValue: form.url,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.url = $event),
                label: t("ui_pack_link"),
                placeholder: "https://",
                disabled: busy.value
              }, null, 8, ["modelValue", "label", "disabled"]),
              vue.createElementVNode("div", _hoisted_3$2, [
                vue.createVNode(_component_PgInput, {
                  id: "ps-pack-id",
                  class: "pg-grow",
                  "model-value": form.id,
                  "onUpdate:modelValue": setId,
                  label: t("ui_pack_id"),
                  placeholder: "poster_1",
                  disabled: busy.value
                }, null, 8, ["model-value", "label", "disabled"]),
                vue.createVNode(_component_PgInput, {
                  id: "ps-pack-name",
                  class: "pg-grow",
                  modelValue: form.title,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.title = $event),
                  label: t("ui_pack_name"),
                  disabled: busy.value
                }, null, 8, ["modelValue", "label", "disabled"])
              ]),
              vue.createElementVNode("div", _hoisted_4$2, [
                vue.createElementVNode("div", _hoisted_5$2, [
                  vue.createElementVNode(
                    "span",
                    _hoisted_6$2,
                    vue.toDisplayString(t("ui_pack_quality")),
                    1
                    /* TEXT */
                  ),
                  vue.createVNode(_component_PgSwitcher, {
                    id: "ps-pack-quality",
                    modelValue: form.quality,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.quality = $event),
                    options: qualityOptions.value
                  }, null, 8, ["modelValue", "options"])
                ]),
                vue.createElementVNode("div", _hoisted_7$2, [
                  vue.createElementVNode(
                    "span",
                    _hoisted_8$2,
                    vue.toDisplayString(t("ui_pack_background")),
                    1
                    /* TEXT */
                  ),
                  vue.createVNode(_component_PgSwitcher, {
                    id: "ps-pack-background",
                    modelValue: form.background,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.background = $event),
                    options: yesNo.value
                  }, null, 8, ["modelValue", "options"])
                ])
              ]),
              vue.createElementVNode("div", _hoisted_9$2, [
                vue.createElementVNode(
                  "span",
                  _hoisted_10$2,
                  vue.toDisplayString(t("ui_pack_who")),
                  1
                  /* TEXT */
                ),
                vue.createVNode(_component_PgSwitcher, {
                  id: "ps-pack-who",
                  modelValue: form.who,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.who = $event),
                  options: whoOptions.value
                }, null, 8, ["modelValue", "options"])
              ]),
              form.who === "listed" ? (vue.openBlock(), vue.createElementBlock(
                vue.Fragment,
                { key: 0 },
                [
                  vue.createVNode(_component_PgInput, {
                    id: "ps-pack-jobs",
                    modelValue: form.jobs,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.jobs = $event),
                    label: t("ui_pack_jobs"),
                    placeholder: "sheriff:2, doctor",
                    disabled: busy.value
                  }, null, 8, ["modelValue", "label", "disabled"]),
                  vue.createVNode(_component_PgInput, {
                    id: "ps-pack-characters",
                    modelValue: form.characters,
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.characters = $event),
                    label: t("ui_pack_characters"),
                    placeholder: "John Marston, 57",
                    disabled: busy.value
                  }, null, 8, ["modelValue", "label", "disabled"]),
                  vue.createVNode(_component_PgInput, {
                    id: "ps-pack-groups",
                    modelValue: form.groups,
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => form.groups = $event),
                    label: t("ui_pack_groups"),
                    placeholder: "admin",
                    disabled: busy.value
                  }, null, 8, ["modelValue", "label", "disabled"])
                ],
                64
                /* STABLE_FRAGMENT */
              )) : vue.createCommentVNode("v-if", true),
              preview.value ? (vue.openBlock(), vue.createElementBlock("img", {
                key: 1,
                class: "ps-pack-preview",
                src: preview.value,
                style: vue.normalizeStyle({ aspectRatio: previewShape.value }),
                alt: ""
              }, null, 12, _hoisted_11$2)) : vue.createCommentVNode("v-if", true),
              busy.value ? (vue.openBlock(), vue.createElementBlock(
                "div",
                _hoisted_12$2,
                vue.toDisplayString(t("ui_pack_stage_" + stage.value)),
                1
                /* TEXT */
              )) : vue.createCommentVNode("v-if", true),
              error.value ? (vue.openBlock(), vue.createElementBlock(
                "div",
                _hoisted_13$2,
                vue.toDisplayString(error.value),
                1
                /* TEXT */
              )) : vue.createCommentVNode("v-if", true),
              done.value ? (vue.openBlock(), vue.createElementBlock(
                "div",
                _hoisted_14$2,
                vue.toDisplayString(done.value),
                1
                /* TEXT */
              )) : vue.createCommentVNode("v-if", true),
              full.value && !busy.value ? (vue.openBlock(), vue.createElementBlock(
                "div",
                _hoisted_15$2,
                vue.toDisplayString(t("ui_pack_full")),
                1
                /* TEXT */
              )) : vue.createCommentVNode("v-if", true),
              _cache[8] || (_cache[8] = vue.createElementVNode(
                "div",
                { class: "pg-rule" },
                null,
                -1
                /* HOISTED */
              )),
              vue.createElementVNode("span", _hoisted_16$2, [
                vue.createTextVNode(
                  vue.toDisplayString(t("ui_pack_made")) + " ",
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "span",
                  _hoisted_17$1,
                  vue.toDisplayString(list.value.length) + " / " + vue.toDisplayString(limits.max),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("div", _hoisted_18$1, [
                (vue.openBlock(true), vue.createElementBlock(
                  vue.Fragment,
                  null,
                  vue.renderList(list.value, (p) => {
                    return vue.openBlock(), vue.createBlock(_component_PgRow, {
                      key: p.id,
                      title: p.title,
                      sub: rowSub(p)
                    }, {
                      actions: vue.withCtx(() => [
                        removing.value === p.id ? (vue.openBlock(), vue.createBlock(_component_PgButton, {
                          key: 0,
                          variant: "danger",
                          disabled: busy.value,
                          onClick: vue.withModifiers(($event) => remove(p), ["stop"])
                        }, {
                          default: vue.withCtx(() => [
                            vue.createTextVNode(
                              vue.toDisplayString(t("ui_remove_sure")),
                              1
                              /* TEXT */
                            )
                          ]),
                          _: 2
                          /* DYNAMIC */
                        }, 1032, ["disabled", "onClick"])) : (vue.openBlock(), vue.createElementBlock("button", {
                          key: 1,
                          type: "button",
                          class: "pg-switch-btn ps-mini",
                          title: t("ui_remove"),
                          disabled: busy.value,
                          onClick: vue.withModifiers(($event) => remove(p), ["stop"])
                        }, "×", 8, _hoisted_19$1))
                      ]),
                      _: 2
                      /* DYNAMIC */
                    }, 1032, ["title", "sub"]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                )),
                !list.value.length ? (vue.openBlock(), vue.createBlock(_component_PgEmpty, { key: 0 }, {
                  default: vue.withCtx(() => [
                    vue.createTextVNode(
                      vue.toDisplayString(t("ui_pack_none")),
                      1
                      /* TEXT */
                    )
                  ]),
                  _: 1
                  /* STABLE */
                })) : vue.createCommentVNode("v-if", true)
              ]),
              vue.createElementVNode("div", _hoisted_20$1, [
                vue.createVNode(_component_PgButton, {
                  id: "ps-pack-close",
                  onClick: close
                }, {
                  default: vue.withCtx(() => [
                    vue.createTextVNode(
                      vue.toDisplayString(t("ui_pack_close")),
                      1
                      /* TEXT */
                    )
                  ]),
                  _: 1
                  /* STABLE */
                }),
                vue.createVNode(_component_PgButton, {
                  id: "ps-pack-make",
                  variant: "primary",
                  disabled: full.value,
                  busy: busy.value,
                  "busy-text": t("ui_pack_working"),
                  onClick: make
                }, {
                  default: vue.withCtx(() => [
                    vue.createTextVNode(
                      vue.toDisplayString(t("ui_pack_make")),
                      1
                      /* TEXT */
                    )
                  ]),
                  _: 1
                  /* STABLE */
                }, 8, ["disabled", "busy", "busy-text"])
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["title"])) : vue.createCommentVNode("v-if", true);
      };
    }
  };
  const _hoisted_1$1 = { class: "pg-stack" };
  const _hoisted_2$1 = { class: "pg-line ps-wrap" };
  const _hoisted_3$1 = {
    key: 0,
    class: "pg-text ps-hint"
  };
  const _hoisted_4$1 = { class: "pg-label" };
  const _hoisted_5$1 = { class: "pg-scroll ps-list" };
  const _hoisted_6$1 = { class: "pg-label" };
  const _hoisted_7$1 = { class: "pg-scroll ps-list" };
  const _hoisted_8$1 = { class: "pg-scroll ps-media" };
  const _hoisted_9$1 = {
    key: 1,
    class: "pg-text ps-hint"
  };
  const _hoisted_10$1 = { class: "pg-label" };
  const _hoisted_11$1 = { class: "pg-text" };
  const _hoisted_12$1 = { class: "pg-num" };
  const _hoisted_13$1 = { class: "pg-num" };
  const _hoisted_14$1 = { class: "pg-label" };
  const _hoisted_15$1 = { class: "pg-text ps-hint" };
  const _hoisted_16$1 = { class: "pg-actions" };
  const _sfc_main$1 = {
    __name: "Home",
    setup(__props) {
      const open = vue.ref(false);
      const text = vue.ref({});
      const tab = vue.ref("screens");
      const filter = vue.ref("all");
      const removing = vue.ref(null);
      const s = vue.ref({
        here: false,
        mine: [],
        others: [],
        media: [],
        volume: 100,
        soundOn: true,
        total: 0,
        drawn: 0,
        limit: 0,
        command: "screen",
        rights: {}
      });
      const t = (key) => text.value[key] || key;
      const tabs = vue.computed(() => [
        { value: "screens", label: t("ui_home_tab_screens") },
        { value: "media", label: t("ui_home_tab_media") },
        { value: "me", label: t("ui_home_tab_me") }
      ]);
      const filters = vue.computed(() => [
        { value: "all", label: t("ui_home_all") },
        { value: "picture", label: t("ui_home_pictures") },
        { value: "video", label: t("ui_home_videos") }
      ]);
      const media = vue.computed(() => (s.value.media || []).filter((m) => filter.value === "all" || m.type === filter.value));
      const full = vue.computed(() => s.value.limit > 0 && s.value.mine.length >= s.value.limit);
      const mineLabel = vue.computed(() => t("ui_home_mine") + (s.value.limit > 0 ? " (" + s.value.mine.length + " " + t("ui_home_of") + " " + s.value.limit + ")" : ""));
      function rowSub(r) {
        const where = r.here ? t("ui_home_here") : r.dist + " " + t("ui_home_away");
        return where + " · " + r.slides + " " + t(r.slides === 1 ? "ui_home_slide" : "ui_home_slides") + " · " + t("ui_size_" + r.size);
      }
      function mediaSub(m) {
        return m.key + " · " + (m.type === "video" ? t("ui_slide_video") : t("ui_slide_picture")) + (m.seconds ? " · " + m.seconds + " s" : "") + (m.sound ? " · " + t("ui_with_sound") : "") + (m.background ? " · " + t("ui_pack_bg_short") : "");
      }
      function close() {
        if (!open.value) return;
        open.value = false;
        ui.post("home_close");
      }
      function act(name, data) {
        removing.value = null;
        ui.post(name, data);
      }
      function remove(r) {
        if (removing.value !== r.id) {
          removing.value = r.id;
          return;
        }
        removing.value = null;
        ui.post("home_remove", { id: r.id });
      }
      async function stepVolume(n) {
        const v = Math.max(0, Math.min(100, (Number(s.value.volume) || 0) + n * 5));
        s.value.volume = v;
        const r = await ui.post("home_volume", { pct: v });
        if (r && typeof r.volume === "number") s.value.volume = r.volume;
      }
      ui.onMessage({
        home_open(msg) {
          text.value = msg.text || {};
          if (msg.state) s.value = msg.state;
          tab.value = "screens";
          removing.value = null;
          open.value = true;
        },
        home_state(msg) {
          if (!open.value || !msg.state) return;
          const vol = s.value.volume;
          s.value = msg.state;
          s.value.volume = vol;
        },
        home_close() {
          open.value = false;
        }
      });
      ui.onKey("Escape", () => {
        if (open.value) close();
      });
      return (_ctx, _cache) => {
        const _component_PgTabs = vue.resolveComponent("PgTabs");
        const _component_PgButton = vue.resolveComponent("PgButton");
        const _component_PgRow = vue.resolveComponent("PgRow");
        const _component_PgEmpty = vue.resolveComponent("PgEmpty");
        const _component_PgSwitcher = vue.resolveComponent("PgSwitcher");
        const _component_PgWindow = vue.resolveComponent("PgWindow");
        return open.value ? (vue.openBlock(), vue.createBlock(_component_PgWindow, {
          key: 0,
          class: "ps-panel ps-home",
          title: t("ui_home_title"),
          width: "480px",
          onClose: close
        }, {
          default: vue.withCtx(() => [
            vue.createElementVNode("div", _hoisted_1$1, [
              vue.createVNode(_component_PgTabs, {
                modelValue: tab.value,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => tab.value = $event),
                tabs: tabs.value
              }, null, 8, ["modelValue", "tabs"]),
              vue.createCommentVNode(" ── Screens ─────────────────────────────────────────────── "),
              tab.value === "screens" ? (vue.openBlock(), vue.createElementBlock(
                vue.Fragment,
                { key: 0 },
                [
                  vue.createElementVNode("div", _hoisted_2$1, [
                    s.value.here ? (vue.openBlock(), vue.createBlock(_component_PgButton, {
                      key: 0,
                      id: "ps-home-edit-here",
                      variant: "primary",
                      onClick: _cache[1] || (_cache[1] = ($event) => act("home_edit", { id: s.value.here }))
                    }, {
                      default: vue.withCtx(() => [
                        vue.createTextVNode(
                          vue.toDisplayString(t("ui_home_edit_here")),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    })) : vue.createCommentVNode("v-if", true),
                    s.value.rights.place ? (vue.openBlock(), vue.createBlock(_component_PgButton, {
                      key: 1,
                      id: "ps-home-new",
                      variant: s.value.here ? "" : "primary",
                      disabled: full.value,
                      onClick: _cache[2] || (_cache[2] = ($event) => act("home_new"))
                    }, {
                      default: vue.withCtx(() => [
                        vue.createTextVNode(
                          vue.toDisplayString(t("ui_home_new")),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }, 8, ["variant", "disabled"])) : vue.createCommentVNode("v-if", true)
                  ]),
                  !s.value.rights.place ? (vue.openBlock(), vue.createElementBlock(
                    "div",
                    _hoisted_3$1,
                    vue.toDisplayString(t("ui_home_cannot_place")),
                    1
                    /* TEXT */
                  )) : vue.createCommentVNode("v-if", true),
                  vue.createElementVNode(
                    "span",
                    _hoisted_4$1,
                    vue.toDisplayString(mineLabel.value),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("div", _hoisted_5$1, [
                    (vue.openBlock(true), vue.createElementBlock(
                      vue.Fragment,
                      null,
                      vue.renderList(s.value.mine, (r) => {
                        return vue.openBlock(), vue.createBlock(_component_PgRow, {
                          key: r.id,
                          title: r.title,
                          sub: rowSub(r),
                          current: r.here
                        }, {
                          actions: vue.withCtx(() => [
                            r.near ? (vue.openBlock(), vue.createBlock(_component_PgButton, {
                              key: 0,
                              variant: "quiet",
                              onClick: ($event) => act("home_edit", { id: r.id })
                            }, {
                              default: vue.withCtx(() => [
                                vue.createTextVNode(
                                  vue.toDisplayString(t("ui_home_edit")),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 2
                              /* DYNAMIC */
                            }, 1032, ["onClick"])) : (vue.openBlock(), vue.createBlock(_component_PgButton, {
                              key: 1,
                              variant: "quiet",
                              onClick: ($event) => act("home_route", { id: r.id })
                            }, {
                              default: vue.withCtx(() => [
                                vue.createTextVNode(
                                  vue.toDisplayString(t("ui_home_route")),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 2
                              /* DYNAMIC */
                            }, 1032, ["onClick"])),
                            !r.near ? (vue.openBlock(), vue.createBlock(_component_PgButton, {
                              key: 2,
                              variant: "quiet",
                              onClick: ($event) => act("home_bring", { id: r.id })
                            }, {
                              default: vue.withCtx(() => [
                                vue.createTextVNode(
                                  vue.toDisplayString(t("ui_home_bring")),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 2
                              /* DYNAMIC */
                            }, 1032, ["onClick"])) : vue.createCommentVNode("v-if", true),
                            vue.createVNode(_component_PgButton, {
                              variant: "quiet danger",
                              onClick: ($event) => remove(r)
                            }, {
                              default: vue.withCtx(() => [
                                vue.createTextVNode(
                                  vue.toDisplayString(removing.value === r.id ? t("ui_remove_sure") : t("ui_remove")),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 2
                              /* DYNAMIC */
                            }, 1032, ["onClick"])
                          ]),
                          _: 2
                          /* DYNAMIC */
                        }, 1032, ["title", "sub", "current"]);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    )),
                    !s.value.mine.length ? (vue.openBlock(), vue.createBlock(_component_PgEmpty, { key: 0 }, {
                      default: vue.withCtx(() => [
                        vue.createTextVNode(
                          vue.toDisplayString(t("ui_home_none_mine")),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    })) : vue.createCommentVNode("v-if", true)
                  ]),
                  s.value.others.length ? (vue.openBlock(), vue.createElementBlock(
                    vue.Fragment,
                    { key: 1 },
                    [
                      vue.createElementVNode(
                        "span",
                        _hoisted_6$1,
                        vue.toDisplayString(t("ui_home_others")),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode("div", _hoisted_7$1, [
                        (vue.openBlock(true), vue.createElementBlock(
                          vue.Fragment,
                          null,
                          vue.renderList(s.value.others, (r) => {
                            return vue.openBlock(), vue.createBlock(_component_PgRow, {
                              key: r.id,
                              title: r.title,
                              sub: rowSub(r),
                              current: r.here
                            }, {
                              actions: vue.withCtx(() => [
                                r.near ? (vue.openBlock(), vue.createBlock(_component_PgButton, {
                                  key: 0,
                                  variant: "quiet",
                                  onClick: ($event) => act("home_edit", { id: r.id })
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createTextVNode(
                                      vue.toDisplayString(t("ui_home_edit")),
                                      1
                                      /* TEXT */
                                    )
                                  ]),
                                  _: 2
                                  /* DYNAMIC */
                                }, 1032, ["onClick"])) : (vue.openBlock(), vue.createBlock(_component_PgButton, {
                                  key: 1,
                                  variant: "quiet",
                                  onClick: ($event) => act("home_route", { id: r.id })
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createTextVNode(
                                      vue.toDisplayString(t("ui_home_route")),
                                      1
                                      /* TEXT */
                                    )
                                  ]),
                                  _: 2
                                  /* DYNAMIC */
                                }, 1032, ["onClick"])),
                                vue.createVNode(_component_PgButton, {
                                  variant: "quiet danger",
                                  onClick: ($event) => remove(r)
                                }, {
                                  default: vue.withCtx(() => [
                                    vue.createTextVNode(
                                      vue.toDisplayString(removing.value === r.id ? t("ui_remove_sure") : t("ui_remove")),
                                      1
                                      /* TEXT */
                                    )
                                  ]),
                                  _: 2
                                  /* DYNAMIC */
                                }, 1032, ["onClick"])
                              ]),
                              _: 2
                              /* DYNAMIC */
                            }, 1032, ["title", "sub", "current"]);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : vue.createCommentVNode("v-if", true)
                ],
                64
                /* STABLE_FRAGMENT */
              )) : tab.value === "media" ? (vue.openBlock(), vue.createElementBlock(
                vue.Fragment,
                { key: 1 },
                [
                  vue.createCommentVNode(" ── Media ───────────────────────────────────────────────── "),
                  vue.createVNode(_component_PgSwitcher, {
                    id: "ps-home-filter",
                    modelValue: filter.value,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => filter.value = $event),
                    options: filters.value
                  }, null, 8, ["modelValue", "options"]),
                  vue.createElementVNode("div", _hoisted_8$1, [
                    (vue.openBlock(true), vue.createElementBlock(
                      vue.Fragment,
                      null,
                      vue.renderList(media.value, (m) => {
                        return vue.openBlock(), vue.createBlock(_component_PgRow, {
                          key: m.key,
                          title: m.title,
                          sub: mediaSub(m)
                        }, vue.createSlots({
                          _: 2
                          /* DYNAMIC */
                        }, [
                          s.value.rights.place && !full.value ? {
                            name: "actions",
                            fn: vue.withCtx(() => [
                              vue.createVNode(_component_PgButton, {
                                variant: "quiet",
                                onClick: ($event) => act("home_new", { media: m.key })
                              }, {
                                default: vue.withCtx(() => [
                                  vue.createTextVNode(
                                    vue.toDisplayString(t("ui_home_put_on")),
                                    1
                                    /* TEXT */
                                  )
                                ]),
                                _: 2
                                /* DYNAMIC */
                              }, 1032, ["onClick"])
                            ]),
                            key: "0"
                          } : void 0
                        ]), 1032, ["title", "sub"]);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    )),
                    !media.value.length ? (vue.openBlock(), vue.createBlock(_component_PgEmpty, { key: 0 }, {
                      default: vue.withCtx(() => [
                        vue.createTextVNode(
                          vue.toDisplayString(t("ui_no_media")),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    })) : vue.createCommentVNode("v-if", true)
                  ])
                ],
                64
                /* STABLE_FRAGMENT */
              )) : (vue.openBlock(), vue.createElementBlock(
                vue.Fragment,
                { key: 2 },
                [
                  vue.createCommentVNode(" ── Settings ────────────────────────────────────────────── "),
                  s.value.soundOn ? (vue.openBlock(), vue.createBlock(_sfc_main$4, {
                    key: 0,
                    id: "ps-home-volume",
                    label: t("ui_home_volume"),
                    shown: s.value.volume + "%",
                    onStep: stepVolume
                  }, null, 8, ["label", "shown"])) : (vue.openBlock(), vue.createElementBlock(
                    "div",
                    _hoisted_9$1,
                    vue.toDisplayString(t("ui_home_sound_off")),
                    1
                    /* TEXT */
                  )),
                  _cache[6] || (_cache[6] = vue.createElementVNode(
                    "div",
                    { class: "pg-rule" },
                    null,
                    -1
                    /* HOISTED */
                  )),
                  vue.createElementVNode(
                    "span",
                    _hoisted_10$1,
                    vue.toDisplayString(t("ui_home_counts")),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("div", _hoisted_11$1, [
                    vue.createElementVNode(
                      "span",
                      _hoisted_12$1,
                      vue.toDisplayString(s.value.total),
                      1
                      /* TEXT */
                    ),
                    vue.createTextVNode(
                      " " + vue.toDisplayString(t("ui_home_total")) + " · ",
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode(
                      "span",
                      _hoisted_13$1,
                      vue.toDisplayString(s.value.drawn),
                      1
                      /* TEXT */
                    ),
                    vue.createTextVNode(
                      " " + vue.toDisplayString(t("ui_home_drawn")),
                      1
                      /* TEXT */
                    )
                  ]),
                  s.value.rights.packs ? (vue.openBlock(), vue.createElementBlock(
                    vue.Fragment,
                    { key: 2 },
                    [
                      _cache[5] || (_cache[5] = vue.createElementVNode(
                        "div",
                        { class: "pg-rule" },
                        null,
                        -1
                        /* HOISTED */
                      )),
                      vue.createElementVNode(
                        "span",
                        _hoisted_14$1,
                        vue.toDisplayString(t("ui_home_staff")),
                        1
                        /* TEXT */
                      ),
                      vue.createVNode(_component_PgButton, {
                        id: "ps-home-pack",
                        onClick: _cache[4] || (_cache[4] = ($event) => act("home_pack"))
                      }, {
                        default: vue.withCtx(() => [
                          vue.createTextVNode(
                            vue.toDisplayString(t("ui_home_pack")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : vue.createCommentVNode("v-if", true),
                  _cache[7] || (_cache[7] = vue.createElementVNode(
                    "div",
                    { class: "pg-rule" },
                    null,
                    -1
                    /* HOISTED */
                  )),
                  vue.createElementVNode(
                    "div",
                    _hoisted_15$1,
                    vue.toDisplayString(t("ui_home_commands")) + " /" + vue.toDisplayString(s.value.command) + " help",
                    1
                    /* TEXT */
                  )
                ],
                64
                /* STABLE_FRAGMENT */
              )),
              vue.createElementVNode("div", _hoisted_16$1, [
                vue.createVNode(_component_PgButton, {
                  id: "ps-home-close",
                  onClick: close
                }, {
                  default: vue.withCtx(() => [
                    vue.createTextVNode(
                      vue.toDisplayString(t("ui_close")),
                      1
                      /* TEXT */
                    )
                  ]),
                  _: 1
                  /* STABLE */
                })
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["title"])) : vue.createCommentVNode("v-if", true);
      };
    }
  };
  const players = /* @__PURE__ */ new Map();
  const DRIFT = 0.35;
  function stop(key) {
    const p = players.get(key);
    if (!p) return;
    try {
      p.audio.pause();
      p.audio.removeAttribute("src");
      p.audio.load();
    } catch (e) {
    }
    players.delete(key);
  }
  function playList(list) {
    const wanted = /* @__PURE__ */ new Set();
    for (const item of Array.isArray(list) ? list : []) {
      if (!item || !item.url) continue;
      const key = String(item.key);
      wanted.add(key);
      let p = players.get(key);
      if (p && p.url !== item.url) {
        stop(key);
        p = null;
      }
      if (!p) {
        const audio2 = new Audio();
        audio2.preload = "auto";
        audio2.src = item.url;
        p = { audio: audio2, url: item.url, failed: false };
        audio2.addEventListener("error", () => {
          p.failed = true;
        });
        players.set(key, p);
      }
      if (p.failed) continue;
      const audio = p.audio;
      audio.volume = Math.min(1, Math.max(0, Number(item.volume) || 0));
      const at = Math.max(0, Number(item.at) || 0);
      const ready = audio.readyState >= 1;
      if (ready && Math.abs(audio.currentTime - at) > DRIFT) {
        if (isFinite(audio.duration) && at >= audio.duration) {
          audio.pause();
          continue;
        }
        try {
          audio.currentTime = at;
        } catch (e) {
        }
      }
      if (audio.paused) {
        const started = audio.play();
        if (started && started.catch) started.catch(() => {
        });
      }
    }
    for (const key of Array.from(players.keys())) {
      if (!wanted.has(key)) stop(key);
    }
  }
  const _hoisted_1 = { class: "ps-dock" };
  const _hoisted_2 = { class: "pg-stack" };
  const _hoisted_3 = { class: "pg-line ps-wrap" };
  const _hoisted_4 = {
    key: 0,
    class: "pg-box pg-scroll ps-media"
  };
  const _hoisted_5 = {
    key: 1,
    class: "pg-scroll ps-list"
  };
  const _hoisted_6 = ["title", "onClick"];
  const _hoisted_7 = ["title", "onClick"];
  const _hoisted_8 = ["title", "onClick"];
  const _hoisted_9 = {
    key: 2,
    class: "pg-box pg-stack ps-edit"
  };
  const _hoisted_10 = { class: "pg-field" };
  const _hoisted_11 = { class: "pg-label" };
  const _hoisted_12 = { class: "pg-text ps-hint" };
  const _hoisted_13 = { class: "pg-text ps-hint" };
  const _hoisted_14 = {
    id: "ps-symbols",
    class: "ps-symbols"
  };
  const _hoisted_15 = ["title", "onClick"];
  const _hoisted_16 = { class: "pg-line ps-pair" };
  const _hoisted_17 = { class: "pg-field pg-grow" };
  const _hoisted_18 = { class: "pg-label" };
  const _hoisted_19 = { class: "pg-field pg-grow" };
  const _hoisted_20 = { class: "pg-label" };
  const _hoisted_21 = { class: "pg-field" };
  const _hoisted_22 = { class: "pg-label" };
  const _hoisted_23 = { class: "ps-swatches" };
  const _hoisted_24 = ["title", "onMousedown"];
  const _hoisted_25 = { class: "pg-field" };
  const _hoisted_26 = { class: "pg-label" };
  const _hoisted_27 = { class: "ps-swatches" };
  const _hoisted_28 = ["title", "onMousedown"];
  const _hoisted_29 = { class: "pg-line" };
  const _hoisted_30 = { class: "pg-label pg-grow" };
  const _hoisted_31 = { class: "pg-line ps-pair" };
  const _hoisted_32 = { class: "pg-field pg-grow" };
  const _hoisted_33 = { class: "pg-label" };
  const _hoisted_34 = { class: "pg-field pg-grow" };
  const _hoisted_35 = { class: "pg-label" };
  const _hoisted_36 = {
    key: 1,
    class: "pg-field"
  };
  const _hoisted_37 = { class: "pg-label" };
  const _hoisted_38 = { class: "pg-line ps-pair" };
  const _hoisted_39 = {
    key: 0,
    class: "pg-field pg-grow"
  };
  const _hoisted_40 = { class: "pg-label" };
  const _hoisted_41 = { class: "pg-field pg-grow" };
  const _hoisted_42 = { class: "pg-label" };
  const _hoisted_43 = {
    key: 0,
    class: "pg-field"
  };
  const _hoisted_44 = { class: "pg-label" };
  const _hoisted_45 = {
    key: 1,
    class: "pg-field"
  };
  const _hoisted_46 = { class: "pg-label" };
  const _hoisted_47 = { class: "pg-line ps-pair" };
  const _hoisted_48 = { class: "pg-field pg-grow" };
  const _hoisted_49 = { class: "pg-label" };
  const _hoisted_50 = { class: "pg-label" };
  const _hoisted_51 = { class: "pg-line ps-pair" };
  const _hoisted_52 = { class: "pg-line ps-pair" };
  const _hoisted_53 = { class: "pg-text ps-hint" };
  const _hoisted_54 = { class: "pg-text ps-hint" };
  const _hoisted_55 = { class: "pg-scroll ps-list" };
  const _hoisted_56 = ["title", "onClick"];
  const _hoisted_57 = { class: "pg-box pg-stack ps-edit" };
  const _hoisted_58 = { class: "pg-field" };
  const _hoisted_59 = { class: "pg-label" };
  const _hoisted_60 = { class: "pg-field" };
  const _hoisted_61 = { class: "pg-label" };
  const _hoisted_62 = { class: "pg-actions ps-wrap" };
  const _sfc_main = {
    __name: "App",
    setup(__props) {
      const open = vue.ref(false);
      const isNew = vue.ref(false);
      const tab = vue.ref("slides");
      const sel = vue.ref(-1);
      const picking = vue.ref(null);
      const removeArmed = vue.ref(false);
      const media = vue.ref([]);
      const colours = vue.ref([]);
      const fonts = vue.ref([]);
      const symbols = vue.ref([]);
      const symbolsOpen = vue.ref(false);
      const words = vue.ref(null);
      const lineSize = vue.ref(0);
      const shows = vue.ref([]);
      const text = vue.ref({});
      const rights = vue.reactive({ shows: false });
      const limits = vue.reactive({
        maxSlides: 20,
        maxText: 300,
        minSeconds: 2,
        maxSeconds: 600,
        defaultSeconds: 8,
        minRange: 5,
        maxRange: 60,
        allowGlow: true,
        minEvery: 5
      });
      const draft = vue.reactive({
        id: null,
        x: 0,
        y: 0,
        z: 0,
        h: 0,
        size: "m",
        kind: "l",
        lamp: false,
        range: 25,
        slides: [],
        shape: "",
        style: "plain",
        fit: ""
      });
      const props = vue.ref({ faces: {}, styles: [] });
      const show = vue.reactive({ media: "", title: "", mode: "daily", times: "18:00", every: 30, announce: 0 });
      const t = (key) => text.value[key] || key;
      const toHex = (c) => "#" + [0, 1, 2].map((i) => Math.max(0, Math.min(255, Math.round(Number(c && c[i]) || 0))).toString(16).padStart(2, "0")).join("");
      function toRgb(hex) {
        const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex || ""));
        return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : null;
      }
      const payload = () => ({
        x: draft.x,
        y: draft.y,
        z: draft.z,
        h: draft.h,
        size: draft.size,
        kind: draft.kind,
        lamp: draft.lamp,
        range: draft.range,
        slides: draft.slides,
        shape: draft.shape,
        style: draft.style,
        fit: draft.fit,
        focus: sel.value >= 0 ? sel.value + 1 : null
      });
      let timer = null;
      function push() {
        clearTimeout(timer);
        timer = setTimeout(() => ui.post("draft", payload()), 60);
      }
      const slide = vue.computed(() => draft.slides[sel.value] || null);
      const full = vue.computed(() => draft.slides.length >= limits.maxSlides);
      const item = (key) => media.value.find((m) => m.key === key) || null;
      const pickList = vue.computed(() => media.value.filter((m) => picking.value === "video" ? m.type === "video" : picking.value === "background" ? m.type === "picture" && m.background : m.type === "picture"));
      function slideTitle(s) {
        if (s.type === "text") {
          const first = String(s.text || "").split(/\r?\n/).map((l) => l.replace(/\*/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean)[0];
          return first || t("ui_slide_text");
        }
        const m = item(s.media);
        return m ? m.title : s.media + " (" + t("ui_missing") + ")";
      }
      function slideSub(s) {
        if (s.type === "text") return t("ui_slide_text") + " · " + s.dur + " s";
        if (s.type === "picture") return t("ui_slide_picture") + " · " + s.dur + " s";
        const m = item(s.media);
        return t("ui_slide_video") + (m && m.seconds ? " · " + m.seconds * (s.loops || 1) + " s" : "") + (m && m.sound ? " · " + t("ui_with_sound") : "");
      }
      function select(i) {
        sel.value = sel.value === i ? -1 : i;
        picking.value = null;
        push();
      }
      function addText() {
        if (full.value) return;
        draft.slides.push({
          type: "text",
          text: "",
          lines: [],
          font: fonts.value.length ? fonts.value[0].id : 1,
          fg: [233, 196, 106],
          bg: [30, 22, 16],
          bgPic: null,
          align: "centre",
          valign: "middle",
          dur: limits.defaultSeconds
        });
        lineSize.value = 0;
        sel.value = draft.slides.length - 1;
        picking.value = null;
        push();
      }
      function startPick(kind) {
        picking.value = picking.value === kind ? null : kind;
      }
      function pick(m) {
        if (picking.value === "background") {
          if (slide.value) slide.value.bgPic = m ? m.key : null;
        } else if (m && !full.value) {
          draft.slides.push(m.type === "video" ? { type: "video", media: m.key, loops: 1 } : { type: "picture", media: m.key, dur: limits.defaultSeconds });
          sel.value = draft.slides.length - 1;
        }
        picking.value = null;
        push();
      }
      function move(i, d) {
        const j = i + d;
        if (j < 0 || j >= draft.slides.length) return;
        const [s] = draft.slides.splice(i, 1);
        draft.slides.splice(j, 0, s);
        if (sel.value === i) sel.value = j;
        else if (sel.value === j) sel.value = i;
        push();
      }
      function del(i) {
        draft.slides.splice(i, 1);
        if (sel.value === i) sel.value = -1;
        else if (sel.value > i) sel.value -= 1;
        push();
      }
      function stepSeconds(n) {
        const s = slide.value;
        s.dur = Math.max(limits.minSeconds, Math.min(limits.maxSeconds, Math.round((Number(s.dur) || 0) + n)));
        push();
      }
      function stepLoops(n) {
        const s = slide.value;
        s.loops = Math.max(1, Math.min(20, (Number(s.loops) || 1) + n));
        push();
      }
      function paint(which, hex) {
        const rgb = toRgb(hex);
        if (!rgb || !slide.value) return;
        if (which === "fg" && words.value) {
          if (words.value.paintSelection(hex)) return;
          slide.value.fg = rgb;
          words.value.unpaint();
          return;
        }
        slide.value[which] = rgb;
        push();
      }
      function onWords(v) {
        if (!slide.value) return;
        slide.value.lines = v.lines;
        slide.value.text = v.text;
        push();
      }
      function setLineSize(v) {
        if (words.value) words.value.setSize(v);
      }
      function addSymbol(key) {
        if (words.value) words.value.addSymbol(key);
      }
      const symbolStyle = (y) => ({ aspectRatio: String(y.w), WebkitMaskImage: "url(sym_" + y.key + ".png)", maskImage: "url(sym_" + y.key + ".png)" });
      const fontOptions = vue.computed(() => fonts.value.map((f) => ({ value: f.id, label: f.name })));
      const lineSizeOptions = vue.computed(() => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((v) => ({ value: v, label: t("ui_line_" + v) })));
      function setOn(obj, key, value) {
        obj[key] = value;
        push();
      }
      const fitOptions = vue.computed(() => [{ value: "fill", label: t("ui_fit_fill") }, { value: "whole", label: t("ui_fit_whole") }]);
      const alignOptions = vue.computed(() => [{ value: "centre", label: t("ui_centre") }, { value: "left", label: t("ui_left") }]);
      const valignOptions = vue.computed(() => [
        { value: "top", label: t("ui_top") },
        { value: "middle", label: t("ui_middle") },
        { value: "bottom", label: t("ui_bottom") }
      ]);
      const faceKey = vue.computed(() => draft.shape + draft.size);
      const face = vue.computed(() => (props.value.faces || {})[faceKey.value] || null);
      const hasFace = (shape, size) => !!(props.value.faces || {})[shape + size] || shape === "" && !Object.keys(props.value.faces || {}).length;
      const surround = vue.computed(() => {
        const st = (props.value.styles || []).find((s) => s.key === draft.style);
        return st && st.faces && st.faces[faceKey.value] || null;
      });
      const lampsOf = vue.computed(() => surround.value && Array.isArray(surround.value.lamps) ? surround.value.lamps : []);
      const shapeOptions = vue.computed(() => ["", "p", "q", "b"].filter((s) => ["s", "m", "l"].some((z) => hasFace(s, z))).map((v) => ({ value: v, label: t("ui_shape_" + (v || "w")) })));
      const sizeOptions = vue.computed(() => ["s", "m", "l"].filter((z) => hasFace(draft.shape, z)).map((v) => {
        const f = (props.value.faces || {})[draft.shape + v];
        return { value: v, label: t("ui_size_" + v) + (f ? " · " + Math.round(f.w * 10) / 10 + " x " + Math.round(f.h * 10) / 10 + " m" : "") };
      }));
      const styleOptions = vue.computed(() => [{ value: "plain", label: t("ui_style_plain") }].concat((props.value.styles || []).filter((s) => s.key !== "plain" && s.faces && s.faces[faceKey.value]).map((s) => ({ value: s.key, label: s.label }))));
      const kindOptions = vue.computed(() => {
        const kinds = face.value && Array.isArray(face.value.kinds) ? face.value.kinds : ["g", "l"];
        return ["l", "g"].filter((k) => kinds.includes(k) && (k === "l" || limits.allowGlow)).map((v) => ({ value: v, label: t("ui_kind_" + v) }));
      });
      const lightOptions = vue.computed(() => [{ value: "off", label: t("ui_off") }, { value: "on", label: t("ui_light_plain") }].concat(lampsOf.value.map((l) => ({ value: "fit:" + l.key, label: l.label }))));
      const lightValue = vue.computed(() => !draft.lamp ? "off" : draft.fit && lampsOf.value.some((l) => l.key === draft.fit) ? "fit:" + draft.fit : "on");
      function tidyLook() {
        if (!hasFace(draft.shape, draft.size)) draft.size = ["m", "s", "l"].find((z) => hasFace(draft.shape, z)) || "m";
        if (!kindOptions.value.some((k) => k.value === draft.kind)) draft.kind = "l";
        if (!styleOptions.value.some((s) => s.value === draft.style)) draft.style = "plain";
        if (!lampsOf.value.some((l) => l.key === draft.fit)) draft.fit = "";
      }
      function setLook(key, value) {
        draft[key] = value;
        tidyLook();
        push();
      }
      function setLight(v) {
        draft.lamp = v !== "off";
        draft.fit = v.indexOf("fit:") === 0 ? v.slice(4) : "";
        push();
      }
      const round2 = (v) => Math.round(v * 100) / 100;
      function nudge(side, depth, up) {
        const a = draft.h * Math.PI / 180;
        draft.x = round2(draft.x + -Math.cos(a) * side + -Math.sin(a) * depth);
        draft.y = round2(draft.y + -Math.sin(a) * side + Math.cos(a) * depth);
        draft.z = round2(draft.z + up);
        push();
      }
      function turn(n) {
        draft.h = (Math.round(draft.h + n * 5) % 360 + 360) % 360;
        push();
      }
      function stepRange(n) {
        draft.range = Math.max(limits.minRange, Math.min(limits.maxRange, Math.round(draft.range + n * 5)));
        push();
      }
      async function inFront() {
        const p = await ui.post("infront");
        if (p && typeof p.x === "number") {
          draft.x = round2(p.x);
          draft.y = round2(p.y);
          draft.z = round2(p.z);
          draft.h = Math.round(p.h);
        }
      }
      const showMedia = vue.computed(() => media.value.map((m) => ({ value: m.key, label: m.title })));
      const modeOptions = vue.computed(() => [{ value: "daily", label: t("ui_show_daily") }, { value: "every", label: t("ui_show_every") }]);
      function showWhen(s) {
        return s.mode === "every" ? t("ui_show_every_n") + " " + s.every + " " + t("ui_minutes") : t("ui_show_daily_at") + " " + (s.times || []).join(", ");
      }
      function openTab(v) {
        tab.value = v;
        picking.value = null;
        if (v === "shows" && draft.id) ui.post("shows_get");
      }
      function addShow() {
        const m = item(show.media) || media.value[0];
        if (!m) return;
        ui.post("show_save", { schedule: {
          title: show.title || m.title,
          mode: show.mode,
          times: String(show.times).split(/[\s,;]+/).filter(Boolean),
          every: show.every,
          announce: show.announce,
          slides: [m.type === "video" ? { type: "video", media: m.key, loops: 1 } : { type: "picture", media: m.key, dur: limits.maxSeconds < 60 ? limits.maxSeconds : 60 }]
        } });
        show.title = "";
      }
      const tabs = vue.computed(() => {
        const list = [{ value: "slides", label: t("ui_tab_slides") }, { value: "screen", label: t("ui_tab_screen") }];
        if (rights.shows) list.push({ value: "shows", label: t("ui_tab_shows") });
        return list;
      });
      ui.onMessage({
        open(msg) {
          text.value = msg.text || {};
          media.value = Array.isArray(msg.media) ? msg.media : [];
          colours.value = (Array.isArray(msg.colours) ? msg.colours : []).filter((c) => c && toRgb(c.colour));
          fonts.value = (Array.isArray(msg.fonts) ? msg.fonts : []).filter((f) => f && Number.isFinite(Number(f.id))).map((f) => ({ id: Number(f.id), name: String(f.name || f.id) }));
          Object.assign(limits, msg.limits || {});
          rights.shows = !!(msg.rights && msg.rights.shows);
          const d = msg.draft || {};
          Object.assign(draft, {
            id: d.id || null,
            x: round2(Number(d.x) || 0),
            y: round2(Number(d.y) || 0),
            z: round2(Number(d.z) || 0),
            h: Math.round(Number(d.h) || 0),
            size: d.size || "m",
            kind: d.kind || "l",
            lamp: !!d.lamp,
            range: Math.round(Number(d.range) || 25),
            shape: d.shape || "",
            style: d.style || "plain",
            fit: d.fit || "",
            slides: Array.isArray(d.slides) ? JSON.parse(JSON.stringify(d.slides)) : []
          });
          symbols.value = Array.isArray(msg.symbols) ? msg.symbols.filter((y) => y && y.key && Number(y.w) > 0) : [];
          props.value = msg.props && typeof msg.props === "object" ? msg.props : { faces: {}, styles: [] };
          isNew.value = !!msg.isNew;
          shows.value = [];
          show.media = (media.value.find((m) => m.type === "video") || media.value[0] || { key: "" }).key;
          sel.value = -1;
          picking.value = null;
          removeArmed.value = false;
          tab.value = "slides";
          open.value = true;
        },
        close() {
          open.value = false;
        },
        shows(msg) {
          shows.value = Array.isArray(msg.list) ? msg.list : [];
        },
        audio(msg) {
          playList(msg.list);
        }
      });
      async function save() {
        clearTimeout(timer);
        const r = await ui.post("save", payload());
        if (r && r.refused) return;
        open.value = false;
      }
      function cancel() {
        clearTimeout(timer);
        open.value = false;
        ui.post("cancel");
      }
      function remove() {
        if (!removeArmed.value) {
          removeArmed.value = true;
          return;
        }
        open.value = false;
        ui.post("remove");
      }
      let cameraHeld = false;
      function onKey(e) {
        if (e.key === "Escape" && open.value) cancel();
      }
      function onDown(e) {
        if (!open.value || e.target.closest && e.target.closest(".ps-panel")) return;
        if (e.button === 0 || e.button === 2) {
          cameraHeld = true;
          ui.post("camera_hold", { holding: true });
        }
      }
      function onUp() {
        if (cameraHeld) {
          cameraHeld = false;
          ui.post("camera_hold", { holding: false });
        }
      }
      const noMenu = (e) => e.preventDefault();
      vue.onMounted(() => {
        document.addEventListener("keydown", onKey);
        document.addEventListener("mousedown", onDown);
        document.addEventListener("mouseup", onUp);
        document.addEventListener("contextmenu", noMenu);
      });
      vue.onBeforeUnmount(() => {
        document.removeEventListener("keydown", onKey);
        document.removeEventListener("mousedown", onDown);
        document.removeEventListener("mouseup", onUp);
        document.removeEventListener("contextmenu", noMenu);
      });
      return (_ctx, _cache) => {
        const _component_PgTabs = vue.resolveComponent("PgTabs");
        const _component_PgButton = vue.resolveComponent("PgButton");
        const _component_PgRow = vue.resolveComponent("PgRow");
        const _component_PgEmpty = vue.resolveComponent("PgEmpty");
        const _component_PgGroup = vue.resolveComponent("PgGroup");
        const _component_PgSwitcher = vue.resolveComponent("PgSwitcher");
        const _component_PgInput = vue.resolveComponent("PgInput");
        const _component_PgWindow = vue.resolveComponent("PgWindow");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1, [
          open.value ? (vue.openBlock(), vue.createBlock(_component_PgWindow, {
            key: 0,
            class: "ps-panel",
            title: isNew.value ? t("ui_title_new") : t("ui_title_edit"),
            width: "430px",
            onClose: cancel
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("div", _hoisted_2, [
                vue.createVNode(_component_PgTabs, {
                  "model-value": tab.value,
                  tabs: tabs.value,
                  "onUpdate:modelValue": openTab
                }, null, 8, ["model-value", "tabs"]),
                vue.createCommentVNode(" ── Slides ─────────────────────────────────────────────── "),
                tab.value === "slides" ? (vue.openBlock(), vue.createElementBlock(
                  vue.Fragment,
                  { key: 0 },
                  [
                    vue.createElementVNode("div", _hoisted_3, [
                      vue.createVNode(_component_PgButton, {
                        id: "ps-add-text",
                        disabled: full.value,
                        onClick: addText
                      }, {
                        default: vue.withCtx(() => [
                          vue.createTextVNode(
                            vue.toDisplayString(t("ui_add_text")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      }, 8, ["disabled"]),
                      vue.createVNode(_component_PgButton, {
                        id: "ps-add-picture",
                        disabled: full.value,
                        onClick: _cache[0] || (_cache[0] = ($event) => startPick("picture"))
                      }, {
                        default: vue.withCtx(() => [
                          vue.createTextVNode(
                            vue.toDisplayString(t("ui_add_picture")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      }, 8, ["disabled"]),
                      vue.createVNode(_component_PgButton, {
                        id: "ps-add-video",
                        disabled: full.value,
                        onClick: _cache[1] || (_cache[1] = ($event) => startPick("video"))
                      }, {
                        default: vue.withCtx(() => [
                          vue.createTextVNode(
                            vue.toDisplayString(t("ui_add_video")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      }, 8, ["disabled"])
                    ]),
                    vue.createCommentVNode(" the media on this server, when adding a picture, a video or a background "),
                    picking.value ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_4, [
                      picking.value === "background" ? (vue.openBlock(), vue.createBlock(_component_PgRow, {
                        key: 0,
                        title: t("ui_none"),
                        clickable: "",
                        onClick: _cache[2] || (_cache[2] = ($event) => pick(null))
                      }, null, 8, ["title"])) : vue.createCommentVNode("v-if", true),
                      (vue.openBlock(true), vue.createElementBlock(
                        vue.Fragment,
                        null,
                        vue.renderList(pickList.value, (m) => {
                          return vue.openBlock(), vue.createBlock(_component_PgRow, {
                            key: m.key,
                            title: m.title,
                            clickable: "",
                            onClick: ($event) => pick(m),
                            sub: m.key + (m.seconds ? " · " + m.seconds + " s" : "") + (m.sound ? " · " + t("ui_with_sound") : "")
                          }, null, 8, ["title", "onClick", "sub"]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      !pickList.value.length ? (vue.openBlock(), vue.createBlock(_component_PgEmpty, { key: 1 }, {
                        default: vue.withCtx(() => [
                          vue.createTextVNode(
                            vue.toDisplayString(t("ui_no_media")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })) : vue.createCommentVNode("v-if", true)
                    ])) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_5, [
                      (vue.openBlock(true), vue.createElementBlock(
                        vue.Fragment,
                        null,
                        vue.renderList(draft.slides, (s, i) => {
                          return vue.openBlock(), vue.createBlock(_component_PgRow, {
                            key: i,
                            title: slideTitle(s),
                            sub: slideSub(s),
                            selected: sel.value === i,
                            clickable: "",
                            onClick: ($event) => select(i)
                          }, {
                            actions: vue.withCtx(() => [
                              vue.createElementVNode("button", {
                                type: "button",
                                class: "pg-switch-btn ps-mini",
                                title: t("ui_up"),
                                onClick: vue.withModifiers(($event) => move(i, -1), ["stop"])
                              }, "▲", 8, _hoisted_6),
                              vue.createElementVNode("button", {
                                type: "button",
                                class: "pg-switch-btn ps-mini",
                                title: t("ui_down"),
                                onClick: vue.withModifiers(($event) => move(i, 1), ["stop"])
                              }, "▼", 8, _hoisted_7),
                              vue.createElementVNode("button", {
                                type: "button",
                                class: "pg-switch-btn ps-mini",
                                title: t("ui_delete"),
                                onClick: vue.withModifiers(($event) => del(i), ["stop"])
                              }, "×", 8, _hoisted_8)
                            ]),
                            _: 2
                            /* DYNAMIC */
                          }, 1032, ["title", "sub", "selected", "onClick"]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      !draft.slides.length ? (vue.openBlock(), vue.createBlock(_component_PgEmpty, { key: 0 }, {
                        default: vue.withCtx(() => [
                          vue.createTextVNode(
                            vue.toDisplayString(t("ui_no_slides")),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      })) : vue.createCommentVNode("v-if", true)
                    ])),
                    vue.createCommentVNode(" the slide picked from the list "),
                    slide.value && !picking.value ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_9, [
                      slide.value.type === "text" ? (vue.openBlock(), vue.createElementBlock(
                        vue.Fragment,
                        { key: 0 },
                        [
                          vue.createElementVNode("div", _hoisted_10, [
                            vue.createElementVNode(
                              "span",
                              _hoisted_11,
                              vue.toDisplayString(t("ui_words")),
                              1
                              /* TEXT */
                            ),
                            (vue.openBlock(), vue.createBlock(_sfc_main$3, {
                              ref_key: "words",
                              ref: words,
                              key: sel.value,
                              lines: slide.value.lines || [],
                              fg: toHex(slide.value.fg),
                              bg: toHex(slide.value.bg),
                              align: slide.value.align,
                              symbols: symbols.value,
                              onChange: onWords,
                              onLine: _cache[3] || (_cache[3] = ($event) => lineSize.value = $event)
                            }, null, 8, ["lines", "fg", "bg", "align", "symbols"])),
                            vue.createElementVNode(
                              "div",
                              _hoisted_12,
                              vue.toDisplayString(t("ui_words_hint")),
                              1
                              /* TEXT */
                            )
                          ]),
                          symbols.value.length ? (vue.openBlock(), vue.createBlock(_component_PgGroup, {
                            key: 0,
                            open: symbolsOpen.value,
                            "onUpdate:open": _cache[5] || (_cache[5] = ($event) => symbolsOpen.value = $event),
                            class: "ps-sec",
                            title: t("ui_symbols")
                          }, {
                            default: vue.withCtx(() => [
                              vue.createElementVNode(
                                "div",
                                _hoisted_13,
                                vue.toDisplayString(t("ui_symbols_hint")),
                                1
                                /* TEXT */
                              ),
                              vue.createElementVNode("div", _hoisted_14, [
                                (vue.openBlock(true), vue.createElementBlock(
                                  vue.Fragment,
                                  null,
                                  vue.renderList(symbols.value, (y) => {
                                    return vue.openBlock(), vue.createElementBlock("button", {
                                      key: y.key,
                                      type: "button",
                                      class: vue.normalizeClass(["ps-sym-btn", { "is-wide": y.flourish }]),
                                      title: y.label,
                                      onMousedown: _cache[4] || (_cache[4] = vue.withModifiers(() => {
                                      }, ["prevent"])),
                                      onClick: ($event) => addSymbol(y.key)
                                    }, [
                                      vue.createElementVNode(
                                        "span",
                                        {
                                          style: vue.normalizeStyle(symbolStyle(y))
                                        },
                                        null,
                                        4
                                        /* STYLE */
                                      )
                                    ], 42, _hoisted_15);
                                  }),
                                  128
                                  /* KEYED_FRAGMENT */
                                ))
                              ])
                            ]),
                            _: 1
                            /* STABLE */
                          }, 8, ["open", "title"])) : vue.createCommentVNode("v-if", true),
                          vue.createElementVNode("div", _hoisted_16, [
                            vue.createElementVNode("div", _hoisted_17, [
                              vue.createElementVNode(
                                "span",
                                _hoisted_18,
                                vue.toDisplayString(t("ui_font")),
                                1
                                /* TEXT */
                              ),
                              vue.createVNode(_component_PgSwitcher, {
                                id: "ps-font",
                                "model-value": slide.value.font,
                                options: fontOptions.value,
                                "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => setOn(slide.value, "font", $event))
                              }, null, 8, ["model-value", "options"])
                            ]),
                            vue.createElementVNode("div", _hoisted_19, [
                              vue.createElementVNode(
                                "span",
                                _hoisted_20,
                                vue.toDisplayString(t("ui_line_size")),
                                1
                                /* TEXT */
                              ),
                              vue.createVNode(_component_PgSwitcher, {
                                id: "ps-line-size",
                                "model-value": lineSize.value,
                                options: lineSizeOptions.value,
                                "onUpdate:modelValue": setLineSize
                              }, null, 8, ["model-value", "options"])
                            ])
                          ]),
                          vue.createElementVNode("div", _hoisted_21, [
                            vue.createElementVNode(
                              "span",
                              _hoisted_22,
                              vue.toDisplayString(t("ui_word_colour")),
                              1
                              /* TEXT */
                            ),
                            vue.createElementVNode("div", _hoisted_23, [
                              (vue.openBlock(true), vue.createElementBlock(
                                vue.Fragment,
                                null,
                                vue.renderList(colours.value, (c) => {
                                  return vue.openBlock(), vue.createElementBlock("span", {
                                    key: "f" + c.colour,
                                    class: vue.normalizeClass(["ps-swatch", { "is-active": toHex(slide.value.fg) === c.colour.toLowerCase() }]),
                                    title: c.name,
                                    style: vue.normalizeStyle({ background: c.colour }),
                                    onMousedown: vue.withModifiers(($event) => paint("fg", c.colour), ["prevent"])
                                  }, null, 46, _hoisted_24);
                                }),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ])
                          ]),
                          vue.createElementVNode("div", _hoisted_25, [
                            vue.createElementVNode(
                              "span",
                              _hoisted_26,
                              vue.toDisplayString(t("ui_back_colour")),
                              1
                              /* TEXT */
                            ),
                            vue.createElementVNode("div", _hoisted_27, [
                              (vue.openBlock(true), vue.createElementBlock(
                                vue.Fragment,
                                null,
                                vue.renderList(colours.value, (c) => {
                                  return vue.openBlock(), vue.createElementBlock("span", {
                                    key: "b" + c.colour,
                                    class: vue.normalizeClass(["ps-swatch", { "is-active": toHex(slide.value.bg) === c.colour.toLowerCase() }]),
                                    title: c.name,
                                    style: vue.normalizeStyle({ background: c.colour }),
                                    onMousedown: vue.withModifiers(($event) => paint("bg", c.colour), ["prevent"])
                                  }, null, 46, _hoisted_28);
                                }),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ])
                          ]),
                          vue.createElementVNode("div", _hoisted_29, [
                            vue.createElementVNode(
                              "span",
                              _hoisted_30,
                              vue.toDisplayString(t("ui_back_picture")) + ": " + vue.toDisplayString(slide.value.bgPic ? (item(slide.value.bgPic) || { title: slide.value.bgPic }).title : t("ui_none")),
                              1
                              /* TEXT */
                            ),
                            vue.createVNode(_component_PgButton, {
                              id: "ps-pick-background",
                              onClick: _cache[7] || (_cache[7] = ($event) => startPick("background"))
                            }, {
                              default: vue.withCtx(() => [
                                vue.createTextVNode(
                                  vue.toDisplayString(t("ui_pick")),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 1
                              /* STABLE */
                            })
                          ]),
                          vue.createElementVNode("div", _hoisted_31, [
                            vue.createElementVNode("div", _hoisted_32, [
                              vue.createElementVNode(
                                "span",
                                _hoisted_33,
                                vue.toDisplayString(t("ui_across")),
                                1
                                /* TEXT */
                              ),
                              vue.createVNode(_component_PgSwitcher, {
                                "model-value": slide.value.align,
                                options: alignOptions.value,
                                "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => setOn(slide.value, "align", $event))
                              }, null, 8, ["model-value", "options"])
                            ]),
                            vue.createElementVNode("div", _hoisted_34, [
                              vue.createElementVNode(
                                "span",
                                _hoisted_35,
                                vue.toDisplayString(t("ui_updown")),
                                1
                                /* TEXT */
                              ),
                              vue.createVNode(_component_PgSwitcher, {
                                "model-value": slide.value.valign,
                                options: valignOptions.value,
                                "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => setOn(slide.value, "valign", $event))
                              }, null, 8, ["model-value", "options"])
                            ])
                          ])
                        ],
                        64
                        /* STABLE_FRAGMENT */
                      )) : vue.createCommentVNode("v-if", true),
                      slide.value.type === "picture" ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_36, [
                        vue.createElementVNode(
                          "span",
                          _hoisted_37,
                          vue.toDisplayString(t("ui_fit")),
                          1
                          /* TEXT */
                        ),
                        vue.createVNode(_component_PgSwitcher, {
                          id: "ps-fit",
                          "model-value": slide.value.fit === "whole" ? "whole" : "fill",
                          options: fitOptions.value,
                          "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => setOn(slide.value, "fit", $event === "whole" ? "whole" : null))
                        }, null, 8, ["model-value", "options"])
                      ])) : vue.createCommentVNode("v-if", true),
                      slide.value.type !== "video" ? (vue.openBlock(), vue.createBlock(_sfc_main$4, {
                        key: 2,
                        label: t("ui_seconds"),
                        shown: slide.value.dur,
                        onStep: stepSeconds
                      }, null, 8, ["label", "shown"])) : (vue.openBlock(), vue.createBlock(_sfc_main$4, {
                        key: 3,
                        label: t("ui_times_played"),
                        shown: slide.value.loops || 1,
                        onStep: stepLoops
                      }, null, 8, ["label", "shown"]))
                    ])) : vue.createCommentVNode("v-if", true)
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : tab.value === "screen" ? (vue.openBlock(), vue.createElementBlock(
                  vue.Fragment,
                  { key: 1 },
                  [
                    vue.createCommentVNode(" ── Screen ─────────────────────────────────────────────── "),
                    vue.createElementVNode("div", _hoisted_38, [
                      shapeOptions.value.length > 1 ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_39, [
                        vue.createElementVNode(
                          "span",
                          _hoisted_40,
                          vue.toDisplayString(t("ui_shape")),
                          1
                          /* TEXT */
                        ),
                        vue.createVNode(_component_PgSwitcher, {
                          id: "ps-shape",
                          "model-value": draft.shape,
                          options: shapeOptions.value,
                          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => setLook("shape", $event))
                        }, null, 8, ["model-value", "options"])
                      ])) : vue.createCommentVNode("v-if", true),
                      vue.createElementVNode("div", _hoisted_41, [
                        vue.createElementVNode(
                          "span",
                          _hoisted_42,
                          vue.toDisplayString(t("ui_size")),
                          1
                          /* TEXT */
                        ),
                        vue.createVNode(_component_PgSwitcher, {
                          id: "ps-size",
                          "model-value": draft.size,
                          options: sizeOptions.value,
                          "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => setLook("size", $event))
                        }, null, 8, ["model-value", "options"])
                      ])
                    ]),
                    styleOptions.value.length > 1 ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_43, [
                      vue.createElementVNode(
                        "span",
                        _hoisted_44,
                        vue.toDisplayString(t("ui_style")),
                        1
                        /* TEXT */
                      ),
                      vue.createVNode(_component_PgSwitcher, {
                        id: "ps-style",
                        "model-value": draft.style,
                        options: styleOptions.value,
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => setLook("style", $event))
                      }, null, 8, ["model-value", "options"])
                    ])) : vue.createCommentVNode("v-if", true),
                    kindOptions.value.length > 1 ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_45, [
                      vue.createElementVNode(
                        "span",
                        _hoisted_46,
                        vue.toDisplayString(t("ui_kind")),
                        1
                        /* TEXT */
                      ),
                      vue.createVNode(_component_PgSwitcher, {
                        "model-value": draft.kind,
                        options: kindOptions.value,
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => setLook("kind", $event))
                      }, null, 8, ["model-value", "options"])
                    ])) : vue.createCommentVNode("v-if", true),
                    vue.createElementVNode("div", _hoisted_47, [
                      vue.createElementVNode("div", _hoisted_48, [
                        vue.createElementVNode(
                          "span",
                          _hoisted_49,
                          vue.toDisplayString(t("ui_lamp")),
                          1
                          /* TEXT */
                        ),
                        vue.createVNode(_component_PgSwitcher, {
                          id: "ps-light",
                          "model-value": lightValue.value,
                          options: lightOptions.value,
                          "onUpdate:modelValue": setLight
                        }, null, 8, ["model-value", "options"])
                      ]),
                      vue.createVNode(_sfc_main$4, {
                        class: "pg-grow",
                        label: t("ui_range"),
                        shown: draft.range,
                        onStep: stepRange
                      }, null, 8, ["label", "shown"])
                    ]),
                    _cache[24] || (_cache[24] = vue.createElementVNode(
                      "div",
                      { class: "pg-rule" },
                      null,
                      -1
                      /* HOISTED */
                    )),
                    vue.createElementVNode(
                      "span",
                      _hoisted_50,
                      vue.toDisplayString(t("ui_position")),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode("div", _hoisted_51, [
                      vue.createVNode(_sfc_main$4, {
                        class: "pg-grow",
                        label: t("ui_move_side"),
                        shown: draft.x.toFixed(2),
                        onStep: _cache[15] || (_cache[15] = ($event) => nudge($event * 0.05, 0, 0))
                      }, null, 8, ["label", "shown"]),
                      vue.createVNode(_sfc_main$4, {
                        class: "pg-grow",
                        label: t("ui_move_depth"),
                        shown: draft.y.toFixed(2),
                        onStep: _cache[16] || (_cache[16] = ($event) => nudge(0, $event * -0.05, 0))
                      }, null, 8, ["label", "shown"])
                    ]),
                    vue.createElementVNode("div", _hoisted_52, [
                      vue.createVNode(_sfc_main$4, {
                        class: "pg-grow",
                        label: t("ui_move_height"),
                        shown: draft.z.toFixed(2),
                        onStep: _cache[17] || (_cache[17] = ($event) => nudge(0, 0, $event * 0.05))
                      }, null, 8, ["label", "shown"]),
                      vue.createVNode(_sfc_main$4, {
                        class: "pg-grow",
                        label: t("ui_turn"),
                        shown: draft.h + "°",
                        onStep: turn
                      }, null, 8, ["label", "shown"])
                    ]),
                    vue.createVNode(_component_PgButton, {
                      id: "ps-infront",
                      onClick: inFront
                    }, {
                      default: vue.withCtx(() => [
                        vue.createTextVNode(
                          vue.toDisplayString(t("ui_infront")),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    vue.createElementVNode(
                      "div",
                      _hoisted_53,
                      vue.toDisplayString(t("ui_hint_camera")),
                      1
                      /* TEXT */
                    )
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : (vue.openBlock(), vue.createElementBlock(
                  vue.Fragment,
                  { key: 2 },
                  [
                    vue.createCommentVNode(" ── Shows ──────────────────────────────────────────────── "),
                    vue.createElementVNode(
                      "div",
                      _hoisted_54,
                      vue.toDisplayString(t("ui_shows_intro")),
                      1
                      /* TEXT */
                    ),
                    !draft.id ? (vue.openBlock(), vue.createBlock(_component_PgEmpty, { key: 0 }, {
                      default: vue.withCtx(() => [
                        vue.createTextVNode(
                          vue.toDisplayString(t("ui_shows_new_first")),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    })) : (vue.openBlock(), vue.createElementBlock(
                      vue.Fragment,
                      { key: 1 },
                      [
                        vue.createElementVNode("div", _hoisted_55, [
                          (vue.openBlock(true), vue.createElementBlock(
                            vue.Fragment,
                            null,
                            vue.renderList(shows.value, (s) => {
                              return vue.openBlock(), vue.createBlock(_component_PgRow, {
                                key: s.id,
                                title: s.title,
                                sub: showWhen(s)
                              }, {
                                actions: vue.withCtx(() => [
                                  vue.createElementVNode("button", {
                                    type: "button",
                                    class: "pg-switch-btn ps-mini",
                                    title: t("ui_delete"),
                                    onClick: vue.withModifiers(($event) => vue.unref(ui.post)("show_remove", { id: s.id }), ["stop"])
                                  }, "×", 8, _hoisted_56)
                                ]),
                                _: 2
                                /* DYNAMIC */
                              }, 1032, ["title", "sub"]);
                            }),
                            128
                            /* KEYED_FRAGMENT */
                          )),
                          !shows.value.length ? (vue.openBlock(), vue.createBlock(_component_PgEmpty, { key: 0 }, {
                            default: vue.withCtx(() => [
                              vue.createTextVNode(
                                vue.toDisplayString(t("ui_no_shows")),
                                1
                                /* TEXT */
                              )
                            ]),
                            _: 1
                            /* STABLE */
                          })) : vue.createCommentVNode("v-if", true)
                        ]),
                        vue.createElementVNode("div", _hoisted_57, [
                          !showMedia.value.length ? (vue.openBlock(), vue.createBlock(_component_PgEmpty, { key: 0 }, {
                            default: vue.withCtx(() => [
                              vue.createTextVNode(
                                vue.toDisplayString(t("ui_no_media")),
                                1
                                /* TEXT */
                              )
                            ]),
                            _: 1
                            /* STABLE */
                          })) : (vue.openBlock(), vue.createElementBlock(
                            vue.Fragment,
                            { key: 1 },
                            [
                              vue.createElementVNode("div", _hoisted_58, [
                                vue.createElementVNode(
                                  "span",
                                  _hoisted_59,
                                  vue.toDisplayString(t("ui_show_what")),
                                  1
                                  /* TEXT */
                                ),
                                vue.createVNode(_component_PgSwitcher, {
                                  modelValue: show.media,
                                  "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => show.media = $event),
                                  options: showMedia.value
                                }, null, 8, ["modelValue", "options"])
                              ]),
                              vue.createVNode(_component_PgInput, {
                                modelValue: show.title,
                                "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => show.title = $event),
                                label: t("ui_show_title")
                              }, null, 8, ["modelValue", "label"]),
                              vue.createElementVNode("div", _hoisted_60, [
                                vue.createElementVNode(
                                  "span",
                                  _hoisted_61,
                                  vue.toDisplayString(t("ui_show_when")),
                                  1
                                  /* TEXT */
                                ),
                                vue.createVNode(_component_PgSwitcher, {
                                  modelValue: show.mode,
                                  "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => show.mode = $event),
                                  options: modeOptions.value
                                }, null, 8, ["modelValue", "options"])
                              ]),
                              show.mode === "daily" ? (vue.openBlock(), vue.createBlock(_component_PgInput, {
                                key: 0,
                                modelValue: show.times,
                                "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => show.times = $event),
                                label: t("ui_show_times"),
                                placeholder: "18:00, 21:30"
                              }, null, 8, ["modelValue", "label"])) : (vue.openBlock(), vue.createBlock(_sfc_main$4, {
                                key: 1,
                                label: t("ui_show_minutes"),
                                shown: show.every,
                                onStep: _cache[22] || (_cache[22] = ($event) => show.every = Math.max(limits.minEvery, Math.min(1440, show.every + $event * 5)))
                              }, null, 8, ["label", "shown"])),
                              vue.createVNode(_sfc_main$4, {
                                label: t("ui_show_notice"),
                                shown: show.announce,
                                onStep: _cache[23] || (_cache[23] = ($event) => show.announce = Math.max(0, Math.min(30, show.announce + $event)))
                              }, null, 8, ["label", "shown"]),
                              vue.createVNode(_component_PgButton, {
                                id: "ps-show-add",
                                variant: "primary",
                                onClick: addShow
                              }, {
                                default: vue.withCtx(() => [
                                  vue.createTextVNode(
                                    vue.toDisplayString(t("ui_show_add")),
                                    1
                                    /* TEXT */
                                  )
                                ]),
                                _: 1
                                /* STABLE */
                              })
                            ],
                            64
                            /* STABLE_FRAGMENT */
                          ))
                        ])
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    ))
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )),
                vue.createElementVNode("div", _hoisted_62, [
                  !isNew.value ? (vue.openBlock(), vue.createBlock(_component_PgButton, {
                    key: 0,
                    id: "ps-remove",
                    variant: "danger",
                    onClick: remove
                  }, {
                    default: vue.withCtx(() => [
                      vue.createTextVNode(
                        vue.toDisplayString(removeArmed.value ? t("ui_remove_sure") : t("ui_remove")),
                        1
                        /* TEXT */
                      )
                    ]),
                    _: 1
                    /* STABLE */
                  })) : vue.createCommentVNode("v-if", true),
                  vue.createVNode(_component_PgButton, {
                    id: "ps-cancel",
                    onClick: cancel
                  }, {
                    default: vue.withCtx(() => [
                      vue.createTextVNode(
                        vue.toDisplayString(t("ui_cancel")),
                        1
                        /* TEXT */
                      )
                    ]),
                    _: 1
                    /* STABLE */
                  }),
                  vue.createVNode(_component_PgButton, {
                    id: "ps-save",
                    variant: "primary",
                    onClick: save
                  }, {
                    default: vue.withCtx(() => [
                      vue.createTextVNode(
                        vue.toDisplayString(isNew.value ? t("ui_place") : t("ui_save")),
                        1
                        /* TEXT */
                      )
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ])
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["title"])) : vue.createCommentVNode("v-if", true),
          vue.createCommentVNode(" /screen pack: a window of its own (PackMaker.vue), never open with the editor "),
          vue.createVNode(_sfc_main$2),
          vue.createCommentVNode(" /screen: the screens panel (Home.vue), never open with the editor or the pack maker "),
          vue.createVNode(_sfc_main$1)
        ]);
      };
    }
  };
  ui.mount(_sfc_main);
})(PoggyUI, Vue);
