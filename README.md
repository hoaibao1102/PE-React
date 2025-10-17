# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

DATA - PE
[
{
"name": "Kante",
"dateofbirth": "01/01/2002",
"gender": true,
"class": "NJS1234",
"image": "https://znews-photo.zingcdn.me/w660/Uploaded/mfnuy/2022_09_12/1.jpg",
"feedback": "good",
"id": "1"
},
{
"name": "Messi",
"dateofbirth": "21/11/2002",
"gender": true,
"class": "NJS1234",
"image": "https://img.cand.com.vn/resize/800x800/NewFiles/Images/2021/08/07/Messi-1628305781807.jpg",
"feedback": "good",
"id": "2"
},
{
"name": "Kaka",
"dateofbirth": "23/01/2002",
"gender": true,
"class": "NJS1234",
"image": "https://cdn.tgdd.vn/Files/2023/05/2...aoppotrentoancau-270523-073819-800-resize.jpg",
"feedback": "good",
"id": "3"
},
{
"name": "Neymar",
"dateofbirth": "24/01/2002",
"gender": false,
"class": "NJS1234",
"image": "https://media.vov.vn/sites/default/files/styles/large/public/2022-10/neymar.jpg",
"feedback": "good",
"id": "4"
},
{
"name": "Harry Kane",
"dateofbirth": "25/01/2002",
"gender": true,
"class": "NJS1234",
"image": "https://images2.minutemediacdn.com/...en_international_web/01gay2hgyt23agvt16mk.jpg",
"feedback": "good",
"id": "5"
},
{
"name": "Erling Haaland",
"dateofbirth": "26/01/2002",
"gender": false,
"class": "NJS12345",
"image": "https://cdn.theathletic.com/app/upl...ESTER-CITY-scaled-e1662531544452-1024x683.jpg",
"feedback": "good",
"id": "6"
},
{
"name": "Casemiro",
"dateofbirth": "27/09/2002",
"gender": true,
"class": "NJS1235",
"image": "https://encrypted-tbn0.gstatic.com/...K7i_giF_Mclzw7IwmgUP-nwDrBHxXWTkQauc&usqp=CAU",
"feedback": "good",
"id": "7"
},
{
"name": "Xuka",
"dateofbirth": "12/07/2002",
"gender": true,
"class": "NJS1235",
"image": "https://encrypted-tbn0.gstatic.com/...K7i_giF_Mclzw7IwmgUP-nwDrBHxXWTkQauc&usqp=CAU",
"feedback": "good",
"id": "8"
},
{
"name": "Dekhi",
"dateofbirth": "14/10/2002",
"gender": true,
"class": "NJS1235",
"image": "https://media.gq.com/photos/6303afa3a4a1f5315ac58561/master/pass/mane.jpg",
"feedback": "good",
"id": "9"
}
]
