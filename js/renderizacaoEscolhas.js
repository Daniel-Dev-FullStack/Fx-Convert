import { moedaOrigem, moedaDestino } from "./main.js";


// FUNÇÃO PARA RENDERIZAR TODAS AS MOEDAS DISPONÍVEIS NA API
export function renderizarEscolhaMoedas() {

    let simboloMoedaSelecionada = document.querySelector('.atual');
    let descricaoResultadoConversao = document.querySelector('.resultado-desc');

    let moedaOrigemSelecionado = moedaOrigem.options[moedaOrigem.selectedIndex].value;
    let moedaDestinoSelecionado = moedaDestino.options[moedaDestino.selectedIndex].text;

    simboloMoedaSelecionada.textContent = moedaOrigemSelecionado
    descricaoResultadoConversao.textContent = moedaDestinoSelecionado;

}
