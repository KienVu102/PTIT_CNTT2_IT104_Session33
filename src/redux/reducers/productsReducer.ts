const initialState = {
  products: [
    {
      id: 1,
      name: "Pizza",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta aperesse veniam repellat unde debitis quisquam magnam magna ut deleniti",
      price: 10,
      stock: 50,
      image: "https://tinhocnews.com/wp-content/uploads/2024/05/pizza-vector-3-1024x1024.jpg"
    },
    {
      id: 2,
      name: "Hamburger", 
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta aperesse veniam repellat unde debitis quisquam magnam magna ut deleniti",
      price: 15,
      stock: 30,
      image: "https://img.lovepik.com/png/20231105/hamburger-beef-food-fast-food-Delicious-burger-Burger-Snack-delicious_503826_wh1200.png"
    },
    {
      id: 3,
      name: "Bread",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta aperesse veniam repellat unde debitis quisquam magnam magna ut deleniti", 
      price: 20,
      stock: 25,
      image: "https://cdn2.fptshop.com.vn/unsafe/1920x0/filters:format(webp):quality(75)/2024_2_19_638439762164888519_cach-lam-banh-mi-pate-trung-7.jpg"
    },
    {
      id: 4,
      name: "Cake",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta aperesse veniam repellat unde debitis quisquam magnam magna ut deleniti",
      price: 10,
      stock: 20,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz9dkBEuOH21FRTFWLoPK8vRKytFYI1tOpfCWIP7RjVgyGOJVKMY8QrR2Ixmbrv6o5HFM&usqp=CAU"
    }
  ]
};

const productsReducer = (state: any = initialState, action: any) => {
  switch (action.type) {
    case 'GET_PRODUCTS':
      return {
        ...state,
        products: action.payload
      };
    
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.payload]
      };
    
    default:
      return state;
  }
};

export default productsReducer;