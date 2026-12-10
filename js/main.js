(function ($) {
    "use strict";

    // Asegurar que la página siempre cargue arriba al refrescar
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    window.addEventListener('load', function () {
        window.scrollTo(0, 0);
    });

    // loader
    var loader = function () {
        setTimeout(function () {
            if ($('#loader').length > 0) {
                $('#loader').removeClass('show');
            }
        }, 1);
    };
    loader();

    /*MODAL*/
  // Selecciona el modal y la "X" para cerrarlo
  const modal = document.getElementById("videoModal");
  const closeBtn = document.getElementsByClassName("close")[0];

  /* Muestra el modal cuando la página carga y deshabilita el scroll */
    if (!modal) return;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    // Detiene el video, cierra el modal y rehabilita el scroll
    const closeModal = () => {
      const iframe = modal.querySelector('iframe');
      if (iframe) {
        iframe.remove();
      }
      modal.style.display = "none";
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };

  // Cierra el modal cuando se hace clic en la "X"
  if (closeBtn){
    closeBtn.onclick = function() {
      closeModal();
    }
  }

  // Cierra el modal si el usuario hace clic fuera de él
  window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
  }

  /* Video Lazy-Load Handler (initialized after Owl Carousel below) */

    // Initiate the wowjs
    new WOW().init();

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

  //

//Close nav menu on mobile when clicking items:
const navbarCollapse = document.getElementById('navbarCollapse');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

// Añadir evento de clic a cada enlace de navegación
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        // Verificar si el menú está abierto y cerrarlo
        if (navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
        }
    });
});

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 0) {
            $('.navbar').addClass('nav-sticky');
        } else {
            $('.navbar').removeClass('nav-sticky');
        }
    });


    // Smooth scrolling on the navbar links
    $(".navbar-nav a").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();

            $('html, body').animate({
                scrollTop: $(this.hash).offset().top - 45
            }, 1500, 'easeInOutExpo');

            if ($(this).parents('.navbar-nav').length) {
                $('.navbar-nav .active').removeClass('active');
                $(this).closest('a').addClass('active');
            }
        }
    });

    // Typed Initiate
    if ($('.hero .hero-text h2').length == 1) {
        var typed_strings = $('.hero .hero-text .typed-text').text();
        var typed = new Typed('.hero .hero-text h2', {
            strings: typed_strings.split(', '),
            typeSpeed: 100,
            backSpeed: 20,
            smartBackspace: false,
            loop: true
        });
    }

    // Skills
    $('.skills').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});


    // Youtube / Vimeo carousel
    var $videoCarousel = $(".testimonials-carousel").owlCarousel({
        center: true,
        autoplay: false,
        dots: false,
        loop: true,
        responsive: {
            0:{
                items:1
            }
        }
    });

    // Hybrid carousel controls (Prev/Next + Counter + Pills)
    var $videoCounter = $('.video-counter');
    var $videoPills = $('.video-pill');
    var pillsContainer = document.querySelector('.video-pills');
    var totalVideos = $videoPills.length;

    function updateVideoControls(index) {
        if (!totalVideos) return;
        var safeIndex = ((index % totalVideos) + totalVideos) % totalVideos;
        $videoCounter.text((safeIndex + 1) + ' / ' + totalVideos);
        $videoPills.removeClass('active').attr('aria-selected', 'false');
        var $activePill = $videoPills.eq(safeIndex).addClass('active').attr('aria-selected', 'true');

        if (pillsContainer && $activePill.length) {
            var pillEl = $activePill[0];
            var targetLeft = pillEl.offsetLeft - (pillsContainer.clientWidth / 2) + (pillEl.clientWidth / 2);
            pillsContainer.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
    }

    $('.video-prev').on('click', function () {
        $videoCarousel.trigger('prev.owl.carousel');
    });

    $('.video-next').on('click', function () {
        $videoCarousel.trigger('next.owl.carousel');
    });

    $videoPills.on('click', function () {
        var targetSlide = parseInt($(this).data('slide'), 10);
        if (!isNaN(targetSlide)) {
            $videoCarousel.trigger('to.owl.carousel', [targetSlide, 300, true]);
            updateVideoControls(targetSlide);
        }
    });

    $videoCarousel.on('changed.owl.carousel', function (event) {
        if (event.item && typeof event.relatedTarget.relative === 'function') {
            var realIndex = event.relatedTarget.relative(event.item.index);
            updateVideoControls(realIndex);
        }
    });

    // Observar todos los iframes (incluyendo clones de Owl Carousel y el modal)
    const iframes = document.querySelectorAll('iframe[data-src]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const iframe = entry.target;

            if (entry.isIntersecting) {
                if (!iframe.src) {
                    iframe.src = iframe.getAttribute('data-src');
                }
            } else {
                iframe.removeAttribute('src');
            }
        });
    }, { threshold: 0.5 });

    iframes.forEach(iframe => observer.observe(iframe));

    // Portfolio filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });

    $('#portfolio-filter li').on('click', function () {
        $("#portfolio-filter li").removeClass('filter-active');
        $(this).addClass('filter-active');
        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });
})(jQuery);

//gallery
var quadimages = document.querySelectorAll("#quad figure");
for(i=0; i<quadimages.length; i++) {
  quadimages[i].addEventListener('click', function(){ this.classList.toggle("expanded"); quad.classList.toggle("full") }); 
}

//Working experience mostrar al hacer click en boton

function mostrar(){
    document.getElementById('experience').style.display = 'block';
    }

let displayCV = document.getElementById("displayCV");

displayCV.addEventListener("click", mostrar);
