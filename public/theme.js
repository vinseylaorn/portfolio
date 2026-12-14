try {
  const theme = localStorage.getItem('portfolio-theme')
  if (theme === 'dark' || theme === 'light') {
    document.documentElement.dataset.theme = theme
  }
} catch {
  // CSS follows the system theme when storage is unavailable.
}
