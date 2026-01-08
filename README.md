# Averie's Math

A math quiz application built with Vue 3, featuring addition, subtraction, multiplication, and division practice with multiple difficulty levels.

## 🚀 Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **Vue Router** - Official router for Vue.js
- **Vite** - Next generation frontend tooling
- **Bootstrap 5** - CSS framework for responsive design

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Run the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Building for Production

Build the application for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

## 👀 Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## 🌐 Deployment to GitHub Pages

### Manual Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. The `dist` folder contains the production-ready files

3. Push the dist folder to the `gh-pages` branch or configure GitHub Pages to serve from the `dist` folder

### Automated Deployment

You can set up GitHub Actions to automatically build and deploy on push. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm install

      - name: Build
        run: npm run build

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 📁 Project Structure

```
averies-math/
├── src/
│   ├── assets/          # Static assets (CSS, images)
│   ├── components/      # Reusable Vue components
│   │   ├── Navbar.vue
│   │   ├── Quiz.vue
│   │   ├── QuestionCard.vue
│   │   ├── DifficultySelector.vue
│   │   └── QuizResults.vue
│   ├── views/           # Page components
│   │   ├── Home.vue
│   │   ├── Addition.vue
│   │   ├── Subtraction.vue
│   │   ├── Multiplication.vue
│   │   └── Division.vue
│   ├── router/          # Vue Router configuration
│   │   └── index.js
│   ├── App.vue          # Root component
│   └── main.js          # Application entry point
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
└── package.json         # Project dependencies

```

## 🎯 Features

- **Multiple Quiz Types**: Addition, Subtraction, Multiplication, Division
- **Difficulty Levels**: Easy, Medium, Hard, Extra Hard
- **Interactive Feedback**: Questions turn green (correct) or red (incorrect)
- **Score Tracking**: Get your score with color-coded results
- **Responsive Design**: Works on desktop and mobile devices
- **Single Page Application**: Fast navigation with Vue Router

## 🔧 Configuration

### Base URL

The app is configured for GitHub Pages deployment at `/averies-math/`. If deploying elsewhere, update the `base` in `vite.config.js`:

```javascript
export default defineConfig({
  base: '/your-repo-name/',
  // ...
})
```

And update the router base in `src/router/index.js`:

```javascript
const router = createRouter({
  history: createWebHistory('/your-repo-name/'),
  // ...
})
```

## 📝 License

ISC
