// CARREGA DO LOCALSTORAGE AO INICIAR
export let conversoesRealizadas = JSON.parse(localStorage.getItem('conversoes')) || [];


export function registrarConversao(valorOrigem, origem, destino, valorDestino) {
    const conversao = {
        valorOrigem,
        origem,
        destino,
        valorDestino,
        data: new Date().toLocaleDateString('pt-BR'),
        hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        id: crypto.randomUUID(),
    };

    conversoesRealizadas.push(conversao);
    localStorage.setItem('conversoes', JSON.stringify(conversoesRealizadas));

    return conversao;
}


// FUNÇÃO PARA REMOVER UMA CONVERSÃO
export function removerConversao(id) {
    conversoesRealizadas = conversoesRealizadas.filter(conv => conv.id !== id);
    localStorage.setItem('conversoes', JSON.stringify(conversoesRealizadas));
}

