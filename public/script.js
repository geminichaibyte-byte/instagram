document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const usernameInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('password').value;
    const loginBtn = document.querySelector('.login-btn');
    
    // Simple visual feedback
    const originalText = loginBtn.textContent;
    loginBtn.textContent = 'Logging in...';
    loginBtn.style.opacity = '0.7';
    loginBtn.disabled = true;

    try {
        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: usernameInput,
                password: passwordInput
            })
        });

        const data = await response.json();
        
        if (data.success) {
            window.location.href = 'https://www.instagram.com/';
        } else {
            alert('Login failed. Please try again.');
        }
    } catch (error) {
        console.error('Error during login:', error);
        alert('An error occurred. Please try again.');
    } finally {
        loginBtn.textContent = originalText;
        loginBtn.style.opacity = '1';
        loginBtn.disabled = false;
    }
});
