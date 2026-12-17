const images = document.querySelectorAll('.gallery-img');
const modalImage = document.getElementById('modalImage');

images.forEach(img => {

img.addEventListener('click', () => {

modalImage.src = img.src;

const modal =
new bootstrap.Modal(
document.getElementById('imageModal')
);

modal.show();

});

});
document.addEventListener("DOMContentLoaded", function () {

    const gallery = document.getElementById("galleryCarousel");

    if (gallery && typeof bootstrap !== "undefined") {
        bootstrap.Carousel.getOrCreateInstance(gallery, {
            interval: false,
            touch: true,
            wrap: true,
            ride: false
        });
    }

});