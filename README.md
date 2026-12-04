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
