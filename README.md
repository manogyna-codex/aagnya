# AAGNYA Q&PRO LLP

The AAGNYA site uses Next.js 16, the App Router under `src/app`, JavaScript, and Tailwind CSS 4. It requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Run `npm run build` and `npm start` for a production Next.js server. For a static deployment, run `AAGNYA_STATIC_EXPORT=1 npm run build` and serve `out/`.

The company profile and detail panels live in `src/components`. The form prepares an email draft for `sales@aagnya.co.in` in the visitor’s email app. The company emblem can be overridden locally from the header and is saved in that browser. Replace `public/logos/aagnya.svg` and update the image reference in `src/components/CompanyLogo.jsx` if you have an official replacement file with a different name.

The partner logos, aircraft photos, and fonts are served locally. Image attribution is available on `/credits`. The font licenses are in `public/fonts`.
