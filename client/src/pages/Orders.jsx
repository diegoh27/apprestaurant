import React, { useEffect, useState } from 'react'
import ordersService from '../services/orders'
import api from '../services/api'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [user, setUser] = useState(null)

  useEffect(() => {
    const loadUser = async () => {
      try {
        const { data } = await api.get('/auth/me')
        setUser(data)
        const r = await ordersService.list({ userId: data.id })
        setOrders(r.data)
      } catch (err) {
        console.error(err)
      }
    }
    loadUser()
  }, [])

  const remove = async (id) => {
    if (!confirm('Cancel order?')) return
    try {
      await ordersService.remove(id)
      setOrders(prev => prev.filter(o => o.id !== id))
    } catch (err) { console.error(err) }
  }

  return (
    <div>
      <h2 className="text-2xl mb-4">My Orders</h2>
      <div className="space-y-3">
        {orders.map(o => (
          <div key={o.id} className="card bg-base-100 shadow">
            <div className="card-body">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold">Order #{o.id} — {o.restaurant_name}</div>
                  <div className="text-sm text-muted">Status: {o.status}</div>
                  <div className="text-sm text-muted">Total: ${o.total}</div>
                </div>
                <div>
                  <button className="btn btn-sm btn-ghost" onClick={() => alert(o.items_json)}>Items</button>
                  <button className="btn btn-sm btn-danger ml-2" onClick={() => remove(o.id)}>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
