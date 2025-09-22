import React from 'react';

interface CartItemProps {
  id: number;
  name: string;
  price: number;
  quantity: number;
  stt: number;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({ 
  id, 
  name, 
  price, 
  quantity, 
  stt,
  onIncrease, 
  onDecrease 
}) => {
  return (
    <tr className="cart-item">
      <td className="item-number">{stt}</td>
      <td className="item-name">{name}</td>
      <td className="item-price">{price} USD</td>
      <td className="item-quantity">{quantity}</td>
      <td className="item-actions">
        <button 
          className="action-btn increase-btn"
          onClick={() => onIncrease(id)}
        >
          Tăng
        </button>
        <button 
          className="action-btn decrease-btn"
          onClick={() => onDecrease(id)}
        >
          Giảm
        </button>
      </td>
    </tr>
  );
};

export default CartItem;