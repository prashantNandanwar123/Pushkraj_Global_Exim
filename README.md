# Pushkraj Global Exim — Frontend

A responsive React + Vite + Tailwind CSS corporate website starter for an export/import business.

## Requirements
- Node.js 18+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Before publishing
Update `src/data/companyData.js` with verified client information:
- Official phone, WhatsApp and email
- Registered business address
- Company description and founding year
- Social media URLs

Update `src/data/products.js` with actual product categories, descriptions, photos and specifications. The project intentionally does not invent the client's products, certifications, export destinations or business statistics.

## Enquiry form
The contact form currently performs frontend validation only. It does not send or store enquiries. Connect a backend API or a form provider before production. Configure the submission logic in `src/pages/Contact.jsx`.

## Images
The demo uses remote Unsplash image URLs for general trade/logistics visuals. Replace these with client-owned/licensed images before launch.
