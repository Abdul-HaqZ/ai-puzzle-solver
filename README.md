# AI Puzzle Solver

An AI puzzle solver suite comparing classical search strategies, built as an artificial intelligence course project at FAST-NUCES.

- **Sudoku solver** — backtracking search with forward checking / constraint satisfaction (CSP)
- **8-puzzle solver** — state-space search over sliding-tile configurations
- **Backend** — Flask API (`app/api/app.py`, run with `python run.py`, port 5000)
- **Frontend** — Next.js + TypeScript + Tailwind (`app/`, `components/`)

## Disclosure

The frontend UI was initially generated with v0 (Vercel's AI UI generator) and then integrated with my Flask solver backend. The solver algorithms, API design, and integration are my work; the generated UI scaffolding is credited here for transparency.

## Run locally

```bash
# Backend
pip install -r requirements.txt
python run.py

# Frontend (separate terminal)
pnpm install
pnpm dev
```
