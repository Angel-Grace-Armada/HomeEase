// BACK TO APPLIANCES PAGE

const backButton = document.getElementById("backButton");

backButton.addEventListener("click", function () {

    window.location.href = "appliances.html";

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