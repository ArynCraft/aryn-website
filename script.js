
document.addEventListener("DOMContentLoaded", function () {

    // باز کردن عکس نمونه کار
    const modal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const closeBtn = document.querySelector(".close-modal");

    if (modal && modalImage && closeBtn) {

        document.querySelectorAll(".portfolio-card img").forEach(img => {

            img.style.cursor = "pointer";

            img.addEventListener("click", function () {
                modalImage.src = this.src;
                modal.style.display = "flex";
                modal.classList.add("show");
            });

        });

        closeBtn.addEventListener("click", function () {
            modal.style.display = "none";
        });

        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                modal.style.display = "none";
            }
        });
    }

});
document.addEventListener("DOMContentLoaded", function () {

    const backToTop = document.getElementById("backToTop");

    if (!backToTop) return;

    window.addEventListener("scroll", function () {
        backToTop.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});
document.addEventListener("DOMContentLoaded", function () {

    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    const words = [
        "طراحی سایت حرفه‌ای",
        "طراحی مدرن",
        "توسعه وب",
        "ساخت سایت اختصاصی"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const word = words[wordIndex];

        if (!deleting) {
            charIndex++;
            typingElement.textContent = word.substring(0, charIndex);

            if (charIndex === word.length) {
                deleting = true;
                setTimeout(typeEffect, 1500);
                return;
            }
        } else {
            charIndex--;
            typingElement.textContent = word.substring(0, charIndex);

            if (charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }
        }

        setTimeout(typeEffect, deleting ? 60 : 100);
    }

    typeEffect();

});

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = contactForm.querySelectorAll("input, textarea");

        const name = inputs[0].value;
        const phone = inputs[1].value;
        const subject = inputs[2].value;
        const description = inputs[3].value;

        const message = `سلام، درخواست جدید طراحی سایت دارم:

نام: ${name}
شماره: ${phone}
موضوع: ${subject}
توضیحات: ${description}`;

        const telegramLink = `https://t.me/share/url?url=${encodeURIComponent("https://t.me/ArynCraft")}&text=${encodeURIComponent(message)}`;

        window.location.href = telegramLink;
    });
});