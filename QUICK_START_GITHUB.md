# 🚀 Quick Start: Push to GitHub

## Option 1: Use the Automated Script (Easiest)

### After restarting your terminal:

**Windows Command Prompt or PowerShell:**
```bash
.\push-to-github.bat
```

**Or PowerShell:**
```powershell
.\push-to-github.ps1
```

The script will:
1. ✓ Check if Git is installed
2. ✓ Initialize the repository
3. ✓ Ask for your GitHub repository URL
4. ✓ Add and commit all files
5. ✓ Push to GitHub

---

## Option 2: Manual Commands

### Step 1: Restart Terminal
Close and reopen your terminal/IDE to recognize Git.

### Step 2: Verify Git
```bash
git --version
```

### Step 3: Configure Git (first time only)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 4: Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Click "+" → "New repository"
3. Name it: `harry-potter-character-cards`
4. Don't initialize with README
5. Copy the repository URL

### Step 5: Push to GitHub
```bash
# Initialize
git init

# Add files
git add .

# Commit
git commit -m "Initial commit: Harry Potter Character Cards"

# Add remote (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Set branch to main
git branch -M main

# Push
git push -u origin main
```

---

## 🔑 Authentication

When pushing, use a **Personal Access Token** instead of password:

1. GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Select "repo" scope
4. Copy the token
5. Use it as your password when prompted

---

## 🌐 Deploy to GitHub Pages

After pushing:
1. Go to repository Settings → Pages
2. Select "main" branch
3. Save
4. Site will be live at: `https://YOUR_USERNAME.github.io/REPO_NAME/`

---

## 📋 Files Included

Your repository includes:
- ✅ 8 character cards with images
- ✅ Responsive CSS (5 files)
- ✅ JavaScript modules (6 files)
- ✅ Comprehensive tests
- ✅ Complete documentation
- ✅ README with full guide

---

## ❓ Troubleshooting

**"Git not recognized"**
→ Restart terminal after installing Git

**"Authentication failed"**
→ Use Personal Access Token, not password

**"Repository not found"**
→ Create repository on GitHub first

---

## 📞 Need More Help?

See detailed guides:
- `GITHUB_SETUP.md` - Complete setup guide
- `DEPLOYMENT_READINESS.md` - Deployment checklist

---

**Ready?** Restart your terminal and run:
```bash
.\push-to-github.bat
```
