const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
}, { threshold: 0.2 });

reveals.forEach(reveal => {
    observer.observe(reveal);
});

  document.getElementById("downloadCV").addEventListener("click", function () {
    const link = document.createElement("a");
    link.href = "Resume.pdf";
    link.download = "Damanpreet_Kaur_CV.pdf";
    link.click();
});