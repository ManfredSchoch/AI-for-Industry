# AI for Industry — Agentic Work Automation

Schlanke Forschungsseite zu **Agentic Work Automation**: Sie bringt KI-Agenten in
echte Arbeitsprozesse — erzählt in drei Akten (KI & Innovation, agentische
Organisation, wie KI die Arbeit verändert) und mündet in ein modulares Angebot
(AWA-Sprint). Akquise-Asset, kein Institutsauftritt.

**Status:** Grundgerüst / Arbeitsstand. Offene Stellen sind auf der Seite gelb
markiert (⚑) und in `content/landing.md` sowie unten in [NOTES.md](NOTES.md) gelistet.

## Struktur
- `index.html` — die Seite (One-Pager, drei Akte)
- `content/landing.md` — **Single Source of Truth für alle Texte.** Hier editieren,
  dann "sync content" sagen; das HTML nicht direkt anfassen.
- `css/style.css` — Design (weiß, ein Fraunhofer-naher Grünton, Hairlines)
- `js/main.js` — Reveal, Zähl-Animationen, orthogonaler Scroll (Vanilla, keine Dependencies)
- `NOTES.md` — offene Platzhalter, zu prüfende Fakten, Entscheidungen

## Technik
Reines HTML/CSS/JS. Kein Build, keine externen Requests (DSGVO-freundlich: keine
Webfonts, keine CDNs, kein Tracking). `prefers-reduced-motion` wird respektiert.

## Deployment
Jeder Push auf `main` deployed automatisch via GitHub Actions auf GitHub Pages
(`.github/workflows/deploy-pages.yml`). Falls der erste Lauf die Pages-Aktivierung
nicht selbst vornimmt: einmalig **Settings → Pages → Source: "GitHub Actions"**
setzen und den Workflow erneut starten. Kosten: 0 € (öffentliches Repo, statisch).
