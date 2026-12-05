# Modality-Adaptive Memory Gating with Embedding Replay for Continual Learning in Spiking Neural Networks

Poster presented at **WiML @ NeurIPS 2026** (Atlanta).

## Authors

Blessing Effiong, Somshubhra Roy, Junaid Rehman, Minju Kim, Shashank Sharma, Joseph

## Summary

M7 is a spiking neural network for continual multimodal learning. It routes input through a learned softmax gate between a Hopfield associative memory and an HGRN-style gated recurrent pathway, with per-task linear heads and a compact embedding replay buffer (~1 MB for 500 stored samples). We evaluate continual learning across two sequentially learned modalities — N-MNIST (visual, event-camera) and Spiking Heidelberg Digits (SHD, auditory) — against EWC and joint-training baselines.

See `poster.pdf` for the full poster (title, abstract, method figure, and all reported numbers).

## Headline results (3 seeds, mean ± s.d.)

| Method | N-MNIST % | SHD % | Forgetting (pp) | seeds |
|---|---|---|---|---|
| EWC | 97.61±0.04 | 78.80±0.67 | 0.01±0.05 | 3 |
| M7 (no replay) | 97.70±0.12 | 78.03±1.16 | 0.02±0.02 | 3 |
| M7 + replay (separate head) | 97.60±0.19 | 76.88±0.65 | -0.02±0.02 | 3 |
| M7 + replay (shared path) | 97.66±0.18 | 78.28±1.10 | -0.01±0.02 | 3 |
| Joint training | 96.29±0.20 | 75.90±2.15 | n/a | 3 |

Full table: `results_table.csv`.

## Figures

- `figures/classification.png` — per-task classification performance
- `figures/cm_ewc_shd.png`, `figures/cm_m7_replay_shd.png`, `figures/cm_m7_replay_shared_shd.png` — SHD confusion matrices
- `figures/gate_trajectory.png` — learned gate weight over training
- `figures/gate_test_distribution.png` — gate weight distribution at test time
- `figures/engram_tsne.png` — t-SNE of learned embeddings (engram structure)

## Repo purpose

This repo collects the poster PDF, result figures, and summary numbers in one place to build a project page/website from.
