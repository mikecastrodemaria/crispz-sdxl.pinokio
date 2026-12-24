# crispz-sdxl — Pinokio launcher (formerly Fooocus2026)

A 1-click Pinokio launcher for [crispz-sdxl](https://github.com/mikecastrodemaria/crispz-sdxl), a personal fork of [lllyasviel/Fooocus](https://github.com/lllyasviel/Fooocus) v2.5.5 with quality-of-life features.

## Renamed from Fooocus2026

crispz-sdxl is Fooocus2026 under a new name: the SDXL member of the crispz family. The app and this launcher keep their history, and the old GitHub addresses redirect here. The reasons are in the [crispz-sdxl readme](https://github.com/mikecastrodemaria/crispz-sdxl#readme).

**Already installed?** There is nothing to reinstall: **Update** keeps working through the redirect.

## What it does

Installs and runs crispz-sdxl in a self-contained virtual environment under Pinokio, with cross-platform PyTorch installation (NVIDIA / AMD / Apple Silicon / Intel / CPU) and shared model folders that can be deduplicated across other Fooocus / SD WebUI installs.

### Fork-specific features (vs upstream Fooocus 2.5.5)

- 💾 Save Preset button (no more hand-editing JSON)
- 🏷️ LoRA trigger words from local `.safetensors` metadata + CivitAI
- 🧩 Embeddings panel (5 slots, prompt / negative injection)
- 🎲 Wildcards editor (browse, edit, create `__token__` files)
- 🎨 CivitAI Model Settings (checkpoint triggers, consensus settings, save-as-preset)
- 📐 Vary-with-aspect-ratio override + Custom Resolution (any ratio, snapped to /64)
- 🖼️ Asset Browser (PhotoSwipe-based gallery for outputs and model previews)
- 🔄 Restart UI button

## How to use

1. Install Pinokio: https://pinokio.computer
2. Drop this folder into `PINOKIO_HOME/api/crispz-sdxl.pinokio`, or install it from the Pinokio "Discover" tab once published.
3. Open Pinokio, find **crispz-sdxl** in the dashboard, click **Install** and wait for setup to finish.
4. Click **Start**. When the Gradio server comes up, click **Open Web UI** to go to the generator.

The first launch downloads the SDXL base + refiner checkpoints into `app/models/checkpoints/`, which can take a while.

## Menu actions

- **Start** — launches `python launch.py` inside the managed `env` venv. The launcher captures the URL printed by Gradio and exposes it as **Open Web UI**.
- **Install** — `git clone` the crispz-sdxl repo into `app/`, install PyTorch for the detected platform/GPU, then `uv pip install -r requirements_versions.txt`.
- **Update** — `git pull` the launcher folder and the `app/` repo.
- **Save Disk Space** — links the Python venv across compatible peer installs (Fooocus, A1111, Forge, ComfyUI) to deduplicate large library files.
- **Reset** — deletes the `app/` folder so a clean install can be triggered.

## Manual / API access

Once crispz-sdxl is running, it exposes the standard Fooocus Gradio API on the same URL surfaced by the **Open Web UI** menu item (default `http://127.0.0.1:7865`).

### Python

```python
from gradio_client import Client
client = Client("http://127.0.0.1:7865")
result = client.predict(
    "a cinematic photo of a cat astronaut",  # prompt
    "",                                       # negative prompt
    ["Fooocus V2", "Fooocus Enhance"],       # styles
    "Speed",                                  # performance
    "1152*896",                              # aspect ratio
    1,                                        # image number
    "png",                                    # output format
    "0",                                      # seed
    fn_index=67
)
print(result)
```

The exact `fn_index` depends on Fooocus's current Gradio build — open `http://127.0.0.1:7865/?view=api` in a browser for the live list.

### JavaScript

```javascript
import { Client } from "@gradio/client";
const client = await Client.connect("http://127.0.0.1:7865");
const result = await client.predict("/generate_clicked", {
  prompt: "a cinematic photo of a cat astronaut",
  negative_prompt: ""
});
console.log(result.data);
```

### curl

```bash
curl -X POST http://127.0.0.1:7865/run/predict \
  -H "Content-Type: application/json" \
  -d '{"data":["a cinematic photo of a cat astronaut",""], "fn_index": 67}'
```

## Cross-platform notes

- **NVIDIA / Windows / Linux** — installs CUDA 12.8 build of torch 2.7.0.
- **AMD / Windows** — installs `torch-directml`.
- **AMD / Linux** — installs ROCm 6.3 build of torch 2.7.0.
- **Apple Silicon** — installs CPU build of torch 2.7.0; Fooocus uses PyTorch MPS via `PYTORCH_ENABLE_MPS_FALLBACK=1` (set automatically by `launch.py`).
- **Intel Mac** — installs CPU build of torch 2.2.2 (last CPU build with Intel Mac support).
- **CPU** — falls back to CPU torch 2.7.0.

## Credits

- crispz-sdxl (formerly Fooocus2026): [@mikecastrodemaria](https://github.com/mikecastrodemaria)
- Upstream Fooocus: [@lllyasviel](https://github.com/lllyasviel/Fooocus)
- Original Fooocus Pinokio launcher pattern: [cocktailpeanut/fooocus.pinokio](https://github.com/cocktailpeanut/fooocus.pinokio)
