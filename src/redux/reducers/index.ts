import productsReducer from './productsReducer';
import cartReducer from './cartReducer';
import notificationReducer from './notificationReducer';

export {
  productsReducer,
  cartReducer,
  notificationReducer
};

export default {
  products: productsReducer,
  cart: cartReducer,
  notifications: notificationReducer
};