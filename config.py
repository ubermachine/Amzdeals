"""Central configuration for DealFinderAmazonPy."""

APP_VERSION = "2.4.0"
APP_VERSION = "2.4.0"
# Amazon
AMAZON_BASE_URL = "https://www.amazon.in/s"
AMAZON_PRODUCT_URL = "https://www.amazon.in/dp/{asin}"

# Cache
CACHE_TTL_SECONDS = 1800  # 30 minutes
CACHE_DB_PATH = "cache.db"

# Request
REQUEST_TIMEOUT = 30  # seconds
MAX_RETRIES = 3
BACKOFF_BASE = 2  # exponential backoff: 2s, 4s, 8s

# Throttle
THROTTLE_MIN = 2.0  # minimum seconds between requests
THROTTLE_MAX = 5.0  # maximum seconds between requests

# Pagination
DEFAULT_MIN_DISCOUNT = 40
DEFAULT_MAX_DISCOUNT = 90
DEFAULT_PAGE = 1

# Categories: Curated high-conversion, specific deal niches with verified Amazon India browse-nodes
CATEGORIES = [
    {"name": "Laptops", "node": "1375424031", "icon": "💻"},
    {"name": "Smartphones", "node": "1805560031", "icon": "📱"},
    {"name": "Headphones & Earbuds", "node": "29561348031", "icon": "🎧"},
    {"name": "Smartwatches", "node": "11599648031", "icon": "⌚"},
    {"name": "Shoes & Sneakers", "node": "1983518031", "icon": "👟"},
    {"name": "Watches", "node": "1350387031", "icon": "⌚"},
    {"name": "Luggage & Backpacks", "node": "2917436031", "icon": "🎒"},
    {"name": "Perfumes & Fragrances", "node": "1374298031", "icon": "🌸"},
    {"name": "Kitchen Appliances", "node": "4951860031", "icon": "🍳"},
    {"name": "Cookware & Dining", "node": "5925789031", "icon": "🍽️"},
    {"name": "Monitors", "node": "1375425031", "icon": "🖥️"},
    {"name": "Tablets & iPads", "node": "1375458031", "icon": "📱"},
    {"name": "TVs & Projectors", "node": "1389375031", "icon": "📺"},
    {"name": "Storage & SSDs", "node": "1375393031", "icon": "💾"},
    {"name": "Furniture", "node": "1380441031", "icon": "🛋️"},
    {"name": "Men's Clothing", "node": "1968024031", "icon": "👕"},
    {"name": "Women's Clothing", "node": "1953602031", "icon": "👗"},
    {"name": "Baby Care & Toys", "node": "1953111031", "icon": "👶"},
]

# Category Metadata: Price floors (to eradicate rogue accessories) & calibrated true-deal thresholds
CATEGORY_METADATA = {
    # Node: {"min_price": int (INR), "min_true_deal_pct": int}
    "1375424031": {"min_price": 12000, "min_true_deal_pct": 25},  # Laptops
    "1805560031": {"min_price": 4500,  "min_true_deal_pct": 25},  # Smartphones
    "29561348031": {"min_price": 299,  "min_true_deal_pct": 35},  # Headphones & Earbuds
    "11599648031": {"min_price": 699,  "min_true_deal_pct": 35},  # Smartwatches
    "1983518031": {"min_price": 499,   "min_true_deal_pct": 45},  # Shoes & Sneakers
    "1350387031": {"min_price": 499,   "min_true_deal_pct": 40},  # Watches
    "2917436031": {"min_price": 499,   "min_true_deal_pct": 40},  # Luggage & Backpacks
    "1374298031": {"min_price": 249,   "min_true_deal_pct": 40},  # Perfumes & Fragrances
    "4951860031": {"min_price": 599,   "min_true_deal_pct": 35},  # Kitchen Appliances
    "5925789031": {"min_price": 299,   "min_true_deal_pct": 40},  # Cookware & Dining
    "1375425031": {"min_price": 4000,  "min_true_deal_pct": 25},  # Monitors
    "1375458031": {"min_price": 5000,  "min_true_deal_pct": 25},  # Tablets & iPads
    "1389375031": {"min_price": 4500,  "min_true_deal_pct": 25},  # TVs & Projectors
    "1375393031": {"min_price": 450,   "min_true_deal_pct": 30},  # Storage & SSDs
    "1380441031": {"min_price": 899,   "min_true_deal_pct": 35},  # Furniture
    "1968024031": {"min_price": 349,   "min_true_deal_pct": 50},  # Men's Clothing
    "1953602031": {"min_price": 349,   "min_true_deal_pct": 50},  # Women's Clothing
    "1953111031": {"min_price": 299,   "min_true_deal_pct": 35},  # Baby Care & Toys
}

# Catalog Hardening & Anti-Scam Rules
REFURBISHED_KEYWORDS = [
    "renewed", "refurbished", "pre-owned", "certified renewed", "unboxed"
]

DEVICE_NODES_FOR_ACCESSORY_FILTER = {
    "1375424031",  # Laptops
    "1805560031",  # Smartphones
    "1375425031",  # Monitors
    "1375458031",  # Tablets & iPads
    "1389375031",  # TVs & Projectors
    "1350387031",  # Watches
    "11599648031", # Smartwatches
}

ACCESSORY_KEYWORDS = [
    "case for", "cover for", "tempered glass", "screen protector",
    "laptop sleeve", "keyboard skin", "back cover", "silicone cover",
    "charging cable", "cable protector", "wall mount", "protective case",
    "stylus pen", "pouch for", "skin wrap", "watch box", "watch organizer",
    "watch roll", "case for watch", "microwave cover", "oven cover",
    "microwave stand", "oven glove", "baking tray", "glass bowl", "cleaner for"
    "stylus pen", "pouch for", "skin wrap", "watch box", "watch organizer",
    "watch roll", "case for watch", "microwave cover", "oven cover",
    "microwave stand", "oven glove", "baking tray", "glass bowl", "cleaner for"
]

# Top Deals & Curation Engine
TOP_DEALS_PAGES = 1       # fetch 1 dense page (48 items, zero inter-page delay, 3.4s uncached)
TOP_DEALS_LIMIT = 8       # optimal golden number (2x4 desktop, 2x3 laptop, 4x2 mobile)
MIN_DEAL_SCORE_FLOOR = 60.0  # minimum MDQS threshold for curated deal status
BRAND_DIVERSITY_MAX_PER_BRAND = 2  # maximum deals per brand in a single query

# Optional Semantic Reranker (Fail-open)
OLLAMA_ENABLED = True
OLLAMA_MODEL = "nomic-embed-text"
OLLAMA_HOST = "http://localhost:11434"

# Safety
MAX_CONCURRENT_SCRAPES = 1  # max concurrent HTTP requests to Amazon
