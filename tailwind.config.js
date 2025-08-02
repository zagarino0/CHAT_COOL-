/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",         // le fichier principal
    "./src/**/*.{js,jsx,ts,tsx}",    // tous les fichiers dans src (si tu utilises un dossier src)
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
