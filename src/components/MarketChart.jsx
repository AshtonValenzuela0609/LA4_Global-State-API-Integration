import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const MarketChart = ({ coins }) => {
  const chartData = coins.map((coin) => ({
    name: coin.symbol.toUpperCase(),
    price: coin.current_price,
  }));

  return (
    <div className="bg-gray-800 rounded-xl p-4 mt-6 shadow-md h-80 w-full">
      <h2 className="text-white font-bold text-lg mb-3">Price Comparison (USD)</h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip
            contentStyle={{ backgroundColor: "#1e293b", border: "none", color: "white" }}
          />
          <Bar dataKey="price" fill="#22d3ee" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MarketChart;