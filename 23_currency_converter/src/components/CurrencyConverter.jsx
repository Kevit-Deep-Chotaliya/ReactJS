import { useEffect, useState } from "react";

const CurrencyConverter = () => {

    const [currencies, setCurrencies] = useState([]);

    // Currencies -> https://api.frankfurter.app/currencies
    const fetchCurrencies = async () => {
        try {
            const res = await fetch("https://api.frankfurter.app/currencies");
            const data = await res.json();

            setCurrencies(Object.keys(data));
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
        <div>CurrencyConverter</div>
    )
}

export default CurrencyConverter