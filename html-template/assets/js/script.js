document.addEventListener("DOMContentLoaded", function(){
    loadYouTubeAPI();
    initNavLink();
    initAnimationScroll();
    initCounter();
    initSidebar();
    initSidebarDropdown();
    initSidebarMenu();
    initLocationMarqueeTextAnimation();
    initSeasonalTabMobile();
    initCustomDropdown();
});

initFlatpickrCalendar();

function loadYouTubeAPI() {
    if (!window.YT && !$("script[src*='youtube.com/iframe_api']").length) {
        $("<script>", { src: "https://www.youtube.com/iframe_api" }).appendTo("head");
    }
}

window.onYouTubeIframeAPIReady = function() {
    initHomeBannerVideo();
    initTheSpacevideo();
    initSeasonalBannerVideo();
};

function initHomeBannerVideo() {
    const $el = $("#banner-home__video");
    if (!$el.length) return;

    new YT.Player($el.attr("id"), {
        videoId: "fjFdsKvNPZM",
        playerVars: {
            autoplay: 1,
            controls: 0,
            mute: 1,
            loop: 1,
            playlist: "fjFdsKvNPZM",
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
            origin: window.location.origin
        },
        events: {
            onReady: (e) => e.target.playVideo(),
            onStateChange: (e) => {
                if (e.data === YT.PlayerState.ENDED) e.target.playVideo();
            }
        }
    });
}

function initNavLink() {
    const currentUrl = window.location.href;

    document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
        if (link.href === currentUrl) {
            link.classList.add("active");
        }
    });

    document.querySelectorAll(".navbar-nav .dropdown-menu .dropdown-item").forEach(item => {
        if (item.href === currentUrl) {
            item.classList.add("active");

            const dropdown = item.closest(".dropdown");
            if (dropdown) {
                const toggle = dropdown.querySelector(".nav-link.dropdown-toggle");
                if (toggle) toggle.classList.add("active");
            }
        }
    });
}

function initAnimationScroll() {
    const elements = document.querySelectorAll('[data-animation]');
    const persistentAnimations = new Set([
        'fade-in','fade-left','fade-right','fade-up','fade-down'
    ]);

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const el = entry.target;
            const animation = el.dataset.animation;
            const styles = getComputedStyle(el);

            const duration = el.dataset.duration || styles.getPropertyValue('--anim-duration').trim() || '1s';
            const delay = el.dataset.delay || styles.getPropertyValue('--anim-delay').trim() || '0s';

            el.style.animationName = animation;
            el.style.animationDuration = duration;
            el.style.animationDelay = delay;

            if (persistentAnimations.has(animation)) {
                el.style.animationFillMode = 'forwards';
                el.addEventListener('animationend', () => {
                    el.style.opacity = '1';

                    if (el.classList.contains('card-banner-home')) {
                        el.style.removeProperty('transform');
                        if (typeof window.cardBannerHomeAnimation === 'function') {
                            requestAnimationFrame(() => window.cardBannerHomeAnimation());
                        }
                    } else {
                        el.style.transform = 'none';
                    }
                }, { once: true });
            }

            el.style.animationPlayState = 'running';
            el.classList.add('animated');

            observer.unobserve(el);
        });
    }, { threshold: 0.1 });

    elements.forEach(el => {
        el.style.animationPlayState = 'paused';
        el.style.opacity = '0';
        observer.observe(el);
    });
}

function initCounter() {
    const counters = document.querySelectorAll('.counter');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;

                const targetCount = parseFloat(el.dataset.count) || 0;
                const suffix = el.dataset.countSuffix || '';

                let currentCount = 0;

                const duration = 1500;
                const frameRate = 16;
                const totalFrames = duration / frameRate;
                const increment = targetCount / totalFrames;

                const counter = setInterval(() => {
                    currentCount += increment;

                    if (currentCount >= targetCount) {
                        currentCount = targetCount;
                        clearInterval(counter);
                    }

                    // Determine whether decimal values are needed
                    let displayValue;
                    if (targetCount % 1 !== 0) {
                        // If the target is a decimal → show 1 decimal place
                        displayValue = currentCount.toFixed(1);
                    } else {
                        displayValue = Math.floor(currentCount);
                    }

                    // Format number with comma as thousands separator
                    displayValue = displayValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

                    el.textContent = displayValue + suffix;
                }, frameRate);

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function initSidebar() {
    $(document).on("click", ".nav-btn", function() {
        $(".sidebar-overlay").addClass("active");
        setTimeout(() => $(".sidebar").addClass("active"), 200);
    });

    $(document).on("click", ".sidebar-close-btn, .sidebar-overlay", function() {
        $(".sidebar").removeClass("active");
        setTimeout(() => $(".sidebar-overlay").removeClass("active"), 200);
    });
}

function initSidebarDropdown() {
    $(document).on("click", ".sidebar-dropdown-btn", function() {
        const $dropdownMenu = $(this).parent().next(".sidebar-dropdown-menu");
        const isOpen = $dropdownMenu.hasClass("active");

        $(".sidebar-dropdown-menu").not($dropdownMenu).removeClass("active");

        $dropdownMenu.toggleClass("active", !isOpen);
    });
}

function initSidebarMenu() {
    const url = location.href;
    $(".sidebar-menu a").each(function () {
        if (this.href === url) {
            $(this).closest("li").addClass("active");
        }
    });
}

function initTheSpacevideo() {
    const $el = $("#the-space__video");
    if (!$el.length) return;

    new YT.Player($el.attr("id"), {
        videoId: "NmiUA83soIw",
        playerVars: {
            autoplay: 1,
            controls: 0,
            mute: 1,
            loop: 1,
            playlist: "NmiUA83soIw",
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
            origin: window.location.origin
        },
        events: {
            onReady: (e) => e.target.playVideo(),
            onStateChange: (e) => {
                if (e.data === YT.PlayerState.ENDED) e.target.playVideo();
            }
        }
    });
}

function initLocationMarqueeTextAnimation() {
    const marquee = document.querySelector('.location-marquee-text');
    if (!marquee || marquee.dataset.marqueeInit === 'true') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const originalHTML = marquee.innerHTML.trim();
    if (!originalHTML) return;

    marquee.innerHTML = originalHTML + originalHTML;
    marquee.dataset.marqueeInit = 'true';

    const setMarqueeDuration = () => {
        const speed = 80;
        const distance = marquee.scrollWidth / 2;
        const duration = distance / speed;

        marquee.style.setProperty('--location-marquee-duration', `${duration}s`);
    };

    setMarqueeDuration();
    window.addEventListener('resize', setMarqueeDuration);
}

function initFlatpickrCalendar() {
    const dateInput = document.getElementById("date");
    if (!dateInput || dateInput._flatpickr || !window.flatpickr) return;

    flatpickr(dateInput, {
        dateFormat: "d M Y"
    });
}

function initSeasonalBannerVideo() {
    const $el = $("#seasonality-video");
    if (!$el.length) return;

    new YT.Player($el.attr("id"), {
        videoId: "fjFdsKvNPZM",
        playerVars: {
            autoplay: 1,
            controls: 0,
            mute: 1,
            loop: 1,
            playlist: "fjFdsKvNPZM",
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
            origin: window.location.origin
        },
        events: {
            onReady: (e) => e.target.playVideo(),
            onStateChange: (e) => {
                if (e.data === YT.PlayerState.ENDED) e.target.playVideo();
            }
        }
    });
}

function initSeasonalTabMobile() {
    const accordion = document.querySelector('[data-seasonal-accordion]');
    if (!accordion) return;

    const items = accordion.querySelectorAll('.seasonal-highlights__accordion-item');

    items.forEach((item) => {
        const trigger = item.querySelector('[data-seasonal-trigger]');

        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('is-active');

            items.forEach((el) => el.classList.remove('is-active'));

            if (!isActive) {
                item.classList.add('is-active');
            }
        });
    });
}

function initCustomDropdown() {
    const dropdowns = document.querySelectorAll('[data-custom-dropdown]');

    dropdowns.forEach((dropdown) => {
        const toggle = dropdown.querySelector('[data-dropdown-toggle]');
        const menu = dropdown.querySelector('[data-dropdown-menu]');
        const valueEl = dropdown.querySelector('[data-dropdown-value]');
        const nativeSelect = dropdown.querySelector('[data-dropdown-native]');
        const options = dropdown.querySelectorAll('[data-dropdown-option], .custom-dropdown__option');

        const closeDropdown = () => {
            dropdown.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
        };

        const openDropdown = () => {
            dropdown.classList.add('is-open');
            toggle.setAttribute('aria-expanded', 'true');
        };

        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = dropdown.classList.contains('is-open');

            document.querySelectorAll('[data-custom-dropdown].is-open').forEach((el) => {
                if (el !== dropdown) {
                    el.classList.remove('is-open');
                    el.querySelector('[data-dropdown-toggle]').setAttribute('aria-expanded', 'false');
                }
            });

            isOpen ? closeDropdown() : openDropdown();
        });

        options.forEach((option) => {
            option.addEventListener('click', () => {
                const value = option.getAttribute('data-value');
                const label = option.textContent.trim();

                valueEl.textContent = label;
                dropdown.classList.add('has-value');

                options.forEach((opt) => opt.classList.remove('is-selected'));
                option.classList.add('is-selected');

                if (nativeSelect) {
                    nativeSelect.value = value;
                    nativeSelect.dispatchEvent(new Event('change', { bubbles: true }));
                }

                closeDropdown();
            });
        });

        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target)) {
                closeDropdown();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeDropdown();
            }
        });
    });
}