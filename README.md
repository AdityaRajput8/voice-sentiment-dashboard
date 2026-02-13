# 🎙️ Voice Sentiment AI Dashboard

> **A High-Fidelity Audio Intelligence Platform built with Flask, Librosa, and Hugging Face Transformers.**

![Python](https://img.shields.io/badge/Python-3.9%2B-blue)
![Flask](https://img.shields.io/badge/Flask-3.0-green)
![AI](https://img.shields.io/badge/Model-Wav2Vec2-orange)
![Status](https://img.shields.io/badge/Status-Deployed-brightgreen)

## 🚀 Overview

This is not just a standard "Positive/Negative" classifier. The **Voice Sentiment AI Dashboard** is designed to analyze the **emotional journey** of a speaker. 

By leveraging the **Wav2Vec2-XLSR-53** transformer model, this application performs **granular temporal analysis**, slicing audio into 5-second segments to pinpoint exactly *when* an emotion shifts (e.g., from "Neutral" to "Anger").

### 🌟 Key Features (The "Top 1%" Differentials)
- **Time-Series Emotion Mapping:** visualization of sentiment changes over time using Chart.js.
- **Deep Learning Core:** Utilizes `ehcalabres/wav2vec2-lg-xlsr-en-speech-emotion-recognition` for state-of-the-art accuracy on 8 different emotions.
- **Signal Processing Pipeline:** - Automated 16kHz resampling (matching model architecture).
  - Dynamic Volume Normalization (boosting low-amplitude signals for better AI detection).
  - Direct Memory Processing (no temporary file I/O latency).
- **Interactive UI:** Real-time upload, processing status, and responsive charts.

---

## 🛠️ Tech Stack

- **Backend:** Flask (Python)
- **AI/ML Engine:** Hugging Face Transformers, PyTorch, Librosa
- **Frontend:** Vanilla JS, Chart.js, CSS3 (Responsive Design)
- **Deployment:** Render / Gunicorn

---

## 📸 Demo & Screenshots

### The Dashboard
*(Add your screenshot of the dashboard with the chart here)*
![Dashboard Screenshot](/Users/macbook/Desktop/Screenshot 2026-02-13 at 11.01.11 PM.png)

### The Logic (Confidence Visualization)
The system uses a sigmoid scaling function to visualize relative confidence, ensuring that even subtle emotional cues are clearly represented to the end-user.

---

## ⚙️ Local Installation

Follow these steps to run the "Brain" locally.

### 1. Clone the Repository
```bash
git clone [https://github.com/AdityaRajput8/voice-sentiment-dashboard.git](https://github.com/AdityaRajput8/voice-sentiment-dashboard.git)
cd voice-sentiment-dashboard