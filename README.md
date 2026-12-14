# सीतापुर ADDA — वेबसाइट और एडमिन

ब्रांड टैगलाइन: **खबर से आगे खबरदार**

## लाइव लिंक
- मुख्य वेबसाइट: https://sitapur-adda.siddhartha7789.workers.dev
- एडमिन पैनल: https://sitapur-adda.siddhartha7789.workers.dev/admin.html
- API Worker: https://sitapur-adda-api.siddhartha7789.workers.dev
- API health जाँच: https://sitapur-adda-api.siddhartha7789.workers.dev/api/health

## Repository में
- `index.html`: सार्वजनिक न्यूज़ वेबसाइट
- `admin.html`: पासवर्ड-सुरक्षित खबर और ई-पेपर लिंक मैनेजमेंट
- `api/worker.js`: API Worker (D1 binding `DB`, Secret `ADMIN_PASSWORD`)
- `api/schema.sql`: D1 की `news` और `epapers` टेबल
- `news.pdf`: नमूना PDF; वास्तविक समाचार नहीं

## जरूरी: API Worker अलग से Deploy करना होगा
मुख्य वेबसाइट का GitHub deployment और API Worker का deployment अलग हैं। GitHub में `api/worker.js` अपडेट होने से Cloudflare का `sitapur-adda-api` अपने-आप अपडेट नहीं होता, जब तक उसके लिए अलग deployment integration/workflow configure न हो।

1. Cloudflare Dashboard → Workers & Pages → `sitapur-adda-api` खोलें।
2. Edit code में इस repository के `api/worker.js` का पूरा कोड रखें और Save and Deploy करें।
3. Settings → Bindings में D1 binding का नाम ठीक `DB` और database `sitapur-adda-db` होना चाहिए।
4. D1 Console में `api/schema.sql` चलाएँ। यदि tables पहले से मौजूद हैं, पहले columns जाँचें; tables को drop न करें।
5. Settings → Variables and Secrets में Secret `ADMIN_PASSWORD` मौजूद होना चाहिए। पासवर्ड को GitHub में कभी न रखें।
6. यह URL खोलें: https://sitapur-adda-api.siddhartha7789.workers.dev/api/health
   अपेक्षित जवाब: JSON में `ok: true` और `Sitapur ADDA API Ready`।

## API endpoints
- `GET /api/health` — API स्थिति
- `GET /api/news` — प्रकाशित खबरें
- `GET /api/epapers` — ई-पेपर सूची
- `GET /api/admin/news` — सभी खबरें (Admin password जरूरी)
- `POST /api/admin/news` — खबर जोड़ें
- `PUT /api/admin/news/:id` — खबर संपादित करें
- `DELETE /api/admin/news/:id` — खबर हटाएँ
- `POST /api/admin/epapers` — ई-पेपर PDF का सार्वजनिक HTTPS लिंक जोड़ें
- `DELETE /api/admin/epapers/:id` — ई-पेपर लिंक हटाएँ

## मुख्य वेबसाइट Deploy
Cloudflare में मुख्य वेबसाइट Worker `sitapur-adda` को GitHub repository `Sidd524/sitapur-adda`, production branch `main`, root directory `/` से जोड़ें। GitHub push के बाद उसी Worker का deployment status जाँचें।

## ई-पेपर की सीमा
Admin panel अभी PDF फाइल upload नहीं करता; यह पहले से उपलब्ध सार्वजनिक HTTPS PDF URL को सेव करता है। वास्तविक PDF upload/hosting के लिए अलग file-storage व्यवस्था चाहिए। इस repo में R2 upload अभी शामिल नहीं है।

## सुरक्षा और संपादकीय सावधानी
- Admin password निजी रखें; उसे चैट या GitHub में साझा न करें।
- खबर प्रकाशित करने से पहले तथ्य, तारीख, स्रोत और फोटो के अधिकार जाँचें।
- यह वेबसाइट सरकारी मान्यता या प्रेस मान्यता का दावा नहीं करती।
