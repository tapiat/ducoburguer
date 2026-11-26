import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { itemCount } = useCart();
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav>
      <Link to="/">🍔 Duco Burger</Link>
      <Link to="/">Menú</Link>
      <Link to="/cart">Carrito ({itemCount})</Link>

      {user ? (
        <>
          <Link to="/orders">Mis Pedidos</Link>
          {isAdmin && <Link to="/admin">Admin</Link>}
          <span>Hola, {user.name}</span>
          <button onClick={handleLogout}>Cerrar sesión</button>
        </>
      ) : (
        <>
          <Link to="/login">Iniciar sesión</Link>
          <Link to="/register">Registrarse</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;