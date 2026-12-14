# web3: personal portfolio (Nuxt 3 + Tailwind 4, static)

- Dev: `npm install` then `npm run dev` (http://localhost:8085)
- Build a plain static site: `npm run generate` (output in `.output/public`, host anywhere: Cloudflare Pages, Netlify, S3)
- Content lives in `data/profile.ts`; sections are in `components/`.
- Set `NUXT_PUBLIC_SITE_URL` to add canonical and `og:url`.
- CV: `cv/cv.html` is the source of `public/cv/Md-Ismail-Hossain-CV.pdf`. Rebuild after editing it:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --print-to-pdf=public/cv/Md-Ismail-Hossain-CV.pdf cv/cv.html
```
