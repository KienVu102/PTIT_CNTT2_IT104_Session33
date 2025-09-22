import { useSelector, useDispatch } from 'react-redux'
import ProductList from './component/ProductList'
import Cart from './component/Cart'
import Notification from './component/Notification'
import './style/ShoppingCart.css'

function App() {
  const dispatch = useDispatch()
  const products = useSelector((state: any) => state.products.products)
  const cartItems = useSelector((state: any) => state.cart.items)
  const notification = useSelector((state: any) => state.notifications)

  const handleAddToCart = (id: number, quantity: number, stock: number) => {
    const validQuantity = Math.max(1, quantity);
    const product = products.find((p: any) => p.id === id);
    if (product) {
      dispatch({
        type: 'ADD_TO_CART',
        payload: {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: validQuantity,
          stock: stock
        }
      });
    }
  };

  const handleIncrease = (id: number) => {
    const product = products.find((p: any) => p.id === id);
    if (product) {
      dispatch({
        type: 'INCREASE_QUANTITY',
        payload: {
          id: id,
          stock: product.stock
        }
      });
    }
  };

  const handleDecrease = (id: number) => {
    dispatch({
      type: 'DECREASE_QUANTITY',
      payload: id
    });
  };

  const handleCloseNotification = () => {
    dispatch({ type: 'HIDE_NOTIFICATION' });
  };

  return (
    <div className="shopping-cart-container">
      <h1 className="shopping-cart-title">Shopping Cart</h1>
      <div className="shopping-cart-content">
        <ProductList 
          products={products}
          onAddToCart={handleAddToCart}
        />
        <Cart 
          cartItems={cartItems}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
        />
      </div>
      
      <Notification
        message={notification.message}
        show={notification.show}
        onClose={handleCloseNotification}
      />
    </div>
  )
}

export default App
