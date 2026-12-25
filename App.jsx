import React, { useState } from 'react'

const products = [
  { id: 1, name: 'Product 1', cents: 2999 },
  { id: 2, name: 'Product 2', cents: 3999 },
  { id: 3, name: 'Product 3', cents: 4999 }
]

function formatPrice(cents) {
  return '$' + (cents / 100).toFixed(2)
}

export default function App() {
  const [cart, setCart] = useState([])

  function addProduct(product) {
    setCart([...cart, product])
  }

  function removeProduct(index) {
    setCart(cart.filter((item, i) => i !== index))
  }

  return (
    <main>
      <h1>Продукты</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, padding: 10 }}>
        {products.map(product => (
          <article key={product.id} style={{ border: '1px solid #ddd', borderRadius: 5, padding: 10 }}>
            <h2>{product.name}</h2>
            <p>Цена: {formatPrice(product.cents)}</p>
            <button onClick={() => addProduct(product)}>Добавить в корзину</button>
          </article>
        ))}
      </div>

      <Cart items={cart} onRemove={removeProduct} onClear={() => setCart([])} />
    </main>
  )
}

function Cart({ items, onRemove, onClear }) {
  if (items.length === 0) {
    return <p>Корзина пуста. Добавьте товары в корзину.</p>
  }

  const total = items.reduce((sum, item) => sum + item.cents, 0)

  return (
    <section>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item.name} - {formatPrice(item.cents)}{' '}
            <button onClick={() => onRemove(index)}>Удалить</button>
          </li>
        ))}
      </ul>
      <p>Общая стоимость: {formatPrice(total)}</p>
      <button onClick={onClear}>Очистить корзину</button>
    </section>
  )
}
