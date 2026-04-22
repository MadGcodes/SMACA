from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

analyzer = SentimentIntensityAnalyzer()

def score_comments(comments: list[str]) -> dict:
    """Return average sentiment for a list of comments."""
    if not comments:
        return {"positive": 0, "neutral": 1, "negative": 0, "compound": 0}

    totals = {"pos": 0, "neu": 0, "neg": 0, "compound": 0}
    for c in comments:
        vs = analyzer.polarity_scores(c)
        for k in totals:
            totals[k] += vs[k]

    n = len(comments)
    return {
        "positive": round(totals["pos"] / n, 3),
        "neutral":  round(totals["neu"] / n, 3),
        "negative": round(totals["neg"] / n, 3),
        "compound": round(totals["compound"] / n, 3)
    }