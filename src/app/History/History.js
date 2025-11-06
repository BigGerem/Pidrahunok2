import React, { useState, useEffect } from 'react';
import './style.css';

export default function History() {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const loadHistory = () => {
            const savedHistory = JSON.parse(localStorage.getItem('converterHistory')) || [];
            setHistory(Array.isArray(savedHistory) ? savedHistory : []);
        };

        loadHistory();
        window.addEventListener('storage', loadHistory);
        return () => window.removeEventListener('storage', loadHistory);
    }, []);

    return (
        <div className="history-container">
            <h2>Історія збережень</h2>
            <ul>
                {history.map((item, index) => (
                    <li key={index}>
                        {item.timestamp} - Input: {item.inputValue} {item.fromCurrency}, Output: {item.outputValue} {item.toCurrency}
                    </li>
                ))}
            </ul>
        </div>
    );
} 