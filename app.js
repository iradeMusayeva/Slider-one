let image = [
    'image/image1.jpg',
    'image/image2.jpg',
    'image/image3.jpg'
]

const myImage = document.querySelector(".sliders img")
myImage.src = image[0]

const prev = document.querySelector(".sliders .prev")
const next = document.querySelector(".sliders .next");
let currentSlider = 0
next.addEventListener("click", function() {

    currentSlider += 1
    if (currentSlider > image.length - 1) {
        currentSlider = 0
    }

    myImage.src = image[currentSlider]
})
prev.addEventListener("click", function() {

    currentSlider -= 1
    if (currentSlider == -1) {
        currentSlider = image.length - 1
    }

    myImage.src = image[currentSlider]
})