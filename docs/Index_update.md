Here is exactly where to run each one **after your latest commit is deployed live** to `cankalsoftware.com`:

---

### 1. Google Search Console — **In Your Web Browser**
1. Open **https://search.google.com/search-console** and select your `cankalsoftware.com` property.
2. **Request Indexing** (top search bar — *"Inspect any URL"*):
   - Paste `https://cankalsoftware.com` → press Enter → click **Request Indexing**.
   - Repeat for:
     - `https://cankalsoftware.com/about`
     - `https://cankalsoftware.com/ai-governance`
     - `https://cankalsoftware.com/book`
3. **Re-submit Sitemap** (left sidebar → **Sitemaps**):
   - Enter `sitemap.xml` under *Add a new sitemap* and click **Submit**.

---

### 2. Ping IndexNow — **In VS Code Terminal (PowerShell) or Browser DevTools**
Opening `https://cankalsoftware.com/api/indexnow` directly in the browser address bar only sends a `GET` request (which safely displays `"status": "ready"` and your URL list without submitting). To trigger the `POST` submission to Bing / IndexNow:

- **Option A — Windows PowerShell (easiest, in VS Code Terminal):**
  ```powershell
  Invoke-RestMethod -Uri "https://cankalsoftware.com/api/indexnow" -Method Post
  ```
- **Option B — Inside Your Web Browser (no terminal needed):**
  1. Open `https://cankalsoftware.com` in Chrome/Edge.
  2. Press `F12` → open the **Console** tab.
  3. Paste and press Enter:
     ```js
     fetch("/api/indexnow", { method: "POST" }).then(r => r.json()).then(console.log);
     ```
  You should see `{ success: true, submittedCount: 16, results: [...] }` with `ok: true` (HTTP `200` or `202`) for `api.indexnow.org` and `www.bing.com`.