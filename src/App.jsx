import { Provider } from 'react-redux';
import Cart from './cart-component/cart-component';
import Header from './header-component/header-component';
import ProductList from './product-list-component/product-list-component';
import { store } from './store/store';

import './App.css';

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
