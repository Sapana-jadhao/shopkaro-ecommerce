import { useState } from 'react'
import ProductCard from './ProductCard'

const products = [
  { id: 1, name: "Men's T-Shirt", price: 499, category: "Men", image: "https://via.placeholder.com/220x200?text=Men+TShirt" },
  { id: 2, name: "Men's Jeans", price: 1299, category: "Men", image: "https://via.placeholder.com/220x200?text=Men+Jeans" },
  { id: 3, name: "Women's Kurti", price: 799, category: "Women", image: "https://via.placeholder.com/220x200?text=Women+Kurti" },
  { id: 4, name: "Women's Saree", price: 1999, category: "Women", image: "https://via.placeholder.com/220x200?text=Women+Saree" },
  { id: 5, name: "Kids T-Shirt", price: 299, category: "Kids", image: "https://via.placeholder.com/220x200?text=Kids+TShirt" },
  { id: 6, name: "Kids Frock", price: 599, category: "Kids", image: "https://via.placeholder.com/220x200?text=Kids+Frock" },
]

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [cart, setCart] = useState([])

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory)

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  const totalItems = cart.length
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div>
      <nav style={{
        backgroundColor: '#131921',
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <h1 style={{ color: 'white', fontSize: '24px' }}>ShopKaro</h1>
        <div style={{ display: 'flex', gap: '20px' }}>
          <button onClick={() => setSelectedCategory('All')} style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}>All</button>
          <button onClick={() => setSelectedCategory('Men')} style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}>Men</button>
          <button onClick={() => setSelectedCategory('Women')} style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}>Women</button>
          <button onClick={() => setSelectedCategory('Kids')} style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}>Kids</button>
        </div>
        <button style={{
          backgroundColor: '#febd69',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}>Cart 🛒 ({totalItems}) - ₹{totalPrice}</button>
      </nav>

      <div style={{ padding: '20px', backgroundColor: '#f3f3f3', minHeight: '80vh' }}>
        <h2 style={{ marginBottom: '20px' }}>{selectedCategory} Products</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              category={product.category}
              onAddToCart={() => addToCart(product)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App