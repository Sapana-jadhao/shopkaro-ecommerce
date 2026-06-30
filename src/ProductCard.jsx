function ProductCard({ name, price, image, category, onAddToCart }) {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '16px',
      width: '220px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
      <img 
        src={image} 
        alt={name}
        style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }}
      />
      <h3 style={{ marginTop: '10px', fontSize: '16px' }}>{name}</h3>
      <p style={{ color: '#666', fontSize: '14px' }}>{category}</p>
      <p style={{ color: '#B12704', fontWeight: 'bold', fontSize: '18px' }}>₹{price}</p>
      <button 
        onClick={onAddToCart}
        style={{
          backgroundColor: '#febd69',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: 'pointer',
          width: '100%',
          marginTop: '10px',
          fontWeight: 'bold'
        }}>Add to Cart</button>
    </div>
  )
}

export default ProductCard