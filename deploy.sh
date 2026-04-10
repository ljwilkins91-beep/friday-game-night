#!/bin/bash
# Friday Game Night — one-click GitHub + Railway deploy
# Just run: bash deploy.sh

set -e
echo ""
echo "🎮 Friday Game Night — Deploy Script"
echo "====================================="
echo ""

# Step 1: Init git repo
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repo..."
    git init
    echo ""
fi

# Step 2: Add and commit
echo "📝 Adding files and committing..."
git add package.json server.js public/index.html .gitignore
git commit -m "Friday Game Night — 13 multiplayer mini-games" 2>/dev/null || echo "(Already committed, skipping)"
echo ""

# Step 3: Create GitHub repo
if command -v gh &> /dev/null; then
    echo "🐙 Creating GitHub repo via gh CLI..."
    gh repo create friday-game-night --public --source=. --remote=origin --push
    echo ""
    echo "✅ Pushed to GitHub!"
else
    echo "⚠️  GitHub CLI (gh) not found. Let's use plain git instead."
    echo ""
    echo "👉 Do this ONE thing first:"
    echo ""
    echo "   1. Open: https://github.com/new"
    echo "   2. Name it: friday-game-night"
    echo "   3. Keep it Public, DON'T add README"
    echo "   4. Click 'Create repository'"
    echo ""
    read -p "Press Enter once you've created the repo..."
    echo ""

    # Get their GitHub username
    read -p "What's your GitHub username? " GH_USER
    echo ""

    echo "🔗 Connecting to GitHub..."
    git remote remove origin 2>/dev/null || true
    git remote add origin "https://github.com/${GH_USER}/friday-game-night.git"
    git branch -M main
    git push -u origin main
    echo ""
    echo "✅ Pushed to GitHub!"
fi

REPO_URL=$(git remote get-url origin 2>/dev/null | sed 's/\.git$//')
echo ""
echo "====================================="
echo "🎉 Your code is live on GitHub!"
echo "📍 ${REPO_URL}"
echo ""
echo "👉 NEXT STEP — Deploy on Railway:"
echo "   1. Go to: https://railway.app/new"
echo "   2. Click 'Deploy from GitHub Repo'"
echo "   3. Select 'friday-game-night'"
echo "   4. Wait for it to build (~1 min)"
echo "   5. Go to Settings → Networking → Generate Domain"
echo "   6. Share that URL with your team!"
echo "====================================="
echo ""
