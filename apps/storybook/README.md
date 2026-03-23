# Storybook

Storybook v9 instance for developing and documenting components from the `@repo/ui` shared library.

## Stack

- [Storybook](https://storybook.js.org/) v9 with `@storybook/nextjs-vite`
- [Vitest](https://vitest.dev/) + [Playwright](https://playwright.dev/) for component testing via `@storybook/addon-vitest`
- [Chromatic](https://www.chromatic.com/) for visual regression testing
- [Tailwind CSS v4](https://tailwindcss.com/) via `@repo/ui` globals

## Development

```bash
# From the repo root
pnpm dev:storybook

# Or run directly
cd apps/storybook
pnpm dev
```

Opens at [http://localhost:6006](http://localhost:6006).

## Build

```bash
pnpm build
```

Outputs a static Storybook site to `storybook-static/`.

## Stories

Stories live in `src/stories/` and follow the `*.stories.tsx` naming convention.

```
src/
├── stories/
│   └── Button.stories.tsx    # Example story for @repo/ui Button
└── styles/                   # Local style overrides
```

To add a story for a new component:

1. Create `src/stories/MyComponent.stories.tsx`
2. Import the component from `@repo/ui`
3. Export a default meta object and named story variants

Example:

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { MyComponent } from "@repo/ui";

const meta: Meta<typeof MyComponent> = {
  component: MyComponent,
};
export default meta;

type Story = StoryObj<typeof MyComponent>;

export const Default: Story = {
  args: {
    // your props here
  },
};
```

## Testing

Component tests run in the browser via Vitest + Playwright:

```bash
pnpm test
```

Coverage:

```bash
pnpm test --coverage
```

## Visual regression (Chromatic)

Chromatic is configured via `@chromatic-com/storybook`. Push to your Chromatic project:

```bash
npx chromatic --project-token=<your-token>
```

## Configuration

| File                    | Purpose                                            |
| ----------------------- | -------------------------------------------------- |
| `.storybook/main.ts`    | Framework, addons, stories glob pattern            |
| `.storybook/preview.ts` | Global decorators, parameters, Tailwind CSS import |
