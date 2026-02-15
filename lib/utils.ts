export function truncate(str: string, length: number): string {
  return str.length > length ? str.substring(0, length) + '...' : str
}

export function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function getScoreBadgeColor(score: number): string {
  if (score >= 85) return 'bg-red-100 text-red-800'
  if (score >= 70) return 'bg-orange-100 text-orange-800'
  return 'bg-yellow-100 text-yellow-800'
}
