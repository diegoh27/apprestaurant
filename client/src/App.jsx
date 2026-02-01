import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import RestaurantDetail from './pages/RestaurantDetail'
import DishesAdmin from './pages/DishesAdmin'
import Orders from './pages/Orders'
import Nav from './components/Nav'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-base-200">
        <Nav />
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/restaurants/:id" element={<RestaurantDetail />} />
            <Route path="/dishes-admin" element={<DishesAdmin />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
