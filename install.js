// =============================================================================
// crispz-sdxl (formerly Fooocus2026) - Pinokio installer
//
// Known footguns documented inline:
//
//   1. uv hardlink-cache + Windows file-lock leaves a Frankenstein numpy
//      install when transitive deps (opencv, transformers, rembg, scipy,
//      onnxruntime, timm) momentarily pull numpy 2.x before the 1.26.4 pin
//      is applied. Symptom at runtime:
//        ModuleNotFoundError: No module named 'numpy._expired_attrs_2_0'
//      We do a hard cleanup + plain-pip reinstall of numpy at the end. Plain
//      pip COPIES files instead of hardlinking from the uv cache, which
//      fixes the corruption for good.
//
//   2. Gradio 3.41.2 is incompatible with starlette >= 0.40 (signature
//      change of TemplateResponse). starlette 1.0.0 / fastapi 0.115+ crash
//      all HTTP requests with TypeError: unhashable type: 'dict'. The pins
//      fastapi==0.112.4 / starlette==0.38.6 live in requirements_versions
//      upstream - no patching needed here as long as that file is correct.
// =============================================================================

module.exports = {
  requires: {
    bundle: "ai"
  },
  run: [
    {
      method: "shell.run",
      params: {
        message: [
          "git clone https://github.com/mikecastrodemaria/crispz-sdxl app"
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
          "uv pip install -r requirements_versions.txt",
          "uv pip install pygit2==1.15.1",
          "python -m pip uninstall -y numpy",
          "python -c \"import shutil, os, site, glob; sp=site.getsitepackages()[0]; shutil.rmtree(os.path.join(sp,'numpy'), ignore_errors=True); [shutil.rmtree(p, ignore_errors=True) for p in glob.glob(os.path.join(sp,'numpy-*.dist-info'))]; print('numpy residual cleaned in', sp)\"",
          "python -m pip install --no-cache-dir numpy==1.26.4",
          "python -c \"import numpy; print('numpy OK:', numpy.__version__, '@', numpy.__file__)\""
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
