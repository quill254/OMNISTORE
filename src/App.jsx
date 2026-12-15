import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import { products } from './data/products';

export default function App() {
  return (
    <div>
      <Header />
      <main className="page">
        <h2 className="page-title">Discover Our Products</h2>
        <ProductGrid products={products} />
      </main>
      <Footer />
    </div>
  );
}