---
kind: Résumé
title: "Fenil Modi — Résumé"
---

Ahmedabad, India · [fenilmmodi@gmail.com](mailto:fenilmmodi@gmail.com) ·
[orcid.org/0009-0006-3359-8792](https://orcid.org/0009-0006-3359-8792) ·
[linkedin.com/in/fenilmodi823](https://www.linkedin.com/in/fenilmodi823/) ·
[github.com/fenilmodi823](https://github.com/fenilmodi823)

## Summary

Software & Space Systems Engineer (B.Tech Computer Engineering, 2026) turning open orbital data
into validated collision-risk pipelines and real-time 3D web simulations. Built **ORCAS**, a
FastAPI + PostgreSQL + TypeScript system screening **33,420+ orbital objects** across 72 h daily
(1,871 automated tests); first author of an IEEE ICSSIT 2026 paper. Open to backend, simulation,
research, and space-software roles — India & global.

## Technical skills

**Languages** Python, TypeScript, JavaScript, SQL, GLSL

**Backend & data** FastAPI, Node.js, Express, REST APIs, PostgreSQL, async SQLAlchemy, Alembic,
Prisma, Supabase, SQLite, Socket.io

**Frontend & 3D** React, React Three Fiber, Three.js (WebGL2), Astro, Zustand, Tailwind CSS,
Blender (light work)

**Testing & DevOps** pytest, Vitest, Ruff, mypy, ESLint, GitHub Actions CI, Docker Compose, Git,
Linux, Vercel

**Scientific & space** SGP4/SDP4, orbital mechanics, JPL DE421 & Horizons, NASA SPICE
(`spiceypy`), NumPy, SciPy, Pandas, scikit-learn, Qiskit

## Experience

### Team Lead & Lead Backend Engineer, ORCAS — Jan 2024 to present

#### Orbital Risk and Conjunction Assessment System · Python, FastAPI, PostgreSQL, TypeScript, Three.js

- Matched **NASA CARA on 12/12** published collision-probability cases (`<= 1.115 × 10⁻⁴` rel.
  diff.) and reconstructed the 2009 Iridium 33 / Cosmos 2251 collision (**698.0 m** miss at
  11.647 km/s) with a $J_2$ "What-If Δv" maneuver sandbox.
- Screened **33,420+** catalogued Earth objects across a 72 h window via vectorised SGP4 and
  velocity-pruned KD-tree search, automated daily through GitHub Actions to a zero-backend Vercel
  static site (`< 92 MB`).
- Built a layered FastAPI + async SQLAlchemy/PostgreSQL backend (layering enforced by tests) with
  Alembic migrations and idempotent workers, verified by **208 backend**, **100 physics**, and
  **1,563 frontend** CI tests.
- Shipped a 3D Earth & Solar System Explorer (**44 NASA 3D models**, 6 procedural satellite
  classes, 19 moons, 25 deep-space probes, Pass Predictor, Guided Tours) audited to **Lighthouse
  accessibility 100**.
- Cut Docker images by **76%** (4.34 to 1.05 GB); exposed launch-grouped leakage in an
  object-type Random Forest (0.99 → 0.76) and retired it; led a six-member team through Git code
  review.

### Full-Stack Developer, Hubbl — Jul 2026 to Aug 2026

#### Technology Community Platform · React, Node.js, Express, Prisma, PostgreSQL

- Built the frontend UI/UX architecture and onboarding verification flow for community leaders
  and speakers.
- Became lead contributor (**269 of 427 commits**) across Express API routing, request validation,
  and Prisma/PostgreSQL data workflows on Render, Supabase, and Cloudflare.

## Projects

**Diablex — CGM Prototype** · React 19, Vite, Express 5, SQLite, Socket.io · Nov 2025 – Feb 2026

- Built a real-time continuous glucose monitoring (CGM) clinical dashboard with live Socket.io
  telemetry, SQLite time-series storage, and an interactive mock/serial device simulator (with
  Shubham Modi, Leader & Author).

**Quantum-Enhanced AES Encryption** · Python, Qiskit Aer, PyCryptodome, NumPy, Matplotlib · 2025

- Implemented AES-CBC encryption keyed by a Qiskit Aer 2-qubit quantum random-walk circuit and
  evaluated key/ciphertext avalanche, encryption throughput, and chi-square bit balance
  (6th-semester Cyber Security).

## Publication

**Probabilistic Space Debris Conjunction Assessment Using Machine Learning and Covariance
Intersection Analysis.** First author and presenter, ICSSIT 2026, IEEE, pp. 1957–1962.
DOI: [10.1109/ICSSIT69151.2026.11656410](https://doi.org/10.1109/ICSSIT69151.2026.11656410)

## Education

**Silver Oak University, Ahmedabad** — B.Tech, Computer Engineering — CGPA 7.62/10 (degree
conferral pending) · Aug 2022 – Aug 2026

Coursework: Data Structures & Algorithms, Databases, Networks, ML, Cryptography, Statistics,
Scientific Computing.
