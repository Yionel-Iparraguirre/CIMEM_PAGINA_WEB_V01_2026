(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').css('top', '0px');
        } else {
            $('.sticky-top').css('top', '-100px');
        }
    });
    
    
    // Dropdown on mouse hover
    const $dropdown = $(".dropdown");
    const $dropdownToggle = $(".dropdown-toggle");
    const $dropdownMenu = $(".dropdown-menu");
    const showClass = "show";
    
    $(window).on("load resize", function() {
        if (this.matchMedia("(min-width: 992px)").matches) {
            $dropdown.hover(
            function() {
                const $this = $(this);
                $this.addClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "true");
                $this.find($dropdownMenu).addClass(showClass);
            },
            function() {
                const $this = $(this);
                $this.removeClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "false");
                $this.find($dropdownMenu).removeClass(showClass);
            }
            );
        } else {
            $dropdown.off("mouseenter mouseleave");
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        margin: 24,
        dots: true,
        loop: true,
        nav : false,
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });
    
})(jQuery);

$(document).ready(function() {
        var owl = $('.header-carousel');
        $('.carousel-control-left').click(function(e) {
            e.preventDefault();
            owl.trigger('prev.owl.carousel');
        });
        $('.carousel-control-right').click(function(e) {
            e.preventDefault();
            owl.trigger('next.owl.carousel');
        });
});
    $(".header-carousel").owlCarousel({
        autoplay: true,
        autoplayTimeout: 5000,
        smartSpeed: 1500,
        items: 1,
        dots: true, /* <--- REVISA QUE ESTÉ EN TRUE Y TENGA COMA */
        loop: true,
        nav : false
    });
// Inicialización del Carrusel del Equipo
$(document).ready(function(){
    $(".equipo-carousel").owlCarousel({
        items: 1, // Muestra un miembro por diapositiva como solicitaste
        loop: true,
        margin: 10,
        nav: true, // Habilitar flechas de navegación
        navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'], // Iconos de flechas personalizados
        dots: true, // Mantener puntos de paginación
        autoplay: true,
        autoplayTimeout: 5000,
        responsive:{
            0:{
                items:1
            },
            768:{
                items:1
            },
            992:{
                items:1
            }
        }
    });
});

let slideIndex = 0;
    const slides = document.querySelectorAll(".evento-slide");
    let autoPlayInterval;

    function mostrarEvento(n) {
        // Quitamos la clase active de todos
        slides.forEach(slide => slide.classList.remove("active"));
        
        // Calculamos el índice (si se pasa del límite, vuelve al inicio o al final)
        slideIndex = (n + slides.length) % slides.length;
        
        // Mostramos el slide actual
        slides[slideIndex].classList.add("active");
    }

    function cambiarEvento(direction) {
        mostrarEvento(slideIndex + direction);
        reiniciarAutoPlay(); // Si el usuario hace clic, reiniciamos el temporizador
    }

    // Función para cambiar de evento automáticamente
    function iniciarAutoPlay() {
        autoPlayInterval = setInterval(() => {
            cambiarEvento(1);
        }, 6000); // Cambia cada 6 segundos
    }

    function reiniciarAutoPlay() {
        clearInterval(autoPlayInterval);
        iniciarAutoPlay();
    }

    // Iniciar el slider cuando cargue la página
    document.addEventListener("DOMContentLoaded", () => {
        if(slides.length > 0) {
            iniciarAutoPlay();
        }
    });
    