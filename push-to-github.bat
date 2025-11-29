@echo off
echo ========================================
echo Harry Potter Character Cards
echo GitHub Push Script
echo ========================================
echo.

REM Check if git is available
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed or not in PATH
    echo Please install Git from https://git-scm.com/
    echo Then restart your terminal and run this script again
    pause
    exit /b 1
)

echo Git is installed!
echo.

REM Check if already initialized
if exist .git (
    echo Git repository already initialized.
    echo.
) else (
    echo Initializing Git repository...
    git init
    echo.
)

REM Check if remote exists
git remote -v | findstr origin >nul 2>&1
if %errorlevel% equ 0 (
    echo Remote 'origin' already exists:
    git remote -v
    echo.
    set /p CHANGE_REMOTE="Do you want to change the remote URL? (y/n): "
    if /i "%CHANGE_REMOTE%"=="y" (
        set /p REPO_URL="Enter your GitHub repository URL: "
        git remote set-url origin !REPO_URL!
        echo Remote URL updated!
        echo.
    )
) else (
    echo.
    echo Please enter your GitHub repository URL
    echo Example: https://github.com/username/repo-name.git
    set /p REPO_URL="GitHub Repository URL: "
    
    if "!REPO_URL!"=="" (
        echo ERROR: No URL provided
        pause
        exit /b 1
    )
    
    git remote add origin !REPO_URL!
    echo Remote added successfully!
    echo.
)

REM Check if there are changes to commit
git status --short | findstr . >nul 2>&1
if %errorlevel% equ 0 (
    echo Adding all files...
    git add .
    echo.
    
    echo Creating commit...
    git commit -m "Initial commit: Harry Potter Character Cards application"
    echo.
) else (
    echo No changes to commit.
    echo.
)

REM Ensure we're on main branch
git branch -M main

echo Ready to push to GitHub!
echo.
set /p PUSH="Push to GitHub now? (y/n): "

if /i "%PUSH%"=="y" (
    echo Pushing to GitHub...
    git push -u origin main
    echo.
    if %errorlevel% equ 0 (
        echo ========================================
        echo SUCCESS! Repository pushed to GitHub!
        echo ========================================
        echo.
        echo Your repository is now available on GitHub.
        echo You can view it at the URL you provided.
        echo.
        echo Next steps:
        echo 1. Visit your repository on GitHub
        echo 2. Consider deploying to GitHub Pages
        echo 3. Share your project!
    ) else (
        echo.
        echo Push failed. This might be due to:
        echo 1. Authentication issues - use a Personal Access Token
        echo 2. Repository doesn't exist on GitHub
        echo 3. Network issues
        echo.
        echo See GITHUB_SETUP.md for troubleshooting help.
    )
) else (
    echo.
    echo Push cancelled. You can push later with:
    echo git push -u origin main
)

echo.
pause
