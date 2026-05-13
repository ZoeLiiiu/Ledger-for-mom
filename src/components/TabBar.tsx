import { useNavigate, useLocation } from 'react-router-dom'

const tabs = [
  { path: '/', label: '记账', icon: '📝' },
  { path: '/stats', label: '统计', icon: '📊' },
  { path: '/categories', label: '分类', icon: '📂' },
]

export default function TabBar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom z-50">
      <div className="max-w-md mx-auto flex">
        {tabs.map((tab) => {
          const active = location.pathname === tab.path
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`flex-1 flex flex-col items-center py-2 text-xs transition-colors ${
                active ? 'text-indigo-600' : 'text-gray-500'
              }`}
            >
              <span className="text-xl mb-0.5">{tab.icon}</span>
              <span className={active ? 'font-semibold' : ''}>{tab.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
