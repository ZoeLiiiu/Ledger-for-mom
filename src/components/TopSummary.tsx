import { formatCurrency } from '../types'

interface Props {
  year: number
  month: number
  income: number
  expense: number
  balance: number
  onPrevMonth: () => void
  onNextMonth: () => void
}

export default function TopSummary({ year, month, income, expense, balance, onPrevMonth, onNextMonth }: Props) {
  const now = new Date()
  const canGoNext = year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1)

  return (
    <div className="bg-indigo-600 text-white px-4 pt-4 pb-5 rounded-b-2xl shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <button onClick={onPrevMonth} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-indigo-500 text-lg">
          ‹
        </button>
        <span className="text-base font-semibold">{year}年{month}月</span>
        <button
          onClick={onNextMonth}
          disabled={!canGoNext}
          className={`w-8 h-8 flex items-center justify-center rounded-full text-lg ${canGoNext ? 'hover:bg-indigo-500' : 'opacity-30'}`}
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <div className="text-xs text-indigo-200 mb-1">收入</div>
          <div className="text-lg font-bold">{formatCurrency(income)}</div>
        </div>
        <div>
          <div className="text-xs text-indigo-200 mb-1">支出</div>
          <div className="text-lg font-bold">{formatCurrency(expense)}</div>
        </div>
        <div>
          <div className="text-xs text-indigo-200 mb-1">累计结余</div>
          <div className={`text-lg font-bold ${balance >= 0 ? '' : 'text-red-300'}`}>
            {formatCurrency(balance)}
          </div>
        </div>
      </div>
    </div>
  )
}
