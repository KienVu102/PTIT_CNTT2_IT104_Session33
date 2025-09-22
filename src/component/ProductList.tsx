import ProductCard from './ProductCard';

type ProductListProps = {
  products: any[];
  onAddToCart: (id: number, quantity: number, stock: number) => void;
};

const ProductList = ({ products, onAddToCart }: ProductListProps) => {
  return (
    <div className="product-list-container">
      <div className="product-list-header">
        <h2>List Products</h2>
      </div>
      <div className="product-list">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;