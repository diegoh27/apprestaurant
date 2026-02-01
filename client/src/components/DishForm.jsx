import React, { useState, useEffect } from 'react'

export default function DishForm({ initial = {}, onClose, onSave, restaurants = [] }) {
  const [form, setForm] = useState({ restaurant_id: '', name: '', description: '', price: '', available: true })

  useEffect(() => { setForm({ ...form, ...initial }); /* eslint-disable-next-line */ }, [initial])

  const submit = (e) => {
    e.preventDefault()
    // basic normalization
    const payload = { ...form, price: Number(form.price), available: !!form.available }
    onSave(payload)
  }

  return (
    <div className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg">{initial.id ? 'Edit Dish' : 'New Dish'}</h3>
        <form onSubmit={submit} className="space-y-3 mt-3">
          <select className="select w-full" value={form.restaurant_id} onChange={e => setForm({ ...form, restaurant_id: e.target.value })}>
            <option value="">Select restaurant</option>
            {restaurants.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <input className="input input-bordered w-full" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input className="input input-bordered w-full" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
          <textarea className="textarea textarea-bordered w-full" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <label className="flex items-center space-x-2">
            <input type="checkbox" checked={form.available} onChange={e => setForm({ ...form, available: e.target.checked })} />
            <span>Available</span>
          </label>
          <div className="modal-action">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}
