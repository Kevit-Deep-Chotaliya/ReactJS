import { useEffect, useState } from "react";

const CurrencyConverter = () => {

    const [currencies, setCurrencies] = useState([]);
    const [amount, setAmount] = useState(1);

    // Currencies -> https://api.frankfurter.app/currencies
    const fetchCurrencies = async () => {
        try {
            const res = await fetch("https://api.frankfurter.dev/v1/currencies");
            if (!res.ok) {
                throw new Error(`HTTP Error: ${res.status}`);
            }
            const data = await res.json();
            setCurrencies(data);
        } catch (error) {
            console.error("Error while fetching", error);
        }
    }

    useEffect(() => {
        fetchCurrencies();
    }, [])

    console.log(currencies);

    // Conversion -> https://api.frankfurter.app/latest?amount=1&from=USD&to=INR

    return (
        <div className="max-w-xl mx-auto my-10 rounded-lg bg-white p-5 shadow-md">
            <h2 className="mb-5 text-2xl font-semibold text-gray-700">
                Currency Converter
            </h2>

            <div>DropDowns</div>

            <div className="mt-4">
                <label
                    htmlFor="amount"
                    className="block text-sm font-medium text-gray-700">
                    Amount:
                </label>
                <input
                    type="number"
                    className="w-full border border-gray-300 p-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2" />
            </div>

            <div className="flex justify-end mt-6">
                <button className="bg-indigo-600 px-5 py-2 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                    Convert
                </button>
            </div>

            <div className="mt-4 text-lg font-medium text-green-700 text-center">
                Converted Amount: 69 USD
            </div>
        </div>
    )
}

export default CurrencyConverter