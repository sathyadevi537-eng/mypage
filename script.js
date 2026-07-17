// ================================
// Smooth Scroll Active Menu
// ================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {
            link.classList.add("active");
        }

    });

});

// ================================
// Scroll Animation
// ================================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

const hiddenElements = document.querySelectorAll(

".card,.project-card,.skill,.assignment li,.title,.contact-box,form"

);

hiddenElements.forEach(el => observer.observe(el));

// ================================
// Scroll To Top Button
// ================================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topBtn";

document.body.appendChild(topButton);

window.onscroll = function(){

    if(document.documentElement.scrollTop > 300){

        topButton.style.display="block";

    }

    else{

        topButton.style.display="none";

    }

}

topButton.onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

// ================================
// Contact Form
// ================================

const form=document.querySelector("form");

form.addEventListener("submit",function(e){

    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    form.reset();

});

// ================================
// Typing Effect
// ================================

const text="Civil Engineer";

let index=0;

const title=document.querySelector(".hero h2");

title.innerHTML="";

function typing(){

    if(index<text.length){

        title.innerHTML+=text.charAt(index);

        index++;

        setTimeout(typing,120);

    }

}

typing();

// ================================
// Hero Fade Animation
// ================================

const hero=document.querySelector(".hero-content");

hero.style.opacity="0";

hero.style.transform="translateY(50px)";

setTimeout(()=>{

    hero.style.transition="1.5s";

    hero.style.opacity="1";

    hero.style.transform="translateY(0)";

},300);