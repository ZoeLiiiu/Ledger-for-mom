import { useState, useCallback } from 'react'
import { useMonthlyData } from '../hooks/useRecords'
import TopSummary from '../components/TopSummary'
import AddRecordForm from '../components/AddRecordForm'
import RecordList from '../components/RecordList'
import LoadingSpinner from '../components/LoadingSpinner'

export default function RecordPage() {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth() + 1)

  const { records, categories, categoryMap, summary, balance, loading, handleAdd, handleDelete } = useMonthlyData(year, month)

  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`

  const goPrevMonth = useCallback(() => {
    if (month === 1) {
      setYear((y) => y - 1)
      setMonth(12)
    } else {
      setMonth((m) => m - 1)
    }
  }, [month])

  const goNextMonth = useCallback(() => {
    if (month === 12) {
      setYear((y) => y + 1)
      setMonth(1)
    } else {
      setMonth((m) => m + 1)
    }
  }, [month])

  if (loading) return <LoadingSpinner />

  return (
    <div>
      <TopSummary
        year={year}
        month={month}
        income={summary.income}
        expense={summary.expense}
        balance={balance}
        onPrevMonth={goPrevMonth}
        onNextMonth={goNextMonth}
      />
      <AddRecordForm categories={categories} onAdd={handleAdd} defaultDate={today} />
      <RecordList records={records} categoryMap={categoryMap} onDelete={handleDelete} />
      <div className="h-4" />
    </div>
  )
}
