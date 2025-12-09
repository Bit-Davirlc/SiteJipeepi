document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. FUNÇÕES DE MÁSCARA (Formatação Automática) ---
    
    // Máscara CPF: 000.000.000-00
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, ""); // Remove tudo que não é dígito
            value = value.replace(/(\d{3})(\d)/, "$1.$2");
            value = value.replace(/(\d{3})(\d)/, "$1.$2");
            value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
            e.target.value = value;
        });
    }

    // Máscara Celular: (00) 00000-0000
    const celInput = document.getElementById('celular');
    if (celInput) {
        celInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, "");
            value = value.replace(/^(\d{2})(\d)/g, "($1) $2");
            value = value.replace(/(\d)(\d{4})$/, "$1-$2");
            e.target.value = value;
        });
    }

    // Máscara CEP: 00000-000
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, "");
            value = value.replace(/^(\d{5})(\d)/, "$1-$2");
            e.target.value = value;
        });
    }

    // --- 2. LÓGICA DO UPLOAD (Mostrar nome do arquivo selecionado) ---
    
    const fileInputReal = document.getElementById('comprovante');
    const fileNameDisplay = document.getElementById('file-name-display');

    if (fileInputReal && fileNameDisplay) {
        fileInputReal.addEventListener('change', function() {
            if (this.files && this.files.length > 0) {
                // Se tem arquivo, mostra o ícone e o nome
                fileNameDisplay.textContent = "📄 " + this.files[0].name;
                fileNameDisplay.classList.add('has-file'); // Adiciona cor verde
            } else {
                // Se o usuário cancelou a seleção
                fileNameDisplay.textContent = "Nenhum arquivo selecionado";
                fileNameDisplay.classList.remove('has-file');
            }
        });
    }

    // --- 3. VALIDAÇÃO E ENVIO ---

    const form = document.getElementById('formInscricao');

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Impede o envio real para teste

            // Validação Simples do Arquivo
            const fileInput = document.getElementById('comprovante');
            
            // Verifica se algum arquivo foi selecionado
            if (fileInput.files.length === 0) {
                alert('Por favor, anexe o comprovante de pagamento.');
                return false;
            }

            const filePath = fileInput.value;
            const allowedExtensions = /(\.pdf)$/i;

            if (!allowedExtensions.exec(filePath)) {
                alert('Por favor, envie o comprovante apenas no formato PDF.');
                fileInput.value = '';
                fileNameDisplay.textContent = "Nenhum arquivo selecionado"; // Reseta o texto
                fileNameDisplay.classList.remove('has-file');
                return false;
            }

            // Validação de Tamanho (Ex: 100MB = 100 * 1024 * 1024 bytes)
            if (fileInput.files[0].size > 104857600) { 
                alert('O arquivo é muito grande. O máximo permitido é 100MB.');
                fileInput.value = '';
                return false;
            }

            // Simulação de Sucesso
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = "Enviando...";
            btn.disabled = true;

            setTimeout(() => {
                alert('Inscrição realizada com sucesso!\nVocê receberá um e-mail de confirmação.');
                
                // Limpa o formulário
                form.reset(); 
                
                // Limpa visualmente o nome do arquivo selecionado
                if (fileNameDisplay) {
                    fileNameDisplay.textContent = "Nenhum arquivo selecionado";
                    fileNameDisplay.classList.remove('has-file');
                }

                btn.innerText = originalText;
                btn.disabled = false;
            }, 2000);
        });
    }
});