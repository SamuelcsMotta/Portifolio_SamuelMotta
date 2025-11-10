
const botaoTema = document.getElementById('btnTheme');
const body = document.body;


botaoTema.addEventListener('click', function() {
    body.classList.toggle('dark');
    
    
    if (body.classList.contains('dark')) {
        botaoTema.textContent = '☀️';
    } else {
        botaoTema.textContent = '🌙';
    }
});


const links = document.querySelectorAll('nav a');

links.forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const destino = this.getAttribute('href');
        const secao = document.querySelector(destino);
        
        secao.scrollIntoView({
            behavior: 'smooth'
        });
    });
});