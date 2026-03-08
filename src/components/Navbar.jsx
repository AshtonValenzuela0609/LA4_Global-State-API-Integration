import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-indigo-900 text-white p-4 flex justify-between items-center shadow-md sticky top-0 z-50">
      <h1 className="text-2xl font-bold tracking-widest">CRYPTO-PULSE</h1>
      <div className="flex gap-6">
        <Link to="/" className="hover:text-cyan-400">Market</Link>
        <Link to="/analysis" className="hover:text-cyan-400">Analysis</Link>
      </div>
    </nav>
  );
};

export default Navbar;