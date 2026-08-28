# DevOps Lab 1 — Foundations & Continuous Integration

Sample Express.js application demonstrating:

**GitHub → Jenkins → Checkout → Build → Test → Deploy**

## Requirements

- Ubuntu 24.04 LTS
- Git
- Node.js + npm
- Visual Studio Code
- Jenkins
- GitHub

## Run Locally

```bash
npm install
npm test
npm start
```

Open `http://localhost:3000` or `http://localhost:3000/health`.

## Jenkins Pipeline

The `Jenkinsfile` contains:

1. Checkout
2. Build
3. Test
4. Deploy

## Git Workflow

```bash
git init
git add .
git commit -m "feat: initialize Express sample application"
git branch -M main
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
git push -u origin main

git add Jenkinsfile
git commit -m "ci: add Jenkins declarative pipeline"
git push

git add README.md docs/
git commit -m "docs: add DevOps lab evidence and observations"
git push
```

## Evidence

Capture screenshots of:

- GitHub repository
- Tool versions
- `git log --oneline`
- Jenkins configuration
- Jenkinsfile
- Successful pipeline
- Console output
- Deployment artifact

## Git Version Control Experiment

This repository demonstrates Git-based version control using commits,
feature branches, merging, and GitHub integration.
