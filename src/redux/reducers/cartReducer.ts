const initialState = {
  items: JSON.parse(localStorage.getItem('cartItems') || '[]').length > 0 
    ? JSON.parse(localStorage.getItem('cartItems') || '[]')
    : [
        { id: 1, name: 'Pizza', price: 10, quantity: 2 },
        { id: 2, name: 'Hamburger', price: 15, quantity: 3 }
      ],
  total: 0
}

const cartReducer = (state = initialState, action: any) => {
  let newState;
  
  switch (action.type) {
    case 'ADD_TO_CART':
      { const existingItem = state.items.find((item: any) => item.id === action.payload.id);
      
      if (existingItem) {
        const newQuantity = existingItem.quantity + action.payload.quantity;
        
        if (newQuantity > action.payload.stock) {
          alert('Số lượng sản phẩm vượt quá số lượng trong kho');
          return state;
        }
        
        newState = {
          ...state,
          items: state.items.map((item: any) =>
            item.id === action.payload.id
              ? { ...item, quantity: newQuantity }
              : item
          )
        };
      } else {
        if (action.payload.quantity > action.payload.stock) {
          alert('Số lượng sản phẩm vượt quá số lượng trong kho');
          return state;
        }
        
        newState = {
          ...state,
          items: [...state.items, action.payload]
        };
      }
      
      localStorage.setItem('cartItems', JSON.stringify(newState.items));
      return newState; }

    case 'INCREASE_QUANTITY':
      { const itemToIncrease = state.items.find((item: any) => item.id === action.payload.id);
      
      if (itemToIncrease && itemToIncrease.quantity >= action.payload.stock) {
        alert('Số lượng sản phẩm vượt quá số lượng trong kho');
        return state;
      }
      
      newState = {
        ...state,
        items: state.items.map((item: any) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };
      
      localStorage.setItem('cartItems', JSON.stringify(newState.items));
      return newState; }

    case 'DECREASE_QUANTITY':
      newState = {
        ...state,
        items: state.items.map((item: any) =>
          item.id === action.payload
            ? item.quantity > 1
              ? { ...item, quantity: item.quantity - 1 }
              : item
            : item
        ).filter((item: any) => item.quantity > 0)
      };
      
      localStorage.setItem('cartItems', JSON.stringify(newState.items));
      return newState;

    case 'DELETE_ALL_CART':
      localStorage.removeItem('cartItems');
      return {
        ...state,
        items: [],
        total: 0
      };

    default:
      return state;
  }
};

export default cartReducer;