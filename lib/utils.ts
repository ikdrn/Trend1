// 文字列を指定長さで切り詰めたコンサイス表示を返す
export function truncate(str: string, length: number): string {
  return str.length > length ? str.substring(0, length) + '...' : str
}

// Date をローカライズされた日付文字列にフォーマット
export function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

// ホットスコアに基づいてバッジの色を取得
export function getScoreBadgeColor(score: number): string {
  if (score >= 85) return 'bg-red-100 text-red-800'
  if (score >= 70) return 'bg-orange-100 text-orange-800'
  return 'bg-yellow-100 text-yellow-800'
}
