# Sope — Portfolio

Personal portfolio of **Agbebi Mosopefoluwa (Sope)**, a UI/UX Designer and Frontend Developer based in Lagos, Nigeria.

**Live site:** [mosopefoluwa.vercel.app](https://mosopefoluwa.vercel.app) · **Source:** [github.com/Sopzzy/portfolio](https://github.com/Sopzzy/portfolio)

The site showcases selected frontend projects, each with a case-study modal (challenge, solution, deliverables, colour palette) and a link to the live app.

## Tech stack

- **React 19** with **Vite**
- **Tailwind CSS** for styling, using a custom earthy palette and the Plus Jakarta Sans typeface
- **Hugeicons** for iconography
- Scroll-reveal animations using `IntersectionObserver`
- Deployed on **Vercel**

## Featured projects

| Project | Description | Live |
| --- | --- | --- |
| Wanderlust | Adventure travel site with destination filters and a booking modal | [wanderlust-phi-bay.vercel.app](https://wanderlust-phi-bay.vercel.app/) |
| Luxe Beauty | Skincare storefront with a LocalStorage-backed cart, wishlist and quick-view modals | [luxebeauty-sand.vercel.app](https://luxebeauty-sand.vercel.app/) |
| SkyCast Weather | Weather app with forecast views and rain-alert UI | [skycastweather-sooty.vercel.app](https://skycastweather-sooty.vercel.app/) |
| Spotless Laundry | Laundry pickup booking flow with a pricing calculator | [spotless-flax.vercel.app](https://spotless-flax.vercel.app/) |

## Project structure

```
sope/
├── index.html            # Entry HTML, fonts and Tailwind config
├── src/
│   ├── App.jsx           # Page composition
│   ├── profileData.js    # Name, bio, contact and social links (edit content here)
│   ├── assetsData.js     # Image imports
│   ├── components/       # Navbar, Hero, About, Portfolio, modals, Footer, …
│   └── hooks/            # useScrollReveal
└── public/
```

## Running locally

```bash
cd sope
npm install
npm run dev      # start the dev server
npm run build    # production build into sope/dist
npm run preview  # preview the production build
```

## Contact

- Email: agbebimosopefoluwa@gmail.com
- LinkedIn: [linkedin.com/in/mosopefoluwa-agbebi-42a127267](https://www.linkedin.com/in/mosopefoluwa-agbebi-42a127267)
- Behance: [behance.net/mosopefagbebi](https://www.behance.net/mosopefagbebi)
- GitHub: [github.com/Sopzzy](https://github.com/Sopzzy)
