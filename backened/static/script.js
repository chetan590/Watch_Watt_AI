const video = document.getElementById("webcam");

async function startCamera() {
try {
const stream = await navigator.mediaDevices.getUserMedia({
video: true,
audio: false
});
    video.srcObject = stream;
} catch (error) {
    alert("Camera access denied or not available.");
}
}

startCamera();
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.navbar a');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove('active'));
            const id = entry.target.getAttribute('id');
            const activeLink = document.querySelector(`.navbar a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
}, { threshold: 0.4 });

sections.forEach(section => observer.observe(section));