import React, { useState, useEffect } from 'react'
import { Provider, useSelector, useDispatch } from 'react-redux'
import { store, setProducts, setUser, setLoading } from './store/store'
import Header from './header-component/header-component'
import Cart from './cart-component/cart-component'
import ProductList from './product-list-component/product-list-component'

import './App.css'

export default function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <Header />
        <div className="main-content">
          <ProductList />
          <Cart />
        </div>
      </div>
    </Provider>
  )
}
