const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if(scrollY >= sectionTop && scrollY < sectionTop + sectionHeight){
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if(link.getAttribute("href") === "#" + current){
      link.classList.add("active");
    }
  });
});

function sendMail(e){
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=iamaditya1176@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    "Name: " + name + "\nEmail: " + email + "\n\n" + message
  )}`;

  window.open(gmailURL, "_blank");
}
