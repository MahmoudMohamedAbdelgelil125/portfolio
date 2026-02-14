# 🚀 Quick Start Guide

## Step 1: Install Node.js
Download and install Node.js from: https://nodejs.org/
(Choose the LTS version - Long Term Support)

## Step 2: Extract the Project
Extract the portfolio-project folder to your desired location

## Step 3: Open Terminal/Command Prompt
- **Windows**: Press Win + R, type `cmd`, press Enter
- **Mac**: Press Cmd + Space, type `terminal`, press Enter
- **Linux**: Press Ctrl + Alt + T

## Step 4: Navigate to Project
```bash
cd path/to/portfolio-project
```

Example:
- Windows: `cd C:\Users\YourName\Downloads\portfolio-project`
- Mac/Linux: `cd ~/Downloads/portfolio-project`

## Step 5: Install Dependencies
```bash
npm install
```
(This may take 1-2 minutes)

## Step 6: Start Development Server
```bash
npm run dev
```

## Step 7: View Your Portfolio
Open your browser and go to: http://localhost:5173

## 🎨 Customize Your Portfolio

Edit `src/data/portfolioData.js` to update:
- Your name, email, phone
- GitHub and LinkedIn URLs
- Projects
- Skills
- Experience

## 📤 Deploy Your Portfolio

### Option 1: GitHub Pages (Recommended)

1. Create a GitHub account at https://github.com
2. Create a new repository named: `yourusername.github.io`
3. Install GitHub Pages package:
   ```bash
   npm run deploy
   ```

### Option 2: Vercel (Easiest)

1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "New Project"
4. Import your portfolio repository
5. Click "Deploy"

### Option 3: Netlify

1. Go to https://www.netlify.com
2. Sign up
3. Drag and drop your `dist` folder after running `npm run build`

## ❓ Troubleshooting

### "npm: command not found"
→ Node.js is not installed. Go to Step 1.

### Port already in use
→ Close other applications or use: `npm run dev -- --port 3000`

### Changes not showing
→ Save your files and refresh the browser (Ctrl+F5)

## 📧 Need Help?
Contact: mahmoudmohamedabdelgelil@gmail.com
