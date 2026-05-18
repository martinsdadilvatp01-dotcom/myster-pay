function switchAuth(type) {
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');

    if (type === 'login') {
        formLogin.style.display = 'block';
        formRegister.style.display = 'none';
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
    } else {
        formLogin.style.display = 'none';
        formRegister.style.display = 'block';
        tabLogin.classList.remove('active');
        tabRegister.classList.add('active');
    }
}

function handleAuth(event, type) {
    event.preventDefault();

    if (type === 'login') {
        const user = document.getElementById('login-username').value.trim();
        const pass = document.getElementById('login-password').value;

        // Regra de Redirecionamento Administrativo
        if (user === 'ADMIN' && pass === 'ADMIN_02') {
            localStorage.setItem('myster_role', 'admin');
            localStorage.setItem('myster_user', 'Administrador');
            window.location.href = 'admin.html';
        } else {
            localStorage.setItem('myster_role', 'user');
            localStorage.setItem('myster_user', user);
            window.location.href = 'dashboard.html';
        }
    } else {
        const user = document.getElementById('reg-username').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const pass = document.getElementById('reg-password').value;

        if (pass.length < 6) {
            alert('A senha deve conter no mínimo 6 caracteres.');
            return;
        }

        alert('Conta criada com sucesso! Faça seu login.');
        switchAuth('login');
    }
}