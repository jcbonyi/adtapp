# Insurance App

A React Native insurance management app built with Expo and Expo Router.

## Development

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on web
npm run web
```

## Building for Web

```bash
# Build static web files
npm run build:web

# Preview the build locally
npm run preview
```

The build output will be in the `dist` folder.

## Deployment

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect the configuration and deploy

### Option 2: Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import your repository
4. Netlify will use the `netlify.toml` configuration

### Option 3: Any Static Hosting

1. Run `npm run build:web`
2. Upload the `dist` folder to your hosting provider
3. Configure your server to serve `index.html` for all routes (SPA routing)

