---
kind: Curriculum vitae
title: "Fenil Modi — Curriculum Vitae"
---

Ahmedabad, India · [fenilmmodi@gmail.com](mailto:fenilmmodi@gmail.com) ·
[linkedin.com/in/fenilmodi823](https://www.linkedin.com/in/fenilmodi823/) ·
[github.com/fenilmodi823](https://github.com/fenilmodi823)

## Profile

Computer Engineering graduate (B.Tech, 2026) who builds tested Python and Node.js backends,
scientific computing pipelines and real-time 3D web applications. Lead engineer of **ORCAS**, an
orbital risk and conjunction assessment system whose collision-probability engine matches NASA
CARA on all 12 published benchmark cases, and first author of an IEEE-published paper on
space-debris collision risk. Interested in space situational awareness, simulation and
large-scale scientific data. Available immediately, and open to work anywhere in the world where
relocation support or time to relocate is provided.

## Education

**Silver Oak University** — Ahmedabad, India
*Bachelor of Technology, Computer Engineering — CGPA 7.62/10* · Aug 2022 – Aug 2026

- **Status:** all coursework and examinations completed in August 2026; degree conferral pending.
- **Relevant coursework:** Data Structures & Algorithms, Database Management Systems, Computer
  Networks, Machine Learning, Artificial Intelligence, Cryptography, Statistical Methods,
  Scientific Computing.
- **Self-directed study:** orbital mechanics (two-body dynamics, Keplerian elements, SGP4/SDP4
  propagation), numerical methods, and probabilistic modelling.
- **Final-year work:** probabilistic conjunction assessment under positional uncertainty — the
  basis of the IEEE-published ICSSIT 2026 paper below.

## Publications

**Modi, F. M.**, Khara, S. V., Tivari, G. D., Patel, J., Patel, P., & Kumawat, G. (2026).
*Probabilistic Space Debris Conjunction Assessment Using Machine Learning and Covariance
Intersection Analysis.* In *Proceedings of the 7th International Conference on Smart Systems and
Inventive Technology (ICSSIT 2026)*, pp. 1957–1962. IEEE; technically sponsored by the IEEE
Systems, Man and Cybernetics Society.
DOI: [10.1109/ICSSIT69151.2026.11656410](https://doi.org/10.1109/ICSSIT69151.2026.11656410)

- **Contribution (first author):** designed and implemented the complete system — the SGP4
  propagation engine, the covariance-intersection pipeline, the B-plane projection and
  collision-probability computation, the Random Forest classifier and the WebGL visualisation
  layer — and produced the time-decoupled 2009 Iridium 33 / Cosmos 2251 reconstruction that
  validates it.
- **Thesis:** a predicted miss can still be a collision, so conjunction assessment is treated as a
  probability question rather than a miss-distance question.
- Accepted 24 June 2026 after peer review; indexed on IEEE Xplore (document 11656410).

## Conference presentations

*Probabilistic Space Debris Conjunction Assessment Using Machine Learning and Covariance
Intersection Analysis.* Oral presentation delivered by F. M. Modi on behalf of all six authors,
ICSSIT 2026, 28 July 2026 (online).

## Research & engineering experience

### ORCAS — Orbital Risk and Conjunction Assessment System — Jan 2024 to present

#### Team Lead & Lead Backend Engineer, Silver Oak University

**Collision probability and validation**

- Matched NASA CARA's reference implementation on **12/12** published collision-probability
  cases (worst relative difference 1.1 × 10⁻⁴) with an exact 2D-quadrature P_c engine, held in
  place by golden-file tests.
- Reconstructed the 2009 Iridium 33 / Cosmos 2251 collision from the last element sets published
  *before* the event: closest approach at 16:55:59.796 UTC with a **698.0 m** predicted miss at
  11.647 km/s, inside the window of CelesTrak SOCRATES's last pre-event report (584 m).
- Showed the screener rediscovers that encounter blind, given only a two-hour window and no named
  pair.
- Reported a *maximum* collision probability for public-catalogue objects, which carry no
  covariance, rather than a probability built on an invented one — the approach used by
  SOCRATES and Alfano (2005).

**Catalogue-scale screening and backend**

- Screened the full **32,407-object** catalogue for close approaches with vectorised SGP4
  propagation and a KD-tree pair search, storing a maximum collision probability for every
  encounter under 5 km.
- Built a strictly layered FastAPI backend (layering enforced by a test) on async SQLAlchemy +
  PostgreSQL with Alembic migrations, health checks and cached, versioned REST endpoints.
- Wrote fault-tolerant ingestion workers for CelesTrak and Space-Track: idempotent writes enforced
  by a unique index, malformed records rejected at validation, and unsupported objects counted
  rather than silently dropped.
- Reached **195 passing tests at 99% coverage** with pytest and GitHub Actions CI, and kept the
  suite green through a migration to Python 3.15.
- Found and documented bugs in widely used libraries by running them against each other: a polar
  error in a geodetic conversion, a cross-language identity mismatch, and invalid Alpha-5
  designators from python-sgp4.

**Real-time 3D simulation**

- Built a public 3D simulation of Earth orbit and the Solar System in React Three Fiber, three.js
  and GLSL: the planets from JPL DE421, 19 major moons and 25 spacecraft from JPL Horizons with
  Hermite (SPK type 13) interpolation, and Saturn's rings lit from Cassini measurements.
- Audited the interface against Apple's Human Interface Guidelines and WCAG 2.2 and fixed it to
  **Lighthouse accessibility 100**; deployed as a static site on Vercel, linked from this site.
- Containerised the stack with Docker Compose and cut images from 4.34 GB to 1.05 GB (backend) and
  from 2.32 GB to 1.06 GB (frontend).

**Machine learning and team**

- Evaluated an object-type Random Forest with a launch-grouped split, exposed data leakage
  (accuracy fell from 0.99 to 0.76) and retired the model from the product rather than ship an
  inflated score.
- Led the six-member team (the co-authors of the ICSSIT paper) through Git-based code review.
- Stack: Python, FastAPI, PostgreSQL, SQLAlchemy, NumPy, SciPy, scikit-learn, SGP4, React,
  TypeScript, three.js, GLSL, Docker.

## Professional experience

### Hubbl — Technology Community Platform — Jul 2026 to Aug 2026

#### Full-Stack Developer

- Built the frontend UI/UX architecture and the onboarding verification flow for leaders and
  speakers.
- Built Express API routing and request validation, and Prisma/PostgreSQL data workflows.
- Lead contributor in the team repository (**269 of 427 commits**); the platform runs on Render,
  Supabase and Cloudflare.
- Stack: React, Node.js, Express, Prisma, PostgreSQL (Supabase).

## Additional projects

### Diablex — Diabetes-Care Platform — Nov 2025 to Feb 2026

#### Full-stack developer, Independent

- Built a clinician dashboard over continuous glucose monitoring (CGM) data.
- Stack: Node.js, React, MongoDB, Tailwind CSS.

### Quantum-Enhanced AES Encryption — Aug 2023 to Dec 2023

#### Course research project, Cyber Security, Silver Oak University

- Compared AES keys drawn from quantum randomness (Qiskit) against a standard pseudo-random
  generator using the NIST SP 800-22 statistical test suite.
- Stack: Python, Qiskit, NumPy, Matplotlib.

### Cryptocurrency Price Forecasting — Jan 2026 to Feb 2026

#### Data analytics project, Independent

- Forecast cryptocurrency prices with Auto-ARIMA after stationarity testing, and presented the
  results in a Power BI dashboard.

### Retail Sales Performance Dashboard — 2026

#### Data analysis project, Independent

- Built an executive Tableau dashboard with linked views and drill-down by region, category and
  customer segment.

## Technical skills

**Languages** Python, TypeScript, JavaScript, SQL, GLSL, C/C++, Java

**Backend & data** FastAPI, Node.js, Express, REST API design, background workers, JWT auth,
Pydantic, Zod, PostgreSQL, async SQLAlchemy, Alembic, Prisma, Supabase, MongoDB

**Frontend & 3D** React, React Three Fiber, three.js (WebGL2), Zustand, Tailwind CSS

**Testing & DevOps** pytest, golden-file regression tests, GitHub Actions CI, Docker Compose, Git,
Linux, Vercel, Render

**Scientific computing** NumPy, SciPy, Pandas; numerical integration, time-series analysis,
statistical testing

**Orbital & space data** SGP4/SDP4, TLE and OMM data, coordinate frames, conjunction screening,
B-plane geometry, JPL DE421 and Horizons ephemerides

**Machine learning** scikit-learn, PyTorch, TensorFlow; grouped cross-validation, leakage
detection, model evaluation

**Visualisation & tools** Matplotlib, Tableau, Power BI, Jupyter, LaTeX

## Professional development

**India AI + Tableau User Group — Data & Analytics Day**, with Queen's University Belfast, India
GIFT City. Attendee, 17 August 2026: hands-on analytics sessions and industry-mentor networking
(120-attendee capacity).

## Leadership

- **Team Lead, ORCAS research team**, Silver Oak University (Jan 2024 – Present): task
  allocation, code review and engineering standards across a six-member team.
- Presented project work in departmental reviews and college innovation challenges.

## Additional

Languages: English (full professional proficiency), Hindi (native), Gujarati (native)

Availability: available immediately, with no notice period. Open to engineering and research
roles anywhere in the world where relocation support or time to relocate is provided.

References: available on request.
