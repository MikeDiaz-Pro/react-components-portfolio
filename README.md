# 🎨 React Components Portfolio

This project is a **catalog of reusable React components**, documented and tested in isolation with **Storybook** and styled with **TailwindCSS**.  
The goal is to build a professional UI library as part of my developer portfolio.

---

## 🚀 Tech Stack
- [React](https://react.dev/) – Library for building user interfaces.
- [Storybook](https://storybook.js.org/) – Environment for documenting and testing components.
- [TailwindCSS](https://tailwindcss.com/) – Utility-first CSS framework for styling.
- [ESLint](https://eslint.org/) – Code quality and linting rules.

---

## ⚙️ Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/react-components-portfolio.git
   cd react-components-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React app:
   ```bash
   npm start
   ```
   Runs on [http://localhost:3000](http://localhost:3000)

4. Start Storybook:
   ```bash
   npm run storybook
   ```
   Runs on [http://localhost:6006](http://localhost:6006)

---

## 📂 Project Structure

```
src/
 ├── components/
 │   └── Button/
 │        ├── Button.jsx
 │        ├── Button.stories.jsx
 │        ├── README.md
 │        └── index.js
 ├── index.css   # Tailwind base
 └── App.js
.storybook/
 ├── main.js
 ├── preview.js  # imports global styles
tailwind.config.js
postcss.config.js
```

---

## 🧩 How to create a new component

1. Create a folder under `src/components/<Name>/`.
2. Implement the component (`<Name>.jsx`).
3. Add its **stories** in `<Name>.stories.jsx`.
4. Document its usage in a `README.md`.
5. Open a PR on GitHub to keep track of changes.

Basic example (Button):

```jsx
<Button label="Click Me" variant="primary" onClick={() => alert("Hello!")} />
```

---

## ✅ Portfolio Deliverables

- GitHub repo with daily commits and PRs.
- Storybook as an **interactive UI catalog**.
- Clear documentation per component.
- TailwindCSS for consistent styling.

---

## 📜 License

This project is maintained for educational and personal portfolio purposes.  
You may use it as reference, but it is not published as an NPM library.
