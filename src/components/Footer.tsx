import React from 'react';
import { Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0B0B0B] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-8">
          {/* Logo */}
          <img 
            src="https://i.ibb.co/LzcDXY5P/logo-arieron-oficial.png" 
            alt="ArieOn Logo"
            className="h-12 w-auto"
          />

          {/* Social Icons */}
          <div className="flex gap-6">
            <a
              href="https://www.instagram.com/patriciaarierep?igsh=amVodzBuMG5peTJ0&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#701fc6] transition-colors"
              aria-label="Instagram Patricia Arierep"
            >
              <Instagram className="h-6 w-6" />
            </a>
            <a
              href="https://www.instagram.com/studioarierep?igsh=dGdmZDR4dnEwbTY5&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#701fc6] transition-colors"
              aria-label="Instagram Studio Arierep"
            >
              <Instagram className="h-6 w-6" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-400 text-sm">
            <p>© 2025 ArieOn - Plataforma de Pilates Autêntico</p>
            <p className="mt-2">Método Arierep® - Todos os direitos reservados</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;