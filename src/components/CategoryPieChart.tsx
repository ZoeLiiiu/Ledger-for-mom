import { useState, useEffect } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { getCategoryStatsByMonth } from '../db'
import { formatCurrency } from '../types'
import type { RecordType } from '../types'
import TypeToggle from './TypeToggle'

const COLORS_EXPENSE = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899']
const COLORS_INCOME = ['#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b']

interface Props {
  year: number
  month: number
}

export default function CategoryPieChart({ year, month }: Props) {
  const [type, setType] = useState<RecordType>('expense')
  const [data, setData] = useState<{ name: string; value: number; icon: string }[]>([])

  useEffect(() => {
    let cancelled = false
    getCategoryStatsByMonth(year, month, type).then((stats) => {
      if (cancelled) return
      setData(stats.map((s) => ({ name: s.name, value: s.amount, icon: s.icon })))
    })
    return () => { cancelled = true }
  }, [year, month, type])

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <div className="mb-3">
        <TypeToggle value={type} onChange={setType} variant="subtle" />
      </div>

      {data.length === 0 ? (
        <div className="text-center py-8 text-gray-400 text-sm">暂无数据</div>
      ) : (
        <>
          <div className="-mx-2">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {data.map((_, idx) => (
                    <Cell key={idx} fill={(type === 'expense' ? COLORS_EXPENSE : COLORS_INCOME)[idx % 10]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value), '金额']}
                  contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                />
                <Legend
                  formatter={(value: string) => <span style={{ fontSize: 12, color: '#6b7280' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 space-y-1">
            {data.map((item, idx) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: (type === 'expense' ? COLORS_EXPENSE : COLORS_INCOME)[idx % 10] }}
                  />
                  <span className="text-gray-600">{item.icon} {item.name}</span>
                </div>
                <span className="text-gray-800 font-medium">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
