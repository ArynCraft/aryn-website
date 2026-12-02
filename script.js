document.addEventListener("DOMContentLoaded", function () {

    // منوی موبایل
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            mainNav.classList.toggle("active");
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("active");
            });
        });
    }


    // متن تایپی
    const typing = document.getElementById("typing");

    if (typing) {
        const words = [
            "طراحی سایت اختصاصی",
            "تجربه‌ای متفاوت در وب",
            "آینده کسب‌وکارت"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeLoop() {
            const word = words[wordIndex];

            typing.textContent = word.substring(0, charIndex);

            if (!deleting && charIndex < word.length) {
                charIndex++;
                setTimeout(typeLoop, 100);

            } else if (!deleting) {
                deleting = true;
                setTimeout(typeLoop, 1200);

            } else if (charIndex > 0) {
                charIndex--;
                setTimeout(typeLoop, 45);

            } else {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(typeLoop, 300);
            }
        }

        typeLoop();
    }


    // نمایش تدریجی بخش‌ها
    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealItems.forEach(item => observer.observe(item));

    } else {
        revealItems.forEach(item => {
            item.classList.add("show");
        });
    }


    // دکمه بازگشت به بالا
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        window.addEventListener("scroll", () => {
            backToTop.style.display =
                window.scrollY > 350 ? "block" : "none";
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // شمارنده‌های آمار
    document.querySelectorAll(".counter").forEach(counter => {

        const target = Number(counter.dataset.target || 0);
        let current = 0;

        const step = Math.max(1, Math.ceil(target / 60));

        const timer = setInterval(() => {
            current = Math.min(target, current + step);
            counter.textContent = current;

            if (current >= target) {
                clearInterval(timer);
            }
        }, 25);
    });


    // باز شدن جداگانه تصاویر گالری
    const modal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const closeButton = modal?.querySelector(".close-modal");

    if (modal && modalImage && closeButton) {

        document.querySelectorAll(".portfolio-card img").forEach(image => {

            image.addEventListener("click", () => {
                modalImage.src = image.src;
                modalImage.alt = image.alt || "نمونه‌کار ARYN";

                modal.classList.add("show");
                document.body.style.overflow = "hidden";
            });

        });

        function closeModal() {
            modal.classList.remove("show");
            modalImage.src = "";
            document.body.style.overflow = "";
        }

        closeButton.addEventListener("click", closeModal);

        modal.addEventListener("click", event => {
            if (event.target === modal) {
                closeModal();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeModal();
            }
        });
    }


    // فرم تماس و ارسال به تلگرام
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const fields = contactForm.querySelectorAll("input, textarea");

            const [name, phone, subject, description] =
                Array.from(fields).map(field => field.value.trim());

            const message = `سلام، درخواست جدید طراحی سایت دارم:

نام: ${name}
شماره: ${phone}
موضوع: ${subject}
توضیحات: ${description}`;

            const url =
                "https://t.me/share/url?url=" +
                encodeURIComponent("https://t.me/ArynCraft") +
                "&text=" +
                encodeURIComponent(message);

            window.open(url, "_blank", "noopener");
        });
    }


    // نور دنبال‌کننده ماوس
    document.addEventListener("mousemove", event => {

        document.documentElement.style.setProperty(
            "--mouse-x",
            event.clientX + "px"
        );

        document.documentElement.style.setProperty(
            "--mouse-y",
            event.clientY + "px"
        );

    });

});