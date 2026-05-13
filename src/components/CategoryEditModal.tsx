import { useState } from 'react'
import type { Category } from '../types'

const EMOJI_LIST = ['🍔', '🚗', '🛒', '🎮', '🏠', '💊', '📚', '💸', '💰', '💼', '📈', '🧧', '💵', '🎁', '🐱', '✈️', '📱', '💄', '🏥', '🎓', '🍕', '☕', '🎬', '⚽', '🚌', '🏦', '💪', '🌍', '🎵', '📦']

interface Props {
  category: Category | null
  onSave: (cat: { name: string; icon: string }) => void
  onClose: () => void
}

export default function CategoryEditModal({ category, onSave, onClose }: Props) {
  const [name, setName] = useState(category?.name ?? '')
  const [icon, setIcon] = useState(category?.icon ?? '🍔')

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white w-full max-w-md rounded-t-2xl p-5 animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-base font-semibold text-gray-800 mb-4">
          {category ? '编辑分类' : '添加分类'}
        </h3>

        <div className="mb-4">
          <label className="block text-xs text-gray-500 mb-1">名称</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="分类名称"
            className="w-full px-3 py-2.5 bg-gray-50 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-400"
            autoFocus
          />
        </div>

        <div className="mb-5">
          <label className="block text-xs text-gray-500 mb-2">图标</label>
          <div className="grid grid-cols-10 gap-1.5">
            {EMOJI_LIST.map((em) => (
              <button
                key={em}
                onClick={() => setIcon(em)}
                className={`w-8 h-8 flex items-center justify-center rounded-lg text-lg transition-colors ${icon === em ? 'bg-indigo-100 ring-2 ring-indigo-400' : 'hover:bg-gray-100'}`}
              >
                {em}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={onClose} className="flex-1 py-2.5 text-sm text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200">
            取消
          </button>
          <button
            onClick={() => { const t = name.trim(); if (t) onSave({ name: t, icon }) }}
            disabled={!name.trim()}
            className="flex-1 py-2.5 text-sm text-white bg-indigo-600 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  )
}
