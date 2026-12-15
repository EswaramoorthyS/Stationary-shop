import { useMemo, useState } from 'react';
import { categories, products } from '../data/products';
import ProductCard from './ProductCard';

function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="shop" className="shop-section">
      <div className="container">
        <h2 className="section-title">Shop Our Collection</h2>
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                category === activeCategory
                  ? 'category-filter category-filter-active'
                  : 'category-filter'
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductGrid;
