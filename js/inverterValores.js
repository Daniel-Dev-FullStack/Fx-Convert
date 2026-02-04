import { moedaOrigem, moedaDestino } from "./main.js";


// FUNÇÃO PARA INVERTER OS VALORES DOS SELECTS
export function inverterValores() {

    const temp = moedaOrigem.value;


    moedaOrigem.value = moedaDestino.value;

    moedaDestino.value = temp;


}
