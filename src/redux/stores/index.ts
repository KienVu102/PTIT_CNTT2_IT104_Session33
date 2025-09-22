import { createStore, combineReducers } from 'redux';
import { productsReducer, cartReducer, notificationReducer } from '../reducers';

const rootReducer = combineReducers({
  products: productsReducer,
  cart: cartReducer,
  notifications: notificationReducer
});

const store = createStore(rootReducer);

export default store;