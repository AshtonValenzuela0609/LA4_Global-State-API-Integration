// src/pages/Home.jsx
import { useFetchCrypto } from '../hooks/useFetchCrypto';
import MarketChart from '../components/MarketChart';

export default function Home() {
  const { loading, error } = useFetchCrypto();

  if (loading) return <h2 className="text-white">Scanning Blockchain...</h2>;
  if (error) return <h2 className="text-red-500">{error}</h2>;

  return (
    <div className="p-5">
      <h1 className="text-white text-2xl font-bold">Crypto Market</h1>
      <MarketChart />
    </div>
  );
}