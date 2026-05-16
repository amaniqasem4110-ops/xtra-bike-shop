 // تأثير التحريك عند الضغط على الروابط في الهيدر
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// تحريك الدراجة بشكل خفيف مع الماوس (Parallax)
const bikeContainer = document.querySelector('.bike-visual-container');
document.addEventListener('mousemove', (e) => {
    let x = (window.innerWidth / 2 - e.pageX) / 50;
    let y = (window.innerHeight / 2 - e.pageY) / 50;
    bikeContainer.style.transform = `translateX(${x}px) translateY(${y}px)`;
});

function closeCookies() {
    document.getElementById('cookie-bar').style.display = 'none';
}
function moveSlider(direction) {
    const movingPart = document.getElementById('movingPart');
    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');

    if (direction === 'right') {
        // يختفي الجزء السفلي فقط ويذهب لليمين
        movingPart.classList.add('hide-right');
        nextBtn.classList.add('active');
        prevBtn.classList.remove('active');
    } else {
        // يرجع الجزء السفلي لمكانه ويظهر
        movingPart.classList.remove('hide-right');
        prevBtn.classList.add('active');
        nextBtn.classList.remove('active');
    }
}
const scrollTopBtn = document.getElementById('scrollTopBtn');
const msgBtn = document.getElementById('msgBtn');
const contactBox = document.getElementById('contactBox');
const closeBtn = document.getElementById('closeBtn');

// 1. وظيفة الصعود للأعلى عند التمرير (تظهر عند الاقتراب من نهاية الصفحة)
window.onscroll = function() {
    // إذا نزل المستخدم أكثر من 300 بكسل يظهر الزر
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollTopBtn.style.display = "flex";
    } else {
        scrollTopBtn.style.display = "none";
    }
};

// عند الضغط على زر السهم يصعد للأعلى
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 2. وظيفة فتح وإغلاق صندوق الرسائل
msgBtn.addEventListener('click', () => {
    contactBox.style.display = contactBox.style.display === 'block' ? 'none' : 'block';
});

closeBtn.addEventListener('click', () => {
    contactBox.style.display = 'none';
});
const bikes = document.querySelectorAll('.bike-item');
const dots = document.querySelectorAll('.dot');
let currentIndex = 1; // نبدأ من الدراجة التي في المنتصف

function rotateBikes() {
    // إزالة الحالة النشطة من الجميع
    bikes.forEach(bike => bike.classList.remove('active', 'side'));
    dots.forEach(dot => dot.classList.remove('active'));

    // تحديث المؤشر
    currentIndex = (currentIndex + 1) % bikes.length;

    // تعيين الدراجة النشطة الجديدة
    bikes[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');

    // تعيين الدراجات الأخرى كجانبية
    bikes.forEach((bike, index) => {
        if (index !== currentIndex) {
            bike.classList.add('side');
        }
    });
}

// تشغيل الحركة كل ثانية (1000ms)
setInterval(rotateBikes, 1000);
// هذا السطر يقوم بتشغيل دالة تغيير الصورة تلقائياً كل 1000 ميلي ثانية (أي ثانية واحدة)
setInterval(() => {
    showSlide(currentIndex + 1); 
}, 1000);
document.addEventListener("DOMContentLoaded", function() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    let currentIndex = 0;

    function showSlide(index, direction) {
        // إزالة الكلاس النشط من السلايد الحالي
        const currentSlide = slides[currentIndex];
        currentSlide.style.transform = direction === 'next' ? 'translateX(40px)' : 'translateX(-40px)';
        currentSlide.style.opacity = '0';
        
        setTimeout(() => {
            currentSlide.classList.remove('active');
            
            // تحديث الأندكس الحالي
            currentIndex = index;
            
            // تجهيز السلايد الجديد من الاتجاه المعاكس
            const nextSlide = slides[currentIndex];
            nextSlide.style.transform = direction === 'next' ? 'translateX(-40px)' : 'translateX(40px)';
            nextSlide.classList.add('active');
            
            // بدء الأنيماسيون للظهور والاستقرار
            setTimeout(() => {
                nextSlide.style.transform = 'translateX(0)';
                nextSlide.style.opacity = '1';
            }, 50);
            
        }, 300);
    }

    nextBtn.addEventListener('click', () => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= slides.length) nextIndex = 0; // العودة للأول
        showSlide(nextIndex, 'next');
    });

    prevBtn.addEventListener('click', () => {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) prevIndex = slides.length - 1; // الذهاب للأخير
        showSlide(prevIndex, 'prev');
    });
});