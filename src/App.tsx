import { Routes, Route } from 'react-router-dom';
import NaviBarButton from './components/NaviBarButton';
import Hero from './components/Hero';
import Footer from './components/Footer';
import Menu from './components/Menu';
import About from './components/About'
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <NaviBarButton/>
      
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;