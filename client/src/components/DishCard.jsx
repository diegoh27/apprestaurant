import React from 'react'

export default function DishCard({ dish, onAdd }) {
  return (
    <div className="card bg-base-100 shadow">
      <div className="card-body">
        <h3 className="card-title">{dish.name} <span className="text-sm text-muted">${dish.price}</span></h3>
        <p>{dish.description}</p>
        <div className="card-actions justify-end">
          {dish.available ? (
            <button className="btn btn-sm btn-primary" onClick={() => onAdd(dish)}>Add</button>
          ) : (
            <span className="badge badge-outline">Unavailable</span>
          )}
        </div>
      </div>
    </div>
  )
}
