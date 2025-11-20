## Agentic Operations OS

Agentic Operations OS is a marketing site for a fictional automation platform that helps operations teams design, monitor, and scale autonomous workflows with enterprise guardrails.

### Tech stack

- Next.js App Router with TypeScript
- Tailwind CSS (via `@tailwindcss/postcss`)
- Dynamic OpenGraph image powered by `next/og`
- Responsive and accessible components

### Local development

```bash
npm install
npm run dev
```

The application runs at `http://localhost:3000`.

### Production build

```bash
npm run build
npm start
```

### Project highlights

- Hero section with animated stats and live agent cards
- Feature grid outlining automation capabilities
- Guided workflow timeline with contextual descriptions
- Integration showcase grid and featured launch callout
- Testimonials, FAQ accordion, and gradient call-to-action panel
- Sticky navigation, global footer, and custom OG image

### Deployment

The project is optimized for Vercel. Deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-e0c77a8d
```

After deploying, verify the production build:

```bash
curl https://agentic-e0c77a8d.vercel.app
```
