import Dexie, { type Table } from 'dexie'
import type { Record, Category, RecordType } from '../types'

const PRESET_CATEGORIES: Omit<Category, 'id'>[] = [
  { name: '餐饮', type: 'expense', icon: '🍔', sortOrder: 1, isPreset: true },
  { name: '交通', type: 'expense', icon: '🚗', sortOrder: 2, isPreset: true },
  { name: '购物', type: 'expense', icon: '🛒', sortOrder: 3, isPreset: true },
  { name: '娱乐', type: 'expense', icon: '🎮', sortOrder: 4, isPreset: true },
  { name: '居住', type: 'expense', icon: '🏠', sortOrder: 5, isPreset: true },
  { name: '医疗', type: 'expense', icon: '💊', sortOrder: 6, isPreset: true },
  { name: '教育', type: 'expense', icon: '📚', sortOrder: 7, isPreset: true },
  { name: '其他', type: 'expense', icon: '💸', sortOrder: 8, isPreset: true },
  { name: '工资', type: 'income', icon: '💰', sortOrder: 1, isPreset: true },
  { name: '兼职', type: 'income', icon: '💼', sortOrder: 2, isPreset: true },
  { name: '理财', type: 'income', icon: '📈', sortOrder: 3, isPreset: true },
  { name: '红包', type: 'income', icon: '🧧', sortOrder: 4, isPreset: true },
  { name: '其他', type: 'income', icon: '💵', sortOrder: 5, isPreset: true },
]

function monthPrefix(year: number, month: number): string {
  return `${year}-${String(month).padStart(2, '0')}`
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100
}

export function computeSummary(records: Record[]) {
  let income = 0
  let expense = 0
  for (const r of records) {
    if (r.type === 'income') income += r.amount
    else expense += r.amount
  }
  return { income: round2(income), expense: round2(expense) }
}

export function computeBalance(records: Record[]): number {
  let balance = 0
  for (const r of records) {
    if (r.type === 'income') balance += r.amount
    else balance -= r.amount
  }
  return round2(balance)
}

class BookkeepingDB extends Dexie {
  records!: Table<Record, number>
  categories!: Table<Category, number>

  constructor() {
    super('BookkeepingDB')
    this.version(1).stores({
      records: '++id, type, categoryId, date, createdAt',
      categories: '++id, type, sortOrder',
    })
  }

  async seedCategories() {
    const count = await this.categories.count()
    if (count > 0) return
    await this.categories.bulkAdd(PRESET_CATEGORIES)
  }
}

export const db = new BookkeepingDB()

export async function getCategories(type?: RecordType): Promise<Category[]> {
  if (type) {
    return db.categories.where('type').equals(type).sortBy('sortOrder')
  }
  return db.categories.orderBy('sortOrder').toArray()
}

export async function addCategory(cat: Omit<Category, 'id'>): Promise<number> {
  return db.categories.add(cat)
}

export async function updateCategory(id: number, updates: Partial<Category>): Promise<number> {
  return db.categories.update(id, updates)
}

export async function deleteCategory(id: number): Promise<void> {
  const count = await db.records.where('categoryId').equals(id).count()
  if (count > 0) throw new Error('该分类下有记录，无法删除')
  await db.categories.delete(id)
}

export async function getRecordsByMonth(year: number, month: number): Promise<Record[]> {
  return db.records
    .where('date')
    .startsWith(monthPrefix(year, month))
    .reverse()
    .sortBy('createdAt')
}

export async function addRecord(rec: Omit<Record, 'id' | 'createdAt'>): Promise<number> {
  return db.records.add({ ...rec, createdAt: Date.now() })
}

export async function deleteRecord(id: number): Promise<void> {
  await db.records.delete(id)
}

export async function getCumulativeBalance(): Promise<number> {
  const records = await db.records.toArray()
  return computeBalance(records)
}

export async function getCategoryStatsByMonth(year: number, month: number, type: RecordType) {
  const records = await db.records
    .where('date')
    .startsWith(monthPrefix(year, month))
    .and((r) => r.type === type)
    .toArray()

  const categories = await getCategories(type)
  const amountByCat = new Map<number, number>()
  for (const r of records) {
    amountByCat.set(r.categoryId, (amountByCat.get(r.categoryId) ?? 0) + r.amount)
  }

  return categories
    .filter((cat) => amountByCat.has(cat.id!))
    .map((cat) => ({
      name: cat.name,
      icon: cat.icon,
      amount: round2(amountByCat.get(cat.id!)!),
    }))
}

export async function getRecentMonthsSummary(months: number = 6) {
  const now = new Date()
  const tasks: Promise<{ month: string; income: number; expense: number }>[] = []

  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    tasks.push(
      getRecordsByMonth(d.getFullYear(), d.getMonth() + 1).then((records) => ({
        month: `${d.getMonth() + 1}月`,
        ...computeSummary(records),
      })),
    )
  }

  return Promise.all(tasks)
}
