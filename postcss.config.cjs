// Tailwind 3 via PostCSS (l'integrazione @astrojs/tailwind non supporta Astro 6+).
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
