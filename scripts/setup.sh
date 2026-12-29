#!/usr/bin/env bash
# Semak dan pasang semua alat untuk buat video animasi 2D.
# Guna: bash scripts/setup.sh   (selamat dijalankan berulang kali)
cd "$(dirname "$0")/.." || exit 1
export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1
gagal=0
lapor() { # nama, status (0 = ok), butiran
  if [ "$2" -eq 0 ]; then echo "✅ $1: $3"; else echo "❌ $1: $3"; gagal=1; fi
}
node_ok() { node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>22||(a===22&&b>=19)?0:1)' 2>/dev/null; }
sudo_=""; [ "$(id -u)" -ne 0 ] && sudo_="sudo"

# 1. Node.js (HyperFrames perlukan 22.19 ke atas)
if ! node_ok; then
  export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"; [ -s "$NVM_DIR/nvm.sh" ] || NVM_DIR=/opt/nvm
  # shellcheck disable=SC1091
  [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh" && nvm install 22 >/dev/null 2>&1
fi
node_ok; lapor "Node.js" $? "$(node -v 2>/dev/null || echo 'tiada') (perlu 22.19 ke atas)"

# 2. FFmpeg
if ! command -v ffmpeg >/dev/null || ! command -v ffprobe >/dev/null; then
  $sudo_ apt-get update -qq >/dev/null 2>&1; $sudo_ apt-get install -y -qq ffmpeg >/dev/null 2>&1
fi
command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null
lapor "FFmpeg" $? "$(ffmpeg -version 2>/dev/null | awk 'NR==1{print $3}')"

# 3. HyperFrames + GSAP (versi tetap dalam package-lock.json)
npm ci --no-audit --no-fund --loglevel=error
v=$(npx --no-install hyperframes --version 2>/dev/null); [ -n "$v" ]; lapor "HyperFrames" $? "${v:-gagal dipasang}"

# 4. Chrome
chrome=$(npx --no-install hyperframes browser path 2>/dev/null | tail -1)
if [ ! -x "$chrome" ]; then
  npx --no-install hyperframes browser ensure >/dev/null 2>&1
  chrome=$(npx --no-install hyperframes browser path 2>/dev/null | tail -1)
fi
[ -x "$chrome" ] && cv=$("$chrome" --version 2>/dev/null); lapor "Chrome" $? "${cv:-tidak dijumpai}"

# 5. Fail yang disimpan dalam repo
[ -f .claude/skills/hyperframes/SKILL.md ]; lapor "Skill HyperFrames" $? ".claude/skills/"
[ -s vendor/gsap.min.js ] && cmp -s vendor/gsap.min.js node_modules/gsap/dist/gsap.min.js
lapor "GSAP" $? "vendor/gsap.min.js $(grep -om1 'GSAP [0-9.]*' vendor/gsap.min.js 2>/dev/null)"

exit $gagal
