# GitHub Repository Setup

The project is ready to push. Create the repo and push with these steps:

## Option 1: GitHub CLI (recommended)

1. Authenticate (if not already):
   ```bash
   gh auth login
   ```

2. Create the repo and push:
   ```bash
   cd "c:\Users\mdavage\OneDrive - BMC Software, Inc\Code\python\RPi"
   gh repo create pi-home-dashboard --public --source=. --remote=origin --push --description "Lightweight dashboard for Raspberry Pi Touch Display 2"
   ```

## Option 2: Manual creation

1. Go to [github.com/new](https://github.com/new)
2. Create a new repository named `pi-home-dashboard` (or any name)
3. Do **not** initialize with README (we already have one)
4. Run:
   ```bash
   cd "c:\Users\mdavage\OneDrive - BMC Software, Inc\Code\python\RPi"
   git remote add origin https://github.com/YOUR_USERNAME/pi-home-dashboard.git
   git branch -M main
   git push -u origin main
   ```

Replace `YOUR_USERNAME` with your GitHub username.
