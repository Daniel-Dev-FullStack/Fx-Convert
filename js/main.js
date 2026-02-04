import { calcularConversao } from "./calculoConversao.js";
import { renderizarResultado } from "./renderizacaoResultado.js";
import { renderizarEscolhaMoedas } from "./renderizacaoEscolhas.js";
import { selectsMoedas, carregarMoedas } from "./moedasDisponiveis.js";
import { registrarConversao } from "./registrarConversao.js";
import { renderizarConversao, renderizarHistoricoCompleto } from "./renderizarHistorico.js"
import { inverterValores } from "./inverterValores.js";

export const apiKey = '00cbe4bf399cee8f9b96c41e';

// VARIÁVEIS DE DOM PARA USAR EM OUTROS BLOCOS/ARQUIVOS
export let valorSolicitado = document.querySelector('.valor-solicitado');
export let numeroResultadoConversao = document.querySelector('.resultado-value');
export let moedaOrigem = document.querySelector('.moeda-origem');
export let moedaDestino = document.querySelector('.moeda-destino');
export const botaoInverterValores = document.querySelector('.inverter');
export const botaoSalvarHistorico = document.querySelector('.salvar-historico');


carregarMoedas();
renderizarHistoricoCompleto()

// AO MUDAR O VALOR DO INPUT DE CONVERSÃO, EXECUTAR TAIS FUNÇÕES
valorSolicitado.addEventListener("input", () => {
    calcularConversao();
    renderizarResultado();
});

// AO MUDAR O VALOR DO SELECT, EXECUTAR TÃIS FUNÇÕES
Array.from(selectsMoedas).forEach(select => {
    select.addEventListener("change", () => {
        renderizarEscolhaMoedas()
        calcularConversao();
        renderizarResultado();
    })
});

botaoInverterValores.addEventListener('click', () => {
    inverterValores()
    calcularConversao()
    renderizarResultado()
    renderizarEscolhaMoedas()
})


// AO CLICAR NO BOTÃO SALVAR, RENDERIZE A CONVERSÃO NO HISTÓRICO
botaoSalvarHistorico.addEventListener('click', function () {
    let valorOrigem = valorSolicitado.value

    if (!valorOrigem) {
        alert('Por favor forneça um valor');
        return
    }

    let origem = moedaOrigem.value
    let destino = moedaDestino.value
    let valorDestino = numeroResultadoConversao.textContent
    let conversao = registrarConversao(valorOrigem, origem, destino, valorDestino)
    renderizarConversao(conversao)
})
