import { useState, useRef, useEffect, useMemo } from "react";
import { useFetchCrypto } from "../hooks/useFetchCrypto";
import { useCrypto } from "../context/CryptoContext";
import MarketChart from "../components/MarketChart";
import CryptoCalculator from "../components/CryptoCalculator";

const Home = () => {
  const { coins } = useCrypto();
  const { loading, error } = useFetchCrypto();
  const [search, setSearch] = useState("");
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filteredCoins = useMemo(() => {
    return coins.filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.symbol.toLowerCase().includes(search.toLowerCase())
    );
  }, [coins, search]);

  if (loading) return <p className="text-white p-4">Scanning Blockchain...</p>;
  if (error) return <p className="text-red-500 p-4">{error}</p>;

  return (
    <div className="bg-gray-900 min-h-screen p-4">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search Coin..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-2 mb-4 rounded w-full text-black"
      />

      <MarketChart coins={filteredCoins} />
      <CryptoCalculator />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
        {filteredCoins.map((coin) => (
          <div
            key={coin.id}
            className="bg-gray-800 p-4 rounded-xl shadow hover:scale-105 transition-transform"
          >
            <h3 className="text-white font-bold text-lg">{coin.name}</h3>
            <p>Symbol: {coin.symbol.toUpperCase()}</p>
            <p>Price: ${coin.current_price.toLocaleString()}</p>
            <p
              className={
                coin.price_change_percentage_24h >= 0
                  ? "text-green-400"
                  : "text-red-500"
              }
            >
              24h: {coin.price_change_percentage_24h.toFixed(2)}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;