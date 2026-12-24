#!/usr/bin/env python3
"""Turn a narrated playtest recording into timed notes with a picture for each.

    python3 scripts/playtest-notes.py recording.mp4 out-folder

Writes notes.md (time, words, picture), transcript.json and shots/. Speech goes to
ElevenLabs speech-to-text, so it needs the api.elevenlabs.io secret that the project's
cloud environment already has. The video itself never leaves this machine.
"""
import json
import subprocess
import sys
from pathlib import Path

GAP = 1.5       # seconds of silence that end a note
LONGEST = 25.0  # split a note that runs longer than this at the next sentence end


def run(*cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout


def group(words):
    """Group timed words into notes, splitting on pauses and on long sentences."""
    notes, cur = [], []
    for w in words:
        if w.get("type") != "word":
            continue
        if cur:
            long = w["end"] - cur[0]["start"] > LONGEST
            if w["start"] - cur[-1]["end"] > GAP or (long and cur[-1]["text"][-1] in ".?!"):
                notes.append(cur)
                cur = []
        cur.append(w)
    if cur:
        notes.append(cur)
    return [(n[0]["start"], n[-1]["end"], " ".join(w["text"].strip() for w in n)) for n in notes]


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    video, out = Path(sys.argv[1]), Path(sys.argv[2])
    (out / "shots").mkdir(parents=True, exist_ok=True)
    audio = out / "voice.mp3"
    run("ffmpeg", "-y", "-v", "error", "-i", str(video), "-vn", "-ac", "1", "-ar", "16000", "-b:a", "48k", str(audio))
    reply = run("curl", "-sS", "--fail-with-body", "-m", "600", "https://api.elevenlabs.io/v1/speech-to-text",
                "-H", "xi-api-key: injected-by-proxy", "-F", "model_id=scribe_v2",
                "-F", "timestamps_granularity=word", "-F", f"file=@{audio}")
    (out / "transcript.json").write_text(reply)
    lines = [f"# Playtest notes: {video.name}", ""]
    for start, end, text in group(json.loads(reply)["words"]):
        stamp = f"{int(start // 60)}:{int(start % 60):02d}"
        shot = f"shots/{int(start):05d}.jpg"
        run("ffmpeg", "-y", "-v", "error", "-ss", f"{start:.2f}", "-i", str(video), "-frames:v", "1",
            "-vf", "scale=1280:-2", "-q:v", "3", str(out / shot))
        lines += [f"## {stamp}", "", text, "", f"![{stamp}]({shot})", ""]
    (out / "notes.md").write_text("\n".join(lines))
    print(f"{out / 'notes.md'}: {(len(lines) - 2) // 6} notes")


if __name__ == "__main__":
    main()
