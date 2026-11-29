# BhavSaathi
# BhavSaathi

BhavSaathi helps Indian farmers do two things:

1. **Sell crops for more money.** It compares mandis by what the farmer actually takes home, not just the headline price.
2. **Connect with local vendors.** Farmers can add vendors (traders and suppliers) with name and phone number, call them, and rate them so other farmers know who is fair.

> **Important:** Mandi prices in this project are **simulated** for demonstration. They are not live market prices. Always confirm real prices and charges before selling.

---

## Files in this project

| File | What it does |
|---|---|
| `index.html` | The page structure: Home, Best mandi, Vendors, Price trends, and the rating pop-up |
| `style.css` | All design: colours, layout, mobile view, dark mode |
| `app.js` | All the logic: mandi calculation, trend chart, vendor directory, ratings, saving data |
| `bhavsaathi.html` | The whole site in one single file (same features). Useful if you want to share or host just one file |
| `README.md` | This file |

No installation is needed. There is no framework, no build step and no external library.

---

## How to run

**Option 1:** Keep `index.html`, `style.css` and `app.js` in the same folder and double-click `index.html`.

**Option 2 (local server):** In the project folder run

```bash
python3 -m http.server 8000
```

then open `http://localhost:8000` in your browser.

**Option 3 (free hosting with GitHub Pages):** Push the files to GitHub, then go to **Settings → Pages**, choose the `main` branch and the root folder, and save. The site goes live at `https://<your-username>.github.io/<repo-name>/`.

---

## What each page does

### 1. Home
- The farmer chooses what they want to do: **Sell my crop** or **Buy crops or seed**.
- Then they enter crop, quantity (in quintals) and village.
- **Sell** takes them to the Best mandi page. **Buy** takes them to the Vendors page, already filtered to sellers in their area.
- The last choice and village are remembered in the browser.

### 2. Best mandi
- Shows 6 sample markets: Pune Market Yard, Moshi, Talegaon, Chakan, Mumbai APMC (Vashi) and Nashik Lasalgaon.
- Each card shows the headline price, distance, and the farmer's **take-home amount** with a bar to compare.
- The best mandi gets a **Best take-home** tag.
- A message shows how much more the farmer earns compared with the nearest mandi.
- Sort by: highest take-home, nearest, or highest headline price.

**How take-home is calculated**

```
Gross        = price per quintal × quantity
Transport    = distance (km) × quantity × ₹1.5
Commission   = 2% of gross
Loading      = ₹15 × quantity
Take-home    = Gross − Transport − Commission − Loading
```

These rates are demo values. You can change them in the `calc()` function in `app.js`.

### 3. Vendors (new)
This is the section for connecting with vendors in the local area.

**Find vendors**
- Filter by: *I want to* (sell my crop = find buyers, or buy = find sellers), crop, and village or district.
- Sort by: best rated, most reviews, or newest.

**Add a vendor**
- Fields: vendor name, phone number, type (buys crops / sells crops or seed), crops, village, district.
- The phone number must be a valid 10-digit Indian mobile number (starts with 6, 7, 8 or 9).
- The same phone number cannot be added twice.

**Contact a vendor**
- **Call** button opens the phone dialer.
- **WhatsApp** button opens a WhatsApp chat with that number.

**Rate a vendor**
- Tap **Rate this vendor**, choose 1 to 5 stars, optionally add your name and a short comment (for example, "Weighed fairly, paid on time").
- Each vendor card shows the average stars, the number of farmers who rated, and the latest two reviews.
- 4 demo vendors are included so the page is not empty.

### 4. Price trends
- Choose a crop and a mandi to see a simulated 7-day price chart.
- Shows today's price, the 7-day high and low, and the change over 7 days.
- The chart is for illustration only and does not predict future prices.

---

## Where data is stored

Vendors, ratings, and the last selected intent and village are saved in the browser using **localStorage**.

This means:
- Data stays on that one phone or computer.
- Another farmer will **not** see your vendors or ratings.
- Clearing browser data deletes them.

---

## Safety and privacy

- The site does not ask for Aadhaar, bank details or OTP.
- All text typed by users is escaped before it is shown, which prevents code injection.
- Phone numbers are public once added, so tell farmers to add only vendors they know and only business numbers the vendor is happy to share.

---

## Limitations

- Prices, mandis and demo vendors are sample data, not live.
- Vendors and ratings are not shared between users (no backend).
- Anyone can rate any vendor, and one person can rate many times. There is no login, so fake ratings are possible.
- Only English is supported at the moment.
- Only 5 crops are included: onion, tomato, soybean, wheat, grapes.

---

## Suggested next steps

1. **Shared database** (Firebase, Supabase or your own server) so all farmers see the same vendors and ratings.
2. **Login with phone OTP** so each farmer can rate a vendor only once, and fake ratings are reduced.
3. **Live prices** from the Agmarknet / data.gov.in mandi price API.
4. **Hindi and Marathi** language switcher (it existed in the earlier MVP).
5. **Report vendor** button and admin approval for new vendors.
6. **Collective truck lot** and **My sales tracker** from the earlier MVP.
7. More crops and more mandis, and filtering vendors by distance using GPS.

---

## How to edit common things

| I want to... | Change this |
|---|---|
| Add a crop | Add it to `CROPS` and to each mandi's `m` prices in `app.js` |
| Add a mandi | Add a new item to the `MANDIS` list in `app.js` (name, distance, prices) |
| Change transport, commission or loading rates | Edit the `calc()` function in `app.js` |
| Change colours | Edit the colour values at the top of `style.css` (`:root`) |
| Reset demo vendors | In the browser, clear site data for the page, then reload |

---

## Credits

Built as a farmer-first MVP. Design inspired by farmer marketplace sites such as kisansathi.com. All sample data is made up for demonstration.
