// Simulação de progresso de instalação
document.addEventListener('DOMContentLoaded', () => {
    const progressFill = document.querySelector('.progress-fill');
    const loadingText = document.querySelector('.loading-text p');
    
    const messages = [
        'Instalando dependências',
        'Configurando ambiente',
        'Preparando sistema',
        'Finalizando instalação'
    ];
    
    let messageIndex = 0;
    
    // Alterna mensagens a cada 3 segundos
    setInterval(() => {
        messageIndex = (messageIndex + 1) % messages.length;
        loadingText.style.opacity = '0';
        
        setTimeout(() => {
            loadingText.textContent = messages[messageIndex];
            loadingText.style.opacity = '1';
        }, 300);
    }, 3000);
    
    // Adiciona transição suave ao texto
    loadingText.style.transition = 'opacity 0.3s ease';
});
