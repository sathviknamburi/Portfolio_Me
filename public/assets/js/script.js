/*
* ----------------------------------------------------------------------------------------
Author       : Tanvir Hossain
Template Name: Nino - Premium Portfolio Template
Version      : 1.0                                          
* ----------------------------------------------------------------------------------------
*/


(function($) {
    "use strict";




/* ## Fact Counter + Text Count - Our Success */
        if ($('.counter-text-wrap').length) {
            $('.counter-text-wrap').appear(function() {

                var $t = $(this),
                    n = $t.find(".count-text").attr("data-stop"),
                    r = parseInt($t.find(".count-text").attr("data-speed"), 10);

                if (!$t.hasClass("counted")) {
                    $t.addClass("counted");
                    $({
                        countNum: $t.find(".count-text").text()
                    }).animate({
                        countNum: n
                    }, {
                        duration: r,
                        easing: "linear",
                        step: function() {
                            $t.find(".count-text").text(Math.floor(this.countNum));
                        },
                        complete: function() {
                            $t.find(".count-text").text(this.countNum);
                        }
                    });
                }

            }, {
                accY: 0
            });
        }

    /*
     * ----------------------------------------------------------------------------------------
     *  EXTRA JS
     * ----------------------------------------------------------------------------------------
     */

    $('#mobile-menu').meanmenu({
        meanMenuContainer: '.mobile-menu',
        meanScreenWidth: "991",
        meanExpand: ['<i class="fal fa-plus"></i>'],
    });

    $(document).on("click", ".sidebar__close-btn, .mobile-menu li a, .mobile-menu a", function() {
        $(".sidebar__area").removeClass("sidebar-opened");
        $(".body-overlay").removeClass("opened");
    });

    $(".sidebar-toggle-btn").on("click", function() {
        $(".sidebar__area").addClass("sidebar-opened");
        $(".body-overlay").addClass("opened");
    });

    $(".body-overlay").on("click", function() {
        $(".sidebar__area").removeClass("sidebar-opened");
        $(".body-overlay").removeClass("opened");
    });



    /*
     * ----------------------------------------------------------------------------------------
     *  SCROLL TO UP JS
     * ----------------------------------------------------------------------------------------
     */

    var progressPath = document.querySelector('.progress-wrap path');
    if (progressPath) {
        var pathLength = progressPath.getTotalLength();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
        progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';
        var updateProgress = function() {
            var scroll = $(window).scrollTop();
            var height = $(document).height() - $(window).height();
            var progress = height > 0 ? pathLength - (scroll * pathLength / height) : pathLength;
            progressPath.style.strokeDashoffset = progress;
        };
        updateProgress();
        $(window).on('scroll', updateProgress);
    }

    var offset = 150;
    var duration = 550;
    jQuery(window).on('scroll', function() {
        if (jQuery(this).scrollTop() > offset) {
            jQuery('.progress-wrap').addClass('active-progress');
        } else {
            jQuery('.progress-wrap').removeClass('active-progress');
        }
    });
    jQuery('.progress-wrap').on('click', function(event) {
        event.preventDefault();
        if (typeof lenis !== 'undefined' && lenis) {
            lenis.scrollTo(0);
        } else {
            jQuery('html, body').animate({
                scrollTop: 0
            }, duration);
        }
        return false;
    });

    /* ==========================================================================
                       SCROLLER ANIMATION
    ========================================================================== */

    const scrollers = document.querySelectorAll(".scroller");

    // If a user hasn't opted in for recuded motion, then we add the animation
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        addAnimation();
    }

    function addAnimation() {
        scrollers.forEach((scroller) => {
            // add data-animated="true" to every `.scroller` on the page
            scroller.setAttribute("data-animated", true);

            // Make an array from the elements within `.scroller-inner`
            const scrollerInner = scroller.querySelector(".scroller__inner");
            const scrollerContent = Array.from(scrollerInner.children);

            // For each item in the array, clone it
            // add aria-hidden to it
            // add it into the `.scroller-inner`
            scrollerContent.forEach((item) => {
                const duplicatedItem = item.cloneNode(true);
                duplicatedItem.setAttribute("aria-hidden", true);
                scrollerInner.appendChild(duplicatedItem);
            });
        });
    }




    /*
     * ----------------------------------------------------------------------------------------
     *  Lenis JS & Smooth Scroll
     * ----------------------------------------------------------------------------------------
     */
    const lenis = typeof Lenis !== 'undefined' ? new Lenis() : null;

    if (lenis) {
        lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);
    }

    function scrollNav() {
        $(document).on('click', '.onepage li a', function(e) {
            var href = $(this).attr('href');
            // Allow normal navigation for multi-page links (e.g., about.html)
            if (!href || href.charAt(0) !== '#') {
                return;
            }
            var $target = $(href);
            if (!$target.length) {
                return;
            }
            e.preventDefault();
            $(".onepage li a.active").removeClass("active");
            $(this).addClass("active");

            if (lenis) {
                lenis.scrollTo($target[0], { offset: -100 });
            } else {
                $('html, body').stop().animate({
                    scrollTop: $target.offset().top - 100
                }, 800);
            }
        });
    }
    scrollNav();

    // ## Achievements Slider
    if ($('.portfolio-slider').length) {
        $('.portfolio-slider').slick({
            dots: true,
            infinite: true,
            autoplay: true,
            autoplaySpeed: 3500,
            arrows: true,
            prevArrow: '<button type="button" class="slick-prev portfolio-arrow" aria-label="Previous achievement"><i class="ri-arrow-left-s-line"></i></button>',
            nextArrow: '<button type="button" class="slick-next portfolio-arrow" aria-label="Next achievement"><i class="ri-arrow-right-s-line"></i></button>',
            speed: 800,
            slidesToShow: 3,
            slidesToScroll: 1,
            draggable: true,
            swipeToSlide: true,
            responsive: [
                {
                    breakpoint: 991,
                    settings: {
                        slidesToShow: 2,
                    }
                },
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 1,
                        arrows: false
                    }
                }
            ]
        });
    }


    // ## WOW Animation
    if ($('.wow').length) {
        var wow = new WOW({
            boxClass: 'wow', // animated element css class (default is wow)
            animateClass: 'animated', // animation css class (default is animated)
            offset: 0, // distance to the element when triggering the animation (default is 0)
            mobile: false, // trigger animations on mobile devices (default is true)
            live: true // act on asynchronously loaded content (default is true)
        });
        wow.init();
    }




    /*
     * ----------------------------------------------------------------------------------------
     *  AJAX CONTACT JS
     * ----------------------------------------------------------------------------------------
     */

    // Function for email address validation
    function isValidEmail(emailAddress) {
        var pattern = new RegExp(
            /^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i
        );
        return pattern.test(emailAddress);
    }

    $("#contactForm").on('submit', function(e) {
        e.preventDefault();
        var $form = $(this);
        var $btn = $form.find('button[type="submit"]');
        var originalBtnHtml = $btn.html();

        var name = $.trim($("#name").val());
        var email = $.trim($("#email").val());
        var subject = $.trim($("#subject").val());
        var message = $.trim($("#message").val());

        var defaultErrorHtml = '<i class="ri-error-warning-line"></i> Message could not be sent. Please feel free to email directly at <a href="mailto:sathviknamburi0@gmail.com" style="text-decoration: underline; color: #ef4444;">sathviknamburi0@gmail.com</a>.';

        if (!name || !email || !subject || !message || !isValidEmail(email)) {
            $('#contactForm .input-error').html(defaultErrorHtml).fadeIn(400);
            $('#contactForm .input-success').hide();
            return false;
        }

        // Disable button and show sending state
        $btn.prop('disabled', true).html('Sending... <i class="ri-loader-4-line"></i>');
        $('#contactForm .input-error').fadeOut(200);
        $('#contactForm .input-success').fadeOut(200);

        fetch("https://formsubmit.co/ajax/sathviknamburi0@gmail.com", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                _subject: "Portfolio Contact: " + subject,
                subject: subject,
                message: message,
                _url: window.location.href,
                _captcha: "false",
                _template: "table"
            })
        })
        .then(function(response) {
            return response.json().catch(function() { return {}; }).then(function(data) {
                return { ok: response.ok, data: data };
            });
        })
        .then(function(result) {
            var data = result.data || {};
            $btn.prop('disabled', false).html(originalBtnHtml);
            if (result.ok && (data.success === "true" || data.success === true)) {
                $('#contactForm .input-success').fadeIn(600);
                $('#contactForm .input-error').hide();
                $form[0].reset();
            } else {
                var $err = $('#contactForm .input-error');
                $err.html(defaultErrorHtml);
                if (data.message) {
                    $err.append(' (' + $('<span>').text(data.message).html() + ')');
                }
                $err.fadeIn(600);
                $('#contactForm .input-success').hide();
            }
        })
        .catch(function() {
            $btn.prop('disabled', false).html(originalBtnHtml);
            $('#contactForm .input-error').html(defaultErrorHtml).fadeIn(600);
            $('#contactForm .input-success').hide();
        });

        return false;
    });


    /* ==========================================================================
       When document is scroll, do
       ========================================================================== */

    $(window).on('scroll', function() {

        // ## Header Style and Scroll to Top
        function headerStyle() {
            if ($('.main-header').length) {
                var windowpos = $(window).scrollTop();
                var siteHeader = $('.main-header');
                var scrollLink = $('.scroll-top');
                if (windowpos >= 100) {
                    siteHeader.addClass('fixed-header');
                    scrollLink.fadeIn(300);
                } else {
                    siteHeader.removeClass('fixed-header');
                    scrollLink.fadeOut(300);
                }
            }
        }

        headerStyle();

    });



    /* ==========================================================================
       When document is loaded, do
       ========================================================================== */

    $(window).on('load', function() {
        const svg = document.getElementById("preloaderSvg");
        const preloaderEl = document.querySelector(".preloader");
        if (!svg || !preloaderEl) {
            return;
        }
        const tl = gsap.timeline();
        const curve = "M0 502S175 272 500 272s500 230 500 230V0H0Z";
        const flat = "M0 2S175 1 500 1s500 1 500 1V0H0Z";

        tl.set(".preloader", { pointerEvents: "none" });
        tl.to(".preloader-heading .load-text , .preloader-heading .cont", {
            delay: 0.15,
            duration: 0.3,
            y: -60,
            opacity: 0,
        });
        tl.to(svg, {
            duration: 0.3,
            attr: { d: curve },
            ease: "power2.in",
        }).to(svg, {
            duration: 0.3,
            attr: { d: flat },
            ease: "power2.out",
        });
        tl.to(".preloader", {
            duration: 0.35,
            y: -1500,
        });
        tl.set(".preloader", {
            zIndex: -1,
            display: "none",
        });
    });

    /*
     * ----------------------------------------------------------------------------------------
     *  CUSTOM CURSOR JS
     * ----------------------------------------------------------------------------------------
     */
    const cursorBall = document.getElementById('ball');
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

    if (cursorBall && !isTouchDevice) {
        document.addEventListener('mousemove', function(e) {
            gsap.to(cursorBall, {
                duration: 0.3,
                x: e.clientX,
                y: e.clientY,
                opacity: 1,
                ease: 'power2.out'
            });
        });

        const hoverElements = document.querySelectorAll('a, button');
        hoverElements.forEach(function(element) {
            element.addEventListener('mouseenter', function() {
                cursorBall.classList.add('hovered');
                gsap.to(cursorBall, {
                    duration: 0.3,
                    scale: 2,
                    opacity: 0,
                    ease: 'power2.out'
                });
            });

            element.addEventListener('mouseleave', function() {
                cursorBall.classList.remove('hovered');
                gsap.to(cursorBall, {
                    duration: 0.3,
                    scale: 1,
                    opacity: 1,
                    ease: 'power2.out'
                });
            });
        });
    } else if (cursorBall) {
        cursorBall.style.display = 'none';
    }




})(jQuery); // End jQuery