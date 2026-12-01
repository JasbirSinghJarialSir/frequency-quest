# Frequency Quest – Gamified Statistics Practice

Student game (`index.html`) + teacher dashboard (`dashboard.html`), hosted free on GitHub Pages.
Scores are saved to a Google Sheet that you own through a small Google Apps Script.

## Step 1 – Google Sheet + Apps Script (5 min)
1. Create a new Google Sheet (e.g. "Frequency Quest Results").
2. Extensions → Apps Script → paste everything from `apps-script/Code.gs`.
3. Change `KEY` to your own secret password.
4. Deploy → New deployment → type **Web app** → Execute as **Me** → Who has access **Anyone** → Deploy → authorise.
5. Copy the Web app URL.

## Step 2 – Connect the game
Open `config.js`, paste the URL inside the quotes: `window.CFG = { endpoint: "https://script.google.com/macros/s/XXXX/exec" };`

## Step 3 – GitHub Pages
1. Create a GitHub repository (public) and upload all files from this folder.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / root → Save.
3. After a minute your links will be:
   - Students: `https://<username>.github.io/<repo>/`
   - Teacher: `https://<username>.github.io/<repo>/dashboard.html` (enter your KEY)

## Notes
- You can also open the Google Sheet directly to see every attempt (tab "Results").
- Re-deploy the Apps Script as a **new version** if you edit Code.gs.
- Keep the KEY private. The dashboard page is public but shows no data without the key.
- Students enter their name and roll number, so tell them their scores are shared with you.
- This is a practice tool, not a secure exam: a student could edit their browser and send fake scores.
