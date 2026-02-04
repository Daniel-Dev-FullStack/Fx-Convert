import { valorSolicitado, moedaOrigem, moedaDestino } from "./main.js";
import { puxarTaxas } from "./puxarTaxasAPI.js";


// FUNÇÃO PARA CALCULAR A CONVERSÃO DAS MOEDAS SELECIONADAS
export async function calcularConversao() {
    try {
        const taxas = await puxarTaxas(moedaOrigem.value, moedaDestino.value);

        let valorNumerico = parseFloat(valorSolicitado.value);
        let calculo = valorNumerico * taxas;

        return calculo;
    } catch (error) {
        console.error("Erro ao buscar taxas:", error);
    }
}
