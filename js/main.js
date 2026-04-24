document.addEventListener("DOMContentLoaded", function () {
    const grid = id("calendarGrid");
    const monthYear = id("monthDisplay");

    // بيانات بسيطة لتوليد التقويم
    function generateCalendar() {
        let days = "";
        // توليد أيام وهمية كمثال (1 إلى 30)
        for (let i = 1; i <= 30; i++) {
            let activeClass = (i === 18) ? "class='active'" : ""; // تحديد اليوم الحالي
            days += `<div ${activeClass}>${i}</div>`;
        }
        grid.innerHTML = days;
    }

    function id(name) {
        return document.getElementById(name);
    }

    generateCalendar();

    // تفاعل بسيط عند الضغط على يوم في التقويم
    grid.addEventListener("click", function (e) {
        if (e.target.tagName === "DIV") {
            document.querySelectorAll(".calendar-grid div").forEach(d => d.classList.remove("active"));
            e.target.classList.add("active");
            console.log("تم اختيار يوم: " + e.target.innerText);
        }
    });
});





// انتظر حتى يتم تحميل محتوى الصفحة بالكامل
document.addEventListener("DOMContentLoaded", function () {

    const serviceCards = document.querySelectorAll('.service-card');

    // وظيفة للتحقق من ظهور العناصر على الشاشة أثناء التمرير
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight / 5 * 4;

        serviceCards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;

            if (cardTop < triggerBottom) {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }
        });
    };

    // إعداد الحالة الأولية للكروت (مخفية قليلاً ومنزاحة للأسفل)
    serviceCards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "all 0.6s ease-out";
    });

    // تشغيل الوظيفة عند التمرير
    window.addEventListener('scroll', revealOnScroll);

    // تشغيلها مرة واحدة عند التحميل في حال كان المستخدم في منتصف الصفحة
    revealOnScroll();
});

// إضافة رسالة تأكيد عند الضغط على الخدمات (اختياري)
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function (e) {
        // يمكنك هنا إضافة منطق معين قبل الانتقال للرابط
        console.log("تم التوجه إلى: " + this.querySelector('h3').innerText);
    });
});
let slideIndex = 0;
let autoSlideInterval;

// تشغيل السلايدر لأول مرة
showSlides(slideIndex);
startAutoSlide();

// وظيفة التنقل اليدوي (أمام وخلف)
function changeSlide(n) {
    stopAutoSlide(); // توقف التلقائي عند الضغط اليدوي مؤقتاً
    showSlides(slideIndex += n);
    startAutoSlide(); // إعادة التشغيل
}

function currentSlide(n) {
    stopAutoSlide();
    showSlides(slideIndex = n);
    startAutoSlide();
}

function showSlides(n) {
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");

    if (n >= slides.length) { slideIndex = 0 }
    if (n < 0) { slideIndex = slides.length - 1 }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        dots[i].className = dots[i].className.replace(" active", "");
    }

    slides[slideIndex].style.display = "block";
    dots[slideIndex].className += " active";
}

// وظيفة التحريك التلقائي (كل 5 ثواني)
function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}