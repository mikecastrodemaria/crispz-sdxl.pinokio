module.exports = {
  requires: {
    bundle: "ai"
  },
  run: [
    {
      method: "shell.run",
      params: {
        message: [
          "git clone https://github.com/mikecastrodemaria/Fooocus2026 app"
        ]
      }
    },
    // ---------------------------------------------------------------------
    // FIX numpy._expired_attrs_2_0 (Windows + uv cache race)
    //
    // On installe numpy 1.26.4 AVANT torch et AVANT les requirements pour
    // que la contrainte du requirements_versions.txt soit déjà satisfaite
    // quand uv résout les dépendances transitives de transformers, opencv,
    // rembg, onnxruntime, scipy, timm... Sans ça, uv tire numpy 2.x en
    // transitoire, puis tente d'écraser avec 1.26.4 — l'overwrite Windows
    // échoue partiellement (file lock du __init__.py) et laisse un mix de
    // fichiers numpy 1.x/2.x. Résultat à l'import :
    //   ModuleNotFoundError: No module named 'numpy._expired_attrs_2_0'
    // ---------------------------------------------------------------------
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "uv pip install numpy==1.26.4"
        ]
      }
    },
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: {
          venv: "env",
          path: "app"
        }
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          // --no-cache neutralise le bug uv qui place des fichiers du cache
          // sans toujours respecter le file-lock Windows pendant l'overwrite.
          "uv pip install -r requirements_versions.txt --no-cache",
          "uv pip install pygit2==1.15.1",
          // Filet de sécurité : si un paquet du requirements a malgré tout
          // tiré numpy 2.x en transitoire, on remet la 1.26.4 propre AVANT
          // que launch.py ne l'importe. --no-deps pour ne pas toucher au
          // reste de l'arbre.
          "uv pip install --force-reinstall --no-deps numpy==1.26.4"
        ]
      }
    },
    {
      method: "fs.share",
      params: {
        drive: {
          checkpoints: "app/models/checkpoints",
          loras: "app/models/loras",
          embeddings: "app/models/embeddings",
          upscale_models: "app/models/upscale_models",
          vae: "app/models/vae",
          vae_approx: "app/models/vae_approx",
          controlnet: "app/models/controlnet",
          inpaint: "app/models/inpaint",
          prompt_expansion: "app/models/prompt_expansion",
          outputs: "app/outputs"
        },
        peers: [
          "https://github.com/cocktailpeanutlabs/fooocus.git",
          "https://github.com/pinokiofactory/stable-diffusion-webui-forge.git",
          "https://github.com/cocktailpeanutlabs/automatic1111.git",
          "https://github.com/cocktailpeanutlabs/comfyui.git"
        ]
      }
    }
  ]
}
