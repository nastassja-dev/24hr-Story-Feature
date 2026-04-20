Project URL https://roadmap.sh/projects/stories-feature

Project demo https://nastassja-dev.github.io/24hr-Story-Feature/

___

# About 24hr-Story-Feature 

The project goal is to allow a user to post short, ephemeral content that disappears after 24 hours. As this is a Frontend project this is going to be client-side only. 

There will be a list of stories at the top and a plus button. Clicking the plus button will allow user to upload an image which will be converted to base64 and stored in local storage. The image will be displayed in the list of stories. The image will be removed after 24 hours. User should optionally be able to swipe through the stories. 

## Specifications

framework: Vite + React
language: TypeScript
state: Local React state (useState/useEffect)
styling: SCSS
assets: Static images from /src/assets
gestures: Native touch events / CSS scroll-snap
animations: CSS (transitions, keyframes)
storage: localStorage
tools: ESLint + Prettier
architecture: Component-based structure (/components, /data, /utils)
Client-side operation
Responsive design (mobile-first, 9:16 aspect ratio)
Image dimensions: up to 1080 x 1920 pixels

## Image storage

storage: localStorage
uploading Images: <input type="file" accept="image/*" />
processing: 
- Getting the file
- Compression via canvas (required)
- Recycle up to max 1080x1920px
- Conversion to base64
- Saving to storage
compression: Via <canvas>:
drawImage
canvas.toDataURL('image/jpeg', 0.6–0.8)
limitations: maximum of 5 stories

### Checking before adding:
```TypeScript
if (stories.length >= 5) {
  // удалить старую или запретить добавление
}
```

### TTL 24h
```TypeScript
const isExpired = Date.now() - createdAt > 24 * 60 * 60 * 1000
```
### Clearing: When downloading the app
```TypeScript
stories.filter(s => !isExpired(s.createdAt))
```
### Data structure:
```TypeScript
type Story = {
  id: string
  image: string // base64
  createdAt: number
}
```

## Tech Stack

- **Framework**: Vite + React 19
- **Language**: TypeScript
- **Styling**: SCSS (with CSS variables and scroll-snap)
- **State Management**: React hooks (useState, useEffect)
- **Storage**: localStorage with TTL expiration
- **Image Processing**: Canvas API for compression
- **Gestures**: Native touch events for swipe detection
- **Build Tools**: TypeScript, ESLint, Prettier

## Project Structure

```
src/
├── components/          # React components
│   ├── StoryList.tsx       # Story list with horizontal scroll
│   ├── StoryCard.tsx       # Individual story card with timer
│   └── UploadButton.tsx    # File upload button
├── hooks/              # Custom React hooks
│   └── useStory24hr.ts    # Story management hook
├── utils/              # Utility functions
│   ├── image.ts           # Image compression & base64 conversion
│   ├── storage.ts         # localStorage & TTL management
│   └── touch.ts           # Touch event & swipe detection
├── data/               # Types and constants
│   └── types.ts           # TypeScript interfaces
├── styles/             # SCSS styles
│   ├── global.scss        # Global styles & variables
│   ├── app.scss           # App layout styles
│   └── components.scss    # Component styles
├── App.tsx            # Main app component
├── main.tsx           # React entry point
└── App.scss           # Main stylesheet entry

public/                # Static files
```

## Features

✅ Upload images from computer/phone  
✅ Automatic compression via canvas (max 1080x1920px)  
✅ Base64 conversion for storage  
✅ localStorage persistence  
✅ 24-hour auto-expiration  
✅ Maximum 5 stories limit  
✅ Swipe gestures (horizontal navigation)  
✅ CSS scroll-snap for smooth scrolling  
✅ Responsive design (mobile-first, 9:16 aspect ratio)  
✅ Touch-friendly UI  
✅ CSS animations & transitions  
✅ No backend required (client-side only)

## Getting Started

### Install dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

### Lint code

```bash
npm run lint
```

### Format code

```bash
npm run format
```

## Deployment

See [DEPLOY.md](DEPLOY.md) for GitHub Pages deployment instructions.

## Template Info

This project was built with Vite and React 19 with TypeScript support.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
