import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition ${scrolled ? "bg-black/70 backdrop-blur" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4 text-white">
        <Link to="/" className="text-2xl font-bold">Hill Resort</Link>
        <div className="space-x-6">
          <Link to="/">Home</Link>
          <Link to="/rooms">Rooms</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
