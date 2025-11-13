import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFiltered(data);
      })
      .catch(() => console.error("Error fetching products"));
  }, []);

  const handleSearch = (query) => {
    const value = query.toLowerCase();
    const result = products.filter(
      (item) =>
        item.title.toLowerCase().includes(value) ||
        item.category.toLowerCase().includes(value)
    );
    setFiltered(result);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar onSearch={handleSearch} />
      <main className="flex-grow">
        <section className="text-center py-10">
          <h2 className="text-3xl font-semibold text-gray-700">Store</h2>
          <p className="text-gray-500 mt-1">Buy with your Web3 wallet!</p>
        </section>
        <ProductGrid products={filtered} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
