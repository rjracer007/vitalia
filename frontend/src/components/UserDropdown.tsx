// src/components/UserDropdown.tsx
"use client";

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

// Definimos las Props que recibe del Navbar
interface UserDropdownProps {
  user: {
    id: string;
    name: string;
    email: string;
    role?: string; // <-- Agregamos el rol como opcional
  };
}

export default function UserDropdown({ user }: UserDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Función para cerrar la sesión de forma segura
  const handleLogout = () => {
    localStorage.removeItem('vitalia_token');
    localStorage.removeItem('vitalia_user');
    setIsOpen(false);
    // Forzamos una recarga limpia llevándolo a la página principal
    window.location.href = '/'; 
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 focus:outline-none group"
      >
        <div className="w-10 h-10 rounded-full bg-zinc-800 border-2 border-zinc-700 flex items-center justify-center text-white font-bold group-hover:border-rose-500 transition-colors uppercase">
          {/* Mostramos la primera letra del nombre real */}
          {user.name.charAt(0)}
        </div>
        <svg 
          className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-56 bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden z-50 transform opacity-100 scale-100 transition-all">
          <div className="px-4 py-3 border-b border-zinc-800">
            {/* Mostramos el nombre y correo reales */}
            <p className="text-sm text-white font-medium truncate">{user.name}</p>
            <p className="text-xs text-zinc-500 truncate">{user.email}</p>
          </div>
          
          <div className="py-1">
            <Link 
              href="/perfil" 
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors"
            >
              Mi Perfil
            </Link>
            <Link 
              href="/citas" 
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors"
            >
              Mis Citas
            </Link>
            {user.role === 'ADMIN' && (
              <Link 
                href="/admin" 
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-sm text-rose-500 font-bold hover:bg-zinc-800 hover:text-rose-400 transition-colors border-t border-zinc-800/50 mt-1 pt-2"
              >
                ⚙️ Panel Admin
              </Link>
            )}
          </div>
          
          <div className="py-1 border-t border-zinc-800">
            {/* Conectamos la función de cierre de sesión al botón */}
            <button 
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-rose-500 hover:bg-zinc-800 hover:text-rose-400 transition-colors font-medium"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      )}
    </div>
  );
}