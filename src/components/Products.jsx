import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to load products.');
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: 'center' }}>Loading products...</p>;
  if (error) return <p style={{ textAlign: 'center', color: 'red' }}>{error}</p>;

  return (
    <div style={styles.grid}>
      {products.map((product) => (
        <div key={product.id} style={styles.card}>
          <img src={product.image} alt={product.title} style={styles.image} />
          <h2 style={styles.title}>{product.title}</h2>
          <p style={styles.price}>${product.price.toFixed(2)}</p>
          <p style={styles.category}>{product.category}</p>
          <Link to="/products" style={styles.button}>View details</Link>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px',
    padding: '24px',
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '16px',
    padding: '16px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.05)',
    textAlign: 'center',
    background: '#fff',
  },
  image: {
    width: '100%',
    maxHeight: '220px',
    objectFit: 'contain',
    marginBottom: '16px',
  },
  title: {
    fontSize: '1rem',
    margin: '0 0 12px',
  },
  price: {
    fontSize: '1.1rem',
    fontWeight: 700,
    margin: '0 0 8px',
  },
  category: {
    fontSize: '0.9rem',
    color: '#555',
    marginBottom: '16px',
  },
  button: {
    display: 'inline-block',
    padding: '10px 16px',
    color: '#fff',
    background: '#111',
    borderRadius: '8px',
    textDecoration: 'none',
  },
};

export default Products;