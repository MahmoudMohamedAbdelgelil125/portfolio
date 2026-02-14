# Mahmoud Mohamed - Portfolio

A professional, modern portfolio website built with React and Vite showcasing backend engineering expertise.

## 🚀 Features

- **Modern Design**: Clean, minimalist aesthetic with cyan accents
- **Smooth Animations**: Scroll-triggered animations and micro-interactions
- **Responsive**: Fully responsive design for all devices
- **Fast Performance**: Built with Vite for lightning-fast development and production builds
- **SEO Optimized**: Proper meta tags and semantic HTML

## 📋 Prerequisites

Before you begin, ensure you have installed:
- [Node.js](https://nodejs.org/) (version 16 or higher)
- npm (comes with Node.js)

## 🛠️ Installation

1. **Clone or download this project**

2. **Navigate to the project directory**
   ```bash
   cd portfolio-project
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

## 💻 Development

Run the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## 🏗️ Build for Production

Create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## 👀 Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## 🌐 Deployment

### Deploy to GitHub Pages

1. **Update `vite.config.js`** if your repository name is different:
   ```javascript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```

2. **Add homepage to `package.json`**:
   ```json
   {
     "homepage": "https://yourusername.github.io/your-repo-name",
     // ... rest of package.json
   }
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 📝 Customization

### Update Personal Information

Edit `src/data/portfolioData.js` to update:
- Personal information (name, email, phone, links)
- Skills
- Projects
- Experience
- Stats

### Change Colors

Edit CSS variables in `src/styles/index.css`:

```css
:root {
  --dark: #0f172a;
  --darker: #0a0f1e;
  --accent: #06b6d4;
  --accent-light: #22d3ee;
  /* ... */
}
```

### Change Fonts

Update the Google Fonts link in `index.html` and font-family in CSS files.

## 📂 Project Structure

```
portfolio-project/
├── public/             # Static assets
├── src/
│   ├── components/     # React components
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/          # Data files
│   │   └── portfolioData.js
│   ├── styles/        # Global styles
│   │   └── index.css
│   ├── App.jsx        # Main App component
│   ├── App.css        # App styles
│   └── main.jsx       # Entry point
├── index.html         # HTML template
├── package.json       # Dependencies
├── vite.config.js     # Vite configuration
└── README.md          # This file
```

## 🔧 Technologies Used

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **CSS3**: Styling with custom properties
- **Google Fonts**: Syne and Outfit fonts

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available for personal use.

## 👨‍💻 Author

**Mahmoud Mohamed**
- Email: mahmoudmohamedabdelgelil@gmail.com
- GitHub: [@mahmoudmohamedabdelgelil125](https://github.com/mahmoudmohamedabdelgelil125)
- LinkedIn: [Mahmoud Mohamed](https://linkedin.com/in/mahmoudmohamedabdelgelil125)

---

Built with ❤️ using React and Vite
