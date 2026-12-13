# 402 光影獵人 LightCatcher

**最新（2026-12-13，啟動畫面底色改米白）：sw lightcatcher-v61（已 commit、已部署 `3e912f84`）**：manifest 與開場淺色底 #3A3B7A→#F7F3EC（藍紫底配綠 icon 不搭）。詳見更新記錄.md。

**最新（2026-12-11，開場畫面改 D 專屬插畫版「取景框」，每次開啟都出現）：v0.29／sw lightcatcher-v59（已 commit、已部署 `6464ae27`）**：manifest 啟動底色同步改 #3A3B7A（＝開場底）。v58＝同日安裝圖示換 GPT 插畫光影版（已部署 `4a3981f2`）。詳見更新記錄.md。

**前一版（2026-12-02，分享卡換放大版母版）：v0.28／sw lightcatcher-v57（已 commit、已部署 `366b484a`）**：2026-12-02 分享卡換放大版母版（?v=20261202），詳見更新記錄.md。

**前一版（2026-12-01，manifest 啟動底色）：v0.28／sw lightcatcher-v56（已 commit、已部署 `81cddb07`）**：manifest `background_color` #141E2B→#EDF3F1（App 第一畫面淺色主背景；原本每次從主畫面打開先閃深藍）。theme-color 原本就對，不動。詳見更新記錄.md。

**前一版（2026-11-28，安裝圖示換成 v5 光影署名版，老闆 2026-11-28 核准）：v0.28／sw lightcatcher-v55（已 commit、已部署 `6d89d5f6`）**：icon-192／512／180、maskable-192／512、apple-touch-icon、favicon-32、分享卡 og-lightcatcher.png 全換（og:image ?v=20261128）。詳見更新記錄.md。

**最新（2026-11-26，手機主畫面 icon 字放大）：v0.27／sw lightcatcher-v54（已 commit、已部署 `93008323`）**：只換 icon-maskable-192／512（字放大），桌面／網站版不動。詳見更新記錄.md。

**本機最新（2026-11-08，第二、三層美化補洞）：v0.26／sw lightcatcher-v53（已 commit、未部署）**：內容區 emoji 全換 Tabler 線條圖示（sprite，`_tools/build_icon_sprite.py`）、標題改自帶思源宋體子集 LC Serif（`_tools/build_serif_font.py`，107KB）、地圖彈窗／iOS 引導深色、頁尾山形深色換官方白色圖、theme-color 淺深兩版。`_spec/core.mjs` 126/0、`_tools/score_tests.mjs` 110/0、品牌檢核 0 FAIL。見 `更新記錄.md`。

**本機最新（2026-10-24，缺資料不當 0）：v0.25／sw lightcatcher-v52（未 commit、未部署）**：`buildH` 平均只算有效數字、全無效回 null；火燒雲／觀星／藍調缺關鍵欄位比照雲海顯示「無法判斷」、不亮大景預警；缺氣溫露點不畫雲層高度計。有資料時分數逐位元不變。`_spec/core.mjs` 126/0、`_tools/score_tests.mjs` 110/0（原 7 條已知 bug 已轉一般斷言）。見 `更新記錄.md`。

**本機最新（2026-10-20，離線要有但不能擋更新）：v0.24／sw lightcatcher-v51（已 commit、未部署）**：sw 檔頭 RL_FRESH（網頁／程式／資料 network-first，4 秒退快取）＋頁尾 RL_UPDATE_OPEN（打開 10 秒內有已下載好的新版就換）；原 controllerchange 與 RL 共用 `window.__rlUpdReload`，只重整一次。見 `更新記錄.md`。

**本機最新（2026-10-20，文字量調整第二波）：v0.23／sw lightcatcher-v50（已 commit、未部署）**：頁尾免責收成一行「⚠ 使用前須知 ›」（brand_inject `--footer-only`，全文仍在 DOM）；紅線清單 `_spec\紅線.txt`。見 `更新記錄.md`。

**本機最新（2026-10-20）：v0.22／sw lightcatcher-v48（未部署、未 commit）**：雲海改看「機位下方」的逆溫（老闆裁示）——機位下方有至少兩個氣壓層（實際高度低於機位）時，比下方相鄰兩層「上層比下層暖」的最大溫差，雲頂（逆溫底）要比機位低 100m 以上；下方不到兩層（平地）照 v0.19 不變（平地 fixture 96 整點逐欄相同），缺資料→「無法判斷」。武嶺 10/20 晨間：舊 600hPa−地面 +5.3°C、雲海 58 → 新 925→850hPa −3.4°C（下方沒有逆溫）、雲海 33。`_spec/core.mjs` 126/0。v0.21（同日）＝安裝後第一次打開的開場畫面。見 `更新記錄.md`。

**本機最新（2026-10-19，第二筆）：v0.20／sw lightcatcher-v46（未部署、未 commit）**：窄手機（≤400px 藏版號）＋技術說明收合（高山逆溫換層說明、模型信心無法計算的長句改 `<details class="lc-fold">`，原句一字未改；⚠ 無法判斷逆溫／未算光害仍在外面）。見 `更新記錄.md`。

**本機最新（2026-10-19）：v0.19／sw lightcatcher-v44（未部署、未 commit）**：「天色時鐘・玄冰青」外觀（淺／深／夜拍模式三主題、24h 天色錶盤、大景機率儀表、日月軌跡，數字用自帶 JetBrains Mono、圖示 Tabler）＋三個計算修正：模型信心缺資料的成員不列入（icon_seamless 目前雲量／能見度／氣壓層全 null → 顯示「無法計算」）、高山景點逆溫改比機位上方的氣壓層（挑不到就「無法判斷」）、藍調時刻改攝影慣用 −6°～−4°（黃金 −4°～+6°）。詳見 `更新記錄.md`。核心測試 `node _spec/core.mjs` 95/0。

**線上（README 最後記載，2026-10-12）：v0.16／sw lightcatcher-v41 已上線**（d97cdc85）。v2 體驗評分 100 分：首屏主行動、Open-Meteo 多點批次查詢（免 429）、移除 Google Fonts、Leaflet 延後載入、桌機兩欄；火燒雲因子標籤對齊公式 40–80%。下方「現況：v0.7」為早期紀錄，最新以 `更新記錄.md` 為準。

自然光影捕捉管家：黃金時刻/藍調時刻倒數、火燒雲指數、雲海指數＋雲海高度估算、觀星指數。山脈家族（k2, `#004F44` 玄冰青，2026-09-04 由赤陶紅 `#A64B38` 改版）第三支，PWA 架構仿 400 走稜步道（單檔 hash 路由）。

原始需求：React Native+Expo+Supabase PRD，討論後改走純PWA。**2026-08-24 產品方向大幅簡化**（老闆實測後回饋）：拿掉Email登入/訂閱熱點/推播通知/打卡回報整套機制，全站改成完全開放瀏覽不用帳號；改成「首頁景點快選＋分開呈現各指數＋因子拆解＋雲海高度估算＋預測方法說明頁」，強調專業感與簡單操作。現在有4個畫面：首頁/地圖探索/預測說明/自訂選項。

## 現況：v0.7

**已上線 https://lightcatcher.pages.dev/**，4個畫面：首頁／地圖探索／預測說明／自訂選項。

### 目前有的功能
- 黃金/藍調時刻倒數（`suncalc`本機計算）
- 首頁景點快選：從Supabase `spots`表載入53個知名景點的快選按鈕，點了自動定位+抓氣象
  （2026-09-30 v0.12 起：Supabase 連不上時改讀 `data/spots.json` 靜態備援，由 `seed.sql` 經 `_tools/build-spots-json.mjs` 產生；詳見更新記錄）
- 機率預測**分開呈現**：選了特定景點只顯示該景點對應現象的指數卡（火燒雲/雲海/觀星擇一）；沒選景點(手動座標/GPS)則三張都顯示。每張卡都拆解出實際因子數值+子分數，不是單一黑箱數字
- **雲海高度估算**：用氣象學經典的LCL公式（`125×(氣溫-露點)`估算凝結高度），換算成海拔後跟景點高程比較，判斷機位在雲層之上/之中/之下
- 未來三日預測（會依選中景點類型只顯示相關指數）
- 地圖探索：Leaflet+OSM圖磚，**完全開放瀏覽不用帳號**，53個景點依機率變色，雲海類型景點popup會顯示雲海高度
- 「預測說明」頁：每個指數的計算邏輯、權重、資料來源，白紙黑字寫清楚建立可信度
- 稜線品牌footer + PWA安裝按鈕 + 正式icon(`sunset-2`)

### 準確度改善（2026-08-24，老闆點名「怎麼讓預測更準」後一次做4項）
1. **逆溫層厚度**：雲海指數原本只比較地面vs925hPa，現在加上850hPa判斷逆溫「蓋子」夠不夠厚（蓋子薄容易破碎消散）
2. **CWA即時觀測交叉驗證**：接中央氣象署O-A0003-001「現在天氣觀測報告」(363測站)，顯示最近測站(15km內)的實際觀測當對照，**金鑰走`_worker/`代理不落前端**（比照401 alpineplan-weather的作法），已部署`lightcatcher-cwa.fullmodel.workers.dev`
3. **時間窗平均**：所有評分改用`hourAtWindow()`取目標時刻前後1小時整點資料平均，不再只看單一整點
4. **模型信心區間**：用Open-Meteo ensemble API(icon_seamless，約40組模式成員)算80%信心區間，落差小顯示「信心高」，是不確定性的誠實揭露不是準確度保證

### 2026-08-24 拿掉的功能（老闆實測後回饋：越簡單越好，不要帳號門檻）
Email magic-link登入、訂閱熱點+推播通知(Web Push/VAPID/Edge Function `check-alerts`)、打卡回報+照片上傳+即時動態牆——**整套移除**，不是隱藏。Supabase的`profiles`/`subscriptions`/`push_subscriptions`/`reports`表還在（沒刪，怕未來要用），但前端完全不呼叫；Edge Function與相關GitHub Actions workflow已刪除。`spots`表繼續用（地圖與首頁快選都靠它），這是唯一還在用的後端功能，所以Supabase**還是需要**、免費保活排程(`keepalive.yml`)也還是需要。

### 首頁「今日推薦」（2026-08-24，老闆提議）
首頁最上方新增卡片，掃描全部53個景點今天/明早/今晚最近一次現象的分數，挑出「大景預警」(score>75，跟指數卡既有的門檻共用)的地點列出前3名，點了直接跳去看該景點的完整預測。**沒有後端排程**：靠瀏覽器localStorage存日期字串，同一支瀏覽器一天只掃一次(53個景點平行呼叫Open-Meteo，跟地圖探索頁邏輯相同)，換瀏覽器/清快取/隔天才會重算，不是全站共用同一份結果。每個景點只看它資料庫裡標記的現象類型(不會拿海邊景點去湊雲海分數)，目標時刻用suncalc算：火燒雲抓傍晚黃金時刻、雲海抓清晨黎明、觀星抓天文昏影結束(真正入夜)，時間已過1小時內算今天、超過就换算明天。今天全台都沒有大景預警就老實說「沒有特別突出」，不硬湊推薦。

**加回藍調時刻評分**（同日，老闆確認Phase 1的倒數計時器藍調時刻沒有配一個機率分數）：`weatherMath.js`新增`blueHourScore()`（雲量50%+能見度30%+濕度20%，門檻比觀星寬鬆因為藍調時刻本來就短暫些微雲層還能接受）。藍調時刻**不靠景點資料庫標記**（任何地點都適用，不像雲海/觀星需要地形/光害條件），所以：①「今日推薦」掃描時每個景點都會多算一組藍調時刻分數一起參與排名 ②首頁倒數計時卡片下面新增即時分數行(抓完氣象後顯示)，跟「今日推薦」共用同一套目標時刻計算(`nextPhenomenonTime`)，兩處數字對得起來。

### 新增第5種現象：琉璃光指數（同日，老闆提議）
南投金龍山最著名的夜間現象——逆溫困住谷地(魚池/埔里盆地)的霧，把下方城鎮燈光暈染成七彩光暈，跟雲海是同一套「逆溫困住谷地水氣」機制，差別是雲海白天看反光、琉璃光夜間看谷地燈光透霧。`weatherMath.js`新增`liuliGuangScore()`：逆溫強度(50%)+能見度(35%，跟雲海不同——這裡要「剛剛好」500~3000m最佳，太清澈看不出暈染感、太濃燈光整個被擋住，用三角形評分不是越低越好)+地表風速(15%)，**逆溫跟能見度用乘法不是加權平均**(其中一項是0代表沒有霧可言，整體該掉到接近0，不該被另一項平均掉)。

**這個指數只在資料庫明確標記過的地點顯示**，不像雲海/觀星可以套用在任何地點當附加參考——因為公式算不出「這個谷地下方到底有沒有城鎮燈光」這個地形前提，硬套會給出沒有意義的假分數。加入首頁精選景點快選(僅金龍山)、加入「今日推薦」排名(靠DB標記加入`TYPE_TO_KIND`，跟sea/glow/stars同一套邏輯)、目標時刻比照觀星抓真正入夜時段(同樣需要黑暗才看得到燈光透霧的效果)。

**補查5個地點共6筆liuli_guang標記**（同日，老闆問「還有哪些地點會有琉璃光」後主動查證）：`隙頂二延平`/`頂石棹`/`鹿谷大崙山銀杏森林`(本來就在53個景點裡，只是額外補標記，座標/海拔沿用老闆原本資料)、`埔里虎頭山`(23.9739,120.9821, 555m)/`梅山太平雲梯`(23.559601,120.60008, 1000m)(全新景點)——都有新聞/官方頁面直接點名「琉璃光」，座標查自公開網路資料(非老闆提供)。全部6個地點都刻意沒標記`stars`：城鎮燈光是必要條件同時也是光害，兩者互斥。搜尋過程還看到「武界開心茶園」「二尖山」零星提及但證據不夠具體，先不加。**已跑進正式Supabase**（2026-08-24執行`seed.sql`，53→56個景點，74筆，已用REST API查證6筆liuli_guang都在且標記正確）。

### 未來三日預測可展開查看詳細因子拆解（同日，老闆要求）
點開每天可以看到跟「現在」預測一樣的完整卡片(含因子拆解)，不再只有一個分數badge。**順便修正一個潛藏問題**：原本三日預測全部套用同一個「傍晚黃金時刻」時間點算分，雲海該用清晨、觀星/琉璃光該用夜間，卻都被塞進傍晚那個時間點算——因為原本只顯示badge數字看不出時段不對，這次要攤開因子細節才發現。已修正成每個現象各自抓合理時段。

### GPS定位錯誤訊息改善（同日，老闆回報「使用目前位置」疑似失敗）
`getCurrentPosition`原本沒設timeout，遇到裝置沒回應時會無限卡在「定位中…」；也沒用`error.code`分辨失敗原因，一律顯示「定位失敗」。改成10秒逾時＋依code給明確訊息(權限被拒/裝置無法定位/逾時)。用Puppeteer模擬CDP授權/拒絕定位權限兩種情境驗證過都正常運作——但**headless測試模擬不到真實裝置的定位權限彈窗行為**，如果老闆是直接雙擊打開本機`index.html`(file://)測試，Chrome對file://來源的定位API預設會直接擋掉(不會跳權限詢問)，這種情況要改用`https://lightcatcher.pages.dev/`正式站測試才準。

### 記住上次選的地點（同日，老闆要求「不用選」）
`setCoords()`每次呼叫都把`{lat,lng,source,selectedSpot}`存進localStorage(`lc_last_location_v1`)，開啟App時`restoreLastLocation()`自動讀回並直接觸發抓取氣象，不用重新選一次。因為GPS/手動輸入/景點快選/地圖popup/今日推薦點進來全部都經過同一個`setCoords()`，這個記憶邏輯自然涵蓋所有選地點的路徑。**是per-browser的localStorage，不是登入後跨裝置同步**——換瀏覽器/清快取會回到「尚未定位」。

### 新增「自訂選項」頁籤（同日，老闆要求）
第4個nav分頁，3張卡片：①**自訂常用地點**——自己輸入座標+命名存進localStorage(`lc_custom_spots_v1`)，可新增/使用/刪除，使用時視同手動座標(不套DB景點的雲海/觀星等標記) ②**上次記住的地點**——顯示目前記住的內容+一鍵清除重設 ③**深色模式**——只調整結構性中性色(頁面底色/文字/邊框/卡片底色)，`.rl-appbar`跟`.update-bar`這兩個「常駐深色列」刻意用獨立的`--bar-bg`/`--bar-fg`固定色，不隨主題變化(避免頭尾被反白搞壞品牌識別)。`<head>`加了提早讀localStorage設`data-theme`的inline script，避免翻頁閃一下淺色。

### 待確認
- GPS定位互動、真人實際使用體驗——headless測試模擬不到
- 評分公式係數仍是方向性估計值，不是驗證過的氣象公式

## 評分公式現況（重要：目前是「方向正確、可運作」的推估係數，不是精雕過的權重）

PRD 只給了每個因子的方向（越低越好/40-70%最佳等），沒給精確的分段函數參數。`weatherMath.js` 裡的門檻值（例如低雲30%開始扣分、濕度75%分界）是照PRD方向自訂的線性/三角形插值，**之後要依老闆實際使用回饋校準**，不要當成已驗證過的氣象學公式。

## 保活提醒（Supabase免費專案）

Supabase 免費專案**連續7天無API活動會自動暫停**（資料不會丟，但App會連不上）。`.github\workflows\keepalive.yml` 每3天打一次輕量查詢，anon key設計上可公開所以直接寫在workflow裡，沒有另外設repo secret。**這支排程要repo實際push上GitHub、且Actions沒被停用才會生效**，遷移repo或改機構名稱時要記得確認它還在跑。

## 部署

**已上線**：https://lightcatcher.pages.dev/（2026-08-23，Cloudflare Pages，帳號fullmodel@gmail.com）

```
node _tools\build-staging.mjs
npx wrangler pages deploy _staging --project-name=lightcatcher --branch main --commit-dirty=true
```

兩行都在 App 根目錄跑，**不要 `cd _staging`**（在裡面跑 wrangler 會把 `.wrangler\cache` 帳號快取寫進部署包）。

`_tools\build-staging.mjs` 2026-11-28 起是**白名單**（CLAUDE.md 第 7、12 條，比照 403／404）：只複製腳本裡 `ROOT_FILES`／`DATA_FILES`／`VENDOR_FILES`／`VENDOR_DIRS` 明列的 30 個檔（依據＝線上 Production `6d89d5f6` 實際提供的檔案，逐檔比對 0 差異）。守門：白名單列了卻找不到→中止；sw.js ASSETS 有缺→中止；輸出出現 `_`／`.` 開頭或 .md／.py／.sql→中止；根目錄／data／vendor 出現清單外、看起來像要上線的檔→**印警告、不複製**。文字檔複製時 CRLF→LF（本機 autocrlf 讓 4 個 vendor 檔是 CRLF，git 與線上是 LF）。**新增要上線的檔，先把檔名加進腳本清單再重跑**；不要手打glob。

### CWA代理Worker（`_worker/`）

```
cd _worker
npx wrangler deploy --config wrangler.toml
npx wrangler secret put CWA_KEY --config wrangler.toml   # 貼CWA_A7240...那組授權碼
```

已上線：`https://lightcatcher-cwa.fullmodel.workers.dev/observations`。CWA_KEY是老闆個人帳號的授權碼（opendata.cwa.gov.tw申請），**只存在Worker secret，不落任何前端檔案／git**。快取10分鐘（CWA自動測站約10分鐘更新一次）。

## 品牌 icon

原始選圖 Tabler `sunset-2`（地平線+半圓落日），家族色 `#A64B38`。**2026-09-04 家族改版**：色改玄冰青 `#004F44`、圖案語彙也改成「一座山、一個字」系統（LIGHT＋Tabler `aperture`，見 `icon規格_v2.md` 指派表），本節文字未來得及跟著改，實際圖案以 App 端 `icon-512.png` 與品牌正式檔為準，未逐像素重新核對本段描述。已登記進 `05_品牌資源\03_App圖示_正式檔\02_安裝icon_其他家族\_README.md` 並產出正式檔（`icon-192.png`/`icon-512.png`），簽名帶檢測通過。

## 更新記錄

- 2026-10-03（sw lightcatcher-v37）：**修第一次造訪頁面自己重整**——sw activate 會 clients.claim()，首訪「沒有控制者→有控制者」也觸發 controllerchange，原本直接 reload。加 hadController，只有真的換版才重新載入（比照 605／607～609）；全新瀏覽器實測導覽次數 2→1。另補 vendor 授權全文：leaflet/LICENSE.txt（BSD-2，1.9.4）、suncalc.LICENSE.txt（BSD-2；同日更正為與打包版本相符的 1.9.0 版全文，原誤放 2.1.0 版）、supabase.LICENSE.txt（MIT，supabase-js 2.112.3），取自各套件 npm 官方包。
- 2026-09-24（第二筆）：琉璃光說明文案物理機制修正——08-27體檢報告明確指出霧的米氏散射波長選擇性弱，「七彩」感更可能來自谷地下方不同色溫燈光源(路燈鈉黃/LED白光/招牌霓虹)被霧柔化混疊，不是散射分光；原文案「把城鎮燈光暈染成七彩」暗示的是分光機制，改成「把各種燈光柔化混色成朦朧七彩光暈」正確歸因。不影響計分邏輯，純文案修正。核心測試43/0，已部署驗證（deployment `04b2ba80`）並確認開發檔未外洩。commit `1b49199`。
- 2026-09-24：字級雜亂收斂＋line-height密度＋觸控熱區修正——預測說明分頁長句補`line-height:1.6`；多處`.muted`輔助文字11px→12px與footer署名/免責聲明字級一致化；`.chip`（現象篩選/地點快選）觸控熱區padding加大(7px 14px→12px 16px)、`.info-link`補`inline-block`+padding擴大點擊區。只改`index.html`，已跑`build-staging.mjs`（22檔/ASSETS 17項都在/無底線外洩）→ wrangler部署→`curl`線上核對三處CSS改動都生效。commit `5bf3760`，未push（無deploy相關CI依賴push，只commit不要push的預設原則）。
- 2026-08-30 v0.11：**修正首頁「今日推薦」看起來像騙人的bug**——老闆回報首頁大景提醒顯示100分，點進去卻變成0分。查出根因：首頁「今日推薦」的分數是用`nextPhenomenonTime()`算「該現象下一次真正發生的目標時刻」（例如今晚傍晚黃金時刻）；但點進景點詳細頁後，`btnWeather`點擊事件裡的「機率預測」卡片(`renderScoreCards`)算的是`new Date()`「現在此刻」的即時分數——如果現在是白天而目標是今晚傍晚，兩個數字本來就該不同，卻沒有任何UI說明，看起來就像首頁在唬弄人。原本只有「藍調時刻」在倒數計時卡下面有算「下一次」分數(`blueHourScoreLine`)，火燒雲/雲海/觀星/琉璃光都沒有。修正：把這個「下一次目標時刻」分數算法從藍調時刻獨有，推廣到選定景點的所有主打現象類型(沿用`scoreLocationForDailyPicks()`同一套`TYPE_TO_KIND`/`nextPhenomenonTime`/`KIND_META`，跟首頁數字保證對得起來)，顯示在倒數計時卡片下面；「機率預測」卡片標題加註「（現在此刻）」+一行說明文字，講清楚這裡看到的是即時分數不是首頁預測的目標時刻；「未來三日預測」標題原本寫死「（傍晚黃金時刻）」但雲海/觀星/琉璃光其實各自抓自己合理時段，改成準確的「（各現象抓自己合理的時刻）」。純UI/呈現層修正，`weatherMath.js`評分公式完全沒動，單元測試43項全過。sw v24→v25。
- 2026-08-27 v0.10：**外部文獻校驗五個評分公式**——老闆要求「找氣象專家檢視我們的公式」，派5個獨立研究agent分別查證火燒雲/雲海/觀星/藍調時刻/琉璃光的公開氣象學文獻與攝影社群方法論，彙整成[體檢報告](https://claude.ai/code/artifact/0a85fa2d-9055-44c7-baf8-3b9385d5ba5f)。實作了兩項高/中信心建議：①`starsScore()`新增月相因子(25%權重)——查證Clear Sky Chart(北美天文界20年事實標準)+Bortle Scale確認滿月可讓暗空點的觀測體驗瞬間掉到市區等級，原公式完全沒算，用既有SunCalc的`getMoonIllumination()`即可算出，不用額外接API；權重從「雲量70%+濕度30%」改成「雲量55%+月相25%+濕度20%」。`buildH()`/`hourAt()`/`hourAtWindow()`/`hAtMember()`都補上依日期算月相並塞進h物件，沒給日期時預設新月(不扣分)向下相容。②`seaOfCloudsScore()`濕度滿分門檻85%→90%、風速滿分窗≤2m/s→≤3m/s，查證香港天文台官方教育頁+台灣本地山友深度部落格(OUTSiDERS/enzowen)後微調。火燒雲的8/27校準額外被NOAA資深氣象學家Corfidi原文背書(「近乎滿天中高雲、只留一線晴空」才最壯觀)，暫不用再動；琉璃光/藍調時刻查無足夠量化文獻可校準，維持現狀。單元測試37→43項全過。同步更新「預測說明」頁三處文案(火燒雲甜蜜區間70%→80%、雲海濕度/風速門檻、觀星新增月相說明)，觀星卡片新增「月相亮度」因子條，光害免責聲明改成「已算月相，未算市區光害」。sw v23→v24。
- 2026-08-27 v0.9：**火燒雲準確度校準**——老闆回報台北當天出大景，App卻只給48分。查Open-Meteo實測資料發現當時低雲趨近0%、中高雲卻高達97-100%，`fieryGlowScore()`原本中高雲子分數「40-70%甜蜜區間、滿到100%直接歸零(floorHi=100)」的設計把「滿天高雲＋低雲晴朗(常是大景成因)」誤判成跟「貼地陰天擋光」同一種壞天氣。低雲已經有`lowScore`單獨卡住陰天情境，不該讓中高雲重複懲罰滿天雲。調整`triangleScore`參數：甜蜜區間上緣70%→80%、歸零門檻100%→140%。用當天實際數據重算：48分→82-84分，正確觸發大景預警。單元測試37項全過(含既有「完全陰天應低分」情境不受影響，因為那由lowScore主導)。sw快取v22→v23、頁首版號徽章補到v0.9(README前一版已寫v0.8但index.html沒跟上)。目前仍是單一真實案例校準，權重仍是方向性估計值。
- 2026-08-25 v0.8：**補 apple-touch-icon**——PWA/icon 稽核抓到 `index.html` 沒有
  `<link rel="apple-touch-icon">`，`icon-180.png` 也不存在（實測 `icon-180.png`
  回來的是 Cloudflare SPA fallback 的 200 HTML，不是圖片），導致 iOS「加入主
  畫面」抓不到正確 icon、退化成畫面截圖縮圖。從 `icon-512.png` 裁成 180×180、
  補上品牌色（`#A64B38`）不透明底（apple-touch-icon 不吃透明背景），加進
  `index.html` 連結標籤與 `sw.js` 的 ASSETS 預先快取清單，快取版號 v21→v22。
  已跑 `_tools\build-staging.mjs`（14 項 ASSETS 都在）→ wrangler 部署確認上線，
  `curl` 實測 `icon-180.png` 回 `content-type: image/png`。
- 2026-08-24 v0.7：**品牌識別稽核修正**——老闆截圖回報首頁頁簽 active 狀態是家族赤陶紅（`#A64B38`），違反 `ridgeline-tokens.json` 的 `family_color_scope`（家族色只能用在 icon 底色/家族頁 hero，內頁 UI 一律岩藍九階；401 山行計畫 v2.19 已做過同一輪清理，這支一直沒跟上）。改用岩藍：`nav a.active`／全站按鈕／`.chip.active` 改用 `--ink2`；`.ring-alert`（大景預警文字）新增 `--bad` 語意變數（跟機率地圖圖例「低綠/中金/高紅」三階色階共用同一個紅，語意是警示不是品牌色，數值剛好跟 `--k2` 相同——品牌系統沒有另外定義危險紅，理由同 401 的 `--bad`）；`scoreColor()` 那組地圖圖例色階刻意不動（Leaflet 用 JS 直接 setAttribute 畫 SVG，CSS 變數不會被解析，字面值改掉風險大於效益）。順帶修掉「📲 安裝到桌面」按鈕的過時青綠漸層+陰影（`linear-gradient(135deg,#14B8A6,#0d9488)`＋`box-shadow`，違反 `no_gradient`/`no_shadow`，也不在品牌色盤內）——這是 `ridgeline-branding` skill 的 `install_inject.py` 通用範本裡的問題，已經在腳本源頭一併修正（改破曉金`#DE9A45`實色+深色文字，iOS 引導彈窗的「知道了」改岩藍`#2C4459`避免同框兩處金），400/403 兩支同樣用這支腳本注入的 App 之後重跑會自動拿到新版，不用逐支手改。頁首版號徽章順便從卡住的 v0.1 校正到現在版號（跟 README 現況同步）。核心測試 37 項全過。
- 2026-08-24 v0.6：準確度改善4項——850hPa逆溫層厚度、CWA即時觀測交叉驗證(`_worker/`代理)、時間窗平均、ensemble模型信心區間。單元測試29項全過。
- 2026-08-24 v0.5：**產品方向大改版**——拿掉登入/訂閱/推播/打卡回報整套機制，全站開放瀏覽；機率預測改分開呈現+因子拆解，新增雲海高度估算(LCL公式)、觀星指數、首頁景點快選、預測說明頁；`seed.sql`從17個佔位景點換成53個老闆親自研究的景點（66筆，含多現象拆列），海拔以Open-Meteo API查詢為主、4個點依老闆給的明確數字覆蓋(API山區格點常低估)。
- 2026-08-23 v0.4：上線 https://lightcatcher.pages.dev/（wrangler Pages，Production/main實測確認）。新增`_tools\build-staging.mjs`。
- 2026-08-23 v0.3：完成 Phase 6。套用稜線品牌識別(footer+安裝按鈕)＋正式icon(sunset-2)，Phase 0-6全部完成。
- 2026-08-23 v0.2：完成 Phase 3。Supabase專案建好(4表+RLS+Storage bucket)，Email magic-link登入，GitHub repo `fullmodel-star/lightcatcher`公開建立並push，免費保活workflow實測手動觸發成功(HTTP 200)。⚠️首次push後GitHub Actions workflow清單一度顯示0筆（索引延遲），多推一次commit後才正常註冊，遇到同樣狀況不用懷疑YAML語法，先試著再push一次。
- 2026-08-23 v0.1：開案，完成 Phase 0-2（專案骨架、天文計算、氣象評分演算法），Open-Meteo API 欄位實測通過。
