"""Pure, tested money math. No AI is involved in these numbers."""
import math
from data import MANDIS

TRANSPORT = 0.4    # Rs per quintal per km (assumption)
LOADING = 20.0     # Rs per quintal (assumption)
SPOIL_BASE, SPOIL_PER_KM = 0.5, 0.005  # percent lost (assumption)


def haversine(a, b):
    """Distance in km between two (lat, lon) points."""
    p1, p2 = math.radians(a[0]), math.radians(b[0])
    dl = math.radians(b[1] - a[1])
    h = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 6371 * 2 * math.asin(math.sqrt(h))


def net_income(price, qty, km, spoil=None):
    """Rupees kept after spoilage, transport and loading."""
    spoil = SPOIL_BASE + km * SPOIL_PER_KM if spoil is None else spoil
    return round(price * qty * (1 - spoil / 100) - (TRANSPORT * km + LOADING) * qty, 2)


def rank_mandis(crop, qty, origin):
    """All mandis sorted by net income, best first."""
    o = MANDIS[origin]
    rows = []
    for name, (lat, lon, prices, trend) in MANDIS.items():
        km = round(haversine(o[:2], (lat, lon)), 1)
        rows.append({"mandi": name, "price": prices[crop], "km": km, "trend": trend,
                     "net": net_income(prices[crop], qty, km)})
    return sorted(rows, key=lambda r: -r["net"])


def advice(row):
    """Wait two days when the sample 7-day trend is rising by 1% or more."""
    return {"action": "wait" if row["trend"] >= 1 else "sell"}
