# Research Index (`research-index`)

[![Live Hub](https://img.shields.io/badge/Live_Hub-denalex--computational--science.pages.dev-16735B)](https://denalex-computational-science.pages.dev)
[![AI Explorer](https://img.shields.io/badge/AI_Explorer-denalex--efficient--learning.pages.dev-2457C5)](https://denalex-efficient-learning.pages.dev)
[![CI](https://github.com/ChimdinduDenalexOrakwue/research-index/actions/workflows/ci.yml/badge.svg)](https://github.com/ChimdinduDenalexOrakwue/research-index/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/Hub%20Code-MIT-16735B.svg)](LICENSE)

> **Open the live hub:** **[denalex-computational-science.pages.dev](https://denalex-computational-science.pages.dev)**.

## What This Hub Brings Together

This site indexes **15 open-source science, math, Apple Silicon GPU kernel, and AI projects** in one place. They cover protein and drug physics, quantum error codes, solid-state batteries, Metal GPU kernels, Lean 4 math proofs, old ciphers, and compact AI.

You can try live browser tools for each topic and watch **21 short videos**. You can also read open preprints—including **5 standalone AI papers**—or install open Python, Rust, and Apple Silicon Metal tools to run at home. Every project shares open code, replay scripts, and plain limits. We always keep computer models separate from wet-lab proof.

---

## Quick Guide to All 15 Projects

| # | Project | What It Does in Plain English | Domain | Links |
|---|---|---|---|---|
| `01` | **ThermoAb** | Checks if antibody drugs clump or stick using signed 3D axial electrostatics (`+0.5095` zero-shot dipole; `0.4938` GDPa1 5-test mean `ρ`; `+0.51–0.69` cross-lab HIC). | Biology | [Live](https://thermoab.dev) · [Paper](https://doi.org/10.5281/zenodo.24727880) · [PyPI](https://pypi.org/project/thermoab/) · [Code](https://github.com/ChimdinduDenalexOrakwue/thermoab) |
| `02` | **Quantum LDPC Codes** | Proves exact distances for 20 compact codes, certifies `112,102` non-commuting Floquet Cliffords (`v6.1`), adds 4-tile planar routing (`218` links), and cuts optical-link BP-OSD error `2.099×` GM / `4.41×` peak (`20k` shots). | Quantum & Math | [Live](https://qldpc-codes.pages.dev) · [Paper](https://doi.org/10.5281/zenodo.24727878) · [Code](https://github.com/ChimdinduDenalexOrakwue/qldpc-codes) |
| `03` | **ThermoRNA** | Maps multi-heat RNA folding in pure Rust, adds `v4` Ribonanza + `5'→3'` folding (`0.7100` EternaBench-CM), and redesigns mRNA codons. | Biology | [Live](https://thermorna.com) · [Paper](https://doi.org/10.5281/zenodo.24733469) · [PyPI](https://pypi.org/project/thermorna/) · [Code](https://github.com/ChimdinduDenalexOrakwue/thermorna) |
| `04` | **ThermoIDP** | Scores edits in flexible proteins tied to brain disease (`#1` of 97 on amyloid `|ρ|`; `0.5860` with `CALVADOS-3`) and adds batch AlphaFold2-gated AI fusion. | Biology | [Live](https://thermoidp.com) · [Paper](https://doi.org/10.5281/zenodo.24708774) · [PyPI](https://pypi.org/project/thermoidp/) · [Code](https://github.com/ChimdinduDenalexOrakwue/thermoidp) |
| `05` | **Solid-State Battery Electrolytes** | Maps 3D lithium paths in Rust (`+0.243` unseen-family `R²`), adds `v4` Li-PDOS + short-MD (`+0.3487` / `+0.3520` OOD `R²`), and filters static hits with MD. | Materials | [Atlas](https://solid-electrolytes.pages.dev) · [Paper](https://doi.org/10.5281/zenodo.24733471) · [PyPI](https://pypi.org/project/solid-electrolytes/) · [Code](https://github.com/ChimdinduDenalexOrakwue/solid-electrolytes) |
| `06` | **OpenADMET** | Predicts drug safety across 29 curated tests (`-32.6%` Hill CYP MAE) and beats re-implemented `MapLight-style` GBDT (`22/22`; trails published `MapLight` on `6/21`, `MapLight+GNN` on `14/22`). | Biology | [Explorer](https://openadmet-physics.pages.dev) · [Paper](https://doi.org/10.5281/zenodo.24733473) · [PyPI](https://pypi.org/project/openadmet-physics/) · [Code](https://github.com/ChimdinduDenalexOrakwue/openadmet-physics) |
| `07` | **Blood-Brain Barrier (`BBB K_p,uu`)** *(Partial)* | Predicts free drug entry into the brain (`N = 663` WT rat, strict `Tanimoto ≤ 0.40`, `0` `logBB`, `v3 R² = 0.5141`, `RMSE = 0.4719`). | Biology | [Explorer](https://bbb-kpuu.pages.dev) · [Paper](https://doi.org/10.5281/zenodo.25245313) · [Code](https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/bbb_kpuu_v2) |
| `08` | **Huntington's DNA Kinetics** | Machine-checks `85` active Lean 4 theorems (`83` full + `2` scoped v3 lemmas, `11,081` lines, `0 sorry`) on what DNA snapshots can and cannot separate. | Biology & Math | [Simulator](https://huntington-kinetics.pages.dev) · [Paper](https://doi.org/10.5281/zenodo.24708715) · [Code](https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/huntington-somatic-cag-kinetics) |
| `09` | **GPU Inference Kernels** | Fuses LLM decode steps into `FP64`-checked Triton (`K1–K3`) and Apple Metal 3.1 kernels (`100.3%` STREAM on T4, `97.3%` on M4 Max, up to `3.55×` over MLX INT8-KV). | GPU Kernels | [Explorer](https://exact-decode-kernels.pages.dev) · [Paper](https://doi.org/10.5281/zenodo.25245315) · [Code](https://github.com/ChimdinduDenalexOrakwue/exact-decode-kernels) |
| `10` | **MetalBio** | Runs flexible protein motion and exact RNA folding straight on Apple Silicon graphics cores using fast on-chip memory, with honest CPU-faster boundaries for small boxes and very short RNAs. | GPU Kernels | [Archive](https://zenodo.org/records/25890388/files/metalbio-v0.1.0.tar.gz?download=1) · [Zenodo](https://doi.org/10.5281/zenodo.25890387) · [Release](https://github.com/ChimdinduDenalexOrakwue/metalbio/releases/tag/v0.1.0) · [Code](https://github.com/ChimdinduDenalexOrakwue/metalbio) |
| `11` | **MetalGraph Hybrid** | Combines compact memory updates and compressed attention in one Apple Silicon GPU pass with zero CPU round-trips, while noting where built-in matrix engines win on large batches. | GPU Kernels | [Archive](https://zenodo.org/records/25890390/files/metalgraph-hybrid-v0.1.0.tar.gz?download=1) · [Zenodo](https://doi.org/10.5281/zenodo.25890389) · [Release](https://github.com/ChimdinduDenalexOrakwue/metalgraph-hybrid/releases/tag/v0.1.0) · [Code](https://github.com/ChimdinduDenalexOrakwue/metalgraph-hybrid) |
| `12` | **SieveTok-Metal** | Splits long text into exact AI word pieces in parallel on Apple Silicon unified memory (building on Zhang & Cao, 2026), noting honest slowdowns on unbroken CJK or non-spaced digit runs. | GPU Kernels | [Archive](https://zenodo.org/records/25890392/files/sievetok-metal-v0.1.0.tar.gz?download=1) · [Zenodo](https://doi.org/10.5281/zenodo.25890391) · [Release](https://github.com/ChimdinduDenalexOrakwue/sievetok-metal/releases/tag/v0.1.0) · [Code](https://github.com/ChimdinduDenalexOrakwue/sievetok-metal) |
| `13` | **DNA Storage & UHS Bounds** | Proves deletion packing bounds (`D₄(6,2) ≤ 30`, `D₄(7,2) ≤ 86`) and `10` exact genome anchor sets (`244/244` verified checks). | Math & Bio | [Explorer](https://combinatorial-certificates.pages.dev) · [Paper](https://doi.org/10.5281/zenodo.24711884) · [Code](https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions) |
| `14` | **LeftToSolve Math Proofs** | Formal Lean 4 proofs (`>= 24/28` credited proofs formalize settled literature), `Erdos697` `sorryAx` audit, and `lefttosolve_verify` (`lean4export` + Rust `nanoda_bin`). | Math & AI | [Explorer](https://open-math-agents.pages.dev) · [Paper](https://doi.org/10.5281/zenodo.25245317) · [Code](https://github.com/ChimdinduDenalexOrakwue/open-math-agents) |
| `15` | **Efficient Learning Lab (5 Papers)** | Verified cores: exact 2-bit $E_8$ lattices (**Tessera**), `Algebraic-SDM` + honest 3B wall (**Living Memory**), `GDN` + `ConvShift-NoPE` (**DualFast**), proper-time byte pacing + Triton $E_8$ Engram (**IsoBit**), and Coupled Gumbel-Max exact decode (**Equinox**). | AI & Systems | [AI Explorer](https://denalex-efficient-learning.pages.dev) · [Overview](https://doi.org/10.5281/zenodo.25373798) · [Code](https://github.com/ChimdinduDenalexOrakwue/efficient-learning-lab) |

The hub also holds **21 short visual videos** (including the 3 Apple Silicon Metal explainers plus the 1520 Cistarelli Italian cipher — [Cipher DOI](https://doi.org/10.5281/zenodo.25826777) — and Inka khipu knots — [Khipu DOI](https://doi.org/10.5281/zenodo.25245328) · [Short Notes DOI](https://doi.org/10.5281/zenodo.24414036)), standalone Zenodo DOIs for [Tessera](https://doi.org/10.5281/zenodo.25614221), [Living Memory](https://doi.org/10.5281/zenodo.25614223), [DualFast](https://doi.org/10.5281/zenodo.25614225), [IsoBit](https://doi.org/10.5281/zenodo.25614227), and [Equinox](https://doi.org/10.5281/zenodo.25819791), and **9 active Conjecture Studies**.

Recent updates add `lefttosolve_verify` and 4-tile `qLDPC` planar routing. `lefttosolve_verify` runs a Rust `nanoda` second-kernel check, catches `4/4` red-team attacks, and verifies an `N=32` matrix proof in `8.5 s`. Its honest limits are `49×` Lean RAM vs. Python and `0.36` raw CDAS AUC. For `qLDPC`, 4-tile planar routing cuts non-planar links by `31%–49%` (`218` vs. `317–427`), with no 2-tile gain (`308` vs. `308`).

---

## Run This Site Locally

This hub is a static Vite, React, and TypeScript app built for Cloudflare Pages with R2 video streaming (`functions/videos/`).

```bash
npm ci
npm run test:check
npm run build
npm run dev
```

---

## Author & Links

**Chimdindu Denalex Orakwue** — [ORCID](https://orcid.org/0009-0003-9851-042X) · [GitHub](https://github.com/ChimdinduDenalexOrakwue) · [PyPI](https://pypi.org/user/DenalexOrakwue/) · [Zenodo](https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A0009-0003-9851-042X) · [X](https://x.com/denalexorakwue).
