# Notizen & offene Platzhalter

Alle offenen Stellen sind auf der Seite gelb markiert (⚑, `.flag`) und im Abschnitt
„Arbeitsstand" am Seitenende gelistet. Diese Datei ist die Master-Checkliste.

## Offene Platzhalter (auf der Seite ⚑ markiert)
- [ ] **Absender:** exakte Affiliations-Schreibweise (Fraunhofer FIT / Hochschule
      Esslingen / FIM) bestätigen; ab wann Kolleg:in namentlich mit auftaucht (keine
      Ich-Perspektive, für zwei Personen erweiterbar).
- [ ] **Hook Akt 1:** große externe Motivations-Zahl zu KI & Innovation recherchieren.
- [ ] **Fakten verifizieren:**
  - Menlo Ventures: 16 % der Enterprise-Deployments sind „echte" Agenten.
  - Google Research: unabhängige MAS verstärken Fehler bis 17×; mit Orchestrator 4,4×;
    sequentielle Reasoning-Aufgaben −39 bis −70 %.
  - arXiv 2505.18286: Fehlertypen Node / Edge / Path.
  - Eigene GDN 2026: ρ = 0,76 (aus Graphical Abstract; gegen Paper prüfen).
- [ ] **Knowledge Nuggets:** öffentliche Links ergänzen (u. a. „Wann ist ein
      Multi-Agenten-System eine gute Wahl?"); weitere Nuggets sichten.
- [ ] **Kontakt:** Kontaktweg/Terminlink & Ansprechpartner:innen bestätigen.
- [ ] **Recht:** Impressum & Datenschutz ergänzen (Pflicht vor Livegang).
- [ ] **Sprache:** Deutsch / Englisch / zweisprachig entscheiden.
- [ ] **Länge:** One-Pager beibehalten oder Akt 2/3 später als Unterseiten.

## Vor Livegang
- [ ] Arbeitsstand-Elemente entfernen: `.flagbar`, alle `.flag`, der Abschnitt
      `#status`. (Suche im Repo nach `flag` und `data-buildonly`.)
- [ ] OG-Preview-Bild ergänzen (`assets/og-image.png`, 1200×630).

## Vertraulichkeit
- Detaillierte, kundenspezifische Leistungsbeschreibungen und PoC-Details gehören
  NICHT ins Repo. Offerings auf der Seite bewusst abstrahiert/generisch halten.

## Technik
- Reines HTML/CSS/JS, keine Dependencies, kein Build, keine externen Requests.
- Design: weiß, ein Fraunhofer-naher Grünton (#179C7D / Akzent #0F8E72), Hairlines,
  scharfe Kanten. Zahlen & orthogonaler Scroll setzen die Highlights.
- Warnfarbe (gelb) ist NUR für Arbeits-Platzhalter, nicht Teil der Markenfarbe.
