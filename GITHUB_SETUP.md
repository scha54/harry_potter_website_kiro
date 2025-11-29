# GitHub Setup Guide

## ✅ Prerequisites Checklist

- [x] Git installed locally
- [ ] GitHub account created
- [ ] New repository created on GitHub
- [ ] Terminal restarted (to recognize Git)

## 🚀 Step-by-Step Instructions

### Step 1: Restart Your Terminal/IDE

After installing Git, you need to restart your terminal or IDE (like VS Code) so it recognizes the `git` command.

**Close and reopen:**
- Your command prompt/PowerShell
- Or restart VS Code/your IDE

### Step 2: Verify Git Installation

Open a new terminal and run:
```bash
git --version
```

You should see something like: `git version 2.x.x`

### Step 3: Configure Git (First Time Only)

Set your name and email (these will appear in your commits):
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Step 4: Create a GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon → **"New repository"**
3. Repository settings:
   - **Name**: `harry-potter-character-cards`
   - **Description**: "Interactive Harry Potter character cards with accessibility features"
   - **Public** or **Private**: Your choice
   - **DO NOT** check "Initialize with README" (we already have one)
4. Click **"Create repository"**
5. **Copy the repository URL** (you'll need this in Step 6)

### Step 5: Initialize Git Repository

In your project directory (`C:\Build\Kiro\Harry_Potter_Webpage`), run:

```bash
# Initialize git repository
git init

# Check status (optional - see what files will be added)
git status
```

### Step 6: Add and Commit Files

```bash
# Add all files to staging
git add .

# Create your first commit
git commit -m "Initial commit: Harry Potter Character Cards application

- Interactive character cards with 8 main characters
- Responsive design (mobile, tablet, desktop)
- Full keyboard accessibility and ARIA support
- Smooth animations with reduced-motion support
- Comprehensive test coverage with property-based testing
- Complete documentation and deployment guides"
```

### Step 7: Connect to GitHub and Push

Replace `YOUR_USERNAME` and `REPO_NAME` with your actual GitHub username and repository name:

```bash
# Add GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/johndoe/harry-potter-character-cards.git
git branch -M main
git push -u origin main
```

### Step 8: Authenticate

When you push, GitHub will ask for authentication:

**Option A: Personal Access Token (Recommended)**
1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name: "Harry Potter Project"
4. Select scopes: Check **"repo"** (full control of private repositories)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. When prompted for password, paste the token

**Option B: GitHub CLI**
```bash
# Install GitHub CLI first, then:
gh auth login
```

---

## 📋 Quick Command Reference

### First Time Setup
```bash
git init
git add .
git commit -m "Initial commit: Harry Potter Character Cards"
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

### Future Updates
```bash
git add .
git commit -m "Description of changes"
git push
```

### Check Status
```bash
git status                    # See what's changed
git log --oneline            # See commit history
git remote -v                # See remote repository URL
```

---

## 🌐 Deploy to GitHub Pages (Optional)

After pushing, you can host your site for free:

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **main** branch
4. Click **Save**
5. Wait a few minutes
6. Your site will be live at: `https://YOUR_USERNAME.github.io/REPO_NAME/`

---

## 🔧 Troubleshooting

### "Git is not recognized" (after installation)
**Solution:** Restart your terminal/IDE completely. Close all windows and reopen.

### "Permission denied" or authentication fails
**Solution:** Use a Personal Access Token instead of your password (see Step 8 above)

### "Repository not found"
**Solution:** Check that:
- The repository exists on GitHub
- The URL is correct (check with `git remote -v`)
- You have access to the repository

### "Failed to push some refs"
**Solution:** Pull first, then push:
```bash
git pull origin main --rebase
git push origin main
```

---

## ✅ What Gets Pushed

Your repository will include:

**Included:**
- ✅ All HTML, CSS, JavaScript files
- ✅ Character images (8 images)
- ✅ Test files and documentation
- ✅ README.md and all guides
- ✅ Package.json

**Excluded (by .gitignore):**
- ❌ node_modules/
- ❌ .vscode/
- ❌ System files (.DS_Store, Thumbs.db)
- ❌ Log files

---

## 📊 Repository Statistics

Your repository will contain:
- **~50 files** across multiple directories
- **~8 character images**
- **~15 JavaScript modules**
- **~5 CSS files**
- **~10 test files**
- **~10 documentation files**

---

## 🎉 Success!

Once pushed, your repository will be available at:
```
https://github.com/YOUR_USERNAME/REPO_NAME
```

You can share this link with others, and they can:
- View your code
- Clone the repository
- Contribute (if public)
- View the live site (if deployed to GitHub Pages)

---

## 📞 Need Help?

If you encounter any issues:
1. Check that Git is installed: `git --version`
2. Check that you're in the right directory: `pwd` or `cd`
3. Check Git status: `git status`
4. Check remote URL: `git remote -v`

**Common Commands:**
```bash
# See what's happening
git status

# See commit history
git log --oneline

# See remote repository
git remote -v

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Discard all local changes
git reset --hard HEAD
```

---

**Created:** [Current Date]
**Project:** Harry Potter Character Cards
**Status:** Ready to push to GitHub
