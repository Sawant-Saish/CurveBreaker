# CurveBreaker 🧠

### Beat the Forgetting Curve

An AI-powered adaptive learning assistant that uses spaced repetition, active recall, and the Feynman technique to help you retain more.

---

## How to run locally

Just open `index.html` in your browser — no server or npm needed.

**Recommended:** Use the Live Server extension in VS Code for the best experience.

1. Install **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. The app opens at `http://127.0.0.1:5500`

---

## Pages

| File            | Description                                     |
| --------------- | ----------------------------------------------- |
| `index.html`    | Dashboard — stats, due cards, quick study       |
| `study.html`    | Study session — Feynman technique + AI feedback |
| `due.html`      | All cards due today with retention scores       |
| `progress.html` | Progress tracking, heatmap, mastery breakdown   |
| `topics.html`   | Topic management                                |

---

## AI Study Session (study.html)

The study page uses the **Claude API** to analyse your explanations and give feedback.

The API key is handled by the Anthropic proxy — just open the page and submit your explanation.

**How it works:**

1. Select a topic (ARM, Biology, Biochemistry, etc.)
2. Read the question
3. Type your explanation in the text box
4. Click **Submit for AI feedback**
5. Claude analyses your explanation and scores Understanding, Clarity & Completeness

---

## Retention Formula

```
R(t) = e^(−λt/s)

λ = forgetting rate
s = memory strength (increases with each review)
t = time since last review
```

---

## Tech Stack

- Pure HTML / CSS / JavaScript (no framework)
- Google Fonts — DM Sans + DM Mono
- Claude API (Anthropic) for AI feedback
- No build step, no npm install needed

---

_"If you can't explain it, you don't understand it."_
