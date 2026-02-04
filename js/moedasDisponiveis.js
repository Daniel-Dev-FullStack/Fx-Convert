import { apiKey } from "./main.js";

export const selectsMoedas = document.getElementsByClassName("moedas");

// FUNÇÃO PARA BUSCAR AS MOEDAS DISPONÍVEIS NA API E PREENCHER O SELECT COM ELAS
export async function carregarMoedas() {
    const url = `https://v6.exchangerate-api.com/v6/${apiKey}/codes`;

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (dados.result === "success") {
            const codigos = dados.supported_codes;

            Array.from(selectsMoedas).forEach(select => {
                codigos.forEach(([codigo, nome]) => {
                    const option = document.createElement("option");
                    option.value = codigo;
                    option.textContent = `${codigo} - ${nome}`;
                    select.appendChild(option);
                });

                select.value = "USD";
            });
        }
        return true;
    } catch (error) {
        console.error("Erro ao buscar moedas:", error);
    }
}


