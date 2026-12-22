
// ===============================
// CONTACT ME - Kod för text-box (i Contact me-section)
// ===============================

let usersCommunication;
document.getElementById("text-box-submit").onclick = function(){
    // Hämta värdet från input-fältet
    usersCommunication = document.getElementById("text-box").value;
    // Logga värdet, inte en sträng
    console.log(usersCommunication);

    document.getElementById("output").textContent = usersCommunication;

    document.getElementById("text-box-h2").textContent = `Din kommunikation: ${usersCommunication}`;
}

// #####################################################################

{/* <h2 id="text-box-h2">Kommunicera med mig!</h2>

                <label>Vad vill du förmedla? </label>
                
                <input id="text-box">
                <button id="text-box-submit">Submit</button>
                <p id="output"> </p> */}


// ===============================
// TESTIMONIALS SLIDESHOW
// ===============================

// Hämta alla slides
const testimonialSlides = document.querySelectorAll(".testimonial-slide");

// Index för aktuell slide
let testimonialIndex = 0;

// Funktion: visa en specifik slide
function showTestimonialSlide(n) {
    testimonialSlides.forEach(slide => slide.classList.remove("active"));
    testimonialSlides[n].classList.add("active");
}

// Funktion: nästa slide
function nextTestimonial() {
    testimonialIndex = (testimonialIndex + 1) % testimonialSlides.length;
    showTestimonialSlide(testimonialIndex);
    updateTestimonialDots();
}

// Funktion: föregående slide
function prevTestimonial() {
    testimonialIndex = (testimonialIndex - 1 + testimonialSlides.length) % testimonialSlides.length;
    showTestimonialSlide(testimonialIndex);
    updateTestimonialDots();
}

// Visa första slide direkt
showTestimonialSlide(testimonialIndex);

// ===============================
// TESTIMONIALS - Pagination dots
// ===============================

const testimonialDotsContainer = document.querySelector(".testimonial-dots");

// Skapa en dot för varje slide
testimonialSlides.forEach((_, index) => {
    const dot = document.createElement("button"); // button i stället för div, så att den får fokus med Tab

    dot.type = "button";                        // skickar aldrig ett formulär
    dot.classList.add("testimonial-dot");

    dot.setAttribute("aria-label", `Visa omdöme ${index + 1} av ${testimonialSlides.length}`);
    
    dot.addEventListener("click", () => {
        testimonialIndex = index;
        showTestimonialSlide(testimonialIndex);
        updateTestimonialDots();
    });
    testimonialDotsContainer.appendChild(dot);
});

// Uppdatera dots när slide ändras
function updateTestimonialDots() {
    const dots = document.querySelectorAll(".testimonial-dot");

    dots.forEach(dot => {
        dot.classList.remove("active");       // tar bort färgen från alla prickar
        dot.removeAttribute("aria-current");  // och markeringen för skärmläsaren
    });

    dots[testimonialIndex].classList.add("active");              // färgen: för den som ser
    dots[testimonialIndex].setAttribute("aria-current", "true"); // samma sak för den som lyssnar
}

// Kör en gång vid start
updateTestimonialDots();

// ===============================
// Testimonials - Swipe på mobil
// ===============================

let testimonialStartX = 0;

document.querySelector(".testimonial-slideshow").addEventListener("touchstart", (e) => {
    testimonialStartX = e.touches[0].clientX;
});

document.querySelector(".testimonial-slideshow").addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;

    if (testimonialStartX - endX > 50) {
        nextTestimonial(); // swipe vänster → nästa
    } else if (endX - testimonialStartX > 50) {
        prevTestimonial(); // swipe höger → föregående
    }
});


// ===============================
// TESTIMONIALS — Auto‑rotation (var 6:e sekund)
// ===============================

let testimonialAutoSlide = setInterval(nextTestimonial, 6000);

// ===============================
// TESTIMONIALS — Hover pause
// ===============================

const testimonialSlideshow = document.querySelector(".testimonial-slideshow");

testimonialSlideshow.addEventListener("mouseenter", () => {
    clearInterval(testimonialAutoSlide);
});

testimonialSlideshow.addEventListener("mouseleave", () => {
    testimonialAutoSlide = setInterval(nextTestimonial, 6000);
});














// ===============================
// PROJECTS — Bygg korten från data.js
// ===============================
// Korten skrivs inte längre i index.html. De byggs här från listan "projects" i data.js,
// så att ett nytt projekt bara behöver läggas till som data.
// Den här koden måste ligga FÖRE bildspelet nedan, som räknar korten med querySelectorAll.

// Ikonen är densamma på alla kort. Därför ligger den här en gång i stället för i datan.
const projectIcon = `
  <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
       fill="none" stroke="currentColor" stroke-width="2"
       stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path d="m14 20 2 2 4-4" />
  </svg>`;

// Bygger HTML-koden för ETT kort utifrån ett projekt-objekt.
// index är kortets plats i listan (0, 1, 2 ...). Bara det första kortet (index 0) får klassen "active",
// så att bara ett kort syns från början. Det rättar buggen där två kort var aktiva.
function createProjectCard(project, index) {
    // Villkorsoperatorn ? : fungerar som en kort if/else: "om index är 0, annars".
    const activeClass = index === 0 ? " active" : "";

    // ${ } i en template literal (backticks) stoppar in värdet från objektet i texten.
    return `
    <div class="project-slide${activeClass}">
      <article class="card card--project flow-whole project-card">
        <img src="${project.image}" alt="${project.imageAlt}" />
        <h3 class="project-title flex-gap flex-center">
          ${projectIcon}
          ${project.title}
        </h3>
        <p class="text-center card-lead">${project.paragraph}</p>
        <a href="${project.link}" class="cta margin-bottom" role="button">${project.linkText}</a>
      </article>
    </div>`;
}

// Behållaren för bildspelet, där korten ska in.
const projectsContainer = document.querySelector(".projects-slideshow");

// map() går igenom varje projekt och gör om det till HTML med createProjectCard (som Select i C#/LINQ).
// join("") sätter ihop alla kortens HTML till en enda lång text.
const projectCardsHtml = projects.map(createProjectCard).join("");

// "afterbegin" lägger korten FÖRST i behållaren, före pilarna och prickarna som redan finns där.
// Datan kommer från vår egen fil, så det är säkert att stoppa in den som HTML.
projectsContainer.insertAdjacentHTML("afterbegin", projectCardsHtml);


// ===============================
// PROJECTS SLIDESHOW
// ===============================

// Hämta alla slides
const projectsSlides = document.querySelectorAll(".project-slide");

// Index för aktuell slide
let projectIndex = 0;

// Funktion: visa en specifik slide
function showProjectSlide(n) {
    projectsSlides.forEach(slide => slide.classList.remove("active"));
    projectsSlides[n].classList.add("active");
}

// Funktion: nästa slide
function nextProject() {
    projectIndex = (projectIndex + 1) % projectsSlides.length;
    showProjectSlide(projectIndex);
    updateProjectDots();
}

// Funktion: föregående slide
function prevProject() {
    projectIndex = (projectIndex - 1 + projectsSlides.length) % projectsSlides.length;
    showProjectSlide(projectIndex);
    updateProjectDots();
}

// Visa första slide direkt
showProjectSlide(projectIndex);

// ===============================
// PROJECTS — Pagination dots
// ===============================

const projectDotsContainer = document.querySelector(".project-dots");

// Skapa en dot för varje slide
projectsSlides.forEach((_, index) => {
    const dot = document.createElement("button"); // button i stället för div, så att den får fokus med Tab
    dot.type = "button";                          // skickar aldrig ett formulär
    dot.classList.add("project-dot");             

    // Texten som skärmläsaren läser upp, till exempel "Visa projekt 2 av 3".
    // index börjar på 0, därför + 1. Backticks och ${ } fungerar som $"{ }" i C#.
    dot.setAttribute("aria-label", `Visa projekt ${index + 1} av ${projectsSlides.length}`);

    dot.addEventListener("click", () => {
        projectIndex = index;
        showProjectSlide(projectIndex);
        updateProjectDots();
    });

    projectDotsContainer.appendChild(dot);
});

// Uppdatera dots när slide ändras
function updateProjectDots() {
    const dots = document.querySelectorAll(".project-dot");

    dots.forEach(dot => {
        dot.classList.remove("active");       // tar bort färgen från alla prickar
        dot.removeAttribute("aria-current");  // och markeringen för skärmläsaren
    });

    dots[projectIndex].classList.add("active");              // färgen: för den som ser
    dots[projectIndex].setAttribute("aria-current", "true"); // samma sak för den som lyssnar
}

// Kör en gång vid start
updateProjectDots();

// ===============================
// PROJECTS — Swipe på mobil
// ===============================

let projectStartX = 0;

document.querySelector(".projects-slideshow").addEventListener("touchstart", (e) => {
    projectStartX = e.touches[0].clientX;
});

document.querySelector(".projects-slideshow").addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;

    if (projectStartX - endX > 50) {
        nextProject(); // swipe vänster → nästa
    } else if (endX - projectStartX > 50) {
        prevProject(); // swipe höger → föregående
    }
});

// ===============================
// PROJECTS — Auto-rotation (var 6:e sekund)
// ===============================

let projectAutoSlide = setInterval(nextProject, 6000);

// ===============================
// PROJECTS — Hover pause
// ===============================

const projectsSlideshow = document.querySelector(".projects-slideshow");

projectsSlideshow.addEventListener("mouseenter", () => {
    clearInterval(projectAutoSlide);
});

projectsSlideshow.addEventListener("mouseleave", () => {
    projectAutoSlide = setInterval(nextProject, 6000);
});







// ===============================
// EDUCATION — Bygg kurslistan från data.js
// ===============================

// Bygger HTML-koden för EN kurs, på samma sätt som createProjectCard gör för ett projekt.
function createCourseItem(course) {
    return `
    <li class="course-item">
      <h4 class="course-name">${course.name}</h4>
      <p class="course-info">${course.points} poäng, ${course.start} – ${course.end}</p>
    </li>`;
}

// Den tomma listan i index.html, där kurserna ska in.
const courseList = document.querySelector(".course-list");

// map() gör om varje kurs till HTML, och join("") sätter ihop allt till en text.
// innerHTML går bra här, eftersom listan är tom från början.
courseList.innerHTML = courses.map(createCourseItem).join("");