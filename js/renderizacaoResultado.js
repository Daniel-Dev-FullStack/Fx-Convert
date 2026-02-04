import { calcularConversao } from "./calculoConversao.js";
import { numeroResultadoConversao } from "./main.js";

// FUNÇÃO DE RENDERIZAÇÃO DE RESULTADO
export async function renderizarResultado() {
    try {
        const resultado = await calcularConversao();

        if (resultado === null || resultado === undefined || resultado === '' || isNaN(resultado)) {
            numeroResultadoConversao.textContent = "0.00";
        } else {
            numeroResultadoConversao.textContent = Number(resultado).toFixed(2);
        }



    } catch (error) {
        console.error("Erro ao carregar resultado:", error);
    }
}
