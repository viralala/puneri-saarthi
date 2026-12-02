# Research and statistics

Every number used in the Writeup, videos and pitch, with its source. Research was done on 30 Nov 2026. Figures change, so re-check the starred (★) ones before 5 Dec.

## Pune traffic and transport

| Claim | Figure | Source |
|---|---|---|
| Pune's congestion rank | 5th in the world, 2nd in India | TomTom Traffic Index 2025 (tomtom.com/traffic-index; Punekar News, MyPunePulse) |
| Hours lost per commuter | 152 hours/year in rush hour | TomTom Traffic Index 2025 |
| Average speed / congestion | 18 km/h; 71.1% average congestion (+5.4 pp vs 2024); 10 km takes 33 min 20 s | TomTom Traffic Index 2025 |
| ★ Line 3 opening | Opened 4 Nov 2026; 23.3 km elevated; 17 of 23 stations open | Construction World; Hexahome |
| ★ Closed Line 3 stations (as of research) | Balewadi High Street, Balewadi Phata, Baner Gaon, Baner–Pashan Link Rd, Bhosalenagar-RBI, Shivajinagar | Same sources; expected to open late Nov–early Dec 2026 |
| Line 3 ridership | ~50,000/day since 11 Nov 2026 | Construction World |
| Pune Metro FY 2025-26 | 7.08 crore riders; ~1,87,299/day average in March 2026 | Punekar News |
| Ridership plateau | ~2 lakh/day for months; commuters blamed poor last-mile connectivity | Nativeplanet |
| Ridership record | 2,65,064 on 27 Aug 2026; Aug 2026 average ~2.39 lakh/day | Maha Metro via news reports |
| Feeder dependence | 28–30% of metro passengers depend on feeder services | Maha Metro study, Punekar News (31 Oct 2025) |
| PMPML fleet | ~27 buses per lakh people vs 60 needed | PMPML MD Mahesh Awhad, Free Press Journal |
| PMPML fleet (alternative figure) | 2,048 buses vs 6,180 needed | Bakhar Live (21 Sep 2026, Marathi) |
| PMPML daily riders | 11–12 lakh passengers/day | Free Press Journal |
| Hinjewadi | 800+ companies; multi-agency responsibility (PCMC, PMRDA, PWD, gram panchayat, NHAI, MIDC) | Wikipedia; Deccan Herald |

## Language and accessibility

| Claim | Figure | Source |
|---|---|---|
| Regional-language preference | 98% of Indian internet users consume Indic content; 57% of urban users prefer regional languages; 1 in 5 use voice | IAMAI–Kantar Internet in India 2024 |
| Persons with disabilities | 2.68 crore (Census 2011); 1.31 crore UDID cards issued by 5 Dec 2025 | Census 2011; Govt UDID data |

## Gemini technical facts (verify on your API key)

- Grounding with Google Maps: English prompts and responses only; pricing differs between Google's pages (500 free/day vs 5,000 free/month on paid tier). Check the live pricing page.
- Live API limits: audio-only sessions 15 min; audio + video 2 min; connections ~10 min; resumption tokens valid 2 hours.
- Google's model page recommends the latest models for new projects (3.5 Flash-Lite / 3.8 Flash at the time of research). Live models: Gemini 3.8 Live (GA since 15 Sep 2026). Older Live previews were scheduled for shutdown.
- AI Studio Build → Publish to Cloud Run. Starter Tier allows 2 deployments without billing, but Google Workspace (college) accounts and accounts with prior paid Cloud billing aren't eligible. Use a personal @gmail.com account. Camera/mic need `requestFramePermissions` in `metadata.json`.

## Caveats

- App screens in the videos use sample data (e.g. "₹78 fare", "next bus in 6 min"); they are labelled "Concept UI, sample data".
- The Wi-Fi/Bluetooth crowd idea is future scope: phones can't read other people's signals (Android/iOS block it), so it needs sensors installed in stations with Maha Metro; MAC address randomisation makes counts estimates; India's DPDP Act 2023 means storing counts only.
- CCTV crowd counting needs Maha Metro's permission to use their feeds.
