# Are You Experienced?

A record player in the browser. Open it, pick a record, press Play.

- **Records, songs, covers, settings:** everything you'd want to change is in `config.js`, with notes beside each setting.
- **Add a record:** put the mp3 in `assets/music/`, the cover in `assets/covers/`, and copy an entry in `config.js`.
- **Put it online:** upload this whole folder to any static host (GitHub Pages, Netlify, Cloudflare). There is nothing to build.
- **Try it on your computer:** it needs a web server, opening `index.html` directly won't work. In this folder run `python3 -m http.server 8000` and open `http://localhost:8000`.
