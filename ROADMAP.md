<img src="assets/banner.svg" alt="Puneri Saarthi" width="100%">

# Roadmap

> Saarthi isn't a metro app. It's a commute brain for Pune, and the metro is where it starts.

This is the plan from idea to a city-scale product. It has three horizons:

| Horizon | When | Goal |
|---|---|---|
| **H0 · Hackathon** | 30 Nov → 5 Dec 2026 | A live, working Gemini app on Cloud Run, built on Line 3 |
| **H1 · Pilot** | Dec 2026 → Mar 2027 | Real riders on Line 3 every day; data quality you can trust |
| **H2 · City** | Apr 2027 → Mar 2028 | Whole-city routing, safety, accessibility, first revenue |
| **H3 · Scale** | 2028 onwards | Same brain, new data pack: Mumbai, Bengaluru, Delhi and 20+ metro cities |

```mermaid
gantt
    title Puneri Saarthi roadmap
    dateFormat  YYYY-MM-DD
    axisFormat  %b %y
    section H0 Hackathon
    Idea, research, deck, video        :done,   h0a, 2026-11-30, 3d
    Cloud project + test Cloud Run     :active, h0b, 2026-12-03, 2d
    Data files, master prompt          :        h0c, 2026-12-03, 2d
    Build on Line 3, submit            :crit,   h0d, 2026-12-05, 1d
    section H1 Pilot
    Harden the hackathon build         :        h1a, 2026-12-07, 21d
    Pilot with 100 Line 3 riders       :        h1b, 2027-01-01, 45d
    Crowd Pulse + feedback loop        :        h1c, 2027-01-15, 45d
    section H2 City
    Whole-city routing (bus+auto+walk) :        h2a, 2027-04-01, 90d
    Safety + accessibility             :        h2b, 2027-06-01, 90d
    B2G + corporate pilots             :        h2c, 2027-09-01, 180d
    section H3 Scale
    Second city                        :        h3a, 2028-01-01, 120d
```

---

## H0 · Hackathon (30 Nov → 5 Dec 2026)

The rules say ideas, data and plans can be prepared in advance; **the prototype itself must be built on 5 Dec**.

### Before build day

| Status | Task | Done when |
|---|---|---|
| ✅ | Problem research with sources | [docs/research-and-stats.md](docs/research-and-stats.md) |
| ✅ | Pitch deck and 60-second concept video | [pitch-deck/](pitch-deck/), [video/](video/) |
| ✅ | Stage 1 Kaggle Writeup (≤250 words) | Submitted by Thu 3 Dec, 11:59 PM IST |
| 🔄 | **Google Cloud project ready, one test Cloud Run deployment** | [cloud-run-test/](cloud-run-test/) live at a public `run.app` URL; all four checks pass on a phone over mobile data |
| ⬜ | Gemini API key on the project with the Cloud credits | `/api/gemini-ping` returns a Marathi greeting on Cloud Run |
| ⬜ | Confirm current Flash and Live model IDs | Written into the master prompt |
| ⬜ | Maps grounding test call | Works on our tier, or we switch to the JSON fallback |
| ⬜ | `line3_stations.json` | 23 stations: open/closed, exits, landmarks, `nearestOpen`; re-checked on 4 Dec |
| ⬜ | Feeder PMPML routes for 5–6 key stations, Pune RTA auto tariff | JSON files ready to paste |
| ⬜ | Master build prompt + 3 follow-up prompts | Live mode, Crowd Pulse, polish |
| ⬜ | Confirm our seat (if shortlisted) | Fri 4 Dec |
| ⬜ | Two hotspots on different carriers, power banks | Packed the night before |

### Build day, Sat 5 Dec (on the Pink Line)

| Time | Milestone | Fallback if it slips |
|---|---|---|
| 10:30 | Build clock starts on departure | |
| 11:00 | Scaffold from the master prompt | Retry with the shorter prompt |
| 11:30 | **Snap & Ask** works end to end: photo + Marathi voice → spoken plan | Text input instead of voice |
| 11:45 | **First Cloud Run deploy** (safety net) | `gcloud run deploy --source .` from Antigravity (already tested in H0) |
| 12:15 | Live Saarthi mode + Maps grounding | JSON station data instead of Maps grounding |
| 12:35 | Redeploy, **freeze features** | Ship whatever is green |
| 12:35–13:00 | Film real demo clips on the train | |
| 13:00–13:50 | Edit 90-second video, update README, final Kaggle submit | |
| 14:00 | Submissions close; judging until 16:00 | Keep the service running, `--min-instances=1` |

**MVP scope (must ship):**
- 📸 **Snap & Ask:** camera + voice in Marathi, Hindi or English → step-by-step answer, read aloud
- 🔁 **Closed-station replanning** through `getStationInfo()` and `nearestOpen`
- 🛺 **Fair auto fare** through `estimateAutoFare()` with the Pune RTA tariff

**Stretch:** 🎙️ Live Saarthi (Gemini Live API, hands-free) · 👥 Crowd Pulse (`logCrowd()`, Firestore, no images stored)

**Done means:** public Cloud Run URL works for a stranger on their own phone, public GitHub repo with no secrets, 1–2 minute demo video on Drive, Writeup resubmitted with both Project Links.

---

## H1 · Pilot (Dec 2026 → Mar 2027)

Turn a two-hour hackathon build into something people use every day on Line 3.

### 1.1 Harden (Dec 2026)
- [ ] Move from the AI Studio scaffold to a clean repo: tests for every function tool, CI on GitHub Actions, staging + production Cloud Run services
- [ ] Rate limiting and per-user quotas so one rider can't drain the Gemini budget
- [ ] Offline-first station data: cache `line3_stations.json` on the phone, so the UI never shows blank on a patchy network
- [ ] Error states for no network, no camera permission, unclear photo ("move closer to the sign")
- [ ] Budget alerts and a cost dashboard (cost per answered question)
- [ ] Privacy: no photos or voice stored by default, a written privacy notice, DPDP Act 2023 checklist

### 1.2 Data you can trust (Jan 2027)
- [ ] Station status updated as each of the 6 remaining stations opens
- [ ] Feeder PMPML routes for **all** Line 3 stations, not only 5–6
- [ ] Switch to official GTFS feeds where Pune Metro and PMPML publish them
- [ ] "Report a wrong answer" button; every report reviewed within 48 hours

### 1.3 Pilot with real riders (Jan → Mar 2027)
- [ ] 100 riders: Hinjewadi IT employees, students (VIT, SPPU, COEP), and elderly Marathi-first riders
- [ ] Ship **Live Saarthi** and **Crowd Pulse** if they missed build day
- [ ] Installable PWA with a home-screen icon and a "Saarthi, office" shortcut
- [ ] Weekly feedback sessions; publish a short pilot report

**Exit criteria for H1**

| Metric | Target |
|---|---|
| Answers rated correct by riders | ≥ 90% |
| Median time from snap to spoken answer | ≤ 5 s |
| Riders active in week 4 of the pilot | ≥ 40% |
| Questions asked in Marathi or Hindi | tracked (proves the Marathi-first bet) |

---

## H2 · City (Apr 2027 → Mar 2028)

From "metro helper" to a commute brain for all of Pune. Details in [docs/product-roadmap.md](docs/product-roadmap.md).

### 2.1 Whole-city routing (Q2 2027)
- [ ] One plan combining metro + PMPML bus + auto + walk + cab/bike taxi, compared on time, cost and comfort
- [ ] "Leave in 7 minutes" alerts from live traffic and crowding
- [ ] Lazy mode: say "Saarthi, office" with no typing; one morning push with the best option
- [ ] Wake-me-up vibration one stop before yours

### 2.2 The camera as a superpower (Q2–Q3 2027)
- [ ] Auto meter check: "this is ₹40 over the fair fare", with the RTA rule
- [ ] Bus board reader: "yes, this goes to Hinjewadi Phase 3"
- [ ] Parking sign decoder
- [ ] Pothole and waterlogging reports that build a live "avoid this road" layer for the monsoon

### 2.3 Safety and accessibility (Q3 2027)
- [ ] Live trip share with family, alert if the route deviates
- [ ] Snap the auto or cab number plate to share it
- [ ] Women's night mode: well-lit, busy routes and stations
- [ ] SOS with location and one-tap 112
- [ ] Lift and escalator status per station, step-free routes
- [ ] Spoken step-by-step guidance for blind riders

### 2.4 First revenue (Q4 2027 → Q1 2028)
- [ ] **B2G:** anonymised mobility-insight dashboard pilot with Maha Metro, PMPML or PMC (where riders get stuck, which feeder routes are missing)
- [ ] **Corporate commute plans** for Hinjewadi companies: employee commute benefits, ESG reporting
- [ ] Affiliate fees on cab and bike bookings (ONDC mobility for open auto booking)
- [ ] Commute spend tracker and CO₂-saved streaks for riders

**Exit criteria for H2:** a paying B2G or corporate pilot, whole-city routing live for all of Pune, and safety features audited with a women's safety group and an accessibility group.

---

## H3 · Scale (2028 onwards)

- [ ] Data packs per city: stations, feeder routes, fare tariffs, language. The app doesn't change, only the data does
- [ ] Order: Pune → Mumbai → Bengaluru → Delhi → 20+ Indian metro cities
- [ ] Languages follow the city: Marathi, Hindi, Kannada, Tamil, Bengali, Gujarati and more
- [ ] Crowd intelligence beyond rider photos: Metro CCTV head counts and station sensor counts, only with operator permission. Counts only: no faces, no device IDs

---

## Risks and how we handle them

| Risk | Impact | Plan |
|---|---|---|
| Patchy network on the train (build day and daily use) | Can't build or answer | Two hotspots on different carriers; cached station data; short prompts |
| Cloud Run cold start in front of judges | First tap is slow | `--min-instances=1` during judging, undo after |
| Gemini quota runs out under load | Judges see errors | Key on the project with Cloud credits, budget alert, per-user rate limit |
| Station data goes stale as stations open | Wrong routes | Re-check on 4 Dec; "report a wrong answer"; GTFS feeds in H1 |
| Maps grounding not available on our tier | Weaker routing | JSON fallback with feeder routes and landmarks |
| Privacy (photos, voice, location) | Loss of trust, DPDP Act | Nothing stored by default; Crowd Pulse stores scores, never images |
| Wrong answer to a vulnerable rider | Real harm | Always show the source (sign, data or Maps); safety features audited before launch |

## How Gemini grows with the roadmap

| Capability | H0 | H1 | H2 | H3 |
|---|---|---|---|---|
| Vision (signs, maps, boards) | ✅ | ✅ | meters, number plates, parking signs | |
| Multilingual voice | Marathi, Hindi, English | | | regional languages per city |
| Function calling | station info, auto fare | all Line 3 data | whole-city routing | per-city data packs |
| Grounding with Google Maps | stretch | ✅ | ✅ | ✅ |
| Gemini Live API | stretch | ✅ | blind-rider guidance | |

---

<sub>Built for GDG Pune · Build with Gemini: Pune Metro Edition · #BuildwithGemini</sub>
