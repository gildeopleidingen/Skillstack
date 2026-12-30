//
//
document.querySelector('#hello-button')?.addEventListener('click', function(e) {
        alert('Javascript is working!');

});


document.addEventListener('DOMContentLoaded', () => {
        const button = document.querySelector('#github-login-button');
        console.log('GitHub button found:', button);

        button?.addEventListener('click', () => {
                window.location.href = '/auth/github/redirect';
        });
});

