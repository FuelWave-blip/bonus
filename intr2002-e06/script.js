$(document).ready(function () {

    $('#slider').slick({
        dots: true,
        prevArrow: $('#prev'),
        nextArrow: $('#next'),
        autoplay: true,
        autoplaySpeed: 4000,
        speed: 600
    });

});

$(window).on('load', function () {

    $('#grid').isotope({
        itemSelector: '.grid-item',
        percentPosition: true,
        masonry: {
            columnWidth: '.grid-item'
        }
    });

});