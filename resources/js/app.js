
document.addEventListener('DOMContentLoaded', () => {
        
        // Github login button
        const button = document.querySelector('#github-login-button');
        console.log('GitHub button found:', button);

        button?.addEventListener('click', () => {
                window.location.href = '/auth/github/redirect';
        });

        // Toggle theme button
        const toggle = document.querySelector('#theme-toggle');

        toggle?.addEventListener('click', () => {
                document.body.classList.toggle('dark');
        });
});


