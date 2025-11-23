# The Project

## Improvements

To improve the project, we can update the menu. The language switch button can be replaced with a button that opens a
dropdown window. The logout button can also be redesigned: instead of a simple button, we can display the user’s avatar,
and when clicked, it will open a popup menu containing the logout option and various navigation items — for example, “My
Account”, “Site Settings”, and others.

In addition, we can enhance the language logic and add support for more languages.

## Getting Started

First, run the development server:

```bash
  bun dev
  # or
  yarn dev
  # or
  pnpm dev
  # or
  npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## APP Route Tree

    app
    ├── actions
    │   └── auth.ts
    ├── globals.css
    └── [lng]
        ├── layout.tsx
        ├── (private)
        │   └── about
        │       └── page.tsx
        └── (public)
            ├── page.tsx
            └── sign-in
                └── page.tsx


## The Project has one account.

    - Email: example@gmail.com
    - Password: test-project-2025!

## Duration

The project development took between 6 and 8 hours, but it could have been completed sooner.

## Stack

- Next.js
- TypeScript
- TailwindCSS
- i18next
- path-to-regexp
