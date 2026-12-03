# Research Index

[![CI](https://github.com/ChimdinduDenalexOrakwue/research-index/actions/workflows/ci.yml/badge.svg)](https://github.com/ChimdinduDenalexOrakwue/research-index/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/Hub%20Code-MIT-16735B.svg)](LICENSE)

**Live hub:** [research-index-4t5.pages.dev](https://research-index-4t5.pages.dev)

This site brings together 11 open-source science and math projects in one place. They span biology, quantum error codes, solid-state batteries, GPU code, and machine-checked math proofs. You can try five tools right in your browser, read eight open preprints, or install seven packages to run locally.

Every project shares open code, test scripts, and clear limits. Modeled computer estimates are always labeled separately from wet-lab results, and one drug-delivery model (`BBB K_p,uu`) stays marked in progress.

## Quick Guide to All 11 Projects

| # | Project | What it does | Domain | Licenses | Links |
|---|---|---|---|---|---|
| `01` | **ThermoAb** | Flags antibody drugs that tend to stick together in lab tests using 3D charge balance and protein AI. | Biology & Medicine | MIT · CC-BY 4.0 | [Live](https://thermoab.dev) · [Paper](https://doi.org/10.5281/zenodo.24727880) · [PyPI](https://pypi.org/project/thermoab/) · [Code](https://github.com/ChimdinduDenalexOrakwue/thermoab) |
| `02` | **Quantum LDPC Codes** | Shares 20 compact codes that shield quantum bits from noise, with exact distances checked by two solvers. | Quantum & Math | MIT · CC-BY 4.0 | [Live](https://qldpc-codes.pages.dev) · [Paper](https://doi.org/10.5281/zenodo.24727878) · [Code](https://github.com/ChimdinduDenalexOrakwue/qldpc-codes) |
| `03` | **ThermoRNA** | Redesigns mRNA strands to fold more tightly in heat models while keeping the exact same human protein. | Biology & Medicine | MIT · CC-BY 4.0 | [Live](https://thermorna.com) · [Paper](https://doi.org/10.5281/zenodo.24733469) · [PyPI](https://pypi.org/project/thermorna/) · [Code](https://github.com/ChimdinduDenalexOrakwue/thermorna) · [Release](https://github.com/ChimdinduDenalexOrakwue/thermorna/releases/tag/v0.1.0-checkpoints) |
| `04` | **ThermoIDP** | Scores mutations in flexible proteins tied to brain disease and aids protein AI in uncertain regions. | Biology & Medicine | MIT · CC-BY 4.0 | [Live](https://thermoidp.com) · [Paper](https://doi.org/10.5281/zenodo.24708774) · [PyPI](https://pypi.org/project/thermoidp/) · [Code](https://github.com/ChimdinduDenalexOrakwue/thermoidp) · [Release](https://github.com/ChimdinduDenalexOrakwue/thermoidp/releases/tag/v0.1.0-eval-artifacts) |
| `05` | **Solid-State Battery Electrolytes** | Maps 3D lithium paths inside solid crystals to screen 305 non-sulfide battery candidates on unseen crystal families. | Materials & Systems | MIT · CC-BY 4.0 | [Atlas](https://solid-electrolytes.pages.dev) · [Paper](https://doi.org/10.5281/zenodo.24733471) · [PyPI](https://pypi.org/project/solid-electrolytes/) · [Code](https://github.com/ChimdinduDenalexOrakwue/solid-electrolytes) |
| `06` | **OpenADMET** | Predicts drug breakdown and safety risks across 29 lab tests after removing hidden repeat molecules from benchmarks. | Biology & Medicine | MIT · CC-BY 4.0 | [Paper](https://doi.org/10.5281/zenodo.24733473) · [PyPI](https://pypi.org/project/openadmet-physics/) · [Code](https://github.com/ChimdinduDenalexOrakwue/openadmet-physics) · [Release](https://github.com/ChimdinduDenalexOrakwue/openadmet-physics/releases/tag/v0.1.0-tdc-5seed) |
| `07` | **Blood-Brain Barrier (`BBB K_p,uu`)** *(In progress)* | Estimates how much free drug enters the brain for unseen molecules; active brain pumps still limit accuracy. | Biology & Medicine | MIT | [Code](https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/bbb_kpuu_v2) |
| `08` | **Huntington's Somatic DNA Kinetics** | Proves what single-snapshot DNA data can and cannot show about repeat growth and neuron loss in Lean 4. | Biology & Medicine | MIT · CC-BY 4.0 | [Paper](https://doi.org/10.5281/zenodo.24708715) · [Code](https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/tree/main/huntington-somatic-cag-kinetics) |
| `09` | **Memory-Roofline GPU Inference Kernels** | Fuses AI text-model memory steps into custom NVIDIA and Apple GPU code that reaches full memory speed. | Materials & Systems | MIT | [Code](https://github.com/ChimdinduDenalexOrakwue/exact-decode-kernels) |
| `10` | **DNA Storage & Deletion Bounds** | Sets tighter math limits and better codes for storing digital files in DNA against deleted letters. | Quantum & Math | MIT · CC-BY 4.0 | [Paper](https://doi.org/10.5281/zenodo.24711884) · [Code](https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions) · [Release](https://github.com/ChimdinduDenalexOrakwue/alzh-unsolved-solutions/releases/tag/v0.2.0-comb-certificates) |
| `11` | **LeftToSolve Formal Math Proofs** | Solves 16 open problems in number theory, counting, and geometry, checked step by step in Lean 4. | Quantum & Math | Apache-2.0 | [Code](https://github.com/ChimdinduDenalexOrakwue/open-math-agents) |

## Technical Notes & Verification

<details>
<summary><strong>Click to view exact benchmark numbers, test limits, and Concept DOIs for all 11 projects</strong></summary>

### Verification & License Scope

- **Core code repos:** MIT License (`LeftToSolve` formal proofs use Apache-2.0).
- **Preprints:** CC-BY 4.0 on Zenodo using evergreen **Concept DOIs** (`24727880`, `24727878`, `24733469`, `24708774`, `24733471`, `24733473`, `24708715`, `24711884`).
- **Scope guardrails:** Modeled in-silico estimates are kept strictly separate from wet-lab assay results, and `BBB K_p,uu` is explicitly marked in progress.

### Per-Project Technical Details

1. **ThermoAb** (`10.5281/zenodo.24727880`, MIT · CC-BY 4.0) — Proposed mechanism evaluated on GDPa1 clinical-antibody lab developability assay scores (not clinical trial outcomes). On AC-SINS gold-nanoparticle plasmon spectral shift Δλ_max (colloidal self-interaction, `n = 242`), composite `ThermoAb-ZS (3D)` reaches Spearman `ρ = +0.5518` (95% CI `[+0.458, +0.636]`), beating all 13 reporting official baselines (of 17 total; `AbLang2 +0.5344`; raw 3D axial dipole alone `+0.5095`). Nested-CV Fv-only blending hits 5-assay mean `ρ = 0.4561` (`Full-IgG 0.4938`); strict `<90%` Needleman–Wunsch transfer holds on GDPa1-disjoint (`n = 105`) and Jain 2024 (`n = 37`).
2. **Quantum LDPC Codes** (`10.5281/zenodo.24727878`, MIT · CC-BY 4.0) — 20 mutually Pareto-optimal CSS qLDPC codes (`w ∈ {6, 7, 8}`, `n ≤ 280`) with exact minimum distances proved independently by SciPy HiGHS MILP and C++20 branch-and-bound. Reconciled against 826 public baselines (`n ≤ 300`, `6 ≤ w ≤ 8`, `k ≥ 2`, `d ≥ 2`): vs. 20 papers (584 entries from 22,546+ surveyed), `4/20` strictly undominated; vs. all 826 incl. `qecchallenge.com`, live 3-colored Tanner-graph isomorphism verifies `4/4` ties (`1` non-isomorphic tie `w = 7 [[150, 33, 6]]` + `3` isomorphic ties). Code-capacity BP-OSD at 5% simulated noise: `[[240, 16, 14]]` logs `10/10,000` vs. `74/10,000` block failures for IBM Gross (`7.4×` block / `9.9×` per-logical).
3. **ThermoRNA** (`10.5281/zenodo.24733469`, `v0.1.0-checkpoints`, MIT · CC-BY 4.0) — Pure-Rust Turner-2004 McCaskill engine (`r = 0.9998` vs. ViennaRNA, `≤ 1.42×10⁻¹⁴` prob. error). Wet-lab benchmarks: cuts OpenVaccine-107 cluster-OOD error `44.0%` (`0.2415` MCRMSE across 238 test RNAs / 89 clusters; capacity-matched ablation isolates 37°C physics) and leads PERSIST-seq amplicon degradation rate zero-shot transfer (`r = 0.7739`, `n = 193`). Modeled 50°C codon estimates (in silico; wet-lab validation needed): `1.11–1.38×` across 5 benign proteins (hEPO, eGFP, Firefly Luciferase, hFIX, 4,440-nt Human CFTR; `1.64×` eGFP vs. ModernaRef).
4. **ThermoIDP** (`10.5281/zenodo.24708774`, `v0.1.0-eval-artifacts`, MIT · CC-BY 4.0) — Evaluated across all 217 ProteinGym v1.3 assays (2.47M variants): `#1 of 97` models strictly on the 3 disordered amyloid nucleation benchmarks (mean `|ρ| = 0.5706` with CALVADOS-2; `0.5382` additive). Ungated `+0.2z` fusion boosts `ESMC-600M` by `+0.0107` (`5.5σ`, `161/217` wins). pLDDT-gated fusion (`< 75` AF2 confidence) gives positive point gains on `6/6` models (`ESMC-600M +0.00085`; exact deterministic grouped CIs via `compute_gated_fusion_cis.py`: `3/6` CIs strictly positive, `3/6` cross zero incl. `#2` VenusREM, ProSST-2048, VespaG).
5. **Solid-State Battery Electrolytes** (`10.5281/zenodo.24733471`, MIT · CC-BY 4.0) — Pure-Rust 3D disorder-aware BVSE percolation fused with CHGNet & MACE-MP-0. Unseen OBELiX prototypes (`n = 285`): Physics-Only `R² = +0.243` and Physics–MLIP Fusion `R² = +0.221` (`p = 0.0002` vs. negative ML/GNN/MLIP baselines; StructureMatcher analogue sensitivity `R² = +0.203 / +0.195`). Conflict-free `E_a` OOD (`n = 167`, 0 SG/ICSD/σ conflicts): Fusion hits `0.179 eV` MAE, `ρ = +0.728`, `R² = +0.328` (`p ≤ 0.0016`, grouped `p ≤ 0.0100`; standalone Physics-Only `p ≤ 0.0084`, grouped `p ≤ 0.0272`). Chemsys-OOD Fusion beats physics alone at two-sided `p = 0.030` (grouped `p = 0.074`). Screens 534 H₂S-free DFT crystals into 305 computationally screened non-sulfide candidates (estimated handling tiers: 124 ambient-air, 95 dry-room, 86 inert).
6. **OpenADMET** (`10.5281/zenodo.24733473`, `v0.1.0-tdc-5seed`, MIT · CC-BY 4.0) — 17 suites (29 endpoints, incl. retrospective evaluations on originally blinded OpenADMET test partitions) after excising 143 TDC overlaps incl. 67 Stage-3 rows (59 global InChIKey-14 keys; 0/67 heavy-atom mismatches). Primary transductive SVD vs. strictly fold-local tabular sensitivity (29/29 NPZs on `v0.1.0-tdc-5seed`; dir-norm median `+0.0004` [20/29], raw median `−0.0003`; fold-local Hill+SVD CYP MAE `0.6655` vs. `0.6661`). Unit-weight putative TDI negatives + measured-only ablation (`0.3263 → 0.2266`). Beats Morgan/CheMeleon/MapLight/MLP on `28/28/27/23` of 29 (`13/13` Morgan curated TDC wins, `11/13` sig; Holm-116: `18/12/9/11`). Unmodified 5-seed PyTDC (10/22 tasks, `10/10` vs. MapLight): hERG `0.863 ± 0.011` (`0.0113`) vs. `clean_trva 0.871 ± 0.007` (`p = 0.1875`, observed positive shift).
7. **Blood-Brain Barrier (`BBB K_p,uu`)** *(In progress, MIT)* — Evaluated on strictly dissimilar molecules (ECFP4 Tanimoto `≤ 0.40` nested CV, wild-type rat unbound brain-to-plasma ratio `K_p,uu`, `N = 663`; excludes total-brain logBB datasets). Multi-scale physical descriptors, 8-solvent GFN2-xTB quantum chemistry, and P-gp/BCRP efflux-transporter docking reach `R² = 0.504` (`RMSE 0.477`, `70.3%` within 3-fold error) — still below target (`R² ≥ 0.52`, `RMSE ≤ 0.42`) due to active efflux biology.
8. **Huntington's Somatic DNA Kinetics** (`10.5281/zenodo.24708715`, MIT · CC-BY 4.0) — Identifiability and Fisher-information theory for pure birth-with-killing somatic CAG repeat expansion and neuronal loss, illustrated with a simulated 5-allele mechanistic cohort (example alleles and ages, no patient data). All 36 core theorems machine-verified in 5,360 lines of Lean 4 with zero `sorry` under standard axioms.
9. **Memory-Roofline GPU Inference Kernels** (MIT) — Three fused GPU kernels (`RMSNorm+RoPE+INT8 KV scatter`, `Split-KV INT8 GQA decode`, `W4A16 SwiGLU GEMV`) in Triton/CUDA and native Apple Metal 3.1. Reaches `100.3%` of measured STREAM Triad memory bandwidth on NVIDIA Tesla T4 (`242.8 GB/s`) and `102.4%` on Apple M4 Max (`394.8 GB/s`), matching FP64 reference outputs across all 24 edge-case tensor shapes.
10. **DNA Storage & Deletion Bounds** (`10.5281/zenodo.24711884`, `v0.2.0-comb-certificates`, MIT · CC-BY 4.0) — Proves `D₄(6,2) ≤ 30` via `133/133` replayable certificates (4 Case-A + all 129 Case-B dual factor matrices), `D₄(7,2) ≤ 86` via canonical 10-block Schrijver θ′ dual with conservative Higham forward-error envelopes, and unrestricted LP bound `D₄(9,2) ≤ 775`. Default verifier runs all 244 support-cut checks (`229` HiGHS MILPs + `15` exact graph checks). Sets constructive records for lengths 8–10 (`162`, `436`, `1,148`) plus 10 exact UHS optima, 26 rational Farkas duals, and exact Cycle+Walk LP baselines `(2,7,3) = 44.33` and `(4,5,3) = 346`.
11. **LeftToSolve Formal Math Proofs** (Apache-2.0) — 16 complete, machine-checked Lean 4 proofs and counterexamples (`924` benchmark points across 16 formalized proofs on the LeftToSolve open-problem benchmark covering number theory, combinatorics, and geometry; 9 merged, 7 open), verified strictly under standard axioms with zero unproven gaps.

</details>

## Run This Site Locally

This hub is a static Vite, React, and TypeScript app built for Cloudflare Pages (`base: '/'`). To check all links and run the site locally:

```bash
npm ci
npm run test:check
npm run build
npm run dev
```

## Author

Chimdindu Denalex Orakwue — [ORCID](https://orcid.org/0009-0003-9851-042X) · [GitHub](https://github.com/ChimdinduDenalexOrakwue) · [PyPI](https://pypi.org/user/DenalexOrakwue/) · [Zenodo](https://zenodo.org/search?q=metadata.creators.person_or_org.identifiers.identifier%3A0009-0003-9851-042X) · [X](https://x.com/denalexorakwue)
