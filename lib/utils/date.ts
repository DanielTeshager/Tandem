import { differenceInWeeks, differenceInDays, format, parseISO, subDays, startOfDay, endOfDay } from 'date-fns'

export function calculateAgeInWeeks(birthDate: Date): number {
  return differenceInWeeks(new Date(), birthDate)
}

export function calculateAgeInDays(birthDate: Date): number {
  return differenceInDays(new Date(), birthDate)
}

export function formatDateTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'MMM d, yyyy h:mm a')
}

export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'MMM d, yyyy')
}

export function formatTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'h:mm a')
}

export function getDateRange(days: number = 7) {
  const end = endOfDay(new Date())
  const start = startOfDay(subDays(end, days - 1))
  return { start, end }
}

export function getLast24Hours() {
  const end = new Date()
  const start = subDays(end, 1)
  return { start, end }
}
