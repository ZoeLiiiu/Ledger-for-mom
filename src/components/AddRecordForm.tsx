import { useState } from 'react'
import type { RecordType, Category } from '../types'
import TypeToggle from './TypeToggle'

interface Props {
  categories: Category[]
  onAdd: (rec: { type: RecordType; amount: number; categoryId: number; date: string; note: string }) => void
  defaultDate: string
}

export default function AddRecordForm({ categories, onAdd, defaultDate }: Props) {
  const [type, setType] = useState<RecordType>('expense')
  const [amount, setAmount] = useState('')
  const [categoryId, setCategoryId] = useState<number | null>(null)
  const [date, setDate] = useState(defaultDate)
  const [note, setNote] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  const todayStr = new Date().toISOString().slice(0, 10)

  const filteredCats = categories.filter((c) => c.type === type)

  const reset = () => {
    setAmount('')
    setCategoryId(null)
    setNote('')
    setShowForm(false)
  }

  const handleSubmit = () => {
    const num = parseFloat(amount)
    if (!num || num <= 0) return
    if (categoryId === null) return
    if (date > todayStr) {
      setError('不能对未来的日期记账')
      return
    }
    setError('')
    onAdd({ type, amount: Math.round(num * 100) / 100, categoryId, date, note: note.trim() })
    reset()
  }

  if (!showForm) {
    return (
      <div className="px-4 py-3">
        <button
          onClick={() => setShowForm(true)}
          className="w-full py-3 border-2 border-dashed border-indigo-300 rounded-xl text-indigo-500 font-medium text-sm hover:bg-indigo-50 transition-colors"
        >
          + 记一笔
        </button>
      </div>
    )
  }

  return (
    <div className="px-4 py-3 bg-white border-b border-gray-100">
      <div className="mb-3">
        <TypeToggle value={type} onChange={(t) => { setType(t); setCategoryId(null) }} />
      </div>

      <div className="mb-3">
        <input
          type="number"
          inputMode="decimal"
          placeholder="金额"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full text-2xl font-bold text-center py-2 bg-gray-50 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
          autoFocus
        />
      </div>

      <div className="mb-3">
        <div className="grid grid-cols-4 gap-2">
          {filteredCats.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryId(cat.id!)}
              className={`flex flex-col items-center py-2 rounded-lg text-xs transition-colors ${
                categoryId === cat.id
                  ? 'bg-indigo-100 ring-2 ring-indigo-400'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <span className="text-xl mb-0.5">{cat.icon}</span>
              <span className="text-gray-700">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="mb-2 text-center text-red-500 text-xs">{error}</div>
      )}

      <div className="flex gap-2 mb-3">
        <input
          type="date"
          value={date}
          max={todayStr}
          onChange={(e) => { setDate(e.target.value); setError('') }}
          className="flex-1 px-3 py-2 bg-gray-50 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="text"
          placeholder="备注（可选）"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="flex-[2] px-3 py-2 bg-gray-50 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={reset}
          className="flex-1 py-2 text-sm text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200"
        >
          取消
        </button>
        <button
          onClick={handleSubmit}
          disabled={!amount || parseFloat(amount) <= 0 || categoryId === null}
          className="flex-1 py-2 text-sm text-white bg-indigo-600 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          保存
        </button>
      </div>
    </div>
  )
}
