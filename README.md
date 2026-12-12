# Smart Hand Sign (智手通)

Browser-based experimental hand gesture classification and speech synthesis. This is not a complete sign-language translator.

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

With Node.js 20 or newer, run `node --test tests/app.test.cjs` from the repository root. No npm installation is required. Tests execute the actual inline application script in a mocked browser context. They do not verify physical cameras, model accuracy, browser rendering or real speech output.

## Recognition confidence and limitations

A prediction is eligible for speech only when its score is at least 0.85 and its lead over the second class is at least 0.10 (if present). Empty or malformed predictions are rejected. These are provisional heuristics, not calibrated accuracy or a guarantee of correct recognition. A model may confidently misclassify unfamiliar gestures, backgrounds or people; a single-class model has no competing class to compare. This application does not translate continuous sign language and must not be relied on for critical communication. Validate thresholds with consented, representative held-out data before deployment.

## Local recognition history and privacy

History is off on each page load. Opt in to view previously saved entries and record accepted label changes (up to 100 entries, label limited to 200 characters). Only label, score and timestamp are written to browser localStorage; no camera images are stored by this feature. Clear history or turn the option off to remove saved entries; if storage is blocked, the UI reports failure and browser site-data controls may be needed. Data persists across reloads until cleared, and other scripts on the same origin may access it. Avoid sensitive labels on shared devices. Camera inference is intended to run in the browser; CDN and custom model requests contact external hosts, and browser speech services may use remote processing. This is not an offline or comprehensive privacy guarantee.
