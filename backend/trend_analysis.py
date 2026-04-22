from sklearn.feature_extraction.text import TfidfVectorizer
from collections import defaultdict
import re

BLACKLIST = {"like", "just", "im", "dont", "really", "make", "want", "use",
             "know", "think", "feel", "good", "time", "need", "does", "art"}

def clean(text: str) -> str:
    return re.sub(r'[^a-z\s]', '', text.lower())

def extract_trends(posts: list[dict], top_n: int = 10) -> list[dict]:
    """Return top_n trending topics with engagement scores."""
    corpus = []
    post_map = defaultdict(list)

    for p in posts:
        combined = p["title"] + " " + " ".join(p["comments"])
        corpus.append(clean(combined))
        for word in clean(p["title"]).split():
            if word not in BLACKLIST and len(word) > 3:
                post_map[word].append({
                    "score": p["score"],
                    "comments": p["num_comments"]
                })

    vectorizer = TfidfVectorizer(
        stop_words='english',
        ngram_range=(1, 2),
        min_df=2,
        max_df=0.85
    )
    X = vectorizer.fit_transform(corpus)
    feature_names = vectorizer.get_feature_names_out()
    tfidf_sums = X.sum(axis=0).A1

    scored = []
    for word, tfidf_score in zip(feature_names, tfidf_sums):
        if any(b in word for b in BLACKLIST):
            continue
        engagement = sum(
            p["score"] + p["comments"] * 2
            for p in post_map.get(word.split()[0], [])
        )
        scored.append({
            "keyword": word,
            "tfidf_score": round(float(tfidf_score), 4),
            "engagement": engagement,
            "combined_score": round(float(tfidf_score) * 0.4 + min(engagement / 5000, 1) * 0.6, 4)
        })

    scored.sort(key=lambda x: x["combined_score"], reverse=True)
    return scored[:top_n]