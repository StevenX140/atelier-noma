export function SkipLink() {
  return (
    <a
      href="#main"
      onClick={(event) => {
        event.preventDefault()
        document.getElementById('main')?.focus()
      }}
      className="fixed top-3 left-3 z-60 -translate-y-24 bg-charcoal px-5 py-3 text-paper focus:translate-y-0"
    >
      Skip to content
    </a>
  )
}
