import { conversoesRealizadas, removerConversao } from "./registrarConversao.js";

const listaHistorico = document.querySelector('.historico-conversoes');

// FUNÇÃO PARA RENDERIZAR UMA CONVERSÃO
export function renderizarConversao(conversao) {
  const li = document.createElement('li');
  li.dataset.id = conversao.id;
  li.classList.add('conversao');

  li.innerHTML = `
        <article class="registro-conversao">
            <p class="valores-conversao">
                <span class="origem">
                    <abbr>${conversao.origem}</abbr>
                    <data>${conversao.valorOrigem}</data>
                </span>
                <span aria-hidden="true"> → </span>
                <span class="destino">
                    <abbr>${conversao.destino}</abbr>
                    <data>${conversao.valorDestino}</data>
                </span>
            </p>
            <time class="data-conversao">
                ${conversao.data} ${conversao.hora ? `às ${conversao.hora}` : ''}
            </time>
            <button type="button" class="deletar-conversao" aria-label="Excluir conversão">
                ✕
            </button>
        </article>
    `;

  // APAGA CONVERSÃO AO APERTAR NO BOTÃO
  const deleteBtn = li.querySelector('.deletar-conversao');
  deleteBtn.addEventListener('click', () => {
    removerConversao(conversao.id);
    li.remove();
  });

  listaHistorico.prepend(li);
}


// FUNÇÃO PARA RENDERIZAR TODO O HISTÓRICO
export function renderizarHistoricoCompleto() {

  // LIMPA TUDO ANTES DE RENDERIZAR PARA EFITAR DUPLICATE
  listaHistorico.innerHTML = '';


  const conversoesOrdenadas = [...conversoesRealizadas];

  // RENDERIZA CADA CONVERSÃO
  conversoesOrdenadas.forEach(conversao => {
    renderizarConversao(conversao);
  });
}
