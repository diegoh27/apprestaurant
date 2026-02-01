import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import DishCard from '../components/DishCard'
import ordersService from '../services/orders'

export default function RestaurantDetail() {
  const { id } = useParams()
  const [restaurant, setRestaurant] = useState(null)
  const [dishes, setDishes] = useState([])
  const [cart, setCart] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get(`/restaurants/${id}`).then(r => setRestaurant(r.data)).catch(console.error)
    api.get('/dishes', { params: { restaurantId: id } }).then(r => setDishes(r.data)).catch(console.error)
  }, [id])

  const addToCart = (dish) => {
    setCart(prev => {
      const found = prev.find(p => p.dish_id === dish.id)
      if (found) return prev.map(p => p.dish_id === dish.id ? { ...p, quantity: p.quantity + 1 } : p)
      return [...prev, { dish_id: dish.id, name: dish.name, price: dish.price, quantity: 1 }]
    })
  }

  const removeFromCart = (dishId) => setCart(prev => prev.filter(p => p.dish_id !== dishId))

  const checkout = async () => {
    if (!cart.length) { setMessage('Cart is empty'); return }
    const payload = { restaurant_id: id, items: cart.map(c => ({ dish_id: c.dish_id, quantity: c.quantity })) }
    try {
      const { data } = await ordersService.create(payload)
      setMessage('Order created.')
      setCart([])
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error creating order')
    }
  }

  return (
    <div>
      {restaurant && (
        <div>
          <h2 className="text-2xl mb-4">{restaurant.name}</h2>
          <p className="mb-4">{restaurant.description}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <h3 className="text-xl mb-2">Dishes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {dishes.map(d => <DishCard key={d.id} dish={d} onAdd={addToCart} />)}
          </div>
        </div>

        <div>
          <h3 className="text-xl mb-2">Cart</h3>
          <div className="space-y-2">
            {cart.map(c => (
              <div key={c.dish_id} className="flex items-center justify-between p-2 bg-base-100 rounded">
                <div>
                  <div className="font-medium">{c.name}</div>
                  <div className="text-sm text-muted">{c.quantity} x ${c.price}</div>
                </div>
                <div className="space-x-2">
                  <button className="btn btn-xs" onClick={() => setCart(prev => prev.map(p => p.dish_id === c.dish_id ? { ...p, quantity: Math.max(1, p.quantity - 1) } : p))}>-</button>
                  <button className="btn btn-xs" onClick={() => setCart(prev => prev.map(p => p.dish_id === c.dish_id ? { ...p, quantity: p.quantity + 1 } : p))}>+</button>
                  <button className="btn btn-xs btn-danger" onClick={() => removeFromCart(c.dish_id)}>Remove</button>
                </div>
              </div>
            ))}
            <div className="mt-2">
              <div className="font-bold">Total: ${cart.reduce((s, c) => s + c.price * c.quantity, 0).toFixed(2)}</div>
              <button className="btn btn-primary mt-2" onClick={checkout}>Checkout</button>
            </div>
            {message && <div className="alert alert-info mt-2">{message}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
