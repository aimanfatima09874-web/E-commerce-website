import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    setLoading(true)
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setProducts(data)
    }
    setLoading(false)
  }

  return (
    <main className="page">
      <div className="section-heading">
        <p className="eyebrow">Shop</p>
        <h2>All Products</h2>
      </div>

      {loading && <p className="center-msg">Loading products...</p>}
      {error && <p className="center-msg error">Error: {error}</p>}
      {!loading && !error && products.length === 0 && (
        <p className="center-msg">No products yet. Sign in and add one from the User Portal!</p>
      )}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  )
}