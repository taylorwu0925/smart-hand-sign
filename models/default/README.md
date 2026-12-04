# Local model installation

No trained model is distributed at present. This directory is intentionally empty of weights. Export a Teachable Machine image model that you own or have permission to redistribute, and place `model.json`, `metadata.json` and all referenced weight shards here. Do not commit participant images without informed consent.

Before distributing any model, record its source URL, version, author, weight license, dataset source and license, consent conditions, supported gesture labels, evaluation method and known limitations. Retain required attribution and license notices. MIT licensing of application code does not grant rights to external weights or data. If provenance cannot be verified, do not redistribute. Generic hand gestures must not be described as validated Taiwanese Sign Language translation.

Start the local HTTP server described in the root README and leave the model URL blank. Verify the browser loads all model files and correctly handles a missing model before enabling camera access. Custom model URLs remain supported. No trained model or measured accuracy is claimed.
