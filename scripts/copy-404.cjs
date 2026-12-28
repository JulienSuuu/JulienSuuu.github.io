const fs = require('fs')

// GitHub Pages ne fait pas de fallback SPA : on sert index.html pour les routes inconnues.
fs.copyFileSync('dist/index.html', 'dist/404.html')
console.log('dist/404.html généré (fallback SPA pour GitHub Pages)')
