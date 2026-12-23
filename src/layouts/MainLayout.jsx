// src/layouts/MainLayout.jsx
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';

export default function MainLayout() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '1rem' }}>
        <Outlet /> {/* Child routes render here */}
      </main>
    </div>
  );
}
