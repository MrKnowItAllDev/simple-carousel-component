'use strict';

const getImages = () => {
    return [
        './img/brooke-balentine-sv55rtLoDVY-unsplash(1).jpg',
        './img/firas-wardhana-6VrDZdZZ38A-unsplash.jpg',
        './img/jim-luo-u60wXRQ2cXA-unsplash.jpg',
        './img/jorgen-hendriksen-OmDNRKHda0k-unsplash.jpg'
    ];
}

const getIndex = () => {
    let count = 0;
    const increment = () => ++count;
    const decrease = () => --count;
    const getCount = () => count;
    const setCount = (c) => count = c;

    return {
        increment, decrease,
        getCount, setCount
    }
}

function createSlide() {
    const container = document.querySelector(".slider");
    const buttons = Array.from(document.querySelectorAll(".crumb"));
    const img = document.createElement("img");
    let index = getIndex();

    img.style.width = `400px`;
    img.style.height = `200px`;
    buttons[0].classList.add("active");
    setupDefaultImage(img, container);

    buttons.forEach((button, idx) => {
        button.addEventListener('click', (e) => {
            updatePosition(buttons, idx);
            img.src = getImages()[idx];
            container.appendChild(img);
            index.setCount(idx);
        });
    });

    arrowBtnEvents(index, img, container, getImages());
    setInterval(() => {
        updatePosition(buttons, (index.getCount() + 1) % getImages().length);
        img.src = getImages()[index.increment() % (getImages().length)];
        container.appendChild(img);
    }, 6000);
}

function updatePosition(buttons, index) {
    buttons.forEach((button, idx) => {
        if (idx === index) button.classList.add("active");
        else button.classList.remove("active");
    })
}

function arrowBtnEvents(index, img, container, images) {
    const rArrow = document.querySelector(".r-arrow");
    const lArrow = document.querySelector(".l-arrow");

    lArrow.addEventListener('click', (e) => {
        img.src = getImages()[index.increment() % (images.length)];
        updatePosition(buttons, index.getCount());
        container.appendChild(img);
    });

    rArrow.addEventListener('click', (e) => {
        img.src = getImages()[index.decrease() % (images.length)];
        updatePosition(buttons, index.getCount())
        container.appendChild(img);
    });
}

function setupDefaultImage(img, container) {
    img.src = getImages()[0];
    container.appendChild(img);
}

createSlide();