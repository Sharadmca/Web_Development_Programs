# Program 3 – Git Version Control

This folder contains the HTML and CSS project files to practise Git. You can also copy the files from Program 1 or Program 2 into this folder before starting.

## Commands (run in this folder)

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git switch -c development
```

Make a small change in `index.html` or `style.css`, then:

```bash
git add .
git commit -m "Update page design"
git switch main
git merge development
```

Create an empty repository on GitHub (do not initialize it with a README), then replace the URL below with your own repository URL:

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

If Git asks for your identity first, configure it:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Note: GitHub authentication may require a browser sign-in or personal access token. Never share your token or password.
