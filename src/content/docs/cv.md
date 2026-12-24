---
kind: Curriculum vitae
title: "Fenil Modi — Curriculum Vitae"
---

Ahmedabad, India · [fenilmmodi@gmail.com](mailto:fenilmmodi@gmail.com) ·
[orcid.org/0009-0006-3359-8792](https://orcid.org/0009-0006-3359-8792) ·
[linkedin.com/in/fenilmodi823](https://www.linkedin.com/in/fenilmodi823/) ·
[github.com/fenilmodi823](https://github.com/fenilmodi823)

## Profile

Software & Space Systems Engineer (B.Tech Computer Engineering, 2026) turning open orbital data
into validated collision-risk pipelines and real-time 3D web simulations. Lead engineer of
**ORCAS**, an orbital risk and conjunction assessment system whose exact 2D-quadrature
collision-probability engine matches NASA CARA on all 12 published benchmark cases, and first
author of an IEEE ICSSIT 2026 paper on space-debris collision risk. Focused on verifiable
scientific computing, layered backend services, and real-time visualization. Available
immediately; open to backend, simulation, research, and space-software roles across India and
globally.

## Education

**Silver Oak University** — Ahmedabad, India
*Bachelor of Technology, Computer Engineering — CGPA 7.62/10* · Aug 2022 – Aug 2026

- **Status:** all coursework and examinations completed in August 2026; degree conferral pending.
- **Relevant coursework:** Data Structures & Algorithms, Database Management Systems, Computer
  Networks, Machine Learning, Artificial Intelligence, Cryptography, Statistical Methods,
  Scientific Computing.
- **Self-directed study:** orbital mechanics (two-body dynamics, Keplerian elements, SGP4/SDP4
  propagation, NASA SPICE kernels), numerical methods, and probabilistic collision modelling.
- **Final-year work:** probabilistic conjunction assessment under positional uncertainty — the
  basis of the IEEE-published ICSSIT 2026 paper below.

## Publications

**Modi, F. M.**, Khara, S. V., Tivari, G. D., Patel, J., Patel, P., & Kumawat, G. (2026).
*Probabilistic Space Debris Conjunction Assessment Using Machine Learning and Covariance
Intersection Analysis.* In *Proceedings of the 7th International Conference on Smart Systems and
Inventive Technology (ICSSIT 2026)*, pp. 1957–1962. IEEE; technically sponsored by the IEEE
Systems, Man and Cybernetics Society.
DOI: [10.1109/ICSSIT69151.2026.11656410](https://doi.org/10.1109/ICSSIT69151.2026.11656410) ·
ORCID: [0009-0006-3359-8792](https://orcid.org/0009-0006-3359-8792)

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

**Collision probability, validation, and avoidance simulation**

- Matched NASA CARA's reference implementation on **12/12** published collision-probability
  cases (worst relative difference `1.115 × 10⁻⁴`) with an exact 2D-quadrature `P_c` engine, held
  in place by golden-file tests.
- Reconstructed the 2009 Iridium 33 / Cosmos 2251 collision from the last element sets published
  *before* the event: closest approach at 16:55:59.796 UTC with a **698.0 m** backend golden miss
  (**700.3 m** frontend replay) at 11.647 km/s, inside CelesTrak SOCRATES's last pre-event window
  (584 m).
- Built an interactive J2-perturbed RK4 "What-If Δv" collision-avoidance sandbox for the 2009
  encounter: a `-0.05 m/s` burn widens miss distance to 2.40 km and drops max `P_c` below
  `1 × 10⁻⁴`.
- Reported a *maximum* collision probability (Alfano 2005) for public-catalogue objects that
  carry no covariance, rather than fabricating an uncertainty ellipse.

**Catalogue-scale screening, backend, and daily automation**

- Screened the full **33,420+**-object catalogue across a **72-hour** window using vectorised
  SGP4 propagation and velocity-bound KD-tree pair pruning, storing maximum `P_c` for every close
  approach under 5 km.
- Automated daily 03:00 UTC Space-Track/CelesTrak ingestion, screening, and static site baking
  via GitHub Actions (`site-refresh.yml`) with a hard `< 92 MB` Vercel deployment budget guard.
- Built a strictly layered FastAPI backend (layering enforced by test) on async SQLAlchemy +
  PostgreSQL with Alembic migrations, idempotent ingestion workers, and versioned REST endpoints.
- Verified across **208 backend tests** (`pytest`, `ruff`, `mypy --strict`), **100 `@orcas/physics`
  tests**, and **1,563 frontend tests** (240 Vitest suites) in GitHub Actions CI; documented
  upstream library defects across geodetic and SGP4 Alpha-5 conversions.

**Real-time 3D simulation and solar system explorer**

- Built a public 3D simulation ([orcas-simulation.vercel.app](https://orcas-simulation.vercel.app))
  in React Three Fiber, Three.js, and GLSL: JPL DE421 planets, 19 major moons, 25 deep-space
  spacecraft (Hermite SPK type 13 interpolation), Saturn's Cassini-lit rings, **44 real NASA 3D
  models**, and **6 GPU-instanced procedural 3D Earth satellite classes** plus deep-space probe
  silhouettes.
- Shipped Ground Observer Pass Predictor, 36-bin LEO Congestion Histogram, Guided Space Tours,
  full SATCAT-enriched detail panels, and responsive desktop/tablet/mobile layouts audited to
  **Lighthouse accessibility 100**.
- Containerised the stack with Docker Compose and cut images from 4.34 GB to 1.05 GB (backend)
  and from 2.32 GB to 1.06 GB (frontend).

**Machine learning integrity and team leadership**

- Evaluated an object-type Random Forest with a launch-grouped split, exposed data leakage
  (accuracy fell from 0.99 to 0.76), and retired the model from the product rather than ship an
  inflated score.
- Led the six-member team (co-authors of the ICSSIT paper) through Git-based code review.
- Stack: Python, FastAPI, PostgreSQL, SQLAlchemy, NumPy, SciPy, scikit-learn, SGP4, React,
  TypeScript, Three.js, GLSL, Docker, GitHub Actions, Vercel.

## Professional experience

### Hubbl — Technology Community Platform — Jul 2026 to Aug 2026

#### Full-Stack Developer

- Built the frontend UI/UX architecture and onboarding verification flow for community leaders
  and speakers.
- Built Express API routing, request validation, and Prisma/PostgreSQL data workflows.
- Lead contributor in the team repository (**269 of 427 commits**); deployed on Render, Supabase,
  and Cloudflare.
- Stack: React, Node.js, Express, Prisma, PostgreSQL (Supabase).

## Additional projects

### Diablex — Connected CGM Platform Prototype — Nov 2025 to Feb 2026

#### Full-stack developer (with Shubham Modi, Leader & Author), Freelance Collaboration

- Built a real-time continuous glucose monitoring (CGM) clinical dashboard with live Socket.io
  telemetry, SQLite time-series persistence, and an interactive mock/serial device simulator.
- Stack: React 19, Vite, Tailwind CSS, Node.js, Express 5, SQLite, Socket.io.

### Quantum-Enhanced AES Encryption — 2025

#### Solo 6th-semester Cyber Security project, Silver Oak University

- Implemented AES-CBC encryption keyed by a Qiskit Aer 2-qubit quantum random-walk circuit and
  measured key/ciphertext avalanche, encryption throughput, and chi-square bit balance with
  Matplotlib diagnostics.
- Stack: Python, Qiskit, Qiskit Aer, PyCryptodome, NumPy, Matplotlib.

### Space-Science — Orbital Mechanics & SPICE Archive — 2025

#### Self-directed research archive, Independent

- Completed 24 orbital-mechanics and comet/asteroid notebooks using NASA SPICE kernels
  (following Dr. Thomas Albin's *Space Science with Python* series) alongside standalone desktop
  (`sscws`) and Flask/React ISS tracker prototypes.
- Stack: Python, Jupyter, NASA SPICE (`spiceypy`), Astropy, Skyfield, Flask, React.

### Cryptocurrency Price Forecasting & Retail Sales Dashboard — 2026

#### Data analytics projects, Independent

- Forecast cryptocurrency prices with Auto-ARIMA after stationarity testing (Power BI); built an
  executive retail-sales Tableau dashboard with linked regional, category, and customer-segment
  drill-downs.

## Technical skills

**Languages** Python, TypeScript, JavaScript, SQL, GLSL, C/C++, Java

**Backend & data** FastAPI, Node.js, Express, REST API design, background workers, JWT auth,
Pydantic, Zod, PostgreSQL, async SQLAlchemy, Alembic, Prisma, Supabase, SQLite, Socket.io

**Frontend & 3D** React, React Three Fiber, Three.js (WebGL2), Astro, Zustand, Tailwind CSS,
Recharts, Blender (light work)

**Testing & DevOps** pytest, Vitest, Ruff, mypy, ESLint, golden-file tests, GitHub Actions CI,
Docker Compose, Git, Linux, Vercel, Render

**Scientific & space computing** SGP4/SDP4, TLE/OMM data, coordinate frames, conjunction screening,
B-plane geometry, JPL DE421 & Horizons, NASA SPICE (`spiceypy`), NumPy, SciPy, Pandas, Qiskit

**Machine learning & tools** scikit-learn, PyTorch, TensorFlow; grouped cross-validation, leakage
detection; Matplotlib, Tableau, Power BI, Jupyter, LaTeX

## Professional development & leadership

- **Team Lead, ORCAS research team**, Silver Oak University (Jan 2024 – Present): architecture,
  task allocation, code review, and verification standards across a six-member research team.
- **India AI + Tableau User Group — Data & Analytics Day**, with Queen's University Belfast, India
  GIFT City (17 August 2026): hands-on analytics sessions and industry-mentor networking
  (120-attendee capacity).

## Additional

Languages: English (full professional proficiency), Hindi (native), Gujarati (native)

Availability: available immediately, with no notice period. Open to backend, simulation,
research, and space-software roles across India and globally. References available on request.
