
// Pildikarussell

const images = [
    "pildid/pilt1.jpg",
    "pildid/pilt2.jpg",
    "pildid/pilt3.jpg"
];

let currentImage = 0;

const carouselImage = document.getElementById("carouselImage");

carouselImage.addEventListener("click", function() {

    currentImage = (currentImage + 1) % images.length;

    carouselImage.style.opacity = 0;

    setTimeout(function() {
        carouselImage.src = images[currentImage];
        carouselImage.style.opacity = 1;
    }, 200);

});


// Andmete laadimine JSON-failist

fetch("data.json")
    .then(response => response.json())
    .then(data => {

        document.getElementById("nimi").textContent =
            data.nimi + " " + data.perekonnanimi;

        document.getElementById("amet").textContent =
            data.amet;

        document.getElementById("vanus").textContent =
            "Vanus: " + data.vanus;

        document.getElementById("email").textContent =
            "E-post: " + data.email;

        document.getElementById("asukoht").textContent =
            "Asukoht: " + data.asukoht;

        // Oskuste lisamine
        const oskused = document.getElementById("oskused");

        data.oskused.forEach(oskus => {
            const p = document.createElement("p");
            p.textContent = oskus;
            oskused.appendChild(p);
        });

        // Keelte lisamine
        const keeled = document.getElementById("keeled");

        data.keeled.forEach(keel => {
            const p = document.createElement("p");
            p.textContent = keel;
            keeled.appendChild(p);
        });

    })
    .catch(error => {
        console.error("JSON andmete laadimine ebaõnnestus:", error);
    });
