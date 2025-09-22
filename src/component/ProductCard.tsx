import { useState } from 'react';

type ProductCardProps = {
  product: any;
  onAddToCart: (id: number, quantity: number, stock: number) => void;
};

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const [quantity, setQuantity] = useState(1);

  const handlePriceClick = () => {
    onAddToCart(product.id, 1, product.stock);
  };

  const handleAddToCart = () => {
    onAddToCart(product.id, quantity, product.stock);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <div className="quantity-container">
            <input
              type="number"
              value={quantity}
              min="1"
              max={product.stock}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="quantity-input"
            />
          </div>
          <div className="price-container">
            <button 
              className="price-button" 
              onClick={handlePriceClick}
            >
              {product.price} USD
            </button>
          </div>
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;