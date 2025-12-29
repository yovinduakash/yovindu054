const progressBars = document.querySelectorAll('.progress');

const animateSkills = () => {
    progressBars.forEach(bar => {
        const percentage = bar.getAttribute('data-done');
        bar.style.width = percentage + '%';
    });
}

window.addEventListener('scroll', () => {
    const sectionPos = document.getElementById('skills').getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;
    if (sectionPos < screenPos) {
        animateSkills();
    }
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const feedback = document.getElementById('formFeedback');

    if (name.length < 2) {
        feedback.innerText = "Please enter a valid name.";
        feedback.style.color = "red";
    } else if (!email.includes("@")) {
        feedback.innerText = "Please enter a valid email.";
        feedback.style.color = "red";
    } else {
        feedback.innerText = "Thank you, Akash will get back to you soon!";
        feedback.style.color = "#38bdf8";
        this.reset();
    }
});