import React from 'react'

function CalendarIcon(props) {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  )
}

function MapPinIcon(props) {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  )
}

export default function WorkshopCard({
  title,
  description,
  dateLabel,
  dateTime,
  location,
  duration,
  level,
  price,
  imageUrl,
  badge,
  href,
  onBook,
}) {
  const Wrapper = href ? 'a' : 'article'
  const wrapperProps = href ? { href } : {}

  return (
    <Wrapper
      {...wrapperProps}
      className={[
        'group relative block w-full overflow-hidden rounded-[22px] border border-black/10 bg-[#F6F1EC]',
        'shadow-[0_10px_28px_rgba(0,0,0,0.08)] transition',
        'hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4B7A] focus-visible:ring-offset-2',
      ].join(' ')}
      aria-label={href ? `${title} details` : undefined}
    >
      <article className="flex h-full flex-col">
        <header className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E7D5C8]">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt=""
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                loading="lazy"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#E7D5C8] to-[#F6F1EC]" />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>

          <div className="absolute left-4 top-4 flex items-center gap-2">
            <p className="rounded-md bg-white/85 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1E3A5F] backdrop-blur">
              {level ?? 'All Levels'}
            </p>
            {badge ? (
              <p className="rounded-md bg-[#1E4B7A] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                {badge}
              </p>
            ) : null}
          </div>

          {price ? (
            <div className="absolute bottom-4 left-4">
              <p className="rounded-md bg-white/85 px-3 py-2 text-sm font-extrabold text-[#0F2440] backdrop-blur">
                {price}
              </p>
            </div>
          ) : null}
        </header>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg font-extrabold leading-snug tracking-tight text-[#0F2440] sm:text-xl">
              {title}
            </h3>
            <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/10 bg-white text-xs font-bold text-[#0F2440] transition group-hover:bg-[#1E4B7A] group-hover:text-white">
              ↗
            </span>
          </div>

          {description ? (
            <p className="line-clamp-2 text-sm leading-relaxed text-black/70">
              {description}
            </p>
          ) : null}

          <dl className="mt-1 grid grid-cols-1 gap-2 text-sm">
            <div className="flex items-center gap-3 rounded-xl bg-white/70 px-3 py-2">
              <CalendarIcon className="h-4 w-4 text-[#1E4B7A]" />
              <div className="min-w-0">
                <dt className="sr-only">Date</dt>
                <dd className="truncate font-semibold text-[#0F2440]">
                  {dateTime ? (
                    <time dateTime={dateTime}>{dateLabel ?? dateTime}</time>
                  ) : (
                    dateLabel ?? 'TBA'
                  )}
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-white/70 px-3 py-2">
              <MapPinIcon className="h-4 w-4 text-[#1E4B7A]" />
              <div className="min-w-0">
                <dt className="sr-only">Location</dt>
                <dd className="truncate font-semibold text-[#0F2440]">
                  <address className="not-italic">{location ?? 'Online / TBD'}</address>
                </dd>
              </div>
            </div>
          </dl>

          <footer className="mt-auto pt-2">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onBook?.()
              }}
              className={[
                'w-full rounded-xl bg-[#1E4B7A] px-5 py-4 text-base font-extrabold tracking-wide text-white',
                'shadow-[0_10px_20px_rgba(30,75,122,0.22)] transition',
                'hover:bg-[#0F2440] active:translate-y-px',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4B7A] focus-visible:ring-offset-2',
              ].join(' ')}
              aria-label={`Book now for ${title}`}
            >
              Book Now
            </button>

            <p className="mt-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-black/45">
              {duration ?? 'Flexible'} • Limited seats
            </p>
          </footer>
        </div>
      </article>
    </Wrapper>
  )
}