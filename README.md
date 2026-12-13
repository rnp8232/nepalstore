Shop Money Manager v2 (Advanced)
A complete retail shop and pharmacy management web app built with Google Apps Script and Google Sheets. Designed for smartphone portrait screens.

Features
Dark Mode / Light Mode toggle
Multi-language support (English, Nepali, Hindi)
Shop logo, name, and address customization
VAT calculation (optional, configurable rate)
Sales, Purchase, Expense, and Bill Entry tracking
Customer credit (Udhar) management
Supplier payment tracking
Stock management with low stock alerts
Product expiry tracking with batch numbers
Daily closing with auto-calculation
Notes with priority levels
Reports (Daily, Monthly, Date Range, Top Products)
Global search
Branch-wise filtering
PWA support (install on phone home screen)
Files in This Repository
File	Purpose
index.html	Main frontend UI (paste this into Apps Script)
code.gs	Backend server code (paste into Apps Script)
manifest.json	PWA app configuration
sw.js	Service Worker for offline caching
icon-192.png	App icon (192x192)
icon-512.png	App icon (512x512)
Google Apps Script Web App URL
Your deployed Web App URL goes here:

[https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec](https://script.google.com/macros/s/AKfycbzZYvST8SuTt_j5v1bOctqTi9ui4PwMIF9dwZ2mNeLW443f5xn4PqU4hVJveJ0rFEizxA/exec)
Replace YOUR_SCRIPT_ID with your actual Apps Script deployment URL.

Setup Instructions
Step 1: Prepare the Google Sheet
Upload Shop_Management_Advanced_v2.xlsx to Google Drive
Open it with Google Sheets
Step 2: Add Apps Script Code
In the Sheet, go to Extensions > Apps Script
Delete the default Code.gs content
Paste the contents of code.gs from this repo
Create a new HTML file named index
Paste the contents of index.html from this repo
Step 3: Deploy as Web App
Click Deploy > New Deployment
Choose type: Web app
Execute as: Me
Who has access: Anyone
Click Deploy and copy the Web App URL
Paste that URL above in this README
Step 4: Install on Phone
Open the Web App URL on your phone browser
Android (Chrome): Tap 3 dots > Add to Home screen
iPhone (Safari): Tap Share > Add to Home Screen
How Frontend and Backend Connect
Phone (Browser)
    |
    v
index.html (served by Google Apps Script)
    |
    |---> google.script.run ---> code.gs (backend)
                                |
                                v
                        Google Sheets (database)
The frontend (index.html) is served by Google Apps Script. It talks directly to the backend (code.gs) using google.script.run. This is why you paste index.html into Apps Script, not GitHub Pages.

GitHub Pages (Optional)
If you enable GitHub Pages for this repo, it will only show a static copy of the UI. The app will NOT work fully because google.script.run only works when the HTML is served from Apps Script.

To make GitHub Pages work with the backend, you would need to rewrite all API calls to use fetch() with the Apps Script Web App URL. This is advanced and not recommended for beginners.

Language Support
Code	Language
en	English
ne	Nepali
hi	Hindi
Change language from the Settings panel inside the app.

Currency
Default currency is Rs (Nepali Rupees). Change in Settings if needed.

Developer
Built for retail shops and pharmacies in Nepal.
