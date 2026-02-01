import React, { useEffect, useState } from 'react'
import dishesService from '../services/dishes'
import api from '../services/api'
import DishForm from '../components/DishForm'

export default function DishesAdmin() {
  const [dishes, setDishes] = useState([])
  const [restaurants, setRestaurants] = useState([])
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const load = () => dishesService.list().then(r => setDishes(r.data)).catch(console.error)
  useEffect(() => {
    load()
    api.get('/restaurants').then(r => setRestaurants(r.data)).catch(console.error)
  }, [])

  const create = async (payload) => {
    try {
      await dishesService.create(payload)
      setShowForm(false)
      load()
    } catch (err) { console.error(err) }
  }

  const update = async (payload) => {
    try {
      await dishesService.update(editing.id, payload)
      setEditing(null)
      setShowForm(false)
      load()
    } catch (err) { console.error(err) }
  }

  const remove = async (id) => {
    if (!confirm('Delete dish?')) return
    await dishesService.remove(id)
    load()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl">Manage Dishes</h2>
        <button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true) }}>New Dish</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {dishes.map(d => (
          <div key={d.id} className="card bg-base-100 shadow">
            <div className="card-body">
              <h3 className="card-title">{d.name} <span className="text-sm text-muted">${d.price}</span></h3>
              <p>{d.description}</p>
              <div className="text-sm text-muted">Restaurant: {d.restaurant_name}</div>
              <div className="card-actions justify-end">
                <button className="btn btn-sm" onClick={() => { setEditing(d); setShowForm(true) }}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => remove(d.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <DishForm initial={editing || {}} onClose={() => setShowForm(false)} onSave={editing ? update : create} restaurants={restaurants} />
      )}
    </div>
  )
}
