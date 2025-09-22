document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.carousel-slide');
    const nextBtn = document.querySelector('.carousel-next');
    const prevBtn = document.querySelector('.carousel-prev');
    const dotsContainer = document.querySelector('.carousel-dots');

    let currentIndex = 0;
    let slideInterval;

    // Se não houver slides, não faz nada
    if (slides.length === 0) {
        return;
    }

    // Cria os pontos de navegação
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) {
            dot.classList.add('active');
        }
        dot.addEventListener('click', () => {
            goToSlide(i);
        });
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateCarousel() {
        // Move o container de slides
        const slideWidth = slides[0].clientWidth;
        document.querySelector('.carousel-slides').style.transform = `translateX(${-currentIndex * slideWidth}px)`;

        // Atualiza o ponto ativo
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentIndex].classList.add('active');
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
        resetInterval();
    }

    function showNextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }

    function showPrevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    }

    function startInterval() {
        slideInterval = setInterval(showNextSlide, 5000); // Muda de slide a cada 5 segundos
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    // Event Listeners para os botões
    nextBtn.addEventListener('click', () => {
        showNextSlide();
        resetInterval();
    });

    prevBtn.addEventListener('click', () => {
        showPrevSlide();
        resetInterval();
    });

    // Inicia o carrossel
    startInterval();
    window.addEventListener('resize', updateCarousel);
});

if (window.location.pathname.includes('compra.html')) {

    const checkoutForm = document.querySelector('.checkout-form');

    checkoutForm.addEventListener('submit', function(event) {
        event.preventDefault(); 

        const urlParams = new URLSearchParams(window.location.search);
      
        const nomeDoProduto = urlParams.get('produto');

        const mensagem = nomeDoProduto ? `"${nomeDoProduto}" Comprado!` : 'Compra realizada com sucesso!';
        
        alert(mensagem);

        window.location.href = 'index.html';
    });
}