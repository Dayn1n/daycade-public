// Zero-GC, native-DPI 60 Hz Vector X-Ray Overlay for DayCade Showcase.
// Decodes compact gzipped .xrt.gz tracks and renders pixel-exact CPS-3 boxes,
// 60 Hz P1 input tape, and live frame advantage synced via requestVideoFrameCallback.

const FB_W = 496;
const FB_H = 224;
const RECORD_HDR_BYTES = 13;
const BOX_BYTES = 7;

const BIT_UP = 1;
const BIT_DOWN = 2;
const BIT_LEFT = 4;
const BIT_RIGHT = 8;
const BIT_LP = 16;
const BIT_MP = 32;
const BIT_HP = 64;
const BIT_LK = 128;
const BIT_MK = 256;
const BIT_HK = 512;

const BTN_BITS = [BIT_LP, BIT_MP, BIT_HP, BIT_LK, BIT_MK, BIT_HK];
const BTN_LABELS = ['LP', 'MP', 'HP', 'LK', 'MK', 'HK'];
const BTN_COLORS = ['#60a5fa', '#facc15', '#f43f5e', '#38bdf8', '#fbbf24', '#fb7185'];

async function gunzipBuffer(buf) {
  const head = new Uint8Array(buf, 0, Math.min(2, buf.byteLength));
  // Only inflate if payload still carries gzip magic (handles servers that auto-decode Content-Encoding: gzip)
  if (head.length >= 2 && head[0] === 0x1f && head[1] === 0x8b) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('DecompressionStream unavailable');
    }
    const ds = new DecompressionStream('gzip');
    const stream = new Blob([buf]).stream().pipeThrough(ds);
    return new Response(stream).arrayBuffer();
  }
  return buf;
}

function parseXrtBuffer(arrayBuf) {
  const dv = new DataView(arrayBuf);
  if (arrayBuf.byteLength < 12) throw new Error('XRT track too short');
  const magic =
    String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
  if (magic !== 'DCXR') throw new Error(`Invalid XRT magic: ${magic}`);
  const fps = dv.getUint16(6, true) || 60;
  const frameCount = dv.getUint32(8, true);

  const offsets = new Uint32Array(frameCount);
  const masks = new Uint16Array(frameCount);
  let pos = 12;
  const len = arrayBuf.byteLength;
  for (let i = 0; i < frameCount; i += 1) {
    if (pos + RECORD_HDR_BYTES > len) {
      return { dv, fps, frameCount: i, offsets, masks };
    }
    offsets[i] = pos;
    const nBoxes = dv.getUint8(pos + 1);
    masks[i] = dv.getUint16(pos + 2, true) & 0x3FF;
    pos += RECORD_HDR_BYTES + nBoxes * BOX_BYTES;
  }
  return { dv, fps, frameCount, offsets, masks };
}

export class XrayVectorOverlay {
  constructor(canvas, viewportEl) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null;
    this.viewportEl = viewportEl;
    this.enabled = false;
    this.tracks = new Map(); // url -> Promise<track> | track
    this.currentUrl = null;
    this.currentTrack = null;
    this.lastRenderedFrame = -1;
    this.cssW = 0;
    this.cssH = 0;
    this.dpr = 1;

    // Pre-allocated ring for up to 10 visible input history rows (zero GC per frame)
    this._histMasks = new Uint16Array(10);
    this._histCounts = new Uint16Array(10);

    if (typeof ResizeObserver !== 'undefined' && this.viewportEl) {
      this._ro = new ResizeObserver(() => this.resize());
      this._ro.observe(this.viewportEl);
    }
    this.resize();
  }

  resize() {
    if (!this.canvas || !this.viewportEl) return;
    const rect = this.viewportEl.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(2.5, window.devicePixelRatio || 1);
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
      this.cssW = w;
      this.cssH = h;
      this.dpr = dpr;
      this.lastRenderedFrame = -1;
    }
  }

  setEnabled(on) {
    const next = Boolean(on);
    if (this.enabled === next) return;
    this.enabled = next;
    this.lastRenderedFrame = -1;
    if (this.canvas) {
      this.canvas.hidden = !next;
      if (!next && this.ctx) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      } else if (next) {
        this.resize();
      }
    }
  }

  async loadTrack(url) {
    this.currentUrl = url || null;
    this.lastRenderedFrame = -1;
    if (!url) {
      this.currentTrack = null;
      this.clear();
      return null;
    }
    let cached = this.tracks.get(url);
    if (!cached) {
      cached = fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
          return res.arrayBuffer();
        })
        .then((buf) => gunzipBuffer(buf))
        .then((raw) => parseXrtBuffer(raw))
        .catch(() => null);
      this.tracks.set(url, cached);
    }
    const track = await cached;
    if (this.currentUrl === url) {
      this.currentTrack = track;
      this.lastRenderedFrame = -1;
    }
    return track;
  }

  preloadTrack(url) {
    if (!url || this.tracks.has(url)) return;
    const p = fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error(String(res.status)))))
      .then((buf) => gunzipBuffer(buf))
      .then((raw) => parseXrtBuffer(raw))
      .catch(() => null);
    this.tracks.set(url, p);
  }

  clear() {
    if (this.ctx && this.canvas) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    this.lastRenderedFrame = -1;
  }

  _computeContentRect(videoEl) {
    const cw = this.cssW || this.canvas.clientWidth || 1;
    const ch = this.cssH || this.canvas.clientHeight || 1;
    const vw = videoEl && videoEl.videoWidth > 0 ? videoEl.videoWidth : 1280;
    const vh = videoEl && videoEl.videoHeight > 0 ? videoEl.videoHeight : 720;
    const scale = Math.min(cw / vw, ch / vh);
    const rw = vw * scale;
    const rh = vh * scale;
    return {
      x: (cw - rw) * 0.5,
      y: (ch - rh) * 0.5,
      w: rw,
      h: rh,
    };
  }

  _drawDirGlyph(ctx, cx, cy, r, mask) {
    let dx = 0;
    let dy = 0;
    if (mask & BIT_LEFT) dx -= 1;
    if (mask & BIT_RIGHT) dx += 1;
    if (mask & BIT_UP) dy -= 1;
    if (mask & BIT_DOWN) dy += 1;

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(12, 16, 28, 0.88)';
    ctx.fill();
    ctx.strokeStyle = dx !== 0 || dy !== 0 ? '#f8d830' : 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.25;
    ctx.stroke();

    if (dx === 0 && dy === 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(1.5, r * 0.24), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fill();
      return;
    }

    const ang = Math.atan2(dy, dx);
    const tipX = cx + Math.cos(ang) * (r - 2);
    const tipY = cy + Math.sin(ang) * (r - 2);
    const tailX = cx - Math.cos(ang) * (r - 3.5);
    const tailY = cy - Math.sin(ang) * (r - 3.5);
    ctx.strokeStyle = '#fff4d0';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();

    const hl = Math.max(2.8, r * 0.48);
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX - Math.cos(ang - 0.55) * hl, tipY - Math.sin(ang - 0.55) * hl);
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX - Math.cos(ang + 0.55) * hl, tipY - Math.sin(ang + 0.55) * hl);
    ctx.stroke();
  }

  renderAtTime(mediaTimeSec, videoEl, force = false) {
    if (!this.enabled || !this.ctx || !this.canvas) return;
    const track = this.currentTrack;
    if (!track || track.frameCount <= 0) {
      if (force) this.clear();
      return;
    }
    const fIdx = Math.max(0, Math.min(track.frameCount - 1, Math.round(mediaTimeSec * track.fps)));
    if (!force && fIdx === this.lastRenderedFrame) return;
    this.lastRenderedFrame = fIdx;

    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.cssW, this.cssH);

    const dv = track.dv;
    const pos = track.offsets[fIdx];
    const flags = dv.getUint8(pos);
    const nBoxes = dv.getUint8(pos + 1);
    const parries = dv.getUint16(pos + 4, true);
    const adv = dv.getInt8(pos + 6);
    const combo = dv.getUint8(pos + 7);
    const p2Stun = dv.getUint8(pos + 10);

    const inCombat = (flags & 1) !== 0;
    const p1Parry = (flags & 2) !== 0;
    const p1Invuln = (flags & 4) !== 0;
    const p2Parry = (flags & 8) !== 0;
    const p2Invuln = (flags & 16) !== 0;
    const p1ParryFlash = (flags & 32) !== 0;

    const rect = this._computeContentRect(videoEl);
    const sxScale = rect.w / FB_W;
    const syScale = rect.h / FB_H;

    // 1. World hitboxes / hurtboxes / pushboxes / projectiles
    if (inCombat && nBoxes > 0) {
      let bPos = pos + RECORD_HDR_BYTES;
      ctx.lineWidth = Math.max(1.5, Math.min(2.4, rect.w / 460));
      for (let i = 0; i < nBoxes; i += 1) {
        const bx1 = dv.getUint16(bPos, true);
        const bx2 = dv.getUint16(bPos + 2, true);
        const by1 = dv.getUint8(bPos + 4);
        const by2 = dv.getUint8(bPos + 5);
        const kind = dv.getUint8(bPos + 6);
        bPos += BOX_BYTES;

        const rx = rect.x + bx1 * sxScale;
        const ry = rect.y + by1 * syScale;
        const rw = (bx2 - bx1) * sxScale;
        const rh = (by2 - by1) * syScale;
        if (rw <= 0 || rh <= 0) continue;

        let fill = null;
        let stroke = '#38bdf8';
        let dashed = false;

        if (kind === 0 || kind === 1) {
          fill = 'rgba(34, 197, 94, 0.14)';
          stroke = 'rgba(34, 197, 94, 0.92)';
        } else if (kind === 2) {
          stroke = p1Parry ? '#f8d830' : (p1Invuln ? '#ffffff' : 'rgba(56, 189, 248, 0.96)');
          fill = p1Parry ? 'rgba(248, 216, 48, 0.26)' : 'rgba(56, 189, 248, 0.15)';
        } else if (kind === 3) {
          stroke = p2Parry ? '#f8d830' : (p2Invuln ? '#ffffff' : 'rgba(96, 165, 250, 0.96)');
          fill = p2Parry ? 'rgba(248, 216, 48, 0.26)' : 'rgba(96, 165, 250, 0.15)';
        } else if (kind === 4 || kind === 5) {
          stroke = 'rgba(251, 191, 36, 0.72)';
          dashed = true;
        } else if (kind === 6 || kind === 7) {
          fill = 'rgba(255, 42, 64, 0.30)';
          stroke = '#ff2a40';
        } else if (kind === 8) {
          fill = 'rgba(255, 106, 26, 0.32)';
          stroke = '#ff6a1a';
        }

        if (fill) {
          ctx.fillStyle = fill;
          ctx.fillRect(rx, ry, rw, rh);
        }
        ctx.strokeStyle = stroke;
        if (dashed) ctx.setLineDash([5, 4]);
        ctx.strokeRect(rx + 0.5, ry + 0.5, rw - 1, rh - 1);
        if (dashed) ctx.setLineDash([]);
      }
    }

    // Responsive HUD scale based on rendered stage width
    const uiScale = Math.max(0.68, Math.min(1.18, rect.w / 820));

    // 2. Crisp Left-Edge 60 Hz P1 Input History Tape (reconstructed backwards from fIdx)
    if (inCombat) {
      let rowCount = 0;
      let scan = fIdx;
      const minScan = Math.max(0, fIdx - 420);
      const masks = track.masks;
      while (scan >= minScan && rowCount < 9) {
        const m = masks[scan];
        let cnt = 1;
        scan -= 1;
        while (scan >= minScan && masks[scan] === m && cnt < 999) {
          cnt += 1;
          scan -= 1;
        }
        this._histMasks[rowCount] = m;
        this._histCounts[rowCount] = cnt;
        rowCount += 1;
      }

      if (rowCount > 0) {
        const rowH = Math.round(20 * uiScale);
        const pad = Math.round(6 * uiScale);
        const tapeW = Math.round(134 * uiScale);
        const tapeH = Math.round(18 * uiScale) + rowCount * rowH + pad;
        const hx = rect.x + Math.round(10 * uiScale);
        const hy = rect.y + Math.round(rect.h * 0.21);

        ctx.fillStyle = 'rgba(8, 10, 20, 0.78)';
        ctx.fillRect(hx, hy, tapeW, tapeH);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.lineWidth = 1;
        ctx.strokeRect(hx + 0.5, hy + 0.5, tapeW - 1, tapeH - 1);

        const monoFont = `${Math.round(10 * uiScale)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
        ctx.font = `700 ${monoFont}`;
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'left';
        ctx.fillStyle = '#38bdf8';
        ctx.fillText('P1 60HZ INPUTS', hx + pad, hy + Math.round(10 * uiScale));

        const glyphR = 7.2 * uiScale;
        const btnW = Math.round(17 * uiScale);
        const btnH = Math.round(13 * uiScale);

        for (let r = 0; r < rowCount; r += 1) {
          const m = this._histMasks[r];
          const cnt = this._histCounts[r];
          const ry = hy + Math.round(19 * uiScale) + r * rowH + rowH * 0.5;
          this._drawDirGlyph(ctx, hx + pad + glyphR, ry, glyphR, m);

          let bx = hx + pad + Math.round(glyphR * 2 + 6 * uiScale);
          for (let b = 0; b < 6; b += 1) {
            if (m & BTN_BITS[b]) {
              ctx.fillStyle = BTN_COLORS[b];
              ctx.fillRect(bx, ry - btnH * 0.5, btnW, btnH);
              ctx.fillStyle = '#090b12';
              ctx.fillText(BTN_LABELS[b], bx + 2 * uiScale, ry + 0.5);
              bx += btnW + Math.round(2 * uiScale);
              if (bx > hx + tapeW - Math.round(32 * uiScale)) break;
            }
          }
          ctx.fillStyle = r === 0 ? '#f8d830' : 'rgba(226, 232, 240, 0.78)';
          ctx.textAlign = 'right';
          ctx.fillText(`${cnt}f`, hx + tapeW - pad, ry + 0.5);
          ctx.textAlign = 'left';
        }
      }

      // 3. Bottom-Right Crisp Vector Telemetry Pill
      const pillFont = `700 ${Math.round(11 * uiScale)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.font = pillFont;
      const advStr = adv > 0 ? `+${adv}f` : `${adv}f`;
      const text = `ADV ${advStr}  |  PARRY ${parries}  |  COMBO ${combo}  |  STUN ${p2Stun}/64`;
      const tw = ctx.measureText(text).width;
      const pw = Math.ceil(tw + 20 * uiScale);
      const ph = Math.round(24 * uiScale);
      const px = rect.x + rect.w - pw - Math.round(10 * uiScale);
      const py = rect.y + rect.h - ph - Math.round(10 * uiScale);

      ctx.fillStyle = 'rgba(8, 10, 20, 0.84)';
      ctx.fillRect(px, py, pw, ph);
      ctx.strokeStyle = p1ParryFlash ? '#f8d830' : 'rgba(56, 189, 248, 0.65)';
      ctx.lineWidth = p1ParryFlash ? 2 : 1;
      ctx.strokeRect(px + 0.5, py + 0.5, pw - 1, ph - 1);

      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillStyle = p1ParryFlash ? '#f8d830' : '#e2e8f0';
      ctx.fillText(text, px + Math.round(10 * uiScale), py + ph * 0.5 + 0.5);
    }

    ctx.restore();
  }
}
