"""Sample mandi data for Indore and MP. Replace with live Agmarknet data when available."""
DATA_BADGE = "Sample data, Nov 2026 (not live prices)"
BASE = {"soybean": 4600, "wheat": 2500, "gram": 5500, "maize": 2100}
# name: (lat, lon, price offset %, 7-day trend %)
RAW = {
    "Indore": (22.72, 75.86, 0, 0.4), "Mhow": (22.55, 75.76, -1, 0.2),
    "Ujjain": (23.18, 75.78, 1, 1.4), "Dewas": (22.97, 76.05, 2, 0.1),
    "Dhar": (22.60, 75.30, -2, -0.5), "Sehore": (23.20, 77.08, 3, 0.9),
    "Bhopal": (23.26, 77.41, 2, 1.1), "Ratlam": (23.33, 75.04, 1, 0.3),
    "Mandsaur": (24.07, 75.07, 4, 1.6), "Neemuch": (24.47, 74.87, 3, 0.8),
    "Khandwa": (21.83, 76.35, -3, -0.2), "Khargone": (21.82, 75.61, -2, 0.0),
}
MANDIS = {n: (lat, lon, {c: round(p * (1 + f / 100)) for c, p in BASE.items()}, tr)
          for n, (lat, lon, f, tr) in RAW.items()}
CROPS = {
    "soybean": ["soybean", "soyabean", "सोयाबीन", "సోయాబీన్", "சோயாபீன்"],
    "wheat": ["wheat", "गेहूं", "गेहू", "గోధుమ", "கோதுமை"],
    "gram": ["gram", "chana", "चना", "శనగ", "கடலை"],
    "maize": ["maize", "corn", "makka", "मक्का", "మొక్కజొన్న", "மக்காச்சோளம்"],
}
TOWNS = {  # display and voice names per language (have a native speaker review)
    "Indore": {"hi": "इंदौर", "te": "ఇండోర్", "ta": "இந்தூர்"}, "Mhow": {"hi": "महू", "te": "మౌ", "ta": "மௌ"},
    "Ujjain": {"hi": "उज्जैन", "te": "ఉజ్జయిని", "ta": "உஜ்ஜைன்"}, "Dewas": {"hi": "देवास", "te": "దేవాస్", "ta": "தேவாஸ்"},
    "Dhar": {"hi": "धार", "te": "ధార్", "ta": "தார்"}, "Sehore": {"hi": "सीहोर", "te": "సీహోర్", "ta": "சிஹோர்"},
    "Bhopal": {"hi": "भोपाल", "te": "భోపాల్", "ta": "போபால்"}, "Ratlam": {"hi": "रतलाम", "te": "రత్లాం", "ta": "ரத்லாம்"},
    "Mandsaur": {"hi": "मंदसौर", "te": "మందసౌర్", "ta": "மந்த்சௌர்"}, "Neemuch": {"hi": "नीमच", "te": "నీమచ్", "ta": "நீமுச்"},
    "Khandwa": {"hi": "खंडवा", "te": "ఖండ్వా", "ta": "கண்ட்வா"}, "Khargone": {"hi": "खरगोन", "te": "ఖర్గోన్", "ta": "கர்கோன்"},
}
