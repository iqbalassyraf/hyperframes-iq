#!/usr/bin/env python3
"""
Safe, non-destructive broadcast audio mastering & optional music ducking for Archtificial videos.

Design principles:
1. Measure raw SNR / loudness / noise floor FIRST before touching audio.
2. Never double-denoise: skip afftdn completely when raw NoiseFloor < -65 dB.
3. Preserve natural voice warmth (gentle 2:1 compression, 80 Hz high-pass, -14 LUFS / -1.5 dBTP).
4. Optional music bed mixed at -27 dB with automatic sidechain ducking under speech.
"""

import argparse
import os
import re
import subprocess
import sys
import wave
import numpy as np


def probe_audio(input_path: str) -> dict:
    """Extract temporary 16 kHz mono WAV and measure Speech(p90), NoiseFloor(p10), SNR, Peak, LUFS."""
    tmp_wav = "/tmp/_probe_audio_check.wav"
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", input_path, "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", tmp_wav],
        check=True,
    )
    with wave.open(tmp_wav, "rb") as wf:
        sr = wf.getframerate()
        raw = wf.readframes(wf.getnframes())
    os.remove(tmp_wav)

    x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    win = int(sr * 0.1)
    n = max(1, len(x) // win)
    rms = np.sqrt(np.mean(x[: n * win].reshape(n, win) ** 2, axis=1) + 1e-12)
    db = 20.0 * np.log10(rms)
    noise_floor = float(np.percentile(db, 10))
    speech_lvl = float(np.percentile(db, 90))
    peak_db = float(20.0 * np.log10(np.max(np.abs(x)) + 1e-12))

    p = subprocess.run(
        ["ffmpeg", "-t", "90", "-i", input_path, "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
    )
    lufs_m = re.findall(r"I:\s+([-\d.]+)\s+LUFS", p.stderr)
    lufs = float(lufs_m[-1]) if lufs_m else None

    return {
        "speech_p90_db": round(speech_lvl, 1),
        "noise_floor_p10_db": round(noise_floor, 1),
        "snr_db": round(speech_lvl - noise_floor, 1),
        "peak_db": round(peak_db, 1),
        "lufs": lufs,
        "needs_denoise": noise_floor > -62.0,
    }


def build_voice_chain(stats: dict) -> str:
    """Build gentle voice filter chain; bypasses afftdn when recording is already clean."""
    steps = ["highpass=f=80"]
    if stats["needs_denoise"]:
        # Gentle spectral denoise + soft gate only when raw hiss is actually detected
        steps.append("afftdn=nr=11:nf=-48:tn=1")
        steps.append("lowpass=f=14500")
        steps.append("agate=threshold=-44dB:ratio=2.0:attack=10:release=180")
    steps.append("acompressor=threshold=-18dB:ratio=2.0:attack=15:release=160:makeup=1.5")
    steps.append("loudnorm=I=-14:TP=-1.5:LRA=11")
    return ",".join(steps)


def main():
    parser = argparse.ArgumentParser(description="Adaptive broadcast audio mastering for Archtificial videos.")
    parser.add_argument("input", help="Input video or audio file")
    parser.add_argument("--probe", action="store_true", help="Measure raw audio metrics only (no output file)")
    parser.add_argument("--out", help="Output WAV/M4A path (required unless --probe)")
    parser.add_argument("--music", help="Optional background music track (.m4a/.mp3/.wav) to duck under speech")
    parser.add_argument("--music-db", type=float, default=-27.0, help="Background music bed level relative to full scale (default: -27 dB)")
    parser.add_argument("--preview-20s", action="store_true", help="Export only the first 20 seconds for quick listening QA")
    args = parser.parse_args()

    if not os.path.exists(args.input):
        print(f"Error: File not found: {args.input}", file=sys.stderr)
        sys.exit(1)

    stats = probe_audio(args.input)
    mode = "GENTLE DENOISE (hiss detected > -62 dB)" if stats["needs_denoise"] else "BYPASS DENOISE (raw mic already clean)"
    print(f"File       : {args.input}")
    print(f"Speech p90 : {stats['speech_p90_db']} dB")
    print(f"Noise p10  : {stats['noise_floor_p10_db']} dB")
    print(f"SNR        : {stats['snr_db']} dB")
    print(f"Peak / LUFS: {stats['peak_db']} dB / {stats['lufs']} LUFS")
    print(f"Strategy   : {mode}")

    if args.probe:
        return

    if not args.out:
        print("Error: --out is required when not using --probe", file=sys.stderr)
        sys.exit(1)

    chain = build_voice_chain(stats)
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    dur_args = ["-t", "20"] if args.preview_20s else []

    if args.music:
        if not os.path.exists(args.music):
            print(f"Error: Music file not found: {args.music}", file=sys.stderr)
            sys.exit(1)
        # Sidechain-duck background music smoothly beneath mastered voice
        fc = (
            f"[0:a]{chain},asplit=2[voice][sc];"
            f"[1:a]aloop=loop=-1:size=2e+09,volume={args.music_db}dB[bgm];"
            f"[bgm][sc]sidechaincompress=threshold=0.02:ratio=4:attack=25:release=350[ducked];"
            f"[voice][ducked]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.89[outa]"
        )
        cmd = ["ffmpeg", "-y", "-v", "error", *dur_args, "-i", args.input, "-i", args.music, "-filter_complex", fc, "-map", "[outa]", "-ar", "48000", "-ac", "2", args.out]
    else:
        cmd = ["ffmpeg", "-y", "-v", "error", *dur_args, "-i", args.input, "-vn", "-af", chain, "-ar", "48000", "-ac", "2", args.out]

    subprocess.run(cmd, check=True)
    print(f"Mastered audio written -> {args.out}")


if __name__ == "__main__":
    main()
