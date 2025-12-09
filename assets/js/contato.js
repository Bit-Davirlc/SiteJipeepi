document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formContato');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio real por enquanto

        // Simulação de validação e feedback
        const nome = document.getElementById('nomeContato').value;
        const btn = form.querySelector('button');
        const originalText = btn.innerText;

        // Feedback visual de "Enviando..."
        btn.innerText = "Enviando...";
        btn.disabled = true;

        setTimeout(() => {
            alert(`Obrigado, ${nome}! Sua mensagem foi recebida pelo sistema JIPEEPI.\nEntraremos em contato em breve.`);
            form.reset();
            btn.innerText = originalText;
            btn.disabled = false;
        }, 1500);
    });
});