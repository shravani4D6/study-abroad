"""
Buddy4Study Scholarship Scraper
Scrapes all scholarship listings from https://www.buddy4study.com/scholarships
and saves them to scholarships.csv
"""

import csv
import time
import json
from playwright.sync_api import sync_playwright

OUTPUT_FILE = "scholarships.csv"
BASE_URL = "https://www.buddy4study.com/scholarships"
API_BASE = "https://www.buddy4study.com"

CSV_FIELDS = [
    "name",
    "amount",
    "deadline",
    "category",
    "eligibility",
    "description",
    "link",
]


def scrape_scholarships():
    all_scholarships = []

    with sync_playwright() as p:
        print("🚀 Launching browser...")
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            user_agent=(
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/120.0.0.0 Safari/537.36"
            ),
            viewport={"width": 1280, "height": 800},
        )

        # Intercept API calls to capture scholarship data directly
        api_responses = []

        def handle_response(response):
            url = response.url
            if "scholarships" in url and response.status == 200:
                try:
                    content_type = response.headers.get("content-type", "")
                    if "application/json" in content_type:
                        data = response.json()
                        api_responses.append({"url": url, "data": data})
                except Exception:
                    pass

        page = context.new_page()
        page.on("response", handle_response)

        print(f"📄 Loading {BASE_URL} ...")
        page.goto(BASE_URL, wait_until="domcontentloaded", timeout=60000)
        time.sleep(3)

        # Try to detect total scholarship count / pages from the page
        page_num = 1
        max_pages = 500  # Safety cap — we'll break when no new data comes in

        seen_names = set()
        consecutive_empty = 0

        while page_num <= max_pages:
            page_url = f"{BASE_URL}?page={page_num}" if page_num > 1 else BASE_URL
            print(f"  → Scraping page {page_num}: {page_url}")

            page_api_before = len(api_responses)
            page.goto(page_url, wait_until="domcontentloaded", timeout=60000)
            time.sleep(2)

            # --- Method 1: Parse scholarship cards from DOM ---
            cards = page.query_selector_all(
                "div[class*='scholarship'], article[class*='scholarship'], "
                "div[class*='ScholarshipCard'], div[class*='card']"
            )

            scholarships_on_page = []

            for card in cards:
                try:
                    # Try various selectors for name
                    name = ""
                    for sel in ["h2", "h3", "h4", "[class*='title']", "[class*='name']"]:
                        el = card.query_selector(sel)
                        if el:
                            name = el.inner_text().strip()
                            if name:
                                break

                    if not name or len(name) < 5:
                        continue

                    # Amount / Award
                    amount = ""
                    for sel in ["[class*='amount']", "[class*='award']", "[class*='prize']", "[class*='stipend']"]:
                        el = card.query_selector(sel)
                        if el:
                            amount = el.inner_text().strip()
                            break

                    # Deadline
                    deadline = ""
                    for sel in ["[class*='deadline']", "[class*='date']", "[class*='last']"]:
                        el = card.query_selector(sel)
                        if el:
                            deadline = el.inner_text().strip()
                            break

                    # Description
                    description = ""
                    for sel in ["p", "[class*='desc']", "[class*='detail']"]:
                        el = card.query_selector(sel)
                        if el:
                            description = el.inner_text().strip()
                            if description:
                                break

                    # Link
                    link = ""
                    a_el = card.query_selector("a")
                    if a_el:
                        href = a_el.get_attribute("href")
                        if href:
                            link = href if href.startswith("http") else f"https://www.buddy4study.com{href}"

                    if name and name not in seen_names:
                        seen_names.add(name)
                        scholarships_on_page.append({
                            "name": name,
                            "amount": amount,
                            "deadline": deadline,
                            "category": "",
                            "eligibility": "",
                            "description": description,
                            "link": link,
                        })
                except Exception as e:
                    continue

            # --- Method 2: Check for Next.js __NEXT_DATA__ JSON ---
            try:
                next_data_el = page.query_selector("#__NEXT_DATA__")
                if next_data_el:
                    raw = next_data_el.inner_text()
                    next_data = json.loads(raw)
                    # Walk through props to find scholarship arrays
                    props = next_data.get("props", {})
                    page_props = props.get("pageProps", {})

                    def extract_from_obj(obj, depth=0):
                        """Recursively search for scholarship-like arrays"""
                        if depth > 5:
                            return
                        if isinstance(obj, list):
                            for item in obj:
                                if isinstance(item, dict):
                                    # Check if this looks like a scholarship
                                    name_keys = ["scholarshipName", "title", "name", "scholarshipTitle"]
                                    for k in name_keys:
                                        if k in item:
                                            name = str(item.get(k, "")).strip()
                                            if name and name not in seen_names:
                                                seen_names.add(name)
                                                amount = str(item.get("scholarshipAmount", item.get("amount", item.get("awardAmount", "")))).strip()
                                                deadline = str(item.get("lastDate", item.get("deadline", item.get("endDate", "")))).strip()
                                                category = str(item.get("category", item.get("scholarshipCategory", ""))).strip()
                                                eligibility = str(item.get("eligibility", item.get("eligibilityCriteria", ""))).strip()
                                                description = str(item.get("description", item.get("shortDescription", ""))).strip()
                                                slug = item.get("slug", item.get("scholarshipSlug", item.get("url", "")))
                                                link = f"https://www.buddy4study.com/scholarship/{slug}" if slug else ""
                                                scholarships_on_page.append({
                                                    "name": name,
                                                    "amount": amount,
                                                    "deadline": deadline,
                                                    "category": category,
                                                    "eligibility": eligibility,
                                                    "description": description,
                                                    "link": link,
                                                })
                                            break
                                    extract_from_obj(item, depth + 1)
                        elif isinstance(obj, dict):
                            for v in obj.values():
                                extract_from_obj(v, depth + 1)

                    extract_from_obj(page_props)
            except Exception as e:
                pass

            if scholarships_on_page:
                all_scholarships.extend(scholarships_on_page)
                print(f"     ✅ Found {len(scholarships_on_page)} scholarships (Total so far: {len(all_scholarships)})")
                consecutive_empty = 0
            else:
                consecutive_empty += 1
                print(f"     ⚠️  No scholarships found on page {page_num} ({consecutive_empty} consecutive empty pages)")
                if consecutive_empty >= 3:
                    print("  🛑 3 consecutive empty pages — stopping.")
                    break

            # Check if there's a "Next" button; if not, we're done
            try:
                next_btn = page.query_selector(
                    "a[aria-label='Next'], button[aria-label='Next'], "
                    "[class*='next']:not([disabled]), a[rel='next']"
                )
                if not next_btn:
                    # Also try looking for pagination numbers
                    pagination = page.query_selector_all(
                        "[class*='pagination'] a, [class*='Pagination'] a"
                    )
                    has_next = any(
                        "next" in (el.get_attribute("class") or "").lower() or
                        "next" in (el.inner_text() or "").lower()
                        for el in pagination
                    )
                    if not has_next and page_num > 1:
                        print("  🏁 No 'Next' button found — all pages scraped!")
                        break
            except Exception:
                pass

            page_num += 1

        browser.close()

    # De-duplicate by name
    unique = {s["name"]: s for s in all_scholarships}
    final = list(unique.values())

    # Write CSV
    with open(OUTPUT_FILE, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=CSV_FIELDS)
        writer.writeheader()
        writer.writerows(final)

    print(f"\n🎉 Done! Scraped {len(final)} scholarships → saved to '{OUTPUT_FILE}'")


if __name__ == "__main__":
    scrape_scholarships()
