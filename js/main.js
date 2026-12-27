(function ($) {
    "use strict";

    // Asegurar que la página siempre cargue arriba al refrescar
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Subtle inverse mouse movement on the hero background
    var hero = document.querySelector('.hero');
    var hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hero && hasFinePointer && !prefersReducedMotion) {
        var heroPointerFrame = null;

        hero.addEventListener('pointermove', function (event) {
            if (event.pointerType !== 'mouse') return;

            if (heroPointerFrame) window.cancelAnimationFrame(heroPointerFrame);
            heroPointerFrame = window.requestAnimationFrame(function () {
                var bounds = hero.getBoundingClientRect();
                var shiftX = ((bounds.left + bounds.width / 2 - event.clientX) / bounds.width) * 20;
                var shiftY = ((bounds.top + bounds.height / 2 - event.clientY) / bounds.height) * 20;

                hero.style.setProperty('--hero-shift-x', shiftX.toFixed(1) + 'px');
                hero.style.setProperty('--hero-shift-y', shiftY.toFixed(1) + 'px');
            });
        });

        hero.addEventListener('pointerleave', function () {
            if (heroPointerFrame) window.cancelAnimationFrame(heroPointerFrame);
            hero.style.setProperty('--hero-shift-x', '0px');
            hero.style.setProperty('--hero-shift-y', '0px');
        });
    }

    // Initiate the wowjs
    new WOW().init();

    // Reveal once, even when the visitor jumps directly to a section.
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const reveals = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('in-view');
                reveals.unobserve(entry.target);
            }
        }, { rootMargin: '0px 0px -6% 0px' });

        document.querySelectorAll('.section-header, .about-text p, .footer-info, #youtube, #contact')
            .forEach(element => reveals.observe(element));
    }

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    function scrollToSection(top) {
        var duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 480;
        $(document.scrollingElement).stop(true).animate({ scrollTop: Math.max(0, top) }, duration, 'easeOutCubic');
    }

    $('.back-to-top').click(function () {
        scrollToSection(0);
        return false;
    });

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 0) {
            $('.navbar').addClass('nav-sticky');
        } else {
            $('.navbar').removeClass('nav-sticky');
        }
    });


    $('.navbar-nav a, .hero-btn a[href="#contact"]').on('click', function (event) {
        $('#navbarCollapse').removeClass('show');
        $('.navbar-toggler').attr('aria-expanded', 'false');
        if (!this.hash || this.dataset.toggle === 'modal') return;

        var target = document.getElementById(this.hash.slice(1));
        if (!target) return;
        event.preventDefault();

        // On mobile the header leaves the document flow when it becomes fixed.
        var navbar = document.querySelector('.navbar');
        var mobile = window.matchMedia('(max-width: 991.98px)').matches;
        var offset = mobile ? navbar.offsetHeight : 45;
        if (getComputedStyle(navbar).position === 'relative') offset += navbar.offsetHeight;
        scrollToSection(this.hash === '#home' ? 0 : $(target).offset().top - offset);
    });

    // Typed Initiate
    if (prefersReducedMotion) {
        $('.hero-text h2').text('Aerialist');
    } else if ($('.hero .hero-text h2').length == 1) {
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

    // Lazy-load the carousel iframes, including the Owl Carousel clones
    const iframes = document.querySelectorAll('iframe[data-src]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const iframe = entry.target;
            const frame = iframe.closest('.video-frame');

            if (entry.isIntersecting) {
                if (!iframe.hasAttribute('src')) {
                    iframe.classList.remove('is-loaded');
                    if (frame) frame.classList.remove('is-loaded');
                    if (frame) frame.classList.add('is-loading');
                    iframe.setAttribute('src', iframe.getAttribute('data-src'));
                }
            } else if (iframe.hasAttribute('src')) {
                iframe.removeAttribute('src');
                iframe.classList.remove('is-loaded');
                if (frame) frame.classList.remove('is-loaded');
                if (frame) frame.classList.add('is-loading');
            }
        });
    }, { threshold: 0.5 });

    iframes.forEach(iframe => {
        iframe.addEventListener('load', function () {
            if (!this.hasAttribute('src')) return;
            this.classList.add('is-loaded');
            var frame = this.closest('.video-frame');
            if (frame) {
                frame.classList.remove('is-loading');
                frame.classList.add('is-loaded');
            }
        });
        observer.observe(iframe);
    });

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

const galleryHover = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');

galleryHover.addEventListener('change', function () {
    document.querySelectorAll('.quad.full, .quad figure.expanded').forEach(function (element) {
        element.classList.remove('full', 'expanded');
    });
});

const mobileGallery = window.matchMedia('(max-width: 767.98px)');
const preview = document.querySelector('.photo-preview');
const previewImage = preview.querySelector('img');

preview.addEventListener("keydown", event => {
    if (event.key === "Tab") preview.classList.add("keyboard-focus");
});
preview.addEventListener("close", () => preview.classList.remove("keyboard-focus"));
preview.addEventListener('click', () => preview.close());
mobileGallery.addEventListener('change', () => {
    if (preview.open) preview.close();
    document.querySelectorAll('.quad.full, .quad figure.expanded').forEach(element => {
        element.classList.remove('full', 'expanded');
    });
});

document.querySelectorAll('.quad figure').forEach(function (figure) {
    figure.addEventListener('click', function () {
        if (galleryHover.matches) return;
        if (mobileGallery.matches && preview.showModal) {
            const image = figure.querySelector('img');
            previewImage.src = image.currentSrc || image.src;
            previewImage.alt = image.alt;
            preview.querySelector('p').textContent = figure.querySelector('figcaption').textContent;
            preview.showModal();
            return;
        }
        var expanded = figure.classList.toggle('expanded');
        figure.closest('.quad').classList.toggle('full', expanded);
    });
});
