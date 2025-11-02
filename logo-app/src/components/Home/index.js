import React from "react";
import Cookies from "js-cookie";
import Filters from "./Filters";
import ProductCard from "./ProductCard";

const PRODUCTS = [
  { id: 1, title: "Leather Bag", image: "https://source.unsplash.com/400x400/?leather-bag", stock: 10, price: 45.99 },
  { id: 2, title: "Yellow Toy Duck", image: "https://source.unsplash.com/400x400/?toy-duck", stock: 0, price: 12.5 },
  { id: 3, title: "Leather Keychain", image: "https://source.unsplash.com/400x400/?keychain", stock: 5, price: 25.0 },
  { id: 4, title: "Stylish Watch", image: "https://source.unsplash.com/400x400/?watch", stock: 7, price: 89.99 },
  { id: 5, title: "Fashion Jacket", image: "https://source.unsplash.com/400x400/?jacket", stock: 4, price: 120.0 },
  { id: 6, title: "Sneakers", image: "https://source.unsplash.com/400x400/?sneakers", stock: 12, price: 59.99 },
  { id: 7, title: "Handbag", image: "https://source.unsplash.com/400x400/?handbag", stock: 8, price: 75.5 },
  { id: 8, title: "Sunglasses", image: "https://source.unsplash.com/400x400/?sunglasses", stock: 15, price: 35.0 },
  { id: 9, title: "Blue Jeans", image: "https://source.unsplash.com/400x400/?jeans", stock: 9, price: 49.0 },
  { id: 10, title: "Classic Hat", image: "https://source.unsplash.com/400x400/?hat", stock: 13, price: 20.0 },
  { id: 11, title: "Bracelet", image: "https://source.unsplash.com/400x400/?bracelet", stock: 11, price: 39.99 },
  { id: 12, title: "Wallet", image: "https://source.unsplash.com/400x400/?wallet", stock: 20, price: 29.99 },
  { id: 13, title: "Perfume", image: "https://source.unsplash.com/400x400/?perfume", stock: 14, price: 55.0 },
  { id: 14, title: "Travel Backpack", image: "https://source.unsplash.com/400x400/?backpack", stock: 6, price: 65.0 },
  { id: 15, title: "Sports Cap", image: "https://source.unsplash.com/400x400/?cap", stock: 17, price: 18.99 },
  { id: 16, title: "Cotton Shirt", image: "https://source.unsplash.com/400x400/?shirt", stock: 22, price: 35.0 },
  { id: 17, title: "High Heels", image: "https://source.unsplash.com/400x400/?high-heels", stock: 9, price: 95.0 },
  { id: 18, title: "Sports Watch", image: "https://source.unsplash.com/400x400/?sports-watch", stock: 8, price: 85.0 },
  { id: 19, title: "Scarf", image: "https://source.unsplash.com/400x400/?scarf", stock: 10, price: 40.0 },
  { id: 20, title: "Laptop Sleeve", image: "https://source.unsplash.com/400x400/?laptop-sleeve", stock: 18, price: 28.0 },
  { id: 21, title: "Baby Shoes", image: "https://source.unsplash.com/400x400/?baby-shoes", stock: 12, price: 25.0 },
  { id: 22, title: "Men’s Belt", image: "https://source.unsplash.com/400x400/?belt", stock: 7, price: 30.0 },
  { id: 23, title: "Smartphone Case", image: "https://source.unsplash.com/400x400/?phone-case", stock: 16, price: 15.0 },
  { id: 24, title: "Headphones", image: "https://source.unsplash.com/400x400/?headphones", stock: 10, price: 65.0 },
  { id: 25, title: "Coffee Mug", image: "https://source.unsplash.com/400x400/?coffee-mug", stock: 14, price: 12.99 },
];
class Home extends React.Component {
  constructor(props) {
    super(props);
    this.state = { products: PRODUCTS, sortBy: "", searchTerm: "" };
  }

  handleSortChange = (e) => this.setState({ sortBy: e.target.value });
  handleSearchChange = (e) => this.setState({ searchTerm: e.target.value });

  addToCart = (productId) => {
    const cart = Cookies.get("cart") ? JSON.parse(Cookies.get("cart")) : {};
    cart[productId] = cart[productId] ? cart[productId] + 1 : 1;
    Cookies.set("cart", JSON.stringify(cart), { expires: 7 });
    this.props.updateCartCount();
  };

  removeFromCart = (productId) => {
    const cart = Cookies.get("cart") ? JSON.parse(Cookies.get("cart")) : {};
    if (cart[productId]) {
      delete cart[productId];
      Cookies.set("cart", JSON.stringify(cart), { expires: 7 });
      this.props.updateCartCount();
    }
  };

  filteredProducts = () => {
    const { products, sortBy, searchTerm } = this.state;
    let filtered = products.filter((p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (sortBy === "lowHigh") filtered.sort((a, b) => a.price - b.price);
    if (sortBy === "highLow") filtered.sort((a, b) => b.price - a.price);
    return filtered;
  };

  render() {
    const filtered = this.filteredProducts();
    return (
      <main className="main-content">
        <h1>DISCOVER OUR PRODUCTS</h1>

        <div className="top-controls">
          <input
            type="text"
            placeholder="Search products..."
            value={this.state.searchTerm}
            onChange={this.handleSearchChange}
          />
          <select value={this.state.sortBy} onChange={this.handleSortChange}>
            <option value="">Sort by</option>
            <option value="lowHigh">Price: Low to High</option>
            <option value="highLow">Price: High to Low</option>
          </select>
        </div>

        <div className="content-area">
          <Filters />
          <section className="products-grid">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={this.addToCart}
                removeFromCart={this.removeFromCart}
              />
            ))}
          </section>
        </div>
      </main>
    );
  }
}

export default Home