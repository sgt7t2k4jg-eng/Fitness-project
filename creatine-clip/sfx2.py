"""SFX engine v2: stereo, layered, filtered, with a reverb send. No music.
Usage: python3 sfx2.py timeline.json out.wav
Event types: whoosh, whip, riser, impact, boom, pop, bubble, click, tick, swish, flash, ding, glitch, rumble, type
"""
import json
import sys
import wave

import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
tl = json.load(open(sys.argv[1]))
out_path = sys.argv[2]
N = int(SR * tl["DURATION"])
L = np.zeros(N + 3 * SR)
R = np.zeros(N + 3 * SR)
SEND = np.zeros(N + 3 * SR)  # mono reverb send
rng = np.random.default_rng(11)


def tt(d):
    return np.arange(int(d * SR)) / SR


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], btype="band", fs=SR, output="sos"), x)


def lp(x, f, order=2):
    return sosfilt(butter(order, f, btype="low", fs=SR, output="sos"), x)


def hp(x, f, order=2):
    return sosfilt(butter(order, f, btype="high", fs=SR, output="sos"), x)


def sweep_filter(noise, f0, f1, steps=24, width=0.6):
    """band-pass noise whose centre moves f0 -> f1 (piecewise)."""
    n = len(noise)
    out = np.zeros(n)
    edges = np.linspace(0, n, steps + 1).astype(int)
    win = np.hanning(2 * (edges[1] - edges[0]) + 2)
    for k in range(steps):
        fc = f0 * (f1 / f0) ** (k / max(1, steps - 1))
        lo, hi = max(30, fc * (1 - width / 2)), min(SR / 2 - 100, fc * (1 + width / 2))
        a, b = max(0, edges[k] - (edges[1] - edges[0]) // 2), min(n, edges[k + 1] + (edges[1] - edges[0]) // 2)
        seg = bp(noise[a:b], lo, hi)
        w = np.hanning(len(seg))
        out[a:b] += seg * w
    return out


def put(sig, at, gain=1.0, pan=0.0, send=0.15):
    """pan -1 (left) .. 1 (right); pan may be an array (moving)."""
    i = int(max(0, at) * SR)
    n = min(len(sig), len(L) - i)
    if n <= 0:
        return
    s = sig[:n] * gain
    p = pan[:n] if isinstance(pan, np.ndarray) else pan
    gl = np.cos((p + 1) * np.pi / 4)
    gr = np.sin((p + 1) * np.pi / 4)
    L[i:i + n] += s * gl
    R[i:i + n] += s * gr
    SEND[i:i + n] += s * send


def env_ad(t, a, d):
    return np.minimum(1, t / max(1e-4, a)) * np.exp(-np.maximum(0, t - a) / max(1e-4, d))


# ---------------- sound designs ----------------
def s_whoosh(dur=0.45, up=True):
    t = tt(dur)
    n = rng.standard_normal(len(t))
    body = sweep_filter(n, 300 if up else 4000, 4000 if up else 300)
    shape = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.6
    tone = np.sin(2 * np.pi * np.cumsum(np.linspace(90, 40, len(t))) / SR) * shape * 0.35
    return body * shape * 2.2 + tone, np.linspace(-0.8, 0.8, len(t))


def s_whip(dur=0.28):
    t = tt(dur)
    n = rng.standard_normal(len(t))
    body = sweep_filter(n, 6000, 500, steps=16, width=0.8)
    shape = (t / dur) ** 0.4 * np.exp(-t / (dur * 0.35))
    return body * shape * 3.0, np.linspace(0.9, -0.9, len(t))


def s_riser(dur=0.8):
    t = tt(dur)
    n = rng.standard_normal(len(t))
    body = sweep_filter(n, 400, 7000, steps=30, width=0.5)
    shape = (t / dur) ** 2.2
    f = 200 + 900 * (t / dur) ** 2
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * shape * 0.25
    return body * shape * 1.6 + tone


def s_impact():
    t = tt(1.2)
    sub = np.sin(2 * np.pi * np.cumsum(55 * np.exp(-t * 2.0) + 38) / SR) * np.exp(-t * 3.2)
    crack = hp(rng.standard_normal(len(t)), 1800) * np.exp(-t * 60) * 0.6
    body = lp(rng.standard_normal(len(t)), 900) * np.exp(-t * 14) * 0.9
    return sub * 1.0 + crack + body


def s_boom():
    t = tt(1.8)
    sub = np.sin(2 * np.pi * np.cumsum(70 * np.exp(-t * 1.5) + 30) / SR) * np.exp(-t * 1.8)
    rumble = lp(rng.standard_normal(len(t)), 220) * np.exp(-t * 2.5) * 1.2
    return sub + rumble


def s_pop(p=1.0):
    t = tt(0.16)
    f = 380 * p + 900 * p * np.exp(-t * 60)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(t, 0.002, 0.045)
    click = hp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 400) * 0.4
    return s + click


def s_bubble(p=1.0):
    t = tt(0.12)
    f = 500 * p * (1 + 2.5 * t / 0.12)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / 0.12) ** 2


def s_click(p=1.0):
    t = tt(0.04)
    return bp(rng.standard_normal(len(t)), 2500 * p, min(16000, 7000 * p)) * np.exp(-t * 260) * 2.2 + \
        np.sin(2 * np.pi * 1800 * p * t) * np.exp(-t * 300) * 0.5


def s_swish(dur=0.16):
    t = tt(dur)
    return hp(rng.standard_normal(len(t)), 2500) * np.sin(np.pi * t / dur) ** 2 * 1.3


def s_flash():
    t = tt(0.5)
    return hp(rng.standard_normal(len(t)), 1500) * env_ad(t, 0.001, 0.08) * 1.6 + s_impact()[: len(t)] * 0.4


def s_ding(f=1568.0):
    t = tt(1.4)
    s = sum(a * np.sin(2 * np.pi * f * m * t) for m, a in ((1, 1), (2.01, .4), (3.03, .18), (4.2, .08)))
    return s * env_ad(t, 0.003, 0.35) * 0.6


def s_glitch():
    t = tt(0.22)
    sq = np.sign(np.sin(2 * np.pi * (180 + 900 * (rng.random(len(t)) > .7)) * t))
    gate = (np.sin(2 * np.pi * 38 * t) > 0)
    return bp(sq * gate, 300, 5000) * 0.5


def s_rumble(dur=1.0):
    t = tt(dur)
    return lp(rng.standard_normal(len(t)), 160) * np.sin(np.pi * t / dur) * 1.4


def s_type(p=1.0):
    t = tt(0.03)
    return bp(rng.standard_normal(len(t)), 1500, 6000) * np.exp(-t * 400) * 1.5


for ev in tl["sfx"]:
    ty, at, g = ev["type"], ev["at"], ev.get("gain", 1.0)
    pan = ev.get("pan", 0.0)
    if ty == "whoosh":
        s, pn = s_whoosh(ev.get("dur", 0.45), ev.get("up", True)); put(s, at, g, pn, 0.25)
    elif ty == "whip":
        s, pn = s_whip(ev.get("dur", 0.28)); put(s, at, g, pn, 0.2)
    elif ty == "riser":
        put(s_riser(ev.get("dur", 0.8)), at, g, 0, 0.3)
    elif ty == "impact":
        put(s_impact(), at, g, 0, 0.35)
    elif ty == "boom":
        put(s_boom(), at, g, 0, 0.4)
    elif ty == "pop":
        put(s_pop(ev.get("p", 1.0)), at, g, pan, 0.15)
    elif ty == "bubble":
        put(s_bubble(ev.get("p", 1.0)), at, g, pan, 0.12)
    elif ty in ("click", "tick"):
        put(s_click(ev.get("p", 1.0)), at, g, pan, 0.08)
    elif ty == "swish":
        put(s_swish(ev.get("dur", 0.16)), at, g, pan, 0.15)
    elif ty == "flash":
        put(s_flash(), at, g, 0, 0.3)
    elif ty == "ding":
        put(s_ding(ev.get("p", 1568.0)), at, g, pan, 0.35)
    elif ty == "glitch":
        put(s_glitch(), at, g, pan, 0.1)
    elif ty == "rumble":
        put(s_rumble(ev.get("dur", 1.0)), at, g, 0, 0.2)
    elif ty == "type":
        put(s_type(ev.get("p", 1.0)), at, g, pan, 0.05)
    else:
        raise SystemExit(f"unknown sfx type {ty}")

# reverb: exponentially decaying stereo noise IR (~1.1 s), mixed from the send bus
ir_t = tt(1.1)
irL = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 5.5)
irR = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 5.5)
irL, irR = lp(irL, 6000), lp(irR, 6000)
wetL = fftconvolve(SEND, irL)[: len(L)] * 0.08
wetR = fftconvolve(SEND, irR)[: len(R)] * 0.08
L += wetL
R += wetR

L, R = L[:N], R[:N]
# gentle bus compression (soft clip) + normalise to -1 dBFS
mix = np.stack([L, R])
mix = np.tanh(mix * 1.4) / np.tanh(1.4)
mix *= 10 ** (-1.0 / 20) / max(1e-9, np.max(np.abs(mix)))
fade = int(.05 * SR)
mix[:, -fade:] *= np.linspace(1, 0, fade)
pcm = (mix.T * 32767).astype("<i2")
with wave.open(out_path, "wb") as f:
    f.setnchannels(2)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes(pcm.tobytes())
print(f"wrote {out_path} ({N / SR:.2f}s, v2 engine)")
