# M7 project website

Static site (no build step) for the WiML @ NeurIPS 2026 paper *Modality-Adaptive Memory Gating with Embedding Replay for Continual Learning in Spiking Neural Networks*.

## Fill in the placeholders

Edit **`assets/js/site-config.js`** only:

- `links.repo`: GitHub repo URL. This fills the hero "Code" button and the "View on GitHub" card.
- `links.poster`: already set to the final poster PDF in `assets/pdf/`.
- `links.arxiv`: optional. The button appears only when this is set.
- `authors[i].email`, `authors[i].github` (username or full URL), `authors[i].website` (optional).

An empty field shows as a dashed placeholder chip. Once you fill it in, it becomes a normal link.

## Preview locally

```powershell
python -m http.server 8765 --directory docs
```

Then open <http://localhost:8765>.

## Deploy on GitHub Pages

Push the repo, then go to **Settings → Pages → Build from branch → `main` / `/docs`**. The `.nojekyll` file makes Pages serve the files as-is.

## Contents

- `index.html`: all page text.
- `assets/css/style.css`: styles.
- `assets/js/main.js`: author rendering, confusion-matrix switcher, interactive t-SNE, lightbox, BibTeX copy.
- `assets/js/tsne-data.js`: t-SNE coordinates exported from `data/engram_tsne_coords.npz`.
- `assets/figures/`: result figures. `accuracy_after_tasks.png`, `gate_test_bars.png` and `engram_tsne_poster.png` were extracted from the final poster (v6).
- `assets/pdf/m7_wiml2026_abstract.pdf`: the accepted abstract.
- `assets/pdf/m7_wiml2026_poster.pdf`: the final poster (v6).
