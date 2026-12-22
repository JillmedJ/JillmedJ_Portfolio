// ===============================
// Projects
// ===============================
const projects = [

    {
        image: "visuals/meta/open_graph-preview.png",
        imageAlt: "Förhandsbild av Diamantapans Zoo designsystem",
        title: "Diamantapans Zoo – Designsystem",
        paragraph: `Token‑baserat designsystem med komponentbibliotek,
        ikonbibliotek, semantisk HTML och WCAG‑fokus. Live‑demo och
        kodbas som används som grund för hela webbplatsens UI.`,
        link: "https://jillmedj.github.io/diamantapans-zoo-design-system/",
        linkText: "Besök live-demon"
    },
    {
        image: "visuals/projects/bankapp/transactions.png",
        imageAlt: "Kontobild i J Banks med saldo och transaktioner",
        title: "J Banks – BankApp",
        paragraph: "Administrationssystem för bankens anställda, byggt i ASP.NET Core Razor Pages med Entity Framework Core och Identity. Tre lager (Data, Services och Web), med roller för Admin och Cashier, kundsökning med paginering och transaktioner som alltid går via affärslogiken.",
        link: "#contact",
        linkText: "Boka en visning"
    },
    {
        image: "visuals/projects/jstudio/swagger_overview.png",
        imageAlt: "Swagger med JStudios endpoints för annonser",
        title: "JStudio – REST API",
        paragraph: "REST-API för annonser, byggt i ASP.NET Core Web API med Entity Framework Core (Code First) och SQL Server. CRUD och PATCH, validering med tydliga felsvar och lager med Dependency Injection. Testas i Swagger.",
        link: "https://github.com/JillmedJ/JStudio",
        linkText: "Se koden på GitHub"
    },

    // Platshållare har samma logga som bild, och länken "#" leder ingenstans än.
    // {
    //     image: "visuals/images/logo-transparent.svg",
    //     imageAlt: "Förhandsbild av kommande projekt",
    //     title: "Upcoming projekt",
    //     paragraph: "Snart: ta del av projektets huvudidé i korthet.",
    //     link: "#",
    //     linkText: "Upptäck projektet när det släpps"
    // },
]


// ===============================
// EDUCATION 
// ===============================

// Kurserna i utbildningen Systemutvecklare .NET, i tidsordning.
// Status (Klar, Pågår, Kommer) står inte här, den räknas ut från datumen i index.js.
// points är ett tal, så att poängen kan summeras.
// Datumen skrivs ÅÅÅÅ-MM-DD (ISO 8601), så att de går att jämföra.
const courses = [

    { name: "Objektorienterad programmering med C#", points: 40, start: "2026-01-12", end: "2026-03-06" },
    { name: "Databasutveckling", points: 30, start: "2026-03-09", end: "2026-04-17" },
    { name: "Dynamiska webbapplikationer", points: 50, start: "2026-04-20", end: "2026-06-26" },
    { name: "Agil systemutveckling", points: 20, start: "2026-08-24", end: "2026-09-18" },
    { name: "Affärsmannaskap", points: 10, start: "2026-09-21", end: "2026-10-02" },
    { name: "Programmering med C# .NET", points: 40, start: "2026-10-05", end: "2026-11-27" },
    { name: "Testdriven utveckling", points: 20, start: "2026-11-30", end: "2026-12-25" },
    { name: "Windows applikationsutveckling", points: 30, start: "2026-12-28", end: "2027-02-05" },
    { name: "Molntjänster och publiceringsverktyg", points: 20, start: "2027-02-08", end: "2027-03-05" },
    { name: "LIA 1", points: 60, start: "2027-03-08", end: "2027-05-28" },
    { name: "LIA 2", points: 60, start: "2027-08-30", end: "2027-11-19" },
    { name: "Examensarbete", points: 20, start: "2027-11-22", end: "2027-12-17" }

];

// Lärarutbildningen: ett kort per termin, med terminens kurser i en egen lista.
// VFU = verksamhetsförlagd utbildning (praktik).
const teacherTerms = [

    { name: "Våren 2018", points: 30, content: ["Lärande och utveckling", "Svenska I", "Matematik I", "VFU 1"] },
    { name: "Hösten 2018", points: 30, content: ["Engelska"] },
    { name: "Våren 2019", points: 30, content: ["Svenska II", "Matematik II"] },
    { name: "Hösten 2019", points: 30, content: ["Utbildningens framväxt och villkor", "Ledarskap", "VFU 2"] },
    { name: "Våren 2020", points: 30, content: ["Samhällsorienterande ämnen"] },
    { name: "Hösten 2020", points: 30, content: ["VFU 3", "Självständigt arbete 1"] },
    { name: "Våren 2021", points: 30, content: ["Läroplansteori och didaktik", "Specialpedagogik", "Mångfald och lärande", "Bedömning och utvärdering"] },
    { name: "Hösten 2021", points: 30, content: ["Matematik III", "Svenska III", "Självständigt arbete 2"] }

];