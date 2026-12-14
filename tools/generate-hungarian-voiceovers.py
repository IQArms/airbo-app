from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
SCRIPT_DIR = ROOT / "docs" / "video-scripts"
OUT_DIR = ROOT / "output" / "voiceovers"
OUT_DIR.mkdir(parents=True, exist_ok=True)
VOICE = "hu-HU-NoemiNeural"

def narration(text: str) -> str:
    parts = re.findall(r"\*\*Narráció:\*\*\s*[„\"]([^”\"]+)[”\"]", text)
    return " ".join(parts).strip()

for source in sorted(SCRIPT_DIR.glob("*.md")):
    text = narration(source.read_text(encoding="utf-8"))
    if not text:
        raise SystemExit(f"No narration found: {source.name}")
    target = OUT_DIR / f"{source.stem}.mp3"
    if target.exists() and target.stat().st_size > 0:
        print(f"skip {target.name}")
        continue
    try:
        subprocess.run([
            "python", "-m", "edge_tts", "--voice", VOICE,
            "--text", text, "--write-media", str(target),
        ], check=True, timeout=90)
        if target.exists() and target.stat().st_size > 0:
            print(f"created {target.name}", flush=True)
        else:
            print(f"failed empty output {target.name}", flush=True)
    except subprocess.TimeoutExpired:
        target.unlink(missing_ok=True)
        print(f"timeout {target.name}", flush=True)
    except subprocess.CalledProcessError as error:
        target.unlink(missing_ok=True)
        print(f"failed {target.name}: {error.returncode}", flush=True)
