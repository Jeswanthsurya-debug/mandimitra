"""Rule-based parser for English, Hindi, Telugu and Tamil. Works without any API key."""
import re
from data import CROPS, MANDIS, TOWNS

DIGITS = str.maketrans("०१२३४५६७८९౦౧౨౩౪౫౬౭౮౯௦௧௨௩௪௫௬௭௮௯", "0123456789" * 3)


def parse(text):
    """Extract crop, quantity (quintal) and town from a sentence."""
    t = text.lower().translate(DIGITS)
    crop = next((c for c, names in CROPS.items() if any(n in t for n in names)), None)
    m = re.search(r"\d+(?:\.\d+)?", t)
    origin = next((n for n in MANDIS if n.lower() in t or any(v in t for v in TOWNS[n].values())), None)
    return {"crop": crop, "qty": float(m.group()) if m else None, "origin": origin}
