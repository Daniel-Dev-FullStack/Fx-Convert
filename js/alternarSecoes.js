const botoesAbas = document.querySelectorAll('.tab');
const paginas = document.querySelectorAll('.pagina');

// FUNÇÃO PARA ATIVAR ABA E SALVAR NO STORAGE
function ativarAba(abaId) {

    // REMOVE CLASSE "ATIVA" DE TODOS
    botoesAbas.forEach(btn => btn.classList.remove('ativo'));
    paginas.forEach(secao => secao.classList.remove('pagina-ativo'));

    // ADICIONA CLASSE "ATIVA" APENAS AO SELECIONADO
    const botaoSelecionado = document.querySelector(`[data-pagina="${abaId}"]`);
    const secaoAlvo = document.getElementById(abaId);

    if (botaoSelecionado) botaoSelecionado.classList.add('ativo');
    if (secaoAlvo) secaoAlvo.classList.add('pagina-ativo');

    // SALVA NO LOCALSTORAGE
    localStorage.setItem('abaAtiva', abaId);
}

// ADICIONA EVENTO DE CLIQUE
botoesAbas.forEach(botao => {
    botao.addEventListener('click', () => {
        const abaAlvo = botao.getAttribute('data-pagina');
        ativarAba(abaAlvo);
    });
});


// RECUPERA AO CARREGAR A PÁGINA
window.addEventListener('DOMContentLoaded', () => {
    const abaSalva = localStorage.getItem('abaAtiva');
    if (abaSalva) {
        ativarAba(abaSalva);
    } else if (botoesAbas.length > 0) {
        // Opcional: Ativa a primeira aba por padrão se não houver salvo
        ativarAba(botoesAbas[0].getAttribute('data-pagina'));
    }
});

