import { apiKey } from "./main.js";


// FUNÇÃO DE CHAMADA À API, PUXA AS TAXAS DAS MOEDAS SELECIONADAS NOS SELECTS PARA FINS DE CALCULO
export async function puxarTaxas(moedaOrigem, moedaDestino) {
    const url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${moedaOrigem}`;

    try {
        const resposta = await fetch(url);
        const data = await resposta.json();

        if (data.result === 'success') {
            return data.conversion_rates[moedaDestino];
        } else {
            console.error('Erro da API:', data);
        }
    } catch (error) {
        console.error('Erro ao buscar taxas:', error);
    }
}
