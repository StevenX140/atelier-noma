/** The only place the brand name is set in capitals. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-serif leading-none tracking-[0.06em] whitespace-nowrap ${className}`}>
      ATELIER NOMA
    </span>
  )
}
