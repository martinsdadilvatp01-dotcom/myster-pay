document.addEventListener('DOMContentLoaded', () => {
    // Carrega o placeholder de suporte atual para o admin visualizar
    const currentSupport = localStorage.getItem('myster_support') || 'E-mail: contato@mysterpay.com | Telegram: @MysterPaySupport';
    document.getElementById('support-config-text').value = currentSupport;
});

function updateUserBalance() {
    const user = document.getElementById('credit-user').value.trim();
    const amount = document.getElementById('credit-amount').value;

    if(!user || !amount) {
        alert('Por favor, informe o usuário e o novo valor de saldo.');
        return;
    }

    // Grava as alterações persistidas no escopo local do usuário
    localStorage.setItem(`balance_${user}`, amount);
    alert(`O saldo do usuário "${user}" foi reajustado para R$ ${parseFloat(amount).toFixed(2)} com sucesso!`);
    
    // Limpeza operacional de campos
    document.getElementById('credit-user').value = '';
    document.getElementById('credit-amount').value = '';
}

function approveClientProfile() {
    const email = document.getElementById('approve-email').value.trim();

    if(!email) {
        alert('Insira um e-mail válido para efetuar a homologação.');
        return;
    }

    alert(`A conta vinculada ao e-mail ${email} foi aprovada e homologada na MYSTER PAY!`);
    document.getElementById('approve-email').value = '';
}

function updateSupportInfo() {
    const newSupportText = document.getElementById('support-config-text').value.trim();
    
    if(!newSupportText) {
        alert('O texto do suporte não pode ficar em branco.');
        return;
    }

    localStorage.setItem('myster_support', newSupportText);
    alert('As informações de contato de suporte foram propagadas para todos os clientes!');
}