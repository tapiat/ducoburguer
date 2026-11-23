import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function formatCLP(value) {
  return `$${Number(value).toLocaleString('es-CL')}`;
}

function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, itemCount, total } =
    useCart();

  if (itemCount === 0) {
    return (
      <div>
        <h1>Carrito</h1>
        <p>Tu carrito está vacío.</p>
        <Link to="/">Ver el menú</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Carrito</h1>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong>
            <p>
              {formatCLP(item.price)} x {item.quantity} ={' '}
              {formatCLP(Number(item.price) * item.quantity)}
            </p>
            <div>
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                aria-label={`Quitar una unidad de ${item.name}`}
              >
                -
              </button>
              <span> {item.quantity} </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                aria-label={`Agregar una unidad de ${item.name}`}
              >
                +
              </button>
              <button onClick={() => removeItem(item.id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
      <h2>Total: {formatCLP(total)}</h2>
      <button onClick={clearCart}>Vaciar carrito</button>
    </div>
  );
}

export default CartPage;