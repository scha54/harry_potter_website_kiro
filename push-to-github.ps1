# Harry Potter Character Cards - GitHub Push Script
# PowerShell version

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Harry Potter Character Cards" -ForegroundColor Cyan
Write-Host "GitHub Push Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if git is available
try {
    $gitVersion = git --version 2>&1
    Write-Host "✓ Git is installed: $gitVersion" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "✗ ERROR: Git is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Git from https://git-scm.com/" -ForegroundColor Yellow
    Write-Host "Then restart your terminal and run this script again" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Check if already initialized
if (Test-Path .git) {
    Write-Host "✓ Git repository already initialized" -ForegroundColor Green
    Write-Host ""
} else {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✓ Repository initialized" -ForegroundColor Green
    Write-Host ""
}

# Check if remote exists
$remoteExists = git remote -v 2>&1 | Select-String "origin"
if ($remoteExists) {
    Write-Host "Remote 'origin' already exists:" -ForegroundColor Yellow
    git remote -v
    Write-Host ""
    
    $changeRemote = Read-Host "Do you want to change the remote URL? (y/n)"
    if ($changeRemote -eq "y") {
        $repoUrl = Read-Host "Enter your GitHub repository URL"
        git remote set-url origin $repoUrl
        Write-Host "✓ Remote URL updated!" -ForegroundColor Green
        Write-Host ""
    }
} else {
    Write-Host ""
    Write-Host "Please enter your GitHub repository URL" -ForegroundColor Cyan
    Write-Host "Example: https://github.com/username/repo-name.git" -ForegroundColor Gray
    $repoUrl = Read-Host "GitHub Repository URL"
    
    if ([string]::IsNullOrWhiteSpace($repoUrl)) {
        Write-Host "✗ ERROR: No URL provided" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
    
    git remote add origin $repoUrl
    Write-Host "✓ Remote added successfully!" -ForegroundColor Green
    Write-Host ""
}

# Check if there are changes to commit
$status = git status --short
if ($status) {
    Write-Host "Adding all files..." -ForegroundColor Yellow
    git add .
    Write-Host "✓ Files added" -ForegroundColor Green
    Write-Host ""
    
    Write-Host "Creating commit..." -ForegroundColor Yellow
    git commit -m "Initial commit: Harry Potter Character Cards application

- Interactive character cards with 8 main characters
- Responsive design (mobile, tablet, desktop)
- Full keyboard accessibility and ARIA support
- Smooth animations with reduced-motion support
- Comprehensive test coverage with property-based testing
- Complete documentation and deployment guides"
    Write-Host "✓ Commit created" -ForegroundColor Green
    Write-Host ""
} else {
    Write-Host "No changes to commit" -ForegroundColor Yellow
    Write-Host ""
}

# Ensure we're on main branch
Write-Host "Setting branch to 'main'..." -ForegroundColor Yellow
git branch -M main
Write-Host "✓ Branch set to main" -ForegroundColor Green
Write-Host ""

Write-Host "Ready to push to GitHub!" -ForegroundColor Cyan
Write-Host ""
$push = Read-Host "Push to GitHub now? (y/n)"

if ($push -eq "y") {
    Write-Host ""
    Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
    Write-Host ""
    
    git push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "========================================" -ForegroundColor Green
        Write-Host "SUCCESS! Repository pushed to GitHub!" -ForegroundColor Green
        Write-Host "========================================" -ForegroundColor Green
        Write-Host ""
        Write-Host "Your repository is now available on GitHub." -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Cyan
        Write-Host "1. Visit your repository on GitHub" -ForegroundColor White
        Write-Host "2. Consider deploying to GitHub Pages (Settings → Pages)" -ForegroundColor White
        Write-Host "3. Share your project!" -ForegroundColor White
    } else {
        Write-Host ""
        Write-Host "✗ Push failed" -ForegroundColor Red
        Write-Host ""
        Write-Host "This might be due to:" -ForegroundColor Yellow
        Write-Host "1. Authentication issues - use a Personal Access Token" -ForegroundColor White
        Write-Host "2. Repository doesn't exist on GitHub" -ForegroundColor White
        Write-Host "3. Network issues" -ForegroundColor White
        Write-Host ""
        Write-Host "See GITHUB_SETUP.md for troubleshooting help." -ForegroundColor Cyan
    }
} else {
    Write-Host ""
    Write-Host "Push cancelled. You can push later with:" -ForegroundColor Yellow
    Write-Host "git push -u origin main" -ForegroundColor White
}

Write-Host ""
Read-Host "Press Enter to exit"
