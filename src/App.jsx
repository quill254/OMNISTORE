import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import { products } from './data/products';

export default function App() {
  return (
    <div>
      <Header />
      <ProductGrid products={products} />
    </div>
  );
}