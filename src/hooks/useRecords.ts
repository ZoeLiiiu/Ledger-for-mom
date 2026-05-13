import { useState, useEffect, useCallback, useMemo } from 'react'
import type { Record, Category, RecordType } from '../types'
import {
  getRecordsByMonth,
  getCategories,
  addRecord,
  deleteRecord,
  getCumulativeBalance,
  computeSummary,
} from '../db'

export function useMonthlyData(year: number, month: number) {
  const [records, setRecords] = useState<Record[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [balance, setBalance] = useState(0)
  const [loading, setLoading] = useState(true)

  const summary = useMemo(() => computeSummary(records), [records])

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id!, c])),
    [categories],
  )

  const loadMonth = useCallback(async () => {
    setLoading(true)
    const [recs, cats] = await Promise.all([
      getRecordsByMonth(year, month),
      getCategories(),
    ])
    setRecords(recs)
    setCategories(cats)
    setLoading(false)
  }, [year, month])

  const loadBalance = useCallback(async () => {
    const bal = await getCumulativeBalance()
    setBalance(bal)
  }, [])

  useEffect(() => {
    loadMonth()
  }, [loadMonth])

  useEffect(() => {
    loadBalance()
  }, [loadBalance])

  const handleAdd = async (rec: Omit<Record, 'id' | 'createdAt'>) => {
    await addRecord(rec)
    await Promise.all([loadMonth(), loadBalance()])
  }

  const handleDelete = async (id: number) => {
    await deleteRecord(id)
    await Promise.all([loadMonth(), loadBalance()])
  }

  return { records, categories, categoryMap, summary, balance, loading, handleAdd, handleDelete, reload: loadMonth }
}

export function useCategories(type?: RecordType) {
  const [categories, setCategories] = useState<Category[]>([])

  const load = useCallback(async () => {
    const cats = await getCategories(type)
    setCategories(cats)
  }, [type])

  useEffect(() => {
    load()
  }, [load])

  return { categories, reload: load }
}
