import '../css/app.css'
import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';


createInertiaApp({
        resolve: (name) => {
                const pages = import.meta.glob('./pages/**/*.jsx', { eager: true });
                return pages[`./pages/${name}.jsx`];
        },

        setup({ el, App, props }) {
                createRoot(el).render(<App {...props} />);
        },

});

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

