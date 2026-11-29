/* =========================================================
   FUNÇÕES JAVASCRIPT E DINAMISMO - PETSHOP AMIGO FIEL
   Autor: Thiago Rasquin Maia
   ========================================================= */

// 1. FUNÇÃO TEMPORAL (setInterval): Atualiza data, hora e status da loja a cada 1 segundo
function atualizarRelogioEStatus() {
    const agora = new Date();
    
    // Formata data e hora para o padrão brasileiro
    const dataFormatada = agora.toLocaleDateString('pt-BR');
    const horaFormatada = agora.toLocaleTimeString('pt-BR');
    const horaAtual = agora.getHours();

    // Verifica horário comercial (08h às 19h)
    const estaAberto = horaAtual >= 8 && horaAtual < 19;
    const statusTexto = estaAberto 
        ? '<span class="badge bg-success ms-2">Aberto agora</span>' 
        : '<span class="badge bg-danger ms-2">Fechado (Abre às 08h)</span>';

    const elementoRelogio = document.getElementById('relogio-loja');
    if (elementoRelogio) {
        elementoRelogio.innerHTML = `🕒 ${dataFormatada} - ${horaFormatada} ${statusTexto}`;
    }
}

// Inicia o relógio imediatamente e atualiza a cada 1000ms (1 segundo)
atualizarRelogioEStatus();
setInterval(atualizarRelogioEStatus, 1000);

// 2. MANIPULAÇÃO DO FORMULÁRIO DE CADASTRO E AGENDAMENTO
document.addEventListener('DOMContentLoaded', function () {
    const formAgendamento = document.getElementById('form-agendamento');
    const caixaFeedback = document.getElementById('mensagem-confirmacao');

    // Define a data mínima do calendário como o dia de hoje (evita agendamento no passado)
    const campoData = document.getElementById('dataAgendamento');
    if (campoData) {
        const hoje = new Date().toISOString().split('T')[0];
        campoData.setAttribute('min', hoje);
    }

    if (formAgendamento) {
        formAgendamento.addEventListener('submit', function (evento) {
            evento.preventDefault(); // Evita o recarregamento da página

            // Captura os valores preenchidos pelo cliente
            const nomeCliente = document.getElementById('nomeCliente').value;
            const nomePet = document.getElementById('nomePet').value;
            const servico = document.querySelector('input[name="servico"]:checked').value;
            const metodo = document.querySelector('input[name="metodoEntrega"]:checked').value;
            const data = document.getElementById('dataAgendamento').value;
            const hora = document.getElementById('horaAgendamento').value;

            // Formata a data de AAAA-MM-DD para DD/MM/AAAA
            const dataBR = data.split('-').reverse().join('/');

            // Exibe a mensagem dinâmica de confirmação na tela
            caixaFeedback.classList.remove('d-none');
            caixaFeedback.innerHTML = `
                <h5 class="alert-heading">✅ Agendamento Confirmado!</h5>
                <p class="mb-1">Olá, <strong>${nomeCliente}</strong>! O agendamento para o pet <strong>${nomePet}</strong> foi registrado com sucesso.</p>
                <hr>
                <p class="mb-0">
                    <strong>Serviço:</strong> ${servico} | 
                    <strong>Modalidade:</strong> ${metodo} | 
                    <strong>Data/Hora:</strong> ${dataBR} às ${hora}
                </p>
            `;

            // Limpa o formulário após o envio
            formAgendamento.reset();

            // FUNÇÃO TEMPORAL (setTimeout): Oculta a mensagem de sucesso após 12 segundos
            setTimeout(function () {
                caixaFeedback.classList.add('d-none');
            }, 12000);
        });
    }
});