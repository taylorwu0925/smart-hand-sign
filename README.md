# Smart Hand Sign (智手通)

Browser-based experimental hand gesture classification and speech synthesis. This is not a complete sign-language translator.

## Project status / 專案狀態

Development is on stacked draft branches; the default branch may not include these features. This is not a verified production release. The experimental interface supports camera start/stop, English and Traditional Chinese, confidence filtering, optional speech and opt-in local history. No licensed trained default model is bundled. GitHub Pages deployment and real-device recognition remain unverified.

## Local startup

Requires Git, Python 3 and a modern browser with webcam permission. Internet access is needed for CDN libraries and remotely hosted models.

```sh
git clone https://github.com/taylorwu0925/smart-hand-sign.git
cd smart-hand-sign
python -m http.server 8000 --bind 127.0.0.1
```

On Windows use `py -3` instead of `python` if needed; on macOS/Linux use `python3`. Open http://localhost:8000. Camera access requires localhost or HTTPS. For the existing custom mode, enter the base URL of an authorized Teachable Machine image model containing model.json, metadata.json and weight files. Allow camera access and try a gesture known to that model.

## Checks

Verify the page loads, an empty model URL is handled, an authorized model loads, camera permission works, and a recognized class above the threshold is spoken. Browser and physical camera checks must be performed before claiming working recognition.

## Limitations and licensing

MIT covers this repository's original code, not third-party models or training data. No accuracy claim is made. Do not use for emergency or critical communication. See LICENSE.

## GitHub Pages (deployment pending)

After reviewing and merging the deployment PR, a repository administrator must open Settings → Pages and select GitHub Actions as the source. Run the Deploy static site to Pages workflow from main (or push an approved change to main). Check the deploy job and its environment URL before announcing availability. The expected project URL is https://taylorwu0925.github.io/smart-hand-sign/ (not verified live).

The workflow stages only index.html, LICENSE and the models directory; it does not publish the entire repository. Model paths are relative to the project URL. Do not add unlicensed weights or private training data to models. No default trained weights are currently shipped: use an authorized custom model URL or install authorized weights before testing recognition. Verify HTTPS, model requests, camera permission, start/stop, and mobile behavior in a real browser. If deployment fails, inspect Actions logs and Pages settings; do not claim a live site until the deployment succeeds.

## Automated unit tests

With Node.js 22 (matching CI), run `node --test tests/app.test.cjs` from the repository root. No npm installation is required. Tests execute the actual inline application script in a mocked browser context. They do not verify physical cameras, model accuracy, browser rendering or real speech output.

The Day 11 commit [13edc2e](https://github.com/taylorwu0925/smart-hand-sign/commit/13edc2e8f261836de69c9d0b52fdc1c71a0955d4) passed all 22 mocked unit tests on 2026-12-13 ([CI log](https://github.com/taylorwu0925/smart-hand-sign/actions/runs/49053245255)). This result applies to that commit, not all future changes.

## Recognition confidence and limitations

A prediction is eligible for speech only when its score is at least 0.85 and its lead over the second class is at least 0.10 (if present). Empty or malformed predictions are rejected. These are provisional heuristics, not calibrated accuracy or a guarantee of correct recognition. A model may confidently misclassify unfamiliar gestures, backgrounds or people; a single-class model has no competing class to compare. This application does not translate continuous sign language and must not be relied on for critical communication. Validate thresholds with consented, representative held-out data before deployment.

## Local recognition history and privacy

History is off on each page load. Opt in to view previously saved entries and record accepted label changes (up to 100 entries, label limited to 200 characters). Only label, score and timestamp are written to browser localStorage; no camera images are stored by this feature. Clear history or turn the option off to remove saved entries; if storage is blocked, the UI reports failure and browser site-data controls may be needed. Data persists across reloads until cleared, and other scripts on the same origin may access it. Avoid sensitive labels on shared devices. Camera inference is intended to run in the browser; CDN and custom model requests contact external hosts, and browser speech services may use remote processing. This is not an offline or comprehensive privacy guarantee.

## Contributing and reporting

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, review and model licensing requirements and [SECURITY.md](SECURITY.md) for sensitive reports. Use the repository issue templates for ordinary bugs and feature requests. Templates become available through GitHub's default branch after review and merge.

## 繁體中文快速開始

智手通是實驗性網頁手勢分類工具，並非完整手語翻譯。請依上方指令啟動本機 HTTP 伺服器，開啟 http://localhost:8000，選擇繁體中文，輸入已授權的 Teachable Machine Image 模型基底網址，再啟動攝影機。未安裝合法預設模型時，留空無法進行辨識。語音可關閉，歷史紀錄預設不啟用。請勿用於緊急或關鍵溝通。實機驗證與網站部署仍待完成。
