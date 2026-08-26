interface PagePlaceholderProps {
  eyebrow: string
  heading: string
  body: string
}

/**
 * A deliberately obvious "not written yet" block — dashed border, plain
 * language — so nobody (including future-you, six weeks from now)
 * mistakes a placeholder for a finished page and ships it by accident.
 */
export function PagePlaceholder({ eyebrow, heading, body }: PagePlaceholderProps) {
  return (
    <div className="page-placeholder">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{heading}</h1>
      <p>{body}</p>
    </div>
  )
}
