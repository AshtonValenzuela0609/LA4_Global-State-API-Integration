import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 text-white p-5 flex justify-between items-center shadow-lg sticky top-0 z-50">
      <h1 className="text-2xl font-bold tracking-wider">CRYPTO-PULSE</h1>
      <div className="flex gap-6 text-lg">
        <Link to="/" className="hover:text-cyan-400 transition-colors">Market</Link>
        <Link to="/analysis" className="hover:text-cyan-400 transition-colors">Analysis</Link>
      </div>
    </nav>
  );
};

export default Navbar;