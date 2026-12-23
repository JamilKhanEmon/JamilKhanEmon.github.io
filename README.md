# Md. Jamil Khan — Portfolio (`jamilkhanemon.github.io`)

Clean, fast editorial portfolio for **Md. Jamil Khan (AI Engineer & Data Scientist)**.

## Easy Ways to Update Your Downloadable CV (`jamil_khan.pdf`)

Everyone clicking **Download CV** or **View CV** on the site downloads `/jamil_khan.pdf`. You can update it anytime in **2 easy ways**:

### Option 1: Upload Any PDF Directly on GitHub (No Code Needed — 10 Seconds)
1. Download your updated PDF from Overleaf and name it **`jamil_khan.pdf`**.
2. Open `https://github.com/JamilKhanEmon/JamilKhanEmon.github.io/tree/main/public` in your browser.
3. Click **Add file → Upload files**, drop **`jamil_khan.pdf`**, and click **Commit changes**.
4. GitHub Actions will automatically publish your exact uploaded PDF live within ~1 minute.

### Option 2: 1-Command Update from Mac Terminal
```bash
chmod +x update-cv.sh
./update-cv.sh ~/Downloads/your-new-cv.pdf
```

*(Alternatively, editing `resume/resume.tex` directly and pushing to `main` automatically compiles the LaTeX into `jamil_khan.pdf` via GitHub Actions.)*

## Editing Portfolio Content
All text, jobs, publications, book details, projects, skills, and education live in one single file:
- `src/data/portfolioData.js`
