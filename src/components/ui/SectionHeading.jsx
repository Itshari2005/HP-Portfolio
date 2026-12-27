
export default function SectionHeading({
  number,
  label,
  title,
  description,
  centered = false,
}) {
  return (
    <div
      className={`mb-12 ${
        centered ? 'text-center' : 'text-left'
      }`}
    >
      <div
        className={`
          mb-4 flex items-center gap-3
          ${centered ? 'justify-center' : ''}
        `}
      >
        <span className="h-px w-8 bg-primary" />

        <span className="
          font-mono text-xs font-medium
          uppercase tracking-widest text-primary
        ">
          {number} / {label}
        </span>
      </div>

      <h2 className="
        font-display text-4xl font-bold
        tracking-tight sm:text-5xl
      ">
        {title}
        <span className="text-primary">.</span>
      </h2>

      {description && (
        <p
          className={`
            mt-4 max-w-2xl text-base
            leading-relaxed text-muted
            ${centered ? 'mx-auto' : ''}
          `}
        >
          {description}
        </p>
      )}
    </div>
  )
}
