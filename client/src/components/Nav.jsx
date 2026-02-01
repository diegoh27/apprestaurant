import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Nav() {
  const navigate = useNavigate()
  const logout = () => { localStorage.removeItem('token'); navigate('/login') }
  const token = localStorage.getItem('token')

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="container mx-auto">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost normal-case text-xl">RestaurantApp</Link>
        </div>
        <div className="flex-none">
          {token ? (
            <>
              <Link to="/orders" className="btn btn-ghost">Orders</Link>
              <Link to="/dishes-admin" className="btn btn-ghost">Manage Dishes</Link>
              <button className="btn btn-sm" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">Login</Link>
              <Link to="/register" className="btn btn-ghost">Register</Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
