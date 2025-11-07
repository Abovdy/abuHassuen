document.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const closeBtn = document.querySelector('.lightbox .close');

    galleryItems.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            lightboxImg.src = img.src;
        });
    });

    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    lightbox.addEventListener('click', e => {
        if (e.target === lightbox) lightbox.style.display = 'none';
    });
});
document.getElementById('booking-form').addEventListener('submit', function(e){
    e.preventDefault(); // منع إعادة تحميل الصفحة
    emailjs.sendForm('service_2ffffu9', 'template_s8mygf9', this)
      .then(function() {
          alert('تم إرسال الحجز بنجاح!');
      }, function(error) {
          alert('حدث خطأ: ' + JSON.stringify(error));
      });
});

