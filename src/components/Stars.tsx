// Five stars, filled up to `rating`. Drawn as an SVG so no icon package is needed.
export default function Stars({ rating, size = 18, single = false }: { rating: number; size?: number; single?: boolean }) {
  return (
    <span className="stars" role={single ? undefined : "img"} aria-label={single ? undefined : `${rating} out of 5 stars`} aria-hidden={single ? true : undefined}>
      {Array.from({ length: single ? 1 : 5 }, (_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          className={i < rating ? "on" : "off"}
          aria-hidden="true"
        >
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" />
        </svg>
      ))}
    </span>
  )
}
