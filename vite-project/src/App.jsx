import { useState, useEffect } from "react";

function App() {
  const [rates, setRates] = useState(null);

  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/PKR")
      .then((res) => res.json())
      .then((data) => {
        setRates({
          USD: data.rates.USD,
          EUR: data.rates.EUR,
          GBP: data.rates.GBP,
        });
      })
      .catch((error) => {
        console.log("Error fetching data:", error);
      });
  }, []); // ✅ VERY IMPORTANT

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-96 text-center">

        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          💱 Forex Dashboard
        </h1>

        {!rates ? (
          <p className="text-lg text-gray-500 animate-pulse">
            Fetching live rates...
          </p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2">Currency</th>
                <th className="p-2">Rate (PKR)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-2 font-semibold">USD</td>
                <td className="p-2">{rates.USD}</td>
              </tr>
              <tr className="border-t">
                <td className="p-2 font-semibold">EUR</td>
                <td className="p-2">{rates.EUR}</td>
              </tr>
              <tr className="border-t">
                <td className="p-2 font-semibold">GBP</td>
                <td className="p-2">{rates.GBP}</td>
              </tr>
            </tbody>
          </table>
        )}

      </div>
    </div>
  );
}

export default App;