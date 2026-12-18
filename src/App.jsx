function App() {
  return (
    <div style={{ textAlign: 'center', padding: '50px', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#ff4d00' }}>ShopEase 🛒</h1>
      <p>Easy-a Shop Pannunga!</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px' }}>
          <h3>Headphones</h3><p>₹999</p><button>Add to Cart</button>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px' }}>
          <h3>Watch</h3><p>₹1499</p><button>Add to Cart</button>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px' }}>
          <h3>Shoes</h3><p>₹1999</p><button>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}
export default App