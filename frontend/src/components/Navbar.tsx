// src/components/Navbar.tsx
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import UserDropdown from './UserDropdown';

// Definimos la estructura básica de los datos del usuario que guardamos en el login
interface UserData {
  id: string;
  name: string;
  email: string;
}

export default function Navbar() {
  const [user, setUser] = useState<UserData | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Le indicamos a React que el componente ya se montó en el navegador
    setIsMounted(true);
    
    // Buscamos si hay un usuario guardado en el almacenamiento local
    const storedUser = localStorage.getItem('vitalia_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <nav className="fixed w-full z-50 top-0 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold tracking-widest uppercase text-white hover:text-rose-500 transition-colors">
              Vitalia
            </Link>
          </div>

          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-zinc-300 hover:text-white transition-colors">
              Inicio
            </Link>
            <Link href="/inventario" className="text-zinc-300 hover:text-white transition-colors">
              Inventario
            </Link>
            <Link href="/conceptos" className="text-rose-500 hover:text-rose-400 font-medium transition-colors">
              Concept Gallery
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {/* Solo mostramos la zona de autenticación si el componente ya se montó */}
            {isMounted && (
              user ? (
                // Pasamos los datos del usuario real al Dropdown
                <UserDropdown user={user} />
              ) : (
                <Link href="/login" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                  Iniciar Sesión
                </Link>
              )
            )}
          </div>
          
        </div>
      </div>
    </nav>
  );
}