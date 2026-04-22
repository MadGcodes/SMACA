import os
import requests
from dotenv import load_dotenv

load_dotenv()

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")
MODEL = os.getenv("OLLAMA_MODEL", "llama3")

CONTENT_TYPES = {
    "reel": "A 30-second Reel script with a strong hook (1 sentence), 3 visual steps, and a CTA.",
    "carousel": "A 5-slide Instagram carousel: Slide 1 = bold title, Slides 2-4 = one tip each, Slide 5 = CTA.",
    "thread": "A Twitter/X thread of 5 tweets. Tweet 1 is the hook. Number each tweet 1/, 2/ etc.",
    "tutorial": "A short FAQ tutorial: 3 common beginner questions about this topic with concise answers.",
    "caption": "An Instagram caption with 150 words max, relatable tone, and 5 relevant hashtags at the end."
}

def generate_content(topic: str, content_type: str = "reel") -> dict:
    """Generate one content type for a given topic."""
    instruction = CONTENT_TYPES.get(content_type, CONTENT_TYPES["reel"])

    prompt = f"""You are a social media strategist for digital artists and anime creators.

Topic: "{topic}"
Task: {instruction}

Rules:
- Speak directly to digital artists and anime fans
- Be specific, not generic
- Keep it under 250 words
- Do NOT use filler phrases like "Sure!" or "Great question!"

Output only the content itself, no preamble.
"""

    try:
        resp = requests.post(
            f"{OLLAMA_URL}/api/generate",
            json={"model": MODEL, "prompt": prompt, "stream": False},
            timeout=60
        )
        resp.raise_for_status()
        text = resp.json().get("response", "").strip()
    except Exception as e:
        text = f"[Generation failed: {e}]"

    return {"type": content_type, "content": text}


def generate_all_content(topic: str) -> list[dict]:
    """Generate all 5 content types for a topic."""
    return [generate_content(topic, ct) for ct in CONTENT_TYPES]