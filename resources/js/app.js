//
//
document.querySelector('#hello-button')?.addEventListener('click', function(e) {
    alert('Javascript is working!');

});

document.querySelector('#github-login-button')?.addEventListener('click', function(e) {
    // Redirect to GitHub login page
    window.location.href = '/auth/github/redirect';
});
