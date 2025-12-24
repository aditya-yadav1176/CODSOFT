const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    if(scrollY > 50){
        navbar.classList.add("scrolled");
    }
    else{
        navbar.classList.remove("scrolled");
    }

    document.querySelectorAll("section").forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        const id = section.getAttribute("id");

        if(scrollY >= sectionTop && scrollY < sectionTop + sectionHeight){
            document.querySelectorAll("nav ul li a").forEach(link => {
                link.classList.remove("active");
                if(link.getAttribute("href") === `#${id}`){
                    link.classList.add("active");
                }
            });
        }
    });
});

document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener("click", () => {
        item.classList.toggle('active');
    });
});
