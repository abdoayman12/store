// swiper 
var swiper = new Swiper(".slide-swiper", {
    pagination: {
        el: ".swiper-pagination",
        dynamicBullests: true,
        clickable: true,
    },
    loop: true,
    autoplay:{
        deley: 2500,
    }
});
// swiper product
var swiper = new Swiper(".slide-product", {
    slidesPerView: 5,
    spaceBetween: 20,
    navigation:{
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    autoplay:{
        deley: 2500,
    },
    loop: true,
    breakpoints:{
        1200:{
            slidesPerView: 5,
            spaceBetween: 20,
        },
        1100:{
            slidesPerView: 4,
            spaceBetween: 20,
        },
        800:{
            slidesPerView: 3,
            spaceBetween: 15,
        },
        0:{
            slidesPerView: 2,
            spaceBetween: 10,
        },
    }
});