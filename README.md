# Vijayakumar Kuberan – Portfolio

Personal portfolio website of **Vijayakumar Kuberan**, a Software Developer working on AI automation, dynamic websites, and database and API integrations.

Built with **React** and **Vite**.

## Features

- Dark and light mode (remembers your choice)
- Scroll animations: progress bar, typed title, count-up numbers, sections that slide in
- Fully responsive for phones, tablets and desktops
- Contact form that opens your email app, plus copy-to-clipboard buttons
- Downloadable CV

## Run it locally

You need [Node.js](https://nodejs.org) installed.

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

The finished site is created in the `dist` folder.

## Edit the content

All the text (name, skills, experience, education, contact details) is in one file:

```
src/data/content.js
```

Change it there and the website updates automatically.

## Project structure

```
public/        Photo and CV (PDF)
src/
  components/  Page sections (Hero, About, Skills, ...)
  data/        content.js – all website text
  hooks.js     Scroll and animation helpers
  styles.css   All styling, including dark/light themes
```

## Contact

- Email: kubekuberan60@gmail.com
- LinkedIn: [vijayakumar-kuberan](https://linkedin.com/in/vijayakumar-kuberan-62a887301)
