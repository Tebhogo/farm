# Host on GitHub and run

## 1. Put the project on GitHub

On your PC, in the project folder:

```bash
cd "c:\Liyanda project\New folder (7)\himmelstor-farm-bootstrap"
git init
git add .
git commit -m "Initial commit"
```

On GitHub.com: **New repository** → name it **`farm`** (so the site runs at `https://YOUR-USERNAME.github.io/farm/`).  
Do **not** add a README (you already have files). Then run:

```bash
git remote add origin https://github.com/YOUR-USERNAME/farm.git
git branch -M main
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

---

## 2. Run locally anytime

```bash
git clone https://github.com/YOUR-USERNAME/farm.git
cd farm
npm install
npm start
```

Opens at http://localhost:3000/farm (or the port shown).

---

## 3. Deploy to GitHub Pages (run online)

One-time: install the deploy dependency:

```bash
npm install
```

Then deploy the built app to GitHub Pages:

```bash
npm run deploy
```

GitHub will build and publish your app. After a minute or two it will be at:

**https://YOUR-USERNAME.github.io/farm/**

(Repo **must** be named `farm` so the `/farm` base path is correct.)

To turn on Pages: repo → **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: **gh-pages** → **Save**.

---

## If you use a different repo name

If the repo is not named `farm` (e.g. `himmelstor-farm`):

1. In **package.json** set: `"homepage": "https://YOUR-USERNAME.github.io/REPO-NAME"`
2. In **src/App.js** set: `<Router basename="/REPO-NAME">`
3. Run `npm run build` then `npm run deploy`

Then the app will run at: **https://YOUR-USERNAME.github.io/REPO-NAME/**
