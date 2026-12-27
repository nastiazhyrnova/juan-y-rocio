import { useEffect, useState } from 'react'

const minutesUntil = (target: string) => Math.ceil((Date.parse(target) - Date.now()) / 60_000)

/** Days, hours and minutes left. Disappears once the moment arrives */
export function Countdown({ to }: { to: string }) {
  const [left, setLeft] = useState(() => minutesUntil(to))

  useEffect(() => {
    const timer = setInterval(() => setLeft(minutesUntil(to)), 1000)
    return () => clearInterval(timer)
  }, [to])

  if (left <= 0) return null

  const parts = [
    { value: Math.floor(left / 1440), one: 'día', many: 'días' },
    { value: Math.floor(left / 60) % 24, one: 'hora', many: 'horas' },
    { value: left % 60, one: 'minuto', many: 'minutos' },
  ]

  return (
    <div className="countdown" role="timer" aria-label="Cuenta atrás">
      {parts.map(({ value, one, many }) => (
        <p key={many}>
          <b>{value}</b> {value === 1 ? one : many}
        </p>
      ))}
    </div>
  )
}
