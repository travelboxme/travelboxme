document.addEventListener("DOMContentLoaded", function(){
	var SwiperPartner = new Swiper(".swiper-partner", {
		slidesPerView: 5,
		spaceBetween: 20,
		loop: true,
		grabCursor: true,
		autoplay: {
			delay: 3000,
			disableOnInteraction: false,
			pauseOnMouseEnter: false,
		},
		breakpoints: {
			0: { slidesPerView: 2 },
			767: { slidesPerView: 3 },
			992: { slidesPerView: 5 }
		}
	});
});

document.addEventListener("DOMContentLoaded", function(){
	var SwiperTestimonial = new Swiper(".testimonial-slider", {
		slidesPerView: 3,
		spaceBetween: 100,
		loop: true,
		grabCursor: true,
		autoplay: {
			delay: 3000,
			pauseOnMouseEnter: false,
		},
		navigation: {
			nextEl: ".testimonial-button-next",
			prevEl: ".testimonial-button-prev",
		},
		breakpoints: {
			0: { slidesPerView: 1 },
			767: { slidesPerView: 2 },
			992: { slidesPerView: 3 }
		}
	});
});

document.addEventListener("DOMContentLoaded", function(){
	var SwiperPrivateDining = new Swiper(".private-dining-slider", {
		slidesPerView: 2,
		spaceBetween: 10,
		loop: true,
		grabCursor: true,
		autoplay: {
			delay: 3000,
			disableOnInteraction: false,
			pauseOnMouseEnter: false,
		},
		breakpoints: {
			0: { slidesPerView: 2 },
			767: { slidesPerView: 3 },
			992: { slidesPerView: 2 }
		}
	});
});