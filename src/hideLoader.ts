// Fades out the loading screen in the HTML shell once React has mounted.
// The loader shows for at least 1s total so it never flashes by.
export function hideLoader() {
  const w = window as unknown as { __loaderStart?: number; __loaderDone?: boolean }
  const start = w.__loaderStart ?? Date.now()
  const wait = Math.max(0, 1000 - (Date.now() - start))
  window.setTimeout(() => {
    const loader = document.getElementById('loader')
    if (!loader) return
    w.__loaderDone = true
    loader.classList.add('done')
    window.setTimeout(() => loader.remove(), 700)
  }, wait)
}
