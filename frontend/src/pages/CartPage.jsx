import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { items, removeItem, itemCount } = useCart();

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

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
              ${Number(item.price).toLocaleString('es-CL')} x {item.quantity} ={' '}
              ${(item.price * item.quantity).toLocaleString('es-CL')}
            </p>
            <button onClick={() => removeItem(item.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
      <h2>Total: ${total.toLocaleString('es-CL')}</h2>
    </div>
  );
}

export default CartPage;