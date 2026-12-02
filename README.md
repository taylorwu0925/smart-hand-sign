# Smart Hand Sign (`smart-hand-sign`)

A lightweight, real-time web-based sign language recognition and speech synthesis application powered by **TensorFlow.js**, **Teachable Machine**, and the **Web Speech API**.

## Features

- **Real-Time Webcam Inference**: Captures live video frames directly in the browser without requiring backend server processing.
- **Custom Gesture Model Support**: Seamlessly loads custom-trained image classification models exported from Google Teachable Machine.
- **Confidence Threshold Filtering**: Filters out low-confidence predictions (`< 85%`) to prevent false triggers during hand transitions.
- **Automated Speech Synthesis**: Converts recognized sign language gestures into spoken audio using native browser `SpeechSynthesis` with debounce cooldown control.

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Machine Learning**: TensorFlow.js (`@tensorflow/tfjs`), Teachable Machine Image (`@teachablemachine/image`)
- **Audio Output**: Web Speech API (`window.speechSynthesis`)

## Getting Started

1. Clone or download this repository:
   ```bash
   git clone [https://github.com/taylorwu0925/smart-hand-sign.git](https://github.com/taylorwu0925/smart-hand-sign.git)
