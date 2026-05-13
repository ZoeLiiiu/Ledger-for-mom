import { useMemo } from 'react'
import type { Record, Category } from '../types'
import { formatCurrency } from '../types'

interface Props {
  records: Record[]
  categoryMap: Map<number, Category>
  onDelete: (id: number) => void
}

function groupByDate(records: Record[]) {
  const groups: { date: string; items: Record[] }[] = []
  for (const r of records) {
    const last = groups[groups.length - 1]
    if (last && last.date === r.date) {
      last.items.push(r)
    } else {
      groups.push({ date: r.date, items: [r] })
    }
  }
  return groups
}

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split('-')
  const weekDay = ['日', '一', '二', '三', '四', '五', '六'][new Date(dateStr).getDay()]
  return `${Number(m)}月${Number(d)}日 周${weekDay}`
}

export default function RecordList({ records, categoryMap, onDelete }: Props) {
  const groups = useMemo(() => groupByDate(records), [records])

  if (records.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400 text-sm">
        暂无记录，点击上方按钮记一笔吧
      </div>
    )
  }

  return (
    <div className="px-4">
      {groups.map((group) => (
        <div key={group.date} className="mb-4">
          <div className="text-xs text-gray-500 mb-2 ml-1">{formatDate(group.date)}</div>
          <div className="bg-white rounded-xl overflow-hidden shadow-sm">
            {group.items.map((rec, idx) => {
              const cat = categoryMap.get(rec.categoryId)
              const isLast = idx === group.items.length - 1
              return (
                <div key={rec.id} className="group relative overflow-hidden">
                  <div
                    className={`flex items-center px-4 py-3 ${!isLast ? 'border-b border-gray-50' : ''}`}
                  >
                    <span className="text-2xl mr-3">{cat?.icon ?? '❓'}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-800">{cat?.name ?? '未知'}</div>
                      {rec.note ? (
                        <div className="text-xs text-gray-400 truncate">{rec.note}</div>
                      ) : null}
                    </div>
                    <div className={`text-sm font-semibold ${rec.type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
                      {rec.type === 'income' ? '+' : '-'}{formatCurrency(rec.amount)}
                    </div>
                  </div>
                  <button
                    onClick={() => rec.id && onDelete(rec.id)}
                    className="absolute top-0 right-0 bottom-0 w-20 bg-red-500 text-white text-sm font-medium flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    删除
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
