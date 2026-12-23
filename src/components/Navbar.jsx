// src/components/Navbar.jsx
import { NavLink } from 'react-router';

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/users/42">Sample Profile</NavLink>
    </nav>
  );
}

