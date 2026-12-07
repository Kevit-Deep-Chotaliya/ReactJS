import { useEffect, useState } from "react";
import CurrencyDropdown from "./Dropdown";
import { HiOutlineSwitchHorizontal } from "react-icons/hi";

const CurrencyConverter = () => {

    const [currencies, setCurrencies] = useState([]);
    const [amount, setAmount] = useState(1);
    const [fromCurrency, setFromCurrency] = useState("USD");
    const [toCurrency, setToCurrency] = useState("INR");
    const [convertedAmount, setConvertedAmount] = useState(null);
    const [converting, setConverting] = useState(false);
    const [favorites, setFavorites] = useState(
        JSON.parse(localStorage.getItem("favorites")) || []
    )

    // Currencies -> https://api.frankfurter.app/currencies
    const fetchCurrencies = async () => {
        try {
            const res = await fetch("https://api.frankfurter.dev/v1/currencies");
            if (!res.ok) {
                throw new Error(`HTTP Error: ${res.status}`);
            }
            const data = await res.json();
            setCurrencies(Object.keys(data));
        } catch (error) {
            console.error("Error while fetching", error);
        }
    }

    useEffect(() => {
        fetchCurrencies();
    }, [])


    // Conversion -> https://api.frankfurter.app/latest?amount=1&from=USD&to=INR
    const convertCurrency = async () => {
        if (!amount) return
        setConverting(true);

        try {
            const res = await fetch(
                `https://api.frankfurter.dev/v1/latest?base=${fromCurrency}&symbols=${toCurrency}`
            );

            const data = await res.json();
            console.log(data)
            setConvertedAmount(data.rates[toCurrency] + " " + toCurrency);
        } catch (error) {
            console.error("Error while fetching", error);
        } finally {
            setConverting(false);
        }
    }

    const handleFavorite = (currency) => {
        let updatedFavorites = [...favorites];

        if (favorites.includes(currency)) {
            updatedFavorites = updatedFavorites.filter((fav) => fav !== currency)
        } else {
            updatedFavorites.push(currency);
        }
        setFavorites(updatedFavorites);
        localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    }

    const switchCurrency = () => {
        setFromCurrency(toCurrency)
        setToCurrency(fromCurrency)
    }

    return (
        <div className="max-w-xl mx-auto my-10 rounded-lg bg-white p-5 shadow-md">
            <h2 className="mb-5 text-2xl font-semibold text-gray-700">
                Currency Converter
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <CurrencyDropdown
                    currencies={currencies}
                    favorites={favorites}
                    title="From:"
                    currency={fromCurrency}
                    setCurrency={setFromCurrency}
                    handleFavorite={handleFavorite} />

                <div className="flex justify-center -mb-5 sm:mb-0">
                    <button onClick={switchCurrency} className="p-2 border rounded-full bg-gray-200 cursor-pointer hover:bg-gray-300">
                        <HiOutlineSwitchHorizontal className="text-xl text-gray-700" />
                    </button>
                </div>

                <CurrencyDropdown
                    currencies={currencies}
                    favorites={favorites}
                    title="To:"
                    currency={toCurrency}
                    setCurrency={setToCurrency}
                    handleFavorite={handleFavorite} />
            </div>

            <div className="mt-4">
                <label
                    htmlFor="amount"
                    className="block text-sm font-medium text-gray-700">
                    Amount:
                </label>
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full border border-gray-300 p-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2" />
            </div>

            <div className="flex justify-end mt-6">
                <button
                    onClick={convertCurrency}
                    className={`bg-indigo-600 px-5 py-2 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
                                ${converting ? "animate-pulse" : ""}`}>
                    Convert
                </button>
            </div>

            {convertedAmount && (
                <div className="mt-4 text-lg font-medium text-green-700 text-center">
                    Converted Amount: {convertedAmount}
                </div>
            )}

        </div>
    )
}

export default CurrencyConverter