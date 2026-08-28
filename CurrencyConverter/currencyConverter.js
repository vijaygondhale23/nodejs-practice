import https from 'https';
import chalk from 'chalk';
import readline from 'readline';

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
})

const apiKey =  'bbe309a9ce67607af23caaec';
const url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`;


const convertCurrency = (amount, rate) => {
    return (amount * rate).toFixed(2);
}


https.get(url, (response) => {
    let data = "";
    response.on('data', (chunk) => {
        data = data + chunk;
    });
    response.on('end', () => {
        const rates = JSON.parse(data).conversion_rates;
        rl.question("Enter the amount in USD: ", (amount) => {
            rl.question('Enter the target Currency (e.g., INR, EUR, NPR): ', (currency) => {
                const rate = rates[currency.toUpperCase()];
                if(rate){
                    console.log(chalk.blue.bgRed.bold(`${amount} USD is approximately ${convertCurrency(amount, rate)} ${currency}`))
                } else {
                    console.log(`Invalid Currency Code`)
                }
                rl.close();
            })
        })
    })
})