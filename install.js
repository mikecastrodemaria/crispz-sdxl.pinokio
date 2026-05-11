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
          "uv pip install pygit2==1.15.1"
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
