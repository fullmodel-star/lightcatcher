"""把 index.html 用到的 Tabler 線條圖示（MIT）做成內嵌 <svg> sprite，寫進 index.html 的標記之間。

    npm pack @tabler/icons@3.19.0   （在暫存資料夾）→ tar xzf →
    python _tools/build_icon_sprite.py <解開後的 package 資料夾>

2026-11-08 深層畫面稽核修正建立（做法照 605 _tools/build_icon_sprite.py）：
- 內容區原本混用彩色 emoji（主行動鈕 🔭、說明頁標題 🔥☁️✨💙💎、景點詳情下半 ☁️🔥ℹ️🎯…），
  跟 v0.19 已改線條圖示的上半部（天色時鐘、大景機率）兩種風格；這次全部改成同一套 Tabler 線條圖示。
- 版本固定 3.19.0（跟 v0.19 內嵌的導覽列圖示、vendor/tabler-icons.LICENSE.txt 同一版）。
- 只收下面 ICONS 用到的圖示；新增圖示＝加進 ICONS 後重跑，不要手改 sprite。
- JS 用 ic('名稱') 產生 <svg><use href="#ti-名稱"/></svg>；靜態 HTML 直接寫同樣的 <use>。
- index.html 是 LF：二進位讀寫，只換標記之間的內容，其他位元組不動。
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HTML = ROOT / "index.html"
START = b"<!-- TABLER_SPRITE_START"
END = b"<!-- TABLER_SPRITE_END -->"

# (sprite id, Tabler 檔名) — 全部 outline
ICONS = [
    # 現象（v0.19 起就用這五個）
    ("flame", "flame"),
    ("cloud", "cloud"),
    ("moon-stars", "moon-stars"),
    ("diamond", "diamond"),
    ("sun-moon", "sun-moon"),
    ("sunrise", "sunrise"),
    ("sunset", "sunset"),
    # 操作／段落標題
    ("telescope", "telescope"),
    ("sparkles", "sparkles"),
    ("map", "map"),
    ("map-pin", "map-pin"),
    ("current-location", "current-location"),
    ("satellite", "satellite"),
    ("star", "star"),
    ("trash", "trash"),
    ("palette", "palette"),
    ("chart-bar", "chart-bar"),
    ("info-circle", "info-circle"),
    ("target", "target"),
    ("paperclip", "paperclip"),
    ("circle-check", "circle-check"),
    ("snowflake", "snowflake"),
]
# 不收：頁尾「📲 安裝到桌面」與 iOS 引導彈窗的 📲 ⬆️ 屬家族注入區塊（RIDGELINE_INSTALL，全家族同一份），不在 App 端改。


def symbol(pkg: Path, sid: str, name: str) -> str:
    svg = (pkg / "icons" / "outline" / f"{name}.svg").read_text(encoding="utf-8")
    paths = re.findall(r"<path[^>]*/>", svg)
    paths = [p for p in paths if 'stroke="none"' not in p]  # 去掉 24x24 透明底框
    if not paths:
        raise SystemExit(f"[FAIL] outline/{name}.svg 沒有可用的 path")
    return f'<symbol id="ti-{sid}" viewBox="0 0 24 24">{"".join(paths)}</symbol>'


def main() -> None:
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    pkg = Path(sys.argv[1])
    ver = re.search(r'"version"\s*:\s*"([^"]+)"', (pkg / "package.json").read_text(encoding="utf-8")).group(1)
    if ver != "3.19.0":
        print(f"[警告] package 版本是 {ver}，不是 3.19.0；授權檔與導覽列圖示是 3.19.0")
    syms = "".join(symbol(pkg, sid, name) for sid, name in ICONS)
    block = (
        f"<!-- TABLER_SPRITE_START：Tabler Icons {ver}（MIT，vendor/tabler-icons.LICENSE.txt），"
        f"由 _tools/build_icon_sprite.py 產生，勿手改 -->\n"
        f'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">'
        f"{syms}</svg>\n"
    ).encode("utf-8") + END

    raw = HTML.read_bytes()
    if START in raw:
        a = raw.index(START)
        b = raw.index(END, a) + len(END)
        raw = raw[:a] + block + raw[b:]
    else:
        # 放在主程式 <script> 前（不放 <body> 開頭：品牌檢核 A1 會把頁首前的 inline SVG 當成手刻山形）
        anchor = b'<script src="./vendor/suncalc.js"></script>\n'
        if raw.count(anchor) != 1:
            raise SystemExit("[FAIL] 找不到唯一的 suncalc.js <script>")
        i = raw.index(anchor)
        raw = raw[:i] + block + b"\n" + raw[i:]
    HTML.write_bytes(raw)
    # 檢查：index.html 用到的 #ti- 都在 sprite 裡
    text = raw.decode("utf-8")
    have = {sid for sid, _ in ICONS}
    used = set(re.findall(r"#ti-([a-z0-9-]+)", text)) | set(re.findall(r"\bic\('([a-z0-9-]+)'", text))
    used |= set(re.findall(r"'([a-z0-9-]+)'", re.search(r"const KIND_ICON = \{([^}]*)\}", text).group(1)))
    missing = sorted(used - have)
    if missing:
        raise SystemExit(f"[FAIL] index.html 用到但 sprite 沒有：{missing}")
    print(f"[OK] sprite {len(ICONS)} 個圖示（{len(syms) / 1024:.1f} KB）；用到的都在")


if __name__ == "__main__":
    main()
