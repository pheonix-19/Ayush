# Ayush GIF Portfolio

Complete static portfolio website for GitHub Pages.

## Features

- Mobile responsive design
- Neon cyber engineering theme
- Profile image included
- GIF-ready project cards
- No fake skill percentages
- Skill map using categories and level labels
- Certifications section
- Education section
- Experience timeline
- Achievements section
- GitHub snapshot
- Engineering gallery
- Interactive terminal
- Animated typing text
- Particle background
- Dark / light mode
- Contact form section

## Folder Structure

```text
ayush_gif_complete_portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   └── profile.jpg
    ├── gifs/
    │   └── add your project GIFs here
    ├── docs/
    │   └── add resume.pdf here
    └── certificates/
        └── add certificate PDFs/images here
```

## Add GIF Demos

Put GIFs in:

```text
assets/gifs/
```

The website already uses these names:

```text
ros2-demo.gif
rp2040-bit.gif
rs485-modbus.gif
ai-rag.gif
micromouse.gif
robotic-arm.gif
```

## Add Resume

Put your resume here:

```text
assets/docs/resume.pdf
```

## Add Certificates

Put certificate PDFs/images here:

```text
assets/certificates/
```

Default certificate links used:

```text
ros2-certificate.pdf
python-certificate.pdf
ai-certificate.pdf
embedded-certificate.pdf
```

## Contact Form Setup

GitHub Pages cannot send emails directly.

Use Formspree:

1. Create a form on Formspree.
2. Copy your endpoint.
3. Replace this in `index.html`:

```text
https://formspree.io/f/YOUR_FORM_ID
```

with your actual endpoint.

## Run Locally

Open `index.html`, or run:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## GitHub Pages

Upload all files to GitHub, then enable Pages from repository settings.
