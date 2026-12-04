"""Create Bandwidth's three original demo recordings and cover images."""

import hashlib
import io
import json
from pathlib import Path
import subprocess
import wave
import zipfile

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from placeholder_label import mark_placeholder


ROOT = Path(__file__).resolve().parents[1]
RATE = 32_000

RELEASES = [
    ("midnight", "Midnight Collective", "night-window", "Night Window", 31),
    ("field", "Field Notes", "salt-lines", "Salt Lines", 29),
    ("soft", "Soft Static", "room-in-the-rain", "A Room in the Rain", 33),
]

# Midnight blues, warm salt dunes and violet electronic waveforms.
COVER_PALETTES = [
    ("#070c23", "#4079b2", "#ffebbf"),
    ("#241221", "#ca704a", "#fff2c8"),
    ("#100921", "#984ec4", "#ffe2f4"),
]

CHORDS = [
    [(48, 55, 60, 63, 67), (44, 51, 55, 60, 67), (51, 58, 62, 67, 70), (46, 53, 57, 62, 65)],
    [(50, 57, 62, 66, 69), (47, 54, 59, 62, 66), (43, 50, 55, 59, 62), (45, 52, 57, 61, 64)],
    [(45, 52, 57, 60, 64), (41, 48, 53, 57, 60), (48, 55, 60, 64, 67), (43, 50, 55, 59, 62)],
]


def tone(note, length, attack, decay, harmonics):
    t = np.arange(round(length * RATE)) / RATE
    frequency = 440 * 2 ** ((note - 69) / 12)
    phase = 2 * np.pi * frequency * t
    sound = sum(amount * np.sin((index + 1) * phase) for index, amount in enumerate(harmonics))
    envelope = np.minimum(t / attack, 1) * np.exp(-t * decay) * np.minimum((length - t) / 0.12, 1)
    return sound * envelope


def mix(buffer, sound, when, level, pan=0):
    start = round(when * RATE)
    end = min(len(buffer), start + len(sound))
    if end <= start:
        return
    stereo = np.sqrt([(1 - pan) / 2, (1 + pan) / 2])
    buffer[start:end] += sound[:end - start, None] * stereo * level


def record(index, seconds, target):
    tempo = (78, 88, 103)[index]
    beat = 60 / tempo
    buffer = np.zeros((seconds * RATE, 2))
    rng = np.random.default_rng(index + 51)

    for bar in range(int(seconds / (beat * 4)) + 1):
        start = bar * beat * 4
        chord = CHORDS[index][bar % 4]
        for step, note in enumerate(chord[:4]):
            pad = tone(note, 4.8 * beat, .4, .31, [1, .12, .05])
            mix(buffer, pad, start + step * .035, (.15, .065, .09)[index], (step - 1.5) * .3)
        order = ((2, 4, 3, 2, 4, 3), (0, 2, 4, 1, 3, 2), (2, 2, 4, 1, 3, 4))[index]
        for step, position in zip((0, .5, 1.5, 2, 2.5, 3.5), order):
            note = chord[position] + (12 if index == 0 and step in (1.5, 3.5) else 0)
            pluck = tone(note, 2.25 * beat, .01, (1.7, 3.6, 2.7)[index], [1, .34, .11, .07])
            hit = start + step * beat
            mix(buffer, pluck, hit, .17, .2)
            mix(buffer, pluck, hit + .35 * beat, .04, -.65)
        if index == 2:
            kick_t = np.arange(RATE // 3) / RATE
            kick = np.sin(2 * np.pi * (49 * kick_t + 13 * (1 - np.exp(-24 * kick_t)))) * np.exp(-18 * kick_t)
            for step in (0, 2.5):
                mix(buffer, kick, start + step * beat, .33)
            tick_t = np.arange(RATE // 12) / RATE
            tick = rng.normal(0, .31, len(tick_t)) * np.exp(-63 * tick_t)
            for step in (.5, 1, 1.5, 2, 3, 3.5):
                mix(buffer, tick, start + step * beat, .14, .35)

    buffer *= .77 / np.max(np.abs(buffer))
    fade_in = RATE // 4
    fade_out = int(1.6 * RATE)
    buffer[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
    buffer[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None]

    wav = io.BytesIO()
    with wave.open(wav, "wb") as writer:
        writer.setparams((2, 2, RATE, 0, "NONE", "not compressed"))
        writer.writeframes((buffer * 32767).astype("<i2").tobytes())
    subprocess.run(
        ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", "pipe:0",
         "-map_metadata", "-1", "-codec:a", "libmp3lame", "-b:a", "96k", str(target)],
        input=wav.getvalue(),
        check=True,
    )


def cover(index, target):
    width, height = 720, 480
    rng = np.random.default_rng(204 + index)
    y, x = np.mgrid[0:height, 0:width]
    grain = rng.normal(0, 4, (height, width))

    if index == 0:
        # Hazy moon, distant hills and the reflection through a dark window.
        moon = np.sqrt((x - 381) ** 2 + (y - 187) ** 2)
        glow = 31 * np.exp(-(moon / 190) ** 2) + 115 * (moon < 74)
        hills = 290 + 12 * np.sin(x / 62) + 16 * np.sin(x / 119 + 2)
        sky = 16 + glow + 8 * np.sin(x / 190 + y / 71)
        reflection = 17 + 64 * np.exp(-((x - 369) / 88) ** 2) * np.exp(-(y - 291) / 120)
        reflection += 14 * np.sin(y * .55 + 3 * np.sin(x / 35)) * np.exp(-((x - 380) / 160) ** 2)
        luminance = np.where(y < hills, sky, reflection) + grain
        frame = Image.fromarray(luminance.clip(0, 255).astype("uint8"))
        draw = ImageDraw.Draw(frame)
        draw.rectangle((183, 54, 542, 426), outline=163, width=2)
        draw.line((227, 54, 227, 426), fill=88, width=1)
        draw.line((183, 352, 542, 352), fill=100, width=1)
    elif index == 1:
        # Interleaved dune faces with a bright strip of salt at the horizon.
        broad = y + 88 * np.sin(x / 260 + .7) + 42 * np.sin(x / 120 - .4)
        ridges = np.maximum(0, np.sin((np.sign(broad) * (np.abs(broad) / 48) ** 1.13)))
        streaks = np.sin(broad / 4 + np.sin(x / 88)) * 7 + np.cos(broad / 15) * 8
        dune = 57 + 133 * ridges + streaks + 26 * np.cos((x - y) / 247)
        horizon = 140 + 21 * np.cos(x / 170)
        luminance = np.where(y < horizon, 177 + (y / 5), dune) + grain
        frame = Image.fromarray(luminance.clip(0, 255).astype("uint8"))
    else:
        # A long exposure of a wave folded into a field of scan lines.
        centre = 255 + 43 * np.sin(x / 43) + 13 * np.cos(x / 12)
        distance = y - centre
        envelope = np.exp(-((x - 354) / 244) ** 2)
        glow = 98 * np.exp(-(distance / 40) ** 2) * envelope
        lines = 104 * np.exp(-(distance / 73) ** 2) * (np.sin(y * .33 + x * .041) ** 16) * envelope
        luminance = 18 + glow + lines + grain + 13 * np.sin(x / 65 + y / 42)
        frame = Image.fromarray(luminance.clip(0, 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.45))

    shadow, midtone, highlight = COVER_PALETTES[index]
    colour = ImageOps.colorize(frame, shadow, highlight, midtone)
    mark_placeholder(colour).save(target, "WEBP", quality=83)


def main():
    for index, (artist_id, artist, track_id, title, duration) in enumerate(RELEASES):
        path = ROOT / "artists" / artist_id
        cover(index, path / "cover.webp")
        record(index, duration, path / "track.mp3")
        audio = (path / "track.mp3").read_bytes()
        manifest = {
            "schema": 1,
            "fixture": True,
            "artist": {"id": artist_id, "name": artist, "site": "index.html"},
            "tracks": [{
                "id": track_id,
                "title": title,
                "durationSeconds": duration,
                "audio": "track.mp3",
                "mime": "audio/mpeg",
                "bytes": len(audio),
                "sha256": hashlib.sha256(audio).hexdigest(),
                "artwork": "cover.webp",
                "allowPrefetch": False,
                "provenance": "Original synthetic recording generated for the Bandwidth prototype.",
            }],
        }
        (path / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    package_midnight()


def package_midnight():
    with zipfile.ZipFile(ROOT / "assets" / "midnight-site.zip", "w", zipfile.ZIP_DEFLATED) as archive:
        for item in sorted((ROOT / "artists" / "midnight").iterdir()):
            info = zipfile.ZipInfo("midnight-collective/" + item.name)
            info.external_attr = 0o100644 << 16
            archive.writestr(info, item.read_bytes(), compress_type=zipfile.ZIP_DEFLATED)


if __name__ == "__main__":
    main()
