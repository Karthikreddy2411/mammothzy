## Mammothzy – React/Next.js Assignment

This project implements the **Mammothzy** assignment from The Internet Folks: a multi-step form to create a new Activity with **Activity details** and **Location details** tabs.

### Tech stack

- **Framework**: Next.js 16 (App Router, `src/app`)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (via `@import "tailwindcss";` in `globals.css`)

### How it works

- The main UI lives in `src/app/page.tsx`.
- The layout uses a sidebar (with step indicators) and a main form area inspired by the Figma.
- There are two logical steps/tabs:
  - **Activity details** – name, category, pricing, group size, description
  - **Location details** – venue info and address
- Form state is kept in React `useState` so values **persist when switching tabs**.
- Each step is validated before you can move forward:
  - You cannot go to **Location details** until all required **Activity** fields are valid.
  - The final **Create activity** submit validates location fields.
- On successful submission:
  - All collected data (activity + location) is **logged to the console**.
  - A **success modal** appears.
  - The entire form is **reset to initial values** and the step returns to **Activity details**.

### Running the app locally

```bash
cd mammothzy
npm install        # already done when scaffolding, but safe to run
npm run dev
```

Then open `http://localhost:3000` in your browser.

### Building for production

```bash
npm run build
npm start
```

You can deploy this folder directly to **Vercel** or **Netlify**:

- For Vercel: point the project root to `mammothzy/`, framework: Next.js.
- For Netlify: use `npm run build` as the build command and `.next` as the publish directory (Netlify may also offer a Next.js preset).

