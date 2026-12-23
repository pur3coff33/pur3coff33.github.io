# Professional Portfolio

My current professional portfolio showcasing my skills and projects built over the years of software development. Continuously updated to reflect my latest projects and skills.

![Vite](https://img.shields.io/badge/vite-yellow?style=for-the-badge&logo=vite)
![Svelte](https://img.shields.io/badge/svelte-grey?style=for-the-badge&logo=svelte)
![TypeScript](https://img.shields.io/badge/typescript-blue?style=for-the-badge&logo=typescript&logoColor=FFF)

### 📦 Getting started

```bash
npm install
npm run dev
```

### 📄 CV

The CV's source is `cv/cv.html`. Edit it, then run `npm run cv` to write `public/docs/Maravilla_Jon_Ariel_CV.pdf` (needs Chrome or Edge installed).

### 📏 Size

Everything in `dist`, including the images and CV, should stay under 140 kB. `npm run build` prints the total and warns when it goes over. The build renders the page to plain HTML. The JavaScript that ships is `src/effects.ts` (the live ube-latte swirl behind the name, the Naga City clock and the hover effects) and `src/lib/mug.ts` (the 3D mug, loaded when it's close), plus the theme script inline in `index.html`.

Full-size originals are in `media/`. The site uses small AVIF copies in `public/images/projects/`.

### 🚀 Deployment

```bash
npm run build
npm run deploy
```

### 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.
