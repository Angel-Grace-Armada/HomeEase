// BACK BUTTON

const backButton = document.getElementById("backButton");

backButton.addEventListener("click", function () {
    window.location.href = "homepage.html";
});

// ================= SCROLL POSITION =================

// Save scroll position when leaving the page
window.addEventListener("pagehide", function () {
    sessionStorage.setItem(
        "scroll_" + window.location.pathname,
        window.scrollY
    );
});

// Restore scroll position when returning through browser history
window.addEventListener("pageshow", function (event) {

    const savedPosition = sessionStorage.getItem(
        "scroll_" + window.location.pathname
    );

    if (event.persisted && savedPosition !== null) {
        window.scrollTo(0, Number(savedPosition));
    }
});


// MAIN IMAGE AND THUMBNAILS

const mainImage = document.getElementById("mainImage");

const thumbnails = document.querySelectorAll(".thumbnail");

thumbnails.forEach(function (thumbnail) {

    thumbnail.addEventListener("click", function () {

        mainImage.src = thumbnail.dataset.image;

        thumbnails.forEach(function (image) {
            image.classList.remove("active");
        });

        thumbnail.classList.add("active");

    });

});


// COLOR SELECTION

const colorButtons = document.querySelectorAll(".color-button");

colorButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        colorButtons.forEach(function (color) {
            color.classList.remove("selected");
        });

        button.classList.add("selected");

    });

});


// QUANTITY

const quantity = document.getElementById("quantity");

const minusButton = document.getElementById("minusButton");

const plusButton = document.getElementById("plusButton");


// DECREASE QUANTITY

minusButton.addEventListener("click", function () {

    let currentQuantity = parseInt(quantity.value);

    if (currentQuantity > 1) {
        quantity.value = currentQuantity - 1;
    }

});


// INCREASE QUANTITY

plusButton.addEventListener("click", function () {

    let currentQuantity = parseInt(quantity.value);

    if (currentQuantity < 99) {
        quantity.value = currentQuantity + 1;
    }

});


// PREVENT INVALID QUANTITY

quantity.addEventListener("change", function () {

    let currentQuantity = parseInt(quantity.value);

    if (isNaN(currentQuantity) || currentQuantity < 1) {
        quantity.value = 1;
    }

    if (currentQuantity > 99) {
        quantity.value = 99;
    }

});