import os
import praw
from dotenv import load_dotenv

load_dotenv()

def get_reddit_client():
    return praw.Reddit(
        client_id=os.getenv("REDDIT_CLIENT_ID"),
        client_secret=os.getenv("REDDIT_CLIENT_SECRET"),
        user_agent=os.getenv("REDDIT_USER_AGENT")
    )

def fetch_posts(limit: int = 50) -> list[dict]:
    """Fetch hot posts from art subreddits with comment data."""
    reddit = get_reddit_client()
    subreddits = os.getenv("SUBREDDITS", "AnimeSketch+DigitalArt")
    posts = []

    for post in reddit.subreddit(subreddits).hot(limit=limit):
        if post.stickied:
            continue

        post.comments.replace_more(limit=0)
        comments = [c.body for c in post.comments[:15] if len(c.body) > 10]

        posts.append({
            "title": post.title,
            "score": post.score,
            "num_comments": post.num_comments,
            "url": post.url,
            "subreddit": str(post.subreddit),
            "comments": comments,
            "created_utc": post.created_utc
        })

    return posts