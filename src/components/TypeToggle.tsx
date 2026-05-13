import type { RecordType } from '../types'
import { RECORD_TYPES } from '../types'

const LABELS: Record<RecordType, string> = { expense: '支出', income: '收入' }
const COLORS: Record<RecordType, string> = {
  expense: 'bg-red-500 text-white shadow',
  income: 'bg-green-500 text-white shadow',
}

interface Props {
  value: RecordType
  onChange: (type: RecordType) => void
  /** If true, use a subtler style (for chart/category tabs) */
  variant?: 'default' | 'subtle'
}

export default function TypeToggle({ value, onChange, variant = 'default' }: Props) {
  const isDefault = variant === 'default'

  return (
    <div className={`flex rounded-lg p-0.5 ${isDefault ? 'bg-gray-100' : 'bg-gray-100'}`}>
      {RECORD_TYPES.map((t) => {
        const active = value === t
        return (
          <button
            key={t}
            onClick={() => onChange(t)}
            className={`flex-1 py-2 text-sm rounded-md font-medium transition-colors ${
              active
                ? isDefault
                  ? COLORS[t]
                  : 'bg-white shadow text-gray-800'
                : 'text-gray-500'
            } ${!isDefault ? 'py-1.5 text-xs' : ''}`}
          >
            {LABELS[t]}
            {!isDefault ? '分类' : ''}
          </button>
        )
      })}
    </div>
  )
}
