
// ================= BACK BUTTON =================

const backButton = document.getElementById("backButton");

if (backButton) {
    backButton.addEventListener("click", function () {
        window.history.back();
    });
}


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


// ================= INQUIRY FORM =================

const inquiryForm = document.querySelector(".inquiry-form");

if (inquiryForm) {
    inquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Redirect to Thank You page
        window.location.href = "succesful.html";

    });
}
