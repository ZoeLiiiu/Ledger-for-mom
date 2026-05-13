import { useState, useEffect } from 'react'
import type { Category, RecordType } from '../types'
import { getCategories, addCategory, updateCategory, deleteCategory } from '../db'
import TypeToggle from '../components/TypeToggle'
import CategoryEditModal from '../components/CategoryEditModal'

export default function CategoryPage() {
  const [tab, setTab] = useState<RecordType>('expense')
  const [categories, setCategories] = useState<Category[]>([])
  const [editCat, setEditCat] = useState<Category | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [error, setError] = useState('')

  const load = async () => {
    const cats = await getCategories(tab)
    setCategories(cats)
  }

  useEffect(() => {
    load()
  }, [tab])

  const handleSave = async (cat: { name: string; icon: string }) => {
    if (editCat) {
      await updateCategory(editCat.id!, cat)
    } else {
      const maxSort = categories.reduce((max, c) => Math.max(max, c.sortOrder), 0)
      await addCategory({ ...cat, type: tab, sortOrder: maxSort + 1 })
    }
    setShowModal(false)
    setEditCat(null)
    await load()
  }

  const handleDelete = async (cat: Category) => {
    setError('')
    try {
      await deleteCategory(cat.id!)
      await load()
    } catch (e: any) {
      setError(e.message || '删除失败')
    }
  }

  return (
    <div>
      <div className="bg-indigo-600 text-white px-4 pt-4 pb-5 rounded-b-2xl shadow-lg text-center">
        <h1 className="text-base font-semibold">分类管理</h1>
      </div>

      <div className="px-4 py-3">
        <TypeToggle value={tab} onChange={setTab} variant="subtle" />
      </div>

      {error && (
        <div className="px-4 pb-2">
          <div className="text-xs text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</div>
        </div>
      )}

      <div className="px-4">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex items-center bg-white rounded-xl px-4 py-3 mb-2 shadow-sm"
          >
            <span className="text-2xl mr-3">{cat.icon}</span>
            <span className="flex-1 text-sm font-medium text-gray-800">{cat.name}</span>
            <button
              onClick={() => { setEditCat(cat); setShowModal(true) }}
              className="text-xs text-indigo-500 px-2 py-1 hover:bg-indigo-50 rounded"
            >
              编辑
            </button>
            {!cat.isPreset && (
              <button
                onClick={() => handleDelete(cat)}
                className="text-xs text-red-400 px-2 py-1 hover:bg-red-50 rounded ml-1"
              >
                删除
              </button>
            )}
          </div>
        ))}

        <button
          onClick={() => { setEditCat(null); setShowModal(true) }}
          className="w-full py-3 border-2 border-dashed border-indigo-300 rounded-xl text-indigo-500 font-medium text-sm hover:bg-indigo-50 mt-2"
        >
          + 添加分类
        </button>
      </div>

      {showModal && (
        <CategoryEditModal
          category={editCat}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditCat(null) }}
        />
      )}
    </div>
  )
}
