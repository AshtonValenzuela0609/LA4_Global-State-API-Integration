import { useCrypto } from '../context/CryptoContext';
import { useFetchCrypto } from '../hooks/useFetchCrypto';
import MarketChart from '../components/MarketChart';
const Home = () => {
  const { loading, error } = useFetchCrypto();
  const searchRef = useRef();
  const [search, setSearch] = useState('');

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  return (
    <div className="p-5">
      <input
        ref={searchRef}
        type="text"
        placeholder="Search coin..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="p-2 rounded border border-gray-400 mb-4 w-full"
      />
      {loading && <p className="text-white">Scanning Blockchain...</p>}
      {error && <p className="text-red-500">{error}</p>}
      <MarketChart />
    </div>
  );
};

export default Home;