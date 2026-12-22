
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

let testimonialAutoSlide = setInterval(autoNextTestimonial, 6000);

// ===============================
// TESTIMONIALS — Hover pause
// ===============================

const testimonialSlideshow = document.querySelector(".testimonial-slideshow");

testimonialSlideshow.addEventListener("mouseenter", () => {
    clearInterval(testimonialAutoSlide);
});

testimonialSlideshow.addEventListener("mouseleave", () => {
    testimonialAutoSlide = setInterval(autoNextTestimonial, 6000);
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

let projectAutoSlide = setInterval(autoNextProject, 6000);

// ===============================
// PROJECTS — Hover pause
// ===============================

const projectsSlideshow = document.querySelector(".projects-slideshow");

projectsSlideshow.addEventListener("mouseenter", () => {
    clearInterval(projectAutoSlide);
});

projectsSlideshow.addEventListener("mouseleave", () => {
    projectAutoSlide = setInterval(autoNextProject, 6000);
});






// ===============================
// EDUCATION — Bygg kurslistan från data.js
// ===============================

// Dagens datum som text, "2026-12-22". Det svenska formatet är samma som i data.js.
const today = new Date().toLocaleDateString("sv-SE");

// Jämför kursens datum med dagens och svarar med ett ord.
function getCourseStatus(course) {
    if (course.end < today) return "Klar";      // slutdagen har passerat
    if (course.start > today) return "Kommer";  // startdagen är inte här än
    return "Pågår";                             // allt däremellan
}

// Bygger HTML-koden för EN kurs.
function createCourseItem(course) {
    const status = getCourseStatus(course);
    const isCurrent = status === "Pågår";

    // "2026-12-25" blir "25 december".
    const endText = new Date(course.end).toLocaleDateString("sv-SE", {
        day: "numeric", month: "long", timeZone: "UTC"
    });

    // Rutorna finns bara på kursen som pågår. Annars är det en tom text.
    const bubbles = isCurrent
        ? `<span class="course-bubble">Här är jag nu</span>
           <span class="course-bubble">Till ${endText}</span>`
        : "";

    return `
    <li class="course-item${isCurrent ? " current" : ""}"${isCurrent ? ' aria-current="step"' : ""}>
      <div class="course-card">
      <div class="course-top">
      <h4 class="course-name">${course.name}</h4>
      <span class="course-credits">${course.points} poäng</span>
    </div>
    <p class="course-info">
      <span class="course-status">${status}</span> · ${course.start} – ${course.end}
    </p>
        ${bubbles}
      </div>
    </li>`;
}

// Bygger HTML-koden för EN termin i lärarutbildningen.
function createTermItem(term) {
    return `
    <li class="course-item">
      <div class="course-card">
      <div class="course-top">
      <h4 class="course-name">${term.name}</h4>
      <span class="course-credits">${term.points} hp</span>
    </div>
        <ul class="term-courses">
          ${term.content.map(name => `<li>${name}</li>`).join("")}
        </ul>
      </div>
    </li>`;
}

// Fyll de tomma listorna i index.html.
const dotnetList = document.querySelector("#dotnet-list");
const teacherList = document.querySelector("#teacher-list");
dotnetList.innerHTML = courses.map(createCourseItem).join("");
teacherList.innerHTML = teacherTerms.map(createTermItem).join("");

// Båda listorna, för det som ska fungera likadant i dem.
const courseLists = document.querySelectorAll(".course-list");

// ----- Klara poäng -----
// Summerar poängen i en lista. Motsvarar Sum(c => c.Points) i C#.
function sumPoints(list) {
    return list.reduce((sum, course) => sum + course.points, 0); // 0 = startvärdet
}

// Skriver poängen och fyller stapeln i rutan ovanför en lista.
function showPoints(list, done, total, unit) {
    // closest går uppåt till kolumnen, querySelector letar sedan nedåt i den.
    const text = list.closest(".education-column").querySelector(".course-points");
    text.textContent = `${done} av ${total} ${unit} klara`;

    // Andelen klara poäng, 0 till 1, skickas till CSS som --done. 190 / 400 = 0,475
    text.style.setProperty("--done", done / total);
}

// filter motsvarar Where i C#: behåll bara de klara kurserna.
const doneCourses = courses.filter(course => getCourseStatus(course) === "Klar");
showPoints(dotnetList, sumPoints(doneCourses), sumPoints(courses), "poäng");

// Lärarutbildningen är avslutad, så alla poäng är klara.
showPoints(teacherList, sumPoints(teacherTerms), sumPoints(teacherTerms), "högskolepoäng");

// ----- Korten glider in -----
// IntersectionObserver säger till när en kurs syns på skärmen.
// -30% = räkna inte de nedersta 30 %, så att rörelsen startar där man tittar.
const courseObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            courseObserver.unobserve(entry.target); // bara en gång per kurs
        }
    });
}, { rootMargin: "0px 0px -30% 0px" });

document.querySelectorAll(".course-item").forEach(item => courseObserver.observe(item));

// ----- Tidslinjerna fylls på -----
function updateCourseLines() {
    courseLists.forEach(list => {
        const box = list.getBoundingClientRect();
        const part = (window.innerHeight * 0.7 - box.top) / box.height;

        // Håll värdet mellan 0 och 1 och skicka det till CSS som --fill.
        list.style.setProperty("--fill", Math.min(1, Math.max(0, part)));
    });
}

window.addEventListener("scroll", updateCourseLines);
updateCourseLines();

// ----- Gradienten fortsätter från kort till kort -----
function updateCourseGradients() {
    courseLists.forEach(list => {
        // Hela listans höjd, så att gradienten blir lika lång.
        list.style.setProperty("--list-height", `${list.offsetHeight}px`);

        // Hur långt ner i listan varje kort ligger.
        list.querySelectorAll(".course-card").forEach(card => {
            card.style.setProperty("--card-top", `${card.offsetTop}px`);
        });
    });
}

// Mäter om när någon av listorna ändrar storlek, till exempel när mobilen vrids.
const listObserver = new ResizeObserver(updateCourseGradients);
courseLists.forEach(list => listObserver.observe(list));









// ===============================
// RÖRELSE PÅ/AV — knappen i menyn
// ===============================
const motionButton = document.querySelector(".motion-toggle");

// Är rörelsen avstängd? Klassen sitter på <html>, så att den når hela sidan.
function isMotionOff() {
    return document.documentElement.classList.contains("no-motion");
}

// Sätter på (true) eller stänger av (false) rörelsen och byter namn på knappen.
function setMotion(isOn) {
    document.documentElement.classList.toggle("no-motion", !isOn);

    const label = isOn ? "Pausa rörelser" : "Starta rörelser";
    motionButton.setAttribute("aria-label", label); // för skärmläsaren
    motionButton.title = label;                     // syns när man håller musen över

    // Byter den synliga texten bredvid ikonen
    motionButton.querySelector(".motion-word").textContent = isOn ? "Paus" : "Start";
}

// Bildspelen byter bara automatiskt när rörelsen är på. Pilar och prickar fungerar alltid.
function autoNextTestimonial() {
    if (!isMotionOff()) nextTestimonial();
}
function autoNextProject() {
    if (!isMotionOff()) nextProject();
}

// Startläget: det sparade valet gäller. Finns inget, följer vi datorns inställning.
const savedMotion = localStorage.getItem("motion"); // "on", "off" eller null
const prefersLessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
setMotion(savedMotion ? savedMotion === "on" : !prefersLessMotion);

motionButton.addEventListener("click", () => {
    const turnOn = isMotionOff(); // var den av ska den på, och tvärtom
    setMotion(turnOn);
    localStorage.setItem("motion", turnOn ? "on" : "off");
});