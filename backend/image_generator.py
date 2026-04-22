import os
import hashlib
from pathlib import Path

# Lazy-load the pipeline so the server starts fast even without a GPU
_pipe = None

def _get_pipe():
    global _pipe
    if _pipe is None:
        from diffusers import StableDiffusionPipeline
        import torch
        device = "cuda" if torch.cuda.is_available() else "cpu"
        dtype = torch.float16 if device == "cuda" else torch.float32
        _pipe = StableDiffusionPipeline.from_pretrained(
            "runwayml/stable-diffusion-v1-5",
            torch_dtype=dtype
        ).to(device)
        if device == "cpu":
            _pipe.enable_attention_slicing()
    return _pipe

OUTPUT_DIR = Path("generated_images")
OUTPUT_DIR.mkdir(exist_ok=True)

def generate_image(topic: str) -> str:
    """Generate and save a sketch-style image. Returns the file path."""
    prompt = (
        f"anime digital art of {topic}, detailed pencil sketch, "
        "line art, monochrome, professional illustration, clean background"
    )
    fname = hashlib.md5(prompt.encode()).hexdigest()[:12] + ".png"
    fpath = OUTPUT_DIR / fname

    if fpath.exists():
        return str(fpath)  # cache hit

    pipe = _get_pipe()
    image = pipe(
        prompt,
        num_inference_steps=20,
        guidance_scale=7.5
    ).images[0]
    image.save(fpath)
    return str(fpath)