/*  Astérisque orange qui tourne sur lui-même (puces des listes).
    Animation CSS : fluide, légère, indépendante de React.
    - tourne en continu (6 s par tour)
    - accélère quand on survole la ligne parente (.group/star)
    - apparition : il arrive en tournant depuis un angle et en grossissant  */
export default function SpinStar({ className = '', delay = 0, speed = 6 }) {
  return (
    <span
      aria-hidden="true"
      className={`spin-star-wrap inline-flex shrink-0 items-center justify-center text-accent ${className}`}
      style={{ '--spin-dur': `${speed}s`, '--spin-delay': `${delay}s` }}
    >
      <svg viewBox="0 0 24 24" className="spin-star h-full w-full" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
        <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
      </svg>
    </span>
  )
}
