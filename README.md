# सीतापुर ADDA — वेबसाइट और एडमिन

ब्रांड टैगलाइन: खबर से आगे खबरदार

## Repository में
- `index.html`: मोबाइल-फ्रेंडली सार्वजनिक न्यूज़ वेबसाइट
- `admin.html`: पासवर्ड-सुरक्षित खबर/ई-पेपर मैनेजमेंट
- `api/worker.js`: API Worker (D1 database binding `DB`, Secret `ADMIN_PASSWORD`)
- `api/schema.sql`: D1 की `news` और `epapers` टेबल
- `news.pdf`: केवल नमूना ई-पेपर, वास्तविक समाचार नहीं

## API Worker का सेटअप
1. Cloudflare > Workers & Pages > `sitapur-adda-api` खोलें।
2. Edit code में इस repository के `api/worker.js` का पूरा कोड डालकर Save and Deploy करें।
3. Settings > Bindings में D1 binding का नाम `DB` और database `sitapur-adda-db` होना चाहिए।
4. D1 Console में `api/schema.sql` चलाएँ। यदि `news` और `epapers` टेबल पहले से बनी हैं, पहले उनकी columns जाँचें; उन्हें drop न करें।
5. Settings > Variables and Secrets में Secret `ADMIN_PASSWORD` मौजूद रहे। पासवर्ड GitHub में न रखें। दूसरा secret आवश्यक नहीं।
6. `https://sitapur-adda-api.siddhartha7789.workers.dev/api/health` खोलकर API जाँचें।

## Website deployment
Cloudflare > Workers & Pages > `sitapuradda` (मुख्य वेबसाइट) > Settings > Builds में GitHub repo `Sidd524/sitapur-adda`, production branch `main`, root directory `/` कनेक्ट करें। अगर पहले से Git integration जुड़ा है तो push के बाद deployment status जाँचें। यदि Git integration नहीं है, तो Dashboard में static assets के रूप में `index.html`, `admin.html`, `news.pdf` और legal pages deploy करें।

## उपयोग
- सार्वजनिक वेबसाइट: https://sitapuradda.siddhartha7789.workers.dev
- एडमिन: https://sitapuradda.siddhartha7789.workers.dev/admin.html
- API health: https://sitapur-adda-api.siddhartha7789.workers.dev/api/health

## सीमाएँ
- फोटो/PDF फाइल का सीधा upload शामिल नहीं है (R2 का उपयोग नहीं)। ई-पेपर के लिए पहले से उपलब्ध सार्वजनिक HTTPS PDF URL Admin में दर्ज करें।
- यह पैकेज सरकारी मान्यता/प्रेस मान्यता का दावा नहीं करता।
- खबर प्रकाशित करने से पहले तथ्य, तारीख, स्रोत और फोटो के अधिकार जाँचें।
