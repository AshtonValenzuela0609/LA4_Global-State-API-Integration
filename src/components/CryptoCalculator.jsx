import { useState, useMemo } from "react";
import { useCrypto } from "../context/CryptoContext";

const CryptoCalculator = () => {
  const { coins } = useCrypto();
  const [amount, setAmount] = useState("");
  const [selectedCoin, setSelectedCoin] = useState(coins[0]?.id || "");

  const cryptoAmount = useMemo(() => {
    if (!amount || !selectedCoin) return 0;
    const coin = coins.find((c) => c.id === selectedCoin);
    if (!coin) return 0;
    return parseFloat(amount) / coin.current_price;
  }, [amount, selectedCoin, coins]);

  return (
    <div className="bg-gray-800 p-4 rounded-xl mt-6 shadow-md">
      <h2 className="text-white font-bold text-lg mb-3">Crypto Calculator</h2>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="number"
          placeholder="Enter amount in USD"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="p-2 rounded flex-1 text-black"
        />
        <select
          value={selectedCoin}
          onChange={(e) => setSelectedCoin(e.target.value)}
          className="p-2 rounded flex-1"
        >
          {coins.map((coin) => (
            <option key={coin.id} value={coin.id}>
              {coin.name} ({coin.symbol.toUpperCase()})
            </option>
          ))}
        </select>
      </div>
      <p className="text-white mt-3">
        You can buy:{" "}
        <span className="font-bold text-cyan-400">
          {cryptoAmount.toFixed(6)} {coins.find((c) => c.id === selectedCoin)?.symbol.toUpperCase()}
        </span>
      </p>
    </div>
  );
};

export default CryptoCalculator;