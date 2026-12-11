# SONIC — Smart Selective Noise Cancellation Headphones

**Theme:** Robotics and Automation
**Experiential Learning Project, RV College of Engineering, Bengaluru — ACY 2026-27, Semester I**

🔗 **Live website:** [https://sonic-website.onrender.com/](https://sonic-website.onrender.com/)
📂 **Repository:** [https://github.com/janittakkar007/sonic-website](https://github.com/janittakkar007/sonic-website)
🎥 **Demo video:** [Watch on Google Drive](https://drive.google.com/file/d/1-rp84cwlMJbU1vyRtCzNQAQ5lp_IFbaI/view)

## Team

| SL. No. | USN | Name | Program |
|---|---|---|---|
| 1 | RVCE26BCY056 | Janit Takkar | CY |
| 2 | RVCE26BCS389 | Aditya Sarawgi | CS |
| 3 | RVCE26BTE066 | HarisKumar | ET |
| 4 | RVCE26BEE066 | Vibhav Vankadari | EE |

**Faculty Mentor:** Dr. Chandrakumar R · **Chief Faculty Mentor:** Prof. Keshavmurthy Y C

## Overview

Conventional noise-cancelling headphones apply one fixed filter everywhere, treating a busy road, a library, and a café the same way — often cancelling important sounds like announcements and alarms. SONIC recognizes the type of sound around the wearer and automatically applies a suitable filter, keeping warnings audible while removing background noise.

**Problem it solves:**
- A commuter misses a station announcement cancelled along with train noise.
- A student in a library can't tell if the room is quiet or others are disturbed.
- A person working from home misses a doorbell or emergency alert.

## Objectives

**Primary**
1. Classify the environment in real time as **Quiet**, **Speech/Crowd**, or **Noise**, and apply a matching filter. *(Phase II — achieved)*
2. Amplify emergency sounds (sirens, alarms, horns, announcements) so critical warnings stay audible. *(Phase III)*

**Secondary**
- Dedicated project website. *(Phase III)*
- Waveform view of captured noise, alongside spectral (PSD) views. *(Phase III)*
- Fine-tune YAMNet on local recordings; replace the loudness gate with Voice Activity Detection (VAD); maintain a live dashboard and event log. *(Planned next steps)*

## System Pipeline

```
1. Microphone input (continuous ambient capture)
2. Own-voice gate (pauses classification while user speaks) → [planned: VAD]
3. YAMNet classification (521 classes, separate thread) → [planned: fine-tuned YAMNet]
4. Manual mapping to 3 buckets (MANUAL_MAP, 30+ classes)
5. Smoothing (switch only after 3 consecutive matches) → logs to CSV + live dashboard
6. Filter profile applied via SciPy: Quiet | Speech/Crowd | Noise → [Phase III: emergency sound amplifier]
7. Earphone output (latency reported under 150 ms) → [planned: active noise cancellation hardware]
```

## Filter Profiles

| Mode | Behavior |
|---|---|
| **Quiet** | Passes audio unchanged |
| **Speech/Crowd** | Suppresses upper bands, keeps the speech range intact |
| **Noise** | Removes content below 2,500 Hz, output volume set to 5% |

## What's New in Phase III

- **Emergency sound amplifier** — boosts sirens, alarms, horns, and announcements with smooth, limiter-protected gain; switching is classifier-driven.
- **New project website** — a static front end (this site) served by a Node.js service that also exposes the profile API.
- **Waveform visualization** — the live dashboard now plots the incoming waveform alongside a reduced-amplitude output waveform, in addition to spectral (PSD) views.
- Fine-tuning YAMNet, VAD, and ANC hardware were **planned but not completed** in Phase III — they remain next steps.

## Tools & Techniques

| Tool | Purpose |
|---|---|
| Python, TensorFlow (YAMNet) | Pipeline code and pretrained audio classification |
| sounddevice, SciPy | Real-time audio capture/playback; filter design |
| Browser dashboard / website | Live monitoring, manual override, public presentation |
| GitHub Pages | Hosting |
| Waveform & PSD plotting | Before/after analysis of filtering |

**Techniques:** transfer learning from a pretrained model; manual label mapping (`MANUAL_MAP`) to correct unreliable YAMNet outputs; temporal smoothing and own-voice gating to prevent filter flicker; PSD and waveform analysis to validate each filter profile.

## Results

Tested live across five environments:

| Environment | Sound tested | Mode assigned |
|---|---|---|
| Quiet | Knock | Quiet |
| Noise | Mess (dining area) | Noise |
| Speech/Crowd | Speech | Speech/Crowd |
| Noise | Construction | Noise |
| Noise | Traffic | Noise |

- In the **Speech/Crowd** profile, the filtered PSD curve stays close to the original across the speech range (~300 Hz–3 kHz) and drops sharply above 3 kHz.
- Both **Noise** tests show reduced power across the spectrum, most pronounced at low frequencies.
- YAMNet's raw labels were unreliable on their own (e.g., traffic labelled as music, speech as noise) — addressed via manual mapping, smoothing, and threading.
- Software filtering alone cannot physically block low-frequency noise (e.g., fans) — motivating future ANC hardware work.

## Repo / Site Structure Note

This website is the Phase III rebuild of the original Phase II project page — a static front end backed by a Node.js service exposing the filter-profile API.

## References

1. J. F. Gemmeke et al., "Audio Set: An ontology and human-labeled dataset for audio events," *ICASSP*, 2017.
2. M. Plakal and D. Ellis, "YAMNet," TensorFlow Models repository, Google, 2020.
3. B. Veluri et al., "Semantic Hearing: Programming Acoustic Scenes with Binaural Hearables," *UIST*, 2023.
4. S. Sudarsan et al., "HiSSNet: Sound Event Detection and Speaker Identification via Hierarchical Prototypical Networks for Low-Resource Headphones," arXiv:2303.07538, 2023.
5. Y. Song, Y. Gong, S. M. Kuo, "A Robust Hybrid Feedback Active Noise Cancellation Headset," *IEEE Trans. Speech Audio Process.*, 2005.
6. I. J. Tashev and S. Mirsamadi, "DNN-Based Causal Voice Activity Detector," *ITA*, 2016.
7. J. Z. Huang, E. Hicks, S. Jain, "Sona: Real-Time Multi-Target Sound Attenuation for Noise Sensitivity," arXiv:2604.00447, 2026.
8. "Aurchestra: Fine-Grained, Real-Time Soundscape Control on Resource-Constrained Hearables," arXiv:2603.00395, 2026.

---
*A working software prototype (Phase II) extended with an emergency sound amplifier, waveform visualization, and a new website (Phase III). Publication/patent status: starting stage of a research paper.*
