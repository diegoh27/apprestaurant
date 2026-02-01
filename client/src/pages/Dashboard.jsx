import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

export default function Dashboard() {
  const [restaurants, setRestaurants] = useState([])

  useEffect(() => {
    api.get('/restaurants').then(r => setRestaurants(r.data)).catch(console.error)
  }, [])

  return (
    <div>
      <h2 className="text-2xl mb-4">Restaurants</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {restaurants.map(r => (
          <div className="card bg-base-100 shadow" key={r.id}>
            <div className="card-body">
              <h3 className="card-title">{r.name}</h3>
              <p>{r.description}</p>
              <div className="text-sm text-muted">Owner: {r.owner_name}</div>
              <div className="card-actions mt-2">
                <Link to={`/restaurants/${r.id}`} className="btn btn-sm">View</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
