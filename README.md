# കൈറ്റ് കാസർഗോഡ് — ലിറ്റിൽ കൈറ്റ്സ് ജൂനിയർ & ഡിജിറ്റൽ സ്ക്വയർ പഠന പോർട്ടൽ
# KITE Kasaragod — Little KITEs Junior & Digital Square Qualitative Study Portal

കാസർഗോഡ് ജില്ലയിലെ 7 ഉപജില്ലകളിലെയും വിദ്യാലയങ്ങളിൽ **ലിറ്റിൽ കൈറ്റ്സ് ജൂനിയർ (Little KITEs Junior)**, **ഡിജിറ്റൽ സ്ക്വയർ (Digital Square)** പദ്ധതികളുടെ ഗുണമേന്മാ നിർവഹണം വിലയിരുത്തുന്നതിനും ഉൽപ്പന്നങ്ങളുടെ ഫോട്ടോ തെളിവുകൾ ശേഖരിക്കുന്നതിനുമായി Master Trainers (MTs) ഉപയോഗിക്കുന്ന മൊബൈൽ-സൗഹൃദ വെബ് ആപ്ലിക്കേഷൻ.

A bilingual (Malayalam & English) mobile-friendly web portal for KITE Kasaragod Master Trainers to collect qualitative field observations and compressed photographic proofs across all 7 sub-districts.

---

## സജ്ജീകരിക്കുന്ന വിധം / Setup & Deployment Steps

### ഘട്ടം 1: Google Sheet & Apps Script തയ്യാറാക്കുക / Set Up Backend
1. ഒരു പുതിയ **Google Sheet** തുറക്കുക / Create a new Google Sheet.
2. മുകളിലെ മെനുവിൽ **Extensions → Apps Script** ക്ലിക്ക് ചെയ്യുക.
3. അവിടെയുള്ള കോഡ് മാറ്റി `Code.gs` ഫയലിലെ കോഡ് പേസ്റ്റ് ചെയ്ത് സേവ് ചെയ്യുക (`Ctrl + S`).
4. **Deploy → New deployment** ക്ലിക്ക് ചെയ്യുക:
   - Select type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. **Deploy** അമർത്തി ലഭിക്കുന്ന **Web App URL** കോപ്പി ചെയ്യുക.

### ഘട്ടം 2: GitHub Pages-ൽ പബ്ലിഷ് ചെയ്യുക / Host on GitHub Pages
1. `index.html` ഫയലിൽ `const APPS_SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";` എന്ന ഭാഗത്ത് കോപ്പി ചെയ്ത Web App URL നൽകുക.
2. (ആവശ്യമെങ്കിൽ) `schools.js` ഫയലിൽ `"കാസർഗോഡ് / Kasaragod"` ഉപജില്ലയിലെ സ്കൂളുകളുടെ ലിസ്റ്റ് ചേർക്കുക.
3. `index.html`, `schools.js`, `README.md` എന്നിവ GitHub Repository-യിലേക്ക് അപ്‌ലോഡ് ചെയ്യുക.
4. Repository-യിൽ **Settings → Pages → Branch: `main` → Save** നൽകി ലഭിക്കുന്ന ലിങ്ക് ജില്ലയിലെ എല്ലാ MT-മാർക്കും പങ്കുവെക്കുക.

---

## പ്രധാന സവിശേഷതകൾ / Key Features
- **ദ്വിഭാഷാ ഇന്റർഫേസ് (Malayalam & English):** എല്ലാ ചോദ്യങ്ങളും ഓപ്ഷനുകളും മലയാളത്തിലും ഇംഗ്ലീഷിലും.
- **ഓട്ടോ സ്കൂൾ കോഡ് (Auto-Fill School Code):** ഉപജില്ലയും സ്കൂളും തിരഞ്ഞെടുക്കുമ്പോൾ സ്കൂൾ കോഡ് തനിയെ ലഭിക്കുന്നു.
- **ഫോട്ടോ ഓട്ടോ-കംപ്രഷൻ (Auto Image Compression):** മൊബൈൽ നെറ്റ്‌വർക്ക് കുറഞ്ഞ ഇടങ്ങളിൽ പോലും വേഗത്തിൽ അപ്‌ലോഡ് ചെയ്യാൻ ഫോട്ടോകൾ ~200 KB ആയി ചുരുക്കുന്നു.
- **ഓഫ്‌ലൈൻ ഡ്രാഫ്റ്റ് (Offline Save & Sync):** റേഞ്ച് ഇല്ലാത്ത സ്കൂളുകളിൽ ഫോണിൽ സേവ് ചെയ്ത് പിന്നീട് ഒറ്റ ക്ലിക്കിൽ അപ്‌ലോഡ് ചെയ്യാം.
- **ഓട്ടോ Google Drive ഫോൾഡറുകൾ:** `KITE_Kasaragod_Study_2026 / Sub-District / SchoolCode_SchoolName` എന്ന ക്രമത്തിൽ ഫോട്ടോകൾ തനിയെ അടുക്കിവെക്കുന്നു.