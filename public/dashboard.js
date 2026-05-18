document.addEventListener('DOMContentLoaded', () => {
    const username = localStorage.getItem('myster_user') || 'Cliente';
    document.getElementById('username-display').innerText = username;
    document.getElementById('avatar-letters').innerText = username.substring(0, 2).toUpperCase();
    document.getElementById('welcome-message').innerText = `Olá, ${username}, seu futuro digital começa aqui.`;

    // Atualização de Saldo persistido pelo painel ADM
    const savedBalance = localStorage.getItem(`balance_${username}`) || '0.00';
    document.getElementById('balance-value').innerText = `R$ ${parseFloat(savedBalance).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;

    // Renderização do canal de suporte
    const infoSuporte = localStorage.getItem('myster_support') || 'E-mail: contato@mysterpay.com | Telegram: @MysterPaySupport';
    document.getElementById('support-text').innerText = infoSuporte;
});

function openDepositModal() {
    document.getElementById('pix-modal').classList.add('active');
}

function closeDepositModal() {
    document.getElementById('pix-modal').classList.remove('active');
    document.getElementById('modal-step-form').style.display = 'block';
    document.getElementById('modal-step-result').style.display = 'none';
}

function executePixGeneration() {
    const amount = document.getElementById('deposit-amount').value;
    const doc = document.getElementById('deposit-doc').value;
    const user = localStorage.getItem('myster_user') || 'Cliente';

    if(!amount || amount <= 0) {
        alert('Insira um valor válido para depósito.');
        return;
    }

    // Consumo do endpoint unificado existente da ElitePay
    fetch('/api/deposit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            amount: parseFloat(amount),
            payerName: user,
            payerDocument: doc,
            email: `${user}@mysterclient.com`
        })
    })
    .then(res => res.json())
    .then(data => {
        // Exibição dos dados retornados pelo gateway
        document.getElementById('res-qr-img').src = data.qrcodeUrl || 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + encodeURIComponent(data.copyPaste);
        document.getElementById('res-copia-cola').value = data.copyPaste;
        
        document.getElementById('modal-step-form').style.display = 'none';
        document.getElementById('modal-step-result').style.display = 'block';
    })
    .catch(err => {
        // Fallback simulado para desenvolvimento caso o backend local esteja offline
        console.warn('Backend offline, gerando mock premium de teste...');
        document.getElementById('res-qr-img').src = 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=MysterPayMockPixCode';
        document.getElementById('res-copia-cola').value = '00020101021126580014br.gov.bcb.pix0136mysterpay-b92c-4734-9276-mockcodev2';
        document.getElementById('modal-step-form').style.display = 'none';
        document.getElementById('modal-step-result').style.display = 'block';
    });
}

function copyPixCode() {
    const input = document.getElementById('res-copia-cola');
    input.select();
    document.execCommand('copy');
    alert('Código Copia e Cola copiado para a área de transferência!');
}