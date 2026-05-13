export type RecordType = 'income' | 'expense'

export const RECORD_TYPES: RecordType[] = ['expense', 'income']

export function formatCurrency(n: number): string {
  return `¥${n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export interface Record {
  id?: number
  type: RecordType
  amount: number
  categoryId: number
  date: string // YYYY-MM-DD
  note: string
  createdAt: number
}

export interface Category {
  id?: number
  name: string
  type: RecordType
  icon: string
  sortOrder: number
  isPreset?: boolean
}
