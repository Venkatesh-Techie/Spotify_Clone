# 🎵 Spotify Clone — Music & Media Streaming Web App

A responsive Spotify-inspired web application built with **Python**, **Django**, **HTML5**, **CSS3**, and **JavaScript**. Designed to replicate a modern streaming interface, it supports interactive audio and video playback, custom media controls, and organized static asset management.

🔗 **Live Demo:** [https://spotify-clone-471i.onrender.com](https://spotify-clone-471i.onrender.com)

---

## ✨ Key Features

- **Interactive Audio & Video Playback:** Custom JavaScript media player supporting play, pause, track switching, volume control, and progress tracking across audio and video libraries.
- **Spotify-Inspired Responsive UI:** Clean dark-theme layout built with HTML5, CSS3, and Django templates (`main.html`) featuring album cards, playlists, and track details for desktop and mobile viewing.
- **Structured Django Architecture:** Separates core project configuration (`spotify`) from application views, routing, and templates (`home`).
- **Cloud-Hosted Static Asset Delivery:** Configured with WhiteNoise and Gunicorn on Render to serve `audios`, `videos`, `images`, `css`, and `js` files in production.

---

## 🛠️ Tech Stack

- **Backend:** Python, Django
- **Frontend:** HTML5, CSS3, Vanilla JavaScript, Django Template Language
- **Media & Assets:** HTML5 Audio/Video APIs
- **Deployment & Server:** Gunicorn, WhiteNoise, Render, Git, GitHub

---

## 📂 Project Structure

```text
spotify_project/
├── home/                   # Main streaming application
│   ├── static/             # Frontend assets & media files
│   │   ├── audios/         # Audio tracks
│   │   ├── css/            # Stylesheets
│   │   ├── images/         # Album art & UI icons
│   │   ├── js/             # Interactive player logic
│   │   └── videos/         # Video media files
│   ├── templates/          # App-level HTML templates
│   ├── urls.py             # App routing
│   └── views.py            # View handlers
├── spotify/                # Django project settings & WSGI/ASGI config
├── templates/
│   └── main.html           # Base/main entry template
├── manage.py               # Django management CLI
└── requirements.txt        # Python dependencies
```

---

## 🚀 Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd spotify-clone
   ```

2. **Create and activate a virtual environment:**
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the development server:**
   ```bash
   python manage.py runserver
   ```

5. Open `http://127.0.0` in your browser.
