import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { getRecentMonthsSummary } from '../db'
import { formatCurrency } from '../types'

export default function MonthlyBarChart() {
  const [data, setData] = useState<{ month: string; income: number; expense: number }[]>([])

  useEffect(() => {
    let cancelled = false
    getRecentMonthsSummary(6).then((result) => {
      if (cancelled) return
      setData(result)
    })
    return () => { cancelled = true }
  }, [])

  if (data.every((d) => d.income === 0 && d.expense === 0)) {
    return (
      <div className="bg-white rounded-xl p-4 shadow-sm text-center text-gray-400 text-sm py-8">
        近6个月暂无数据
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">近6个月收支对比</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barCategoryGap="20%">
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            formatter={(value: number) => [formatCurrency(value), '']}
            contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', fontSize: 13 }}
          />
          <Legend
            wrapperStyle={{ fontSize: 12 }}
            formatter={(value: string) => (
              <span style={{ color: '#6b7280' }}>{value === 'income' ? '收入' : '支出'}</span>
            )}
          />
          <Bar dataKey="income" fill="#22c55e" radius={[4, 4, 0, 0]} name="income" />
          <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} name="expense" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
