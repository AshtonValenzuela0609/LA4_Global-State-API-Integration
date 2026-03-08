import { useRef, useEffect } from 'react';
import { useCrypto } from '../context/CryptoContext';
import { useFetchCrypto } from '../hooks/useFetchCrypto';
import MarketChart from '../components/MarketChart';

const Home = () => {
  const { search, setSearch, coins } = useCrypto();
  const searchRef = useRef();
  const { loading, error } = useFetchCrypto();

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <input
        type="text"
        ref={searchRef}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search crypto..."
        className="p-2 w-full max-w-md rounded-md border border-gray-600 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
      />

      {loading && <p className="mt-4 text-white">Scanning Blockchain...</p>}
      {error && <p className="mt-4 text-red-500">{error}</p>}

      <MarketChart />

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCoins.map((coin) => (
          <div key={coin.id} className="bg-gray-800 p-4 rounded-xl flex justify-between items-center">
            <div>
              <p className="text-white font-semibold">{coin.name}</p>
              <p className={`font-bold ${coin.price_change_percentage_24h > 0 ? 'text-green-400' : 'text-red-500'}`}>
                ${coin.current_price} ({coin.price_change_percentage_24h.toFixed(2)}%)
              </p>
            </div>
            <img src={coin.image} alt={coin.name} className="w-10 h-10" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;