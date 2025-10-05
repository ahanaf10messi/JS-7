let nav = document.querySelector("nav");
let currenValue = 0;

window.addEventListener("scroll", function (e) {

    if (window.scrollY < currenValue) {
        nav.classList.add('active');
    } else {
        nav.classList.remove('active');
    }

    currenValue = window.scrollY

    if (window.scrollY > 300) {
        upBUtton.classList.add('active_scroll');
    } else {
        upBUtton.classList.remove('active_scroll');
    }


});

let upBUtton = document.querySelector('.up');

