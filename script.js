
const images = [
    "pildid/pilt1.jpg",
    "pildid/pilt2.jpg",
    "pildid/pilt3.jpg"
];

let currentImage = 0;

const carouselImage = document.getElementById("carouselImage");

carouselImage.addEventListener("click", function() {

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    carouselImage.style.opacity = 0;

    setTimeout(function() {
        carouselImage.src = images[currentImage];
        carouselImage.style.opacity = 1;
    }, 200);

});
