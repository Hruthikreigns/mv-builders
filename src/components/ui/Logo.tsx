import { useId } from 'react'

/** The MV mark, redrawn as vectors from the business card. */
export function Mark({ className = '' }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 220 200" className={className} aria-hidden fill="none">
      <defs>
        <linearGradient id={`${id}g`} x1="20" y1="80" x2="200" y2="190" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3DFAE" /><stop offset=".35" stopColor="#D6AD60" /><stop offset=".6" stopColor="#B98A3F" /><stop offset="1" stopColor="#E7C983" />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="70" y1="0" x2="160" y2="130" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" /><stop offset="1" stopColor="#A7ADB7" />
        </linearGradient>
      </defs>
      <g data-part="towers" fill={`url(#${id}s)`}>
        <path d="M66 50 84 43v62l-18-16z" />
        <path d="M90 22 124 2v98l-12 14V28l-10 6v78l-12-10z" />
        <path d="M130 6l7 5v82l-7 6zM142 22l6 5v58l-6 6zM153 38l6 5v36l-6 6zM164 54l5 5v14l-5 5z" />
      </g>
      <g data-part="mv" fill={`url(#${id}g)`}>
        <path d="M22 84h16l45 44 45-44v36l-45 42-43-42v66H22z" />
        <path d="M133 100l16 34 40-58h21l-46 74-12-10h-9l-10-16z" />
      </g>
      <g data-part="house">
        <path d="M46 188l64-52 24 19v-10h13v21l27 22h-20l-44-36-44 36z" fill="#fff" />
        <path d="M100 166h9v9h-9zM112 166h9v9h-9zM100 178h9v9h-9zM112 178h9v9h-9z" fill="#fff" />
        <path d="M4 194h212l-24 4H28z" fill={`url(#${id}g)`} />
      </g>
    </svg>
  )
}

export default function Logo({ className = 'h-11' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Mark className="h-full w-auto" />
      <span className="display text-[1.05rem] font-bold leading-none tracking-tight"><span className="text-gold">MV</span> BUILDERS</span>
    </span>
  )
}
