# Modality-Adaptive Memory Gating with Embedding Replay for Continual Learning in Spiking Neural Networks

Poster presented at **WiML @ NeurIPS 2026** (Atlanta).

## Authors

Blessing Effiong¹, Minju Kim², Maisha Thasin³, Junaid Rehman⁴, Somshubhra Roy⁵, Veric Tan⁶, Isaac Nkrumah¹

¹Saint Louis University · ²Indiana University · ³University of Waterloo · ⁴Independent Researcher · ⁵North Carolina State University · ⁶Columbia University

## Summary

M7 is a spiking neural network for continual multimodal learning. It routes input through a learned softmax gate between a Hopfield associative memory and an HGRN-style gated recurrent pathway, with per-task linear heads and a compact embedding replay buffer (~1 MB for 500 stored samples). We evaluate continual learning across two sequentially learned modalities — N-MNIST (visual, event-camera) and Spiking Heidelberg Digits (SHD, auditory) — against EWC and joint-training baselines.

See `poster.pptx` (current, editable source) or `poster.pdf` (earlier exported snapshot — may lag behind the pptx) for the full poster: title, full author/affiliation list, method figure, and all reported numbers.

## Headline results (3 seeds, mean ± s.d.)

| Method | N-MNIST % | SHD % | Forgetting (pp) | seeds |
|---|---|---|---|---|
| EWC | 97.61±0.04 | 78.80±0.67 | 0.01±0.05 | 3 |
| M7 (no replay) | 97.70±0.12 | 78.03±1.16 | 0.02±0.02 | 3 |
| M7 + replay (separate head) | 97.60±0.19 | 76.88±0.65 | -0.02±0.02 | 3 |
| M7 + replay (shared path) | 97.66±0.18 | 78.28±1.10 | -0.01±0.02 | 3 |
| Joint training | 96.29±0.20 | 75.90±2.15 | n/a | 3 |

Full table: `data/results_table.csv` / `data/results_table.md`. Full raw numbers (including gate trajectories, engram silhouette/Davies-Bouldin scores, cross-modal alignment, PR/AUROC, replay buffer size): `data/poster_numbers.json`.

## Figures (`figures/`)

**Classification performance**
- `classification.png` — per-task classification performance across methods

**Confusion matrices** (N-MNIST and SHD, every method)
- `cm_ewc_nmnist.png`, `cm_ewc_shd.png`
- `cm_joint_nmnist.png`, `cm_joint_shd.png`
- `cm_m7_noreplay_nmnist.png`, `cm_m7_noreplay_shd.png`
- `cm_m7_replay_nmnist.png`, `cm_m7_replay_shd.png`
- `cm_m7_replay_shared_nmnist.png`, `cm_m7_replay_shared_shd.png`

**Precision-recall and ROC curves**
- `pr_m7_replay_nmnist.png`, `pr_m7_replay_shd.png`
- `roc_m7_replay_nmnist.png`, `roc_m7_replay_shd.png`

**Gate behavior**
- `gate_trajectory.png` — learned gate weight over training epochs
- `gate_test_distribution.png` — gate weight distribution at test time

**Engram / representation structure**
- `engram_tsne.png` — t-SNE of learned 512-d embeddings
- `data/engram_tsne_coords.npz` — the underlying t-SNE coordinates, if you want to re-plot or re-style the figure

## Repo purpose

This repo collects the poster PDF, all result figures, and the complete numeric results (table + raw JSON) in one place to build a project page/website from.

Raw training logs and model checkpoints (~430MB) are not included here to keep the repo light for web use; ask if you need those too.
