import CategoryPieChart from '../components/CategoryPieChart'
import MonthlyBarChart from '../components/MonthlyBarChart'

export default function StatsPage() {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1

  return (
    <div>
      <div className="bg-indigo-600 text-white px-4 pt-4 pb-5 rounded-b-2xl shadow-lg text-center">
        <h1 className="text-base font-semibold">{year}年{month}月 统计</h1>
      </div>
      <div className="px-4 py-4 space-y-4">
        <CategoryPieChart year={year} month={month} />
        <MonthlyBarChart />
      </div>
    </div>
  )
}
