import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import CartItem from "./CartItem";
import Modal from "./Modal";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: any) => state.cart.items);
  const products = useSelector((state: any) => state.products.products);

  const [showModal, setShowModal] = useState(false);

  const handleIncrease = (id: number) => {
    const product = products.find((p: any) => p.id === id);
    if (product) {
      dispatch({
        type: "INCREASE_QUANTITY",
        payload: {
          id: id,
          stock: product.stock,
        },
      });
    }
  };

  const handleDecrease = (id: number) => {
    dispatch({
      type: "DECREASE_QUANTITY",
      payload: id,
    });
  };

  const handleDeleteAll = () => {
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    dispatch({ type: "DELETE_ALL_CART" });
    dispatch({
      type: "SHOW_NOTIFICATION",
      payload: "Delete cart successfully",
    });
    setShowModal(false);
  };

  const handleCancelDelete = () => {
    setShowModal(false);
  };

  const totalItems = cartItems.reduce(
    (sum: number, item: any) => sum + item.quantity,
    0
  );
  const totalAmount = cartItems.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Cart</h2>
      </div>
      <div className="cart-content">
        {cartItems.length === 0 ? (
          <div className="empty-cart">Empty product in your cart</div>
        ) : (
          <>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item: any, index: number) => (
                  <CartItem
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    price={item.price}
                    quantity={item.quantity}
                    stt={index + 1}
                    onIncrease={handleIncrease}
                    onDecrease={handleDecrease}
                  />
                ))}
              </tbody>
            </table>

            <div className="cart-message">
              There are {totalItems} items in your shopping cart
            </div>

            <div className="cart-summary">
              <div className="cart-total">{totalAmount} USD</div>
            </div>

            <div className="cart-actions">
              <button className="delete-all-btn" onClick={handleDeleteAll}>
                Delete
              </button>
            </div>
          </>
        )}
      </div>

      {showModal && (
        <Modal
          isOpen={showModal}
          title="Xác nhận xóa"
          message="Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng?"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
    </div>
  );
};

export default Cart;
