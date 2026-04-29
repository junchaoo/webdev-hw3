import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function NaviBarButton() 
{
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-5 py-4 sticky top-0 bg-black/95 border-b border-neutral-800 z-50">
      
        <img 
        className="w-[120px] md:w-[150px] md:absolute md:top-6 md:left-8" 
        src="/restaurant logo.png" 
        alt="The Grill Logo" 
        />

      <button 
        className="text-white text-4xl md:hidden ml-auto cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        &#9776;
      </button>

      <ul className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:static top-full left-0 w-full md:w-auto bg-black/95 md:bg-transparent p-5 md:p-0 gap-4 md:gap-20 text-center md:flex-grow md:justify-center`}>
        <li className="text-2xl text-white">
            <Link to="/" className="block p-4 hover:bg-neutral-900 transition-colors" onClick={() => setIsOpen(false)}>Home</Link>
        </li>
        <li className="text-2xl text-white">
            <Link to="/menu" className="block p-4 hover:bg-neutral-900 transition-colors" onClick={() => setIsOpen(false)}>Menu</Link>
        </li>
        <li className="text-2xl text-white">
            <Link to="/about" className="block p-4 hover:bg-neutral-900 transition-colors" onClick={() => setIsOpen(false)}>About</Link>
        </li>
        <li className="text-2xl text-white">
            <Link to="/contact" className="block p-4 hover:bg-neutral-900 transition-colors" onClick={() => setIsOpen(false)}>Contact</Link>
        </li>
      </ul>
    </nav>
  );
}