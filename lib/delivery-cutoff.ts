// Los pedidos con envío que llegan hasta las 15:00 h salen en el día (se reparte
// hasta las 17:00 h). Pasado ese horario, se envían al siguiente día de atención.
const CUTOFF_MINUTES = 15 * 60

export type DeferredDispatchDay = 'mañana' | 'el lunes'

const storeClock = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: 'America/Argentina/Buenos_Aires',
})

/** Devuelve cuándo sale un envío pedido en `date`, o null si todavía sale en el día. */
export function deferredDispatchDay(date: Date = new Date()): DeferredDispatchDay | null {
  const parts = storeClock.formatToParts(date)
  const value = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? ''
  const weekday = value('weekday')
  // El local atiende de lunes a sábado.
  if (weekday === 'Sun') return 'el lunes'
  if (Number(value('hour')) * 60 + Number(value('minute')) <= CUTOFF_MINUTES) return null
  return weekday === 'Sat' ? 'el lunes' : 'mañana'
}
