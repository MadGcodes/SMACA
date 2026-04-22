import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path

from reddit_scraper import fetch_posts
from trend_analysis import extract_trends
from content_generator import generate_all_content, CONTENT_TYPES
from image_generator import generate_image
from sentiment_scorer import score_comments

app = FastAPI(title="AI Content Agent API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve generated images as static files
img_dir = Path("generated_images")
img_dir.mkdir(exist_ok=True)
app.mount("/images", StaticFiles(directory=str(img_dir)), name="images")


@app.get("/")
def root():
    return {"status": "ok", "message": "AI Content Agent is running"}


@app.get("/trends")
def get_trends(limit: int = 10):
    """Fetch Reddit posts and return top trending keywords with scores."""
    posts = fetch_posts(limit=50)
    trends = extract_trends(posts, top_n=limit)
    return {"trends": trends, "posts_analysed": len(posts)}


@app.get("/generate/{topic}")
def generate_for_topic(topic: str, types: str = "all"):
    """
    Generate content for a topic.
    Pass ?types=reel,carousel or ?types=all
    """
    requested = list(CONTENT_TYPES.keys()) if types == "all" else types.split(",")
    results = []
    for ct in requested:
        if ct in CONTENT_TYPES:
            results.append({"type": ct, "content": __import__("content_generator").generate_content(topic, ct)["content"]})
    return {"topic": topic, "content": results}


@app.get("/image/{topic}")
def get_image(topic: str):
    """Generate a sketch image for the topic and return the URL."""
    try:
        path = generate_image(topic)
        filename = Path(path).name
        return {"image_url": f"/images/{filename}"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/full-report")
def full_report(num_trends: int = 5):
    """
    Master endpoint: trends → content → sentiment → images for top N topics.
    This is the main dashboard endpoint.
    """
    posts = fetch_posts(limit=60)
    trends = extract_trends(posts, top_n=num_trends)

    # Build sentiment lookup from post comments keyed by keyword
    all_comments = [c for p in posts for c in p["comments"]]
    global_sentiment = score_comments(all_comments[:100])

    results = []
    for trend in trends:
        kw = trend["keyword"]
        content = generate_all_content(kw)

        try:
            img_path = generate_image(kw)
            img_url = f"/images/{Path(img_path).name}"
        except Exception:
            img_url = None

        results.append({
            "keyword": kw,
            "scores": {
                "tfidf": trend["tfidf_score"],
                "engagement": trend["engagement"],
                "combined": trend["combined_score"]
            },
            "sentiment": global_sentiment,
            "content": content,
            "image_url": img_url
        })

    return {
        "posts_analysed": len(posts),
        "trends_found": len(results),
        "results": results
    }