# सीतापुर ADDA — अलग नई वेबसाइट

यह प्रोजेक्ट पुरानी साइट से अलग Cloudflare Worker और अलग D1 database के लिए है।
Production domain/worker पुरानी साइट पर न बदलें।

## फ़ाइलें
- worker.js: वेबसाइट API और static assets एक ही Worker से
- public/index.html: मुख्य वेबसाइट
- public/admin.html: एडमिन पैनल (/admin)
- schema.sql: नई D1 database की tables

## Cloudflare पर अलग deploy
1. Cloudflare Dashboard → Workers & Pages → Create → Worker; नाम sitapur-adda-new रखें।
2. इस GitHub repository को जोड़ें, branch sitapur-adda-redesign चुनें और root directory redesign रखें।
3. Build/deploy settings में Wrangler configuration file wrangler.toml इस्तेमाल करें।
4. नया D1 database sitapur-adda-new-db बनाएं। उसकी Database ID को wrangler.toml में रखें और SQL Console में schema.sql चलाएं।
5. Worker settings में D1 binding नाम DB जोड़ें और नए database को चुनें।
6. Worker Secrets में ADMIN_PASSWORD सेट करें। पुराने साइट का secret स्वतः साझा नहीं होगा।
7. Deploy के बाद /api/health और /admin जाँचें। पुरानी साइट untouched रहेगी।

## जरूरी
- Database ID placeholder है; इसे Cloudflare से मिले वास्तविक ID से बदलना होगा।
- पुराना database इस्तेमाल न करें; नई D1 database बनाएं।
- आधिकारिक logo image asset अभी उपलब्ध नहीं है; user का logo मिलने पर public/assets में जोड़ें।
- PDF upload अभी नहीं है; e-paper में public HTTPS PDF URL जोड़ा जाता है।
