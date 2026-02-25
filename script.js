// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if(menuToggle){
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}

// NAVBAR SCROLL EFFECT
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if(window.scrollY > 50){
    navbar.style.background = "rgba(0,0,0,0.5)";
    navbar.style.backdropFilter = "blur(10px)";
  } else {
    navbar.style.background = "transparent";
  }
});

// PRICING TOGGLE
const toggle = document.getElementById("priceToggle");

if(toggle){
  toggle.addEventListener("change", () => {
    document.querySelectorAll(".price").forEach(price => {
      price.textContent = "$" + 
      (toggle.checked ? price.dataset.year : price.dataset.month);
    });
  });
}

// COUNTER ANIMATION
const counter = document.querySelector(".counter");

if(counter){
  const updateCounter = () => {
    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;
    const increment = target / 100;

    if(current < target){
      counter.innerText = Math.ceil(current + increment);
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
}

// FADE IN ON SCROLL
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
},{ threshold: 0.2 });

sections.forEach(section => {
  section.style.opacity = 0;
  section.style.transform = "translateY(40px)";
  section.style.transition = "0.6s ease";
  observer.observe(section);
});