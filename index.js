const sliderWrapper = document.querySelector('.slider-wrapper');
const menuItems = document.querySelectorAll('.menu-item');

// products

const products = [
    {
        id: 1,
        title: "Air Force",
        price: 120,
        colors: [
            {
                code: "black",
                img: "./img/air.png",
            },
            {
                code: "darkblue",
                img: "./img/air2.png",
            },
        ],
    },
    {
        id: 2,
        title: "Air Jordan",
        price: 220,
        colors: [
            {
                code: "lightgray",
                img: "./img/jordan.png",
            },
            {
                code: "green",
                img: "./img/jordan2.png",
            },
        ],
    },
    {
        id: 3,
        title: "Blazer",
        price: 110,
        colors: [
            {
                code: "lightgray",
                img: "./img/blazer.png",
            },
            {
                code: "green",
                img: "./img/blazer2.png",
            },
        ],
    }, 
    {
        id: 4,
        title: "Crater",
        price: 90,
        colors: [
            {
                code: "black",
                img: "./img/crater.png",
            },
            {
                code: "lightgray",
                img: "./img/crater2.png",
            },
        ],
    },
    {
        id: 5,
        title: "Hippie",
        price: 80,
        colors: [
            {
                code: "gray",
                img: "./img/hippie.png",
            },
            {
                code: "black",
                img: "./img/hippie2.png",
            },
        ],
    },

];

let selectedProduct = products[0]

const currentProductImg = document.querySelector('.product-img');
const currentProductTitle = document.querySelector('.product-title');
const currentProductPrice = document.querySelector('.product-price');
const currentProductColors = document.querySelectorAll('.color');
const currentProductSizes = document.querySelectorAll('.size');

menuItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        // change the current slide
        sliderWrapper.style.transform = `translateX(${-100 * index}vw)`;

        // change the current product    
        selectedProduct = products[index];

        // change texts of currentProduct
        currentProductTitle.textContent = selectedProduct.title;
        currentProductPrice.textContent = "$" + selectedProduct.price;
        currentProductImg.src = selectedProduct.colors[0].img;

        // assign new colors
        currentProductColors.forEach((color, index) => {
            color.style.backgroundColor = selectedProduct.colors[index].code;
        });
    });
});


// select color
currentProductColors.forEach((color, index) => {
    color.addEventListener('click', () => {
        currentProductImg.src = selectedProduct.colors[index].img;
    });
});

// select size
currentProductSizes.forEach((size, index) => {
    size.addEventListener('click', () => {
        currentProductSizes.forEach((size) => {
            size.style.backgroundColor = "white";
            size.style.color = "black";
        });
        size.style.backgroundColor = "black";
        size.style.color = "white";
    });
});