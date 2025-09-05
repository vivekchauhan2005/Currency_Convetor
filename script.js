const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const result = document.getElementById('result');
const dateTime = document.getElementById('dateTime');
const onlineStatus = document.getElementById('onlineStatus');
const convertBtn = document.getElementById('convertBtn');

const API_KEY = 'fca_live_HzTrVkGqOYH0Pw1w1ijQtZBbHZdNlKawqmAMpUGi';
const API_URL = `https://api.freecurrencyapi.com/v1/latest?apikey=${API_KEY}`;

// Update date & time
function updateDateTime() {
    const now = new Date();
    dateTime.textContent = now.toLocaleString();
}
setInterval(updateDateTime, 1000);
updateDateTime();

// Fetch currency symbols and rates
let rates = {};

async function fetchCurrencies() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        rates = data.data;

        for (const code in rates) {
            const option1 = document.createElement('option');
            option1.value = code;
            option1.text = code;
            fromCurrency.appendChild(option1);

            const option2 = document.createElement('option');
            option2.value = code;
            option2.text = code;
            toCurrency.appendChild(option2);
        }

        fromCurrency.value = 'USD';
        toCurrency.value = 'EUR';
        onlineStatus.textContent = 'Online';
        onlineStatus.style.color = 'green';
    } catch (error) {
        console.error('Error fetching currencies:', error);
        onlineStatus.textContent = 'Offline';
        onlineStatus.style.color = 'red';
    }
}

// Convert currency using fetched rates
function convertCurrency() {
    const amount = parseFloat(document.getElementById('amount').value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (!amount || isNaN(amount)) {
        alert('Enter a valid amount');
        return;
    }

    if (!rates[from] || !rates[to]) {
        result.textContent = 'Conversion not available';
        return;
    }

    // Conversion formula
    const convertedAmount = (amount / rates[from]) * rates[to];
    result.textContent = `${amount} ${from} = ${convertedAmount.toFixed(2)} ${to}`;
}

convertBtn.addEventListener('click', convertCurrency);
fetchCurrencies();
