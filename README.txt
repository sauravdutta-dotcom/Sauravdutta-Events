# SAURAV EVENTS website

A responsive, bilingual (Hindi + English) static website with:
- Six service sections
- Booking enquiry form that opens WhatsApp with the enquiry pre-filled
- UPI payment link and QR code for `6201358025@ybl`
- Demo audio/video preview controls
- Mobile-friendly black-and-gold design

## Important setup before publishing

1. **Confirm the WhatsApp number.** The supplied number `9199101999` has 10 digits. Since this is an Indian number, the website currently formats it for WhatsApp as `919199101999` (91 + supplied 10-digit number). Please verify that this is the correct WhatsApp number before publishing.
2. **Demo files:** the upload controls currently preview selected audio/video only in the visitor's browser. They do not upload or permanently publish files. To show demos to all visitors, upload them to a public video/audio host and add the public embed/link to `index.html`, or connect a free media storage/backend.
3. **Payment:** the QR and UPI button open a UPI payment request with no preset amount. Customers enter the agreed amount in their UPI app. Always verify the payee name and payment in your own UPI app. This static website cannot verify payment automatically.
4. Booking form sends the details through WhatsApp; it does not save enquiries in a database.

## Publish free with GitHub Pages

1. Create/sign in to a GitHub account.
2. Create a new **public** repository, for example `saurav-events`.
3. Upload `index.html`, `styles.css`, `script.js`, and the `assets` folder.
4. Open repository **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. GitHub will show the public website URL after deployment.

No paid hosting is required for this static site. A custom domain is optional and usually costs extra.


## Help people find "Saurav Events" on Google

- The page includes a descriptive title, search description, keywords and social preview metadata.
- `robots.txt` and `sitemap.xml` are included. After GitHub Pages gives you the final public URL, replace `YOUR-DOMAIN-OR-GITHUB-PAGES-URL` in both files with that exact host (without a trailing slash), then upload the updated files.
- Add the final public URL in Google Search Console, verify site ownership, and submit `/sitemap.xml`.
- Search visibility is not instant or guaranteed. Google must crawl and index the public site; a new site can take days or longer. Searching the exact brand name is more likely to find it once indexed.
- A matching Google Business Profile can help local discovery if you serve customers in a real-world area. Use accurate business details and only create it if eligible.
- GitHub Pages hosting and Google Search Console are free. A custom domain is optional and may cost money.
