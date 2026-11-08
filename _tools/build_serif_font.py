"""把 Noto Serif TC（思源宋體）裁成「只含本 App 標題類文字＋景點名」的小字型 → vendor/serif-ui/

    python _tools/build_serif_font.py [NotoSerifTC-VF.ttf 的路徑，預設 C:/Windows/Fonts/NotoSerifTC-VF.ttf]
    （需要 fonttools＋brotli：pip install fonttools brotli）

2026-11-08 深層畫面稽核修正建立（做法照 604 _tools/build_serif_font.py）。
- 來源：Noto Serif TC 2.002（Google／Adobe，SIL OFL-1.1；全文在 vendor/serif-ui/LICENSE.txt）。
  name 表沒有 Reserved Font Name；照慣例仍把字型內部名稱改成「LC Serif」，版權（0）、商標（7）、授權（13、14）原樣保留。
  CSS font-family 用 "LC Serif"。
- 只輸出一個靜態字重 700（從可變字型 wght 軸取實例）。
- 收字範圍：只收「會用宋體顯示」的字——index.html 裡 h2／h3／summary／App 名／分數卡標題／儀表標籤／
  主行動鈕／導覽列的文字、KIND_META 等標籤字串、data/spots.json 每個景點的 name，再加 ASCII 與數字。
  長段說明文字仍用系統黑體，不收（不然整份說明頁的字都要進來，檔案會變大）。
- **改了標題文字或景點資料後要重跑**（缺字會退回系統宋體／黑體，不會變豆腐，但字型會混）。
"""
import json
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
OUTDIR = ROOT / "vendor" / "serif-ui"
OUT = OUTDIR / "lc-serif-700.woff2"
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("C:/Windows/Fonts/NotoSerifTC-VF.ttf")
FAMILY = "LC Serif"


def wanted(ch: str) -> bool:
    cp = ord(ch)
    return (0x3000 <= cp <= 0x303F or 0x3400 <= cp <= 0x9FFF or 0xFF00 <= cp <= 0xFFEF
            or 0x2010 <= cp <= 0x2027 or ch in "·×→←↑↓…｜°～")


def strip_tags(s: str) -> str:
    return re.sub(r"<[^>]+>", "", s)


def texts() -> str:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    parts = []
    # 標題類元素（靜態 HTML 與 JS 樣板字串都掃）
    for m in re.finditer(r"<(h2|h3|h4|summary)\b[^>]*>(.*?)</\1>", html, re.S):
        parts.append(strip_tags(m.group(2)))
    for m in re.finditer(r'class="(?:rl-title|score-title|gl|pick-name|lb-name|cta|sub2)"[^>]*>(.*?)</(?:div|span|button)>', html, re.S):
        parts.append(strip_tags(m.group(1)))
    # 導覽列文字
    nav = re.search(r'<nav id="nav">(.*?)</nav>', html, re.S)
    if not nav:
        print("[FAIL] index.html 找不到 <nav id=\"nav\">"); sys.exit(1)
    parts.append(strip_tags(nav.group(1)))
    # JS 裡的標籤字串（KIND_META label、三日預測欄名、主行動鈕改字、各種「…指數」標題）
    for m in re.finditer(r"(?:label|head):\s*'([^']*)'", html):
        parts.append(m.group(1))
    for m in re.finditer(r"'([^'\n]{1,24})'", html):
        s = m.group(1)
        if s.endswith("指數") or "看今天哪裡最好拍" in s or "掃描中" in s:
            parts.append(s)
    data = json.loads((ROOT / "data" / "spots.json").read_text(encoding="utf-8"))
    rows = data.get("spots") or []
    if len(rows) < 50:
        print(f"[FAIL] data/spots.json 只讀到 {len(rows)} 筆，格式可能變了"); sys.exit(1)
    parts.extend(str(r.get("name", "")) for r in rows)
    # 標題右側的日期（例「10/19 (一)」）由程式產生星期字，原始碼裡找不到全部七個
    parts.append("日一二三四五六")
    ascii_ = {chr(c) for c in range(0x20, 0x7F)}
    body = ascii_ | {ch for ch in "".join(parts) if wanted(ch)}
    return "".join(sorted(body))


def build(text: str, weight: int, out: Path) -> None:
    font = TTFont(SRC)
    opts = subset.Options()
    opts.flavor = None
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    sub = subset.Subsetter(options=opts)
    sub.populate(text=text)
    sub.subset(font)
    font = instancer.instantiateVariableFont(font, {"wght": weight})
    style = "Bold"
    ps = "LCSerif-" + style
    for rec in list(font["name"].names):
        if rec.nameID in (1, 16, 21):
            rec.string = FAMILY
        elif rec.nameID in (2, 17, 22):
            rec.string = style
        elif rec.nameID == 4:
            rec.string = f"{FAMILY} {style}"
        elif rec.nameID == 6:
            rec.string = ps
        elif rec.nameID == 3:
            rec.string = ps + ";subset-402"
    font.flavor = "woff2"
    out.parent.mkdir(parents=True, exist_ok=True)
    font.save(out)
    n = sum(1 for c in text if ord(c) > 0x7F)
    print(f"[OK] {out.relative_to(ROOT)}：{out.stat().st_size / 1024:.0f} KB，收 {n} 個非 ASCII 字")


def main() -> None:
    build(texts(), 700, OUT)
    if not (OUTDIR / "LICENSE.txt").exists():
        print("[提醒] vendor/serif-ui/LICENSE.txt 不存在，請放 OFL 1.1 全文")


if __name__ == "__main__":
    main()
