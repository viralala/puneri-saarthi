<div align="center">

<img src="assets/banner.svg" alt="Puneri Saarthi (पुणेरी सारथी): a Marathi-first camera-and-voice commute copilot for Pune" width="100%">

<br>

[![Track](https://img.shields.io/badge/Track-Urban%20Mobility-FF48B0?style=for-the-badge&labelColor=34322E)](https://www.kaggle.com/competitions/build-with-gemini-pune-metro-edition)
[![Built with Gemini](https://img.shields.io/badge/Built%20with-Gemini-0078BF?style=for-the-badge&labelColor=34322E&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Deploy](https://img.shields.io/badge/Deploys%20on-Cloud%20Run-0078BF?style=for-the-badge&labelColor=34322E&logo=googlecloud&logoColor=white)](https://cloud.google.com/run)
[![Languages](https://img.shields.io/badge/मराठी%20·%20हिंदी%20·%20English-F4EFE2?style=for-the-badge&labelColor=34322E)](https://www.kaggle.com/competitions/build-with-gemini-pune-metro-edition)

**[📑 Pitch deck](pitch-deck/Puneri_Saarthi_Pitch_Deck.pdf)** &nbsp;·&nbsp;
**[🎬 Concept video](https://drive.google.com/file/d/1u-T6dWN8idgNT2a7DV9SFWCbTfWlVPlI/view?usp=sharing)** &nbsp;·&nbsp;
**[📊 Sources](docs/research-and-stats.md)** &nbsp;·&nbsp;
**[🗺️ Roadmap](docs/product-roadmap.md)**

*Point your phone at anything on your commute, ask out loud in your own language, and get one door-to-door plan back.*

</div>

> [!NOTE]
> **Status: idea stage.** This is our entry for GDG Pune's **Build with Gemini: Pune Metro Edition** hackathon. The rules say the app must be built on the day, so the working code lands here on **Sat 5 Dec 2026**, built on board the Pink Line. Until then this repo holds the idea, research, pitch deck and concept video. App screens in the video are concept UI with sample data.

<br>

<img src="assets/divider-01.svg" alt="01 · The problem" width="100%">

Pune's metro is meant to fix its traffic. But people don't use it fully, because the **last mile is broken**.

<img src="assets/stats.svg" alt="Pune is the 5th most congested city in the world; commuters lose 152 hours a year; Line 3 opened with 17 of 23 stations; PMPML runs 27 buses per lakh people against 60 needed; 28–30% of metro riders depend on feeder transport" width="100%">

First-time Line 3 riders, Hinjewadi IT workers, students, elderly riders and anyone more comfortable in Marathi than English get stuck at **exits, bus stops and auto stands**. Map apps answer *"how do I get from A to B?"* They can't answer the question people actually have:

> ***"I'm standing here, looking at this. Where do I go?"***

<br>

<img src="assets/divider-02.svg" alt="02 · What Saarthi does" width="100%">

<table>
<tr>
<td width="50%"><img src="assets/frames/05-snap-and-ask.jpg" alt="Snap and Ask: camera reads an Exit 2 sign while the rider asks in Marathi"></td>
<td width="50%"><img src="assets/frames/06-closed-station-reroute.jpg" alt="Closed-station replanning: Saarthi reroutes around a station that isn't open yet"></td>
</tr>
<tr>
<td>

### 📸 Snap & Ask
Point the camera at a station sign, exit map, PMPML bus board or auto stand and ask by voice:
*"मला फेज ३ ला जायचंय, कुठला एक्झिट घेऊ?"*
("I want to go to Phase 3, which exit should I take?")
Saarthi answers **aloud**: which exit, which feeder bus, a fair auto fare and the trip time.

</td>
<td>

### 🔁 Closed-station replanning
Line 3 opened with only 17 of its 23 stations. If your stop isn't open yet, Saarthi **reroutes you** through the nearest open station plus a feeder bus, and tells you how long it adds.

</td>
</tr>
<tr>
<td width="50%"><img src="assets/frames/07-crowd-pulse.jpg" alt="Crowd Pulse: per-station crowd scores"></td>
<td width="50%"><img src="assets/frames/09-safety-accessibility.jpg" alt="Safety and accessibility features"></td>
</tr>
<tr>
<td>

### 🛺 Fair auto fare + 👥 Crowd Pulse
Checks the fare against the **official Pune RTA tariff**, so no bargaining. A photo of the platform becomes a **calm / busy / packed** score per station (stretch goal).

</td>
<td>

### 🎙️ Live Saarthi mode
A hands-free voice conversation for **elderly and low-vision riders**. Just talk; tap "look" to send a camera snapshot.

</td>
</tr>
</table>

<br>

<img src="assets/divider-03.svg" alt="03 · How Gemini powers it" width="100%">

<img src="assets/architecture.svg" alt="Architecture: camera and voice input goes to Gemini (vision and reasoning), which uses Grounding with Google Maps, the Gemini Live API and function calling; it is served from Google Cloud Run and returns a spoken plan" width="100%">

| Gemini capability | What it does in Saarthi |
|---|---|
| 👁️ **Native image understanding** | Reads Marathi/English signage, bus boards, exit maps and auto meters |
| 🎙️ **Gemini Live API** (native audio) | Hands-free, interruptible voice in Marathi, Hindi and English |
| 🗺️ **Grounding with Google Maps** | Real walking, bus and auto routes and places near each station, so answers are factual |
| 🧰 **Function calling** | `getStationInfo(station)` → open/closed status, exits, landmarks · `estimateAutoFare(km)` → Pune RTA tariff · `logCrowd(station, score)` → crowd store (stretch) |
| 🌐 **Multilingual reasoning** | Maps grounding works in English, so Saarthi plans in English internally and **answers in Marathi or Hindi** |

**Stack:** Google AI Studio Build (React + Node) · Gemini Flash · Gemini Live · Google Cloud Run · Firestore (optional, for Crowd Pulse). The API key stays on the server.

<details>
<summary><b>Request flow (text version)</b></summary>

```
 Rider's phone (web app on Cloud Run)
   │  camera snapshot + voice (Marathi / Hindi / English)
   ▼
 Node server (API key stays server-side)
   │
   ▼
 Gemini (vision + reasoning) ──► Grounding with Google Maps (English internally)
   │                          ──► Function calls:
   │                                getStationInfo(station)  → line3_stations.json
   │                                estimateAutoFare(km)     → Pune RTA tariff
   │                                logCrowd(station, score) → Firestore (stretch)
   ▼
 Spoken answer + step-by-step card + mini map
   (Gemini Live API for the hands-free voice mode)
```
</details>

<br>

<img src="assets/divider-04.svg" alt="04 · Pitch deck and video" width="100%">

<div align="center">

<a href="https://drive.google.com/file/d/1u-T6dWN8idgNT2a7DV9SFWCbTfWlVPlI/view?usp=sharing"><img src="assets/thumbnail.jpg" alt="Watch the 60-second concept video" width="80%"></a>

**▶ [Watch the 60-second concept video](https://drive.google.com/file/d/1u-T6dWN8idgNT2a7DV9SFWCbTfWlVPlI/view?usp=sharing)** &nbsp;(or [download the MP4](video/Puneri_Saarthi_Concept_60s.mp4))

**📑 [Open the pitch deck (PDF)](pitch-deck/Puneri_Saarthi_Pitch_Deck.pdf)**

</div>

<br>

<img src="assets/divider-05.svg" alt="05 · Why it matters" width="100%">

- **For riders:** no more getting lost at an exit, missing the feeder bus or overpaying an auto. The plan comes in the language you think in.
- **For accessibility:** elderly and low-vision riders get a voice-first guide that doesn't need reading or typing. 57% of urban Indian internet users prefer regional languages (IAMAI–Kantar 2024).
- **For the city:** when the last mile works, more people pick the metro over a car or bike, which is the whole point of Line 3.
- **For planners:** anonymised "where riders get stuck" data can show Maha Metro and PMPML which feeder routes are missing.

**Privacy by design:** no faces stored; Crowd Pulse keeps only a score and a station ID.

<br>

<img src="assets/divider-06.svg" alt="06 · Roadmap" width="100%">

| Next | What |
|---|---|
| 🧭 **Whole-city routing** | Metro + PMPML + auto + walk + cab compared on time, cost and comfort |
| 📷 **The camera as a superpower** | Auto meter check, bus board reader, parking sign decoder, waterlogging alerts |
| 👥 **Crowd intelligence** | Metro CCTV head counts and anonymous Wi-Fi/Bluetooth counts with Maha Metro (counts only, no faces or device IDs) |
| 🛡️ **Safety** | Live trip sharing with family, night-safe routes, SOS |
| ♿ **Accessibility** | Lift and escalator status, step-free routes, spoken guidance for blind riders |
| 😴 **Lazy mode** | Say *"Saarthi, office"*: it tells you when to leave and wakes you one stop early |

Full plan and business model: [docs/product-roadmap.md](docs/product-roadmap.md)

<br>

<img src="assets/divider-07.svg" alt="07 · Build day and status" width="100%">

- [x] Problem research and sources ([docs/research-and-stats.md](docs/research-and-stats.md))
- [x] Pitch deck and 60-second concept video
- [ ] Google Cloud project ready + one test Cloud Run deployment before 5 Dec ([cloud-run-test/](cloud-run-test/)) · Test URL: _pending_
- [ ] Station, feeder-route and RTA fare data (allowed in advance, ready by 4 Dec)
- [ ] **5 Dec:** build the app on the Pink Line with Google AI Studio Build (11:00–13:00)
- [ ] **5 Dec:** deploy to Google Cloud Run and add the live link here
- [ ] **5 Dec:** demo video filmed on the train

Full plan from hackathon to city scale, with milestones, metrics and risks: **[ROADMAP.md](ROADMAP.md)**

<details>
<summary><b>Repo contents</b></summary>

| Path | What |
|---|---|
| `pitch-deck/` | Pitch deck (PDF) |
| `video/` | 60-second concept video (MP4) |
| `docs/research-and-stats.md` | Every statistic with its source |
| `docs/product-roadmap.md` | Future features and business model |
| `assets/` | Animated SVGs and images for this README |

</details>

<details>
<summary><b>Credits and licence notes</b></summary>

- Statistics: TomTom Traffic Index 2025, Maha Metro (via Construction World and Punekar News), PMPML (via Free Press Journal), IAMAI–Kantar 2024. Full list in [docs/research-and-stats.md](docs/research-and-stats.md).
- The concept video was made with [onetake](https://github.com/feitangyuan/onetake) (PolyForm Noncommercial 1.0.0), used here for a noncommercial student hackathon entry. Voiceover: Kokoro TTS. Music: an original synth loop.
- Built for **GDG Pune · Build with Gemini: Pune Metro Edition** (Kaggle, Dec 2026). #BuildwithGemini

</details>

<br>

<img src="assets/footer.svg" alt="Made in Pune, for Pune" width="100%">
