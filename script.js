
let images = [
    "image1.jpeg",
    "image2.jpeg",
    "image3.jpeg",
    "image4.jpeg",
    "image5.jpeg"
];

let index = 0;

function changeImage() {
    index++;

    if (index >= images.length) {
        index = 0;
    }

    document.getElementById("slider").src = images[index];
}

setInterval(changeImage, 4000);
