/**
 * Opens a mailto: URL via a transient anchor click.
 * Works more reliably on mobile than assigning window.location.href alone.
 */
export function openMailto(mailtoHref: string): boolean {
  if (!mailtoHref.startsWith('mailto:')) {
    return false
  }

  try {
    const anchor = document.createElement('a')
    anchor.href = mailtoHref
    anchor.rel = 'noopener noreferrer'
    anchor.style.display = 'none'
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
    return true
  } catch {
    return false
  }
}
