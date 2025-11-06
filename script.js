// Log quando o site carrega
console.log("Site Dias Portões carregado com sucesso!");

// Fade-in animado para cards de serviços
const cards = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

cards.forEach(card => {
    observer.observe(card);
});