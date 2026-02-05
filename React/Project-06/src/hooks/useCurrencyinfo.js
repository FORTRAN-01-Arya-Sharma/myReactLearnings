// src/hooks/useCurrencyInfo.js
import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
    const [data, setData] = useState({});

    useEffect(() => {
    if (!currency) return;

    const fetchRates = async () => {
    try {
        const cur = currency.toLowerCase(); // API expects lowercase

        const res = await fetch(
    `https://latest.currency-api.pages.dev/v1/currencies/${cur}.json`
        );

        if (!res.ok) {
            throw new Error(`HTTP Error: ${res.status}`);
        }

        const json = await res.json();

        // Example structure:
        // { "usd": { "inr": 83.1, "eur": 0.92 } }

        setData(json[cur] || {});
        } catch (error) {
        console.error("Currency API Error:", error);
        setData({});
        }
    };

    fetchRates();
    }, [currency]);

    return data;
}

export default useCurrencyInfo;
