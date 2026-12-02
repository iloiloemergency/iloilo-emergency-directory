// ==========================================
// ILOILO EMERGENCY DIRECTORY
// VERSION 3
// ==========================================


// ==========================================
// MAP FUNCTIONS
// ==========================================

function googleMapsLink(location) {

    return (
        "https://www.google.com/maps/search/" +
        "?api=1&query=" +
        encodeURIComponent(location)
    );

}


function appleMapsLink(location) {

    return (
        "https://maps.apple.com/?q=" +
        encodeURIComponent(location)
    );

}


function wazeLink(location) {

    return (
        "https://www.waze.com/ul?q=" +
        encodeURIComponent(location)
    );

}



// ==========================================
// MOBILE NAVIGATION MENU
// ==========================================

const menuButton =
    document.getElementById("menu-button");

const navLinks =
    document.getElementById("nav-links");


menuButton.addEventListener(
    "click",
    function () {

        navLinks.classList.toggle("open");

        const isOpen =
            navLinks.classList.contains("open");

        menuButton.setAttribute(
            "aria-expanded",
            isOpen
        );

    }
);


document
    .querySelectorAll(".nav-links a")
    .forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                navLinks.classList.remove("open");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }
        );

    });



// ==========================================
// CALAMITY / EMERGENCY INFORMATION
// ==========================================

const calamities = [

    {
        id: "earthquake",

        icon: "🌎",

        title: "Earthquake",

        subtitle:
            "Ground shaking and related hazards",

        alertTitle:
            "During shaking",

        steps: [
            "Duck or drop, cover and hold.",
            "Stay calm and protect yourself from falling objects.",
            "After the shaking stops, move to a safe area and follow official instructions.",
            "Check PHIVOLCS and local DRRM updates for verified information."
        ],

        source:
            "Safety guidance: DOST-PHIVOLCS",

        links: [
            {
                text: "Call 911",
                url: "tel:911",
                type: "danger"
            },

            {
                text: "PHIVOLCS",
                url: "https://www.phivolcs.dost.gov.ph/",
                type: "official"
            },

            {
                text: "PHIVOLCS Facebook",
                url: "https://www.facebook.com/PHIVOLCS/",
                type: "facebook"
            },

            {
                text: "Iloilo CDRRMO",
                url: "https://cdrrmo.iloilocity.gov.ph/",
                type: "official"
            }
        ]
    },


    {
        id: "flood",

        icon: "🌧️",

        title: "Flood",

        subtitle:
            "Flooding and heavy rainfall",

        alertTitle:
            "Monitor official warnings",

        steps: [
            "Monitor PAGASA and local DRRM flood or heavy-rainfall information.",
            "Follow official evacuation instructions when issued.",
            "Use only an evacuation centre confirmed by local authorities.",
            "For an immediate life-threatening emergency, call 911."
        ],

        source:
            "Official information: DOST-PAGASA and local DRRM advisories",

        links: [
            {
                text: "Call 911",
                url: "tel:911",
                type: "danger"
            },

            {
                text: "PAGASA",
                url: "https://www.pagasa.dost.gov.ph/",
                type: "official"
            },

            {
                text: "Flood Information",
                url: "https://www.pagasa.dost.gov.ph/flood",
                type: "official"
            },

            {
                text: "Evacuation Areas",
                url: "#evacuation",
                type: ""
            }
        ]
    },


    {
        id: "typhoon",

        icon: "🌀",

        title: "Typhoon / Severe Weather",

        subtitle:
            "Tropical cyclones and severe weather",

        alertTitle:
            "Follow current official bulletins",

        steps: [
            "Check the latest PAGASA bulletins and warnings.",
            "Monitor Iloilo CDRRMO or your local DRRM office for local instructions.",
            "Follow official pre-emptive or forced evacuation instructions when issued.",
            "For an immediate life-threatening emergency, call 911."
        ],

        source:
            "Official information: DOST-PAGASA and local DRRM advisories",

        links: [
            {
                text: "Call 911",
                url: "tel:911",
                type: "danger"
            },

            {
                text: "PAGASA",
                url: "https://www.pagasa.dost.gov.ph/",
                type: "official"
            },

            {
                text: "Iloilo CDRRMO",
                url: "https://cdrrmo.iloilocity.gov.ph/",
                type: "official"
            },

            {
                text: "Evacuation Areas",
                url: "#evacuation",
                type: ""
            }
        ]
    },


    {
        id: "storm-surge",

        icon: "🌊",

        title: "Storm Surge",

        subtitle:
            "Coastal flooding during severe weather",

        alertTitle:
            "Follow official coastal warnings",

        steps: [
            "Monitor PAGASA and local DRRM warnings.",
            "Follow official evacuation instructions for your barangay or coastal area.",
            "Confirm the active evacuation centre before proceeding.",
            "For an immediate life-threatening emergency, call 911."
        ],

        source:
            "Official information should come from PAGASA and local DRRM authorities",

        links: [
            {
                text: "Call 911",
                url: "tel:911",
                type: "danger"
            },

            {
                text: "PAGASA",
                url: "https://www.pagasa.dost.gov.ph/",
                type: "official"
            },

            {
                text: "Iloilo CDRRMO",
                url: "https://cdrrmo.iloilocity.gov.ph/",
                type: "official"
            },

            {
                text: "Evacuation Areas",
                url: "#evacuation",
                type: ""
            }
        ]
    },


    {
        id: "fire",

        icon: "🔥",

        title: "Fire",

        subtitle:
            "Fire and rescue emergency",

        alertTitle:
            "Immediate emergency",

        steps: [
            "If there is an immediate danger to life or property, call 911.",
            "Contact BFP Search & Rescue for fire and rescue assistance in Iloilo City.",
            "Follow instructions from firefighters and emergency responders.",
            "Do not rely on this website instead of emergency responders."
        ],

        source:
            "Emergency contacts from the Iloilo City CDRRMO emergency hotline directory",

        links: [
            {
                text: "Call 911",
                url: "tel:911",
                type: "danger"
            },

            {
                text: "Call BFP",
                url: "tel:09660520061",
                type: "call"
            },

            {
                text: "BFP Map Search",
                url:
                    "https://www.google.com/maps/search/?api=1&query=" +
                    encodeURIComponent(
                        "BFP Search and Rescue Iloilo City"
                    ),
                type: ""
            }
        ]
    },


    {
        id: "landslide",

        icon: "⛰️",

        title: "Landslide",

        subtitle:
            "Slope and rain-related ground hazards",

        alertTitle:
            "Follow hazard and evacuation advisories",

        steps: [
            "Monitor official weather, hazard and local DRRM information.",
            "Follow evacuation instructions issued by authorities.",
            "Use only the evacuation site confirmed for your community.",
            "For an immediate life-threatening emergency, call 911."
        ],

        source:
            "Use PAGASA, PHIVOLCS and local DRRM information for current conditions",

        links: [
            {
                text: "Call 911",
                url: "tel:911",
                type: "danger"
            },

            {
                text: "PAGASA",
                url: "https://www.pagasa.dost.gov.ph/",
                type: "official"
            },

            {
                text: "PHIVOLCS",
                url: "https://www.phivolcs.dost.gov.ph/",
                type: "official"
            },

            {
                text: "Evacuation Areas",
                url: "#evacuation",
                type: ""
            }
        ]
    },


    {
        id: "heat",

        icon: "☀️",

        title: "Extreme Heat",

        subtitle:
            "High heat and heat-related illness",

        alertTitle:
            "Watch for heat-related illness",

        steps: [
            "Drink enough water and reduce prolonged exposure to extreme heat.",
            "Move a person showing serious heat-related symptoms to a cool or shaded area.",
            "Seek emergency medical help for severe symptoms.",
            "For a life-threatening emergency, call 911."
        ],

        source:
            "General heat-safety guidance based on Department of Health information",

        links: [
            {
                text: "Call 911",
                url: "tel:911",
                type: "danger"
            },

            {
                text: "PAGASA",
                url: "https://www.pagasa.dost.gov.ph/",
                type: "official"
            },

            {
                text: "CDRRMO Updates",
                url: "https://cdrrmo.iloilocity.gov.ph/",
                type: "official"
            }
        ]
    },


    {
        id: "medical",

        icon: "🩺",

        title: "Medical Emergency",

        subtitle:
            "Urgent medical assistance",

        alertTitle:
            "Life-threatening emergency",

        steps: [
            "For a life-threatening medical emergency, call 911.",
            "You may also contact Iloilo City CDRRMO / ICER-USAR.",
            "Describe the emergency and the location clearly to the responder.",
            "Follow the instructions given by emergency personnel."
        ],

        source:
            "Emergency contact information from the Iloilo City CDRRMO emergency hotline directory",

        links: [
            {
                text: "Call 911",
                url: "tel:911",
                type: "danger"
            },

            {
                text: "Call ICER-USAR",
                url: "tel:09190661554",
                type: "call"
            },

            {
                text: "Red Cross Iloilo",
                url: "tel:09171170066",
                type: "call"
            }
        ]
    },


    {
        id: "road",

        icon: "🚗",

        title: "Road / Traffic Emergency",

        subtitle:
            "Road incidents and traffic emergencies",

        alertTitle:
            "For immediate danger",

        steps: [
            "For an immediate life-threatening emergency, call 911.",
            "Iloilo City residents may contact the City Traffic and Transportation Management Office.",
            "Clearly provide the location and nature of the incident to responders.",
            "Follow instructions from police, traffic and emergency personnel."
        ],

        source:
            "Emergency contact information from the Iloilo City CDRRMO emergency hotline directory",

        links: [
            {
                text: "Call 911",
                url: "tel:911",
                type: "danger"
            },

            {
                text: "Traffic Office",
                url: "tel:+63333391127",
                type: "call"
            },

            {
                text: "Iloilo City Police",
                url: "tel:09985986241",
                type: "call"
            }
        ]
    }

];



// ==========================================
// CREATE CALAMITY BUTTONS
// ==========================================

const calamityButtonContainer =
    document.getElementById(
        "calamity-buttons"
    );

const calamityDetails =
    document.getElementById(
        "calamity-details"
    );


calamities.forEach(
    function (calamity) {

        const button =
            document.createElement("button");


        button.className =
            "calamity-button";


        button.dataset.id =
            calamity.id;


        button.innerHTML = `

            <span class="calamity-icon">
                ${calamity.icon}
            </span>

            <span class="calamity-title">
                ${calamity.title}
            </span>

            <span class="calamity-subtitle">
                ${calamity.subtitle}
            </span>

        `;


        button.addEventListener(
            "click",
            function () {

                showCalamity(
                    calamity,
                    button
                );

            }
        );


        calamityButtonContainer
            .appendChild(button);

    }
);



// ==========================================
// DISPLAY SELECTED CALAMITY
// ==========================================

function showCalamity(
    calamity,
    selectedButton
) {

    document
        .querySelectorAll(
            ".calamity-button"
        )
        .forEach(
            function (button) {

                button.classList.remove(
                    "active"
                );

            }
        );


    selectedButton
        .classList
        .add("active");


    const stepsHTML =
        calamity.steps
            .map(
                function (step) {

                    return `
                        <li>
                            ${step}
                        </li>
                    `;

                }
            )
            .join("");


    const linksHTML =
        calamity.links
            .map(
                function (link) {

                    const isPhone =
                        link.url.startsWith("tel:");

                    const isInternal =
                        link.url.startsWith("#");


                    const target =
                        isPhone || isInternal
                            ? ""
                            : `target="_blank"
                               rel="noopener"`;


                    return `

                        <a
                            href="${link.url}"
                            ${target}
                            class="button ${link.type}"
                        >
                            ${link.text}
                        </a>

                    `;

                }
            )
            .join("");


    calamityDetails.innerHTML = `

        <div class="guidance-panel">


            <div class="guidance-top">

                <div class="guidance-icon">
                    ${calamity.icon}
                </div>

                <div>

                    <h3>
                        ${calamity.title}
                    </h3>

                    <p>
                        ${calamity.subtitle}
                    </p>

                </div>

            </div>


            <div class="guidance-alert">

                <strong>
                    ${calamity.alertTitle}
                </strong>

            </div>


            <h4>
                What to do
            </h4>


            <ol class="guidance-steps">
                ${stepsHTML}
            </ol>


            <div class="actions">
                ${linksHTML}
            </div>


            <div class="guidance-source">

                <strong>
                    Source note:
                </strong>

                ${calamity.source}

                <br><br>

                Emergency conditions vary.
                Always follow current official
                instructions.

            </div>


        </div>

    `;


    calamityDetails.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}



// ==========================================
// EMERGENCY DIRECTORY SEARCH
// ==========================================

const searchInput =
    document.getElementById("search");

const areaFilter =
    document.getElementById(
        "area-filter"
    );

const filterButtons =
    document.querySelectorAll(
        ".filter-button"
    );

const cards =
    document.querySelectorAll(
        ".card"
    );

const noResults =
    document.getElementById(
        "no-results"
    );

const resultCount =
    document.getElementById(
        "result-count"
    );


let selectedCategory =
    "all";


function filterDirectory() {

    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    const selectedArea =
        areaFilter.value;


    let visibleCards = 0;


    cards.forEach(
        function (card) {

            const cardText =
                card.textContent
                    .toLowerCase();


            const categories =
                card.dataset.category ||
                "";


            const area =
                card.dataset.area ||
                "";


            const matchesSearch =
                cardText.includes(
                    searchText
                );


            const matchesCategory =
                selectedCategory ===
                    "all" ||
                categories.includes(
                    selectedCategory
                );


            const matchesArea =
                selectedArea === "all" ||
                area === selectedArea;


            if (
                matchesSearch &&
                matchesCategory &&
                matchesArea
            ) {

                card.style.display =
                    "block";

                visibleCards++;

            }

            else {

                card.style.display =
                    "none";

            }

        }
    );


    if (visibleCards === 1) {

        resultCount.textContent =
            "1 result";

    }

    else {

        resultCount.textContent =
            visibleCards +
            " results";

    }


    noResults.style.display =
        visibleCards === 0
            ? "block"
            : "none";

}


searchInput.addEventListener(
    "input",
    filterDirectory
);


areaFilter.addEventListener(
    "change",
    filterDirectory
);


filterButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                filterButtons.forEach(
                    function (
                        otherButton
                    ) {

                        otherButton
                            .classList
                            .remove(
                                "active"
                            );

                    }
                );


                button.classList.add(
                    "active"
                );


                selectedCategory =
                    button.dataset.category;


                filterDirectory();

            }
        );

    }
);


filterDirectory();



// ==========================================
// EVACUATION AREA DATA
// ==========================================

const evacuationAreas = [

    {
        name:
            "Baluarte Elementary School",

        district:
            "Molo"
    },

    {
        name:
            "San Juan Gym",

        district:
            "Molo"
    },

    {
        name:
            "South Fundidor Health Center",

        district:
            "Molo"
    },

    {
        name:
            "Calumpang Chapel",

        district:
            "Molo"
    },

    {
        name:
            "Sooc Regional Evacuation Center",

        district:
            "Arevalo"
    },

    {
        name:
            "Sooc Uswag Hall Day Care Center",

        district:
            "Arevalo"
    },

    {
        name:
            "Quezon, Arevalo Gym",

        district:
            "Arevalo"
    },

    {
        name:
            "Ticud Chapel",

        district:
            "La Paz"
    },

    {
        name:
            "Ticud Barangay Hall",

        district:
            "La Paz"
    },

    {
        name:
            "Ticud Elementary School",

        district:
            "La Paz"
    },

    {
        name:
            "Lopez Jaena Norte Barangay Hall",

        district:
            "La Paz"
    },

    {
        name:
            "Libertad Multi Purpose Hall",

        district:
            "Lapuz"
    },

    {
        name:
            "Calubihan Chapel",

        district:
            "Jaro"
    },

    {
        name:
            "Calubihan Outpost",

        district:
            "Jaro"
    },

    {
        name:
            "Calubihan Lions Building",

        district:
            "Jaro"
    },

    {
        name:
            "Calubihan Barangay Hall",

        district:
            "Jaro"
    },

    {
        name:
            "San Isidro Uswag Elementary School",

        district:
            "Jaro"
    },

    {
        name:
            "J.L. Tiongco Memorial School",

        district:
            "Jaro"
    },

    {
        name:
            "Bolilao Day Care Center",

        district:
            "Mandurriao"
    },

    {
        name:
            "Taft North Barangay Hall",

        district:
            "Mandurriao"
    }

];



// ==========================================
// EVACUATION FILTERS
// ==========================================

const evacuationContainer =
    document.getElementById(
        "evacuation-container"
    );

const evacuationSearch =
    document.getElementById(
        "evacuation-search"
    );

const districtFilter =
    document.getElementById(
        "district-filter"
    );

const evacuationCount =
    document.getElementById(
        "evacuation-count"
    );



function renderEvacuationAreas() {

    const searchText =
        evacuationSearch.value
            .toLowerCase()
            .trim();


    const selectedDistrict =
        districtFilter.value;


    const filtered =
        evacuationAreas.filter(
            function (area) {

                const text =
                    (
                        area.name +
                        " " +
                        area.district
                    ).toLowerCase();


                const matchesSearch =
                    text.includes(
                        searchText
                    );


                const matchesDistrict =
                    selectedDistrict ===
                        "all" ||
                    area.district ===
                        selectedDistrict;


                return (
                    matchesSearch &&
                    matchesDistrict
                );

            }
        );


    evacuationContainer.innerHTML =
        "";


    filtered.forEach(
        function (area) {

            const location =
                area.name +
                ", " +
                area.district +
                ", Iloilo City, Philippines";


            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "evacuation-card";


            card.innerHTML = `

                <span class="district">
                    ${area.district}
                </span>

                <h3>
                    ${area.name}
                </h3>

                <p>
                    Previously reported evacuation
                    location. Confirm current
                    activation before proceeding.
                </p>

                <div class="actions">

                    <a
                        href="${googleMapsLink(location)}"
                        target="_blank"
                        rel="noopener"
                        class="button"
                    >
                        Google Maps
                    </a>

                    <a
                        href="${appleMapsLink(location)}"
                        target="_blank"
                        rel="noopener"
                        class="button"
                    >
                        Apple Maps
                    </a>

                    <a
                        href="${wazeLink(location)}"
                        target="_blank"
                        rel="noopener"
                        class="button"
                    >
                        Waze
                    </a>

                </div>

            `;


            evacuationContainer
                .appendChild(card);

        }
    );


    evacuationCount.textContent =
        filtered.length === 1
            ? "1 location"
            : filtered.length +
              " locations";

}


evacuationSearch.addEventListener(
    "input",
    renderEvacuationAreas
);


districtFilter.addEventListener(
    "change",
    renderEvacuationAreas
);


renderEvacuationAreas();



// ==========================================
// ILOILO MUNICIPALITIES + PASSI CITY
// ==========================================

const municipalities = [

    "Ajuy",
    "Alimodian",
    "Anilao",
    "Badiangan",
    "Balasan",
    "Banate",
    "Barotac Nuevo",
    "Barotac Viejo",
    "Batad",
    "Bingawan",
    "Cabatuan",
    "Calinog",
    "Carles",
    "Concepcion",
    "Dingle",
    "Dueñas",
    "Dumangas",
    "Estancia",
    "Guimbal",
    "Igbaras",
    "Janiuay",
    "Lambunao",
    "Leganes",
    "Lemery",
    "Leon",
    "Maasin",
    "Miagao",
    "Mina",
    "New Lucena",
    "Oton",
    "Pavia",
    "Pototan",
    "San Dionisio",
    "San Enrique",
    "San Joaquin",
    "San Miguel",
    "San Rafael",
    "Santa Barbara",
    "Sara",
    "Tigbauan",
    "Tubungan",
    "Zarraga",
    "Passi City"

];



const municipalitySelect =
    document.getElementById(
        "municipality-select"
    );


const municipalityResult =
    document.getElementById(
        "municipality-result"
    );



municipalities.forEach(
    function (municipality) {

        const option =
            document.createElement(
                "option"
            );


        option.value =
            municipality;


        option.textContent =
            municipality;


        municipalitySelect
            .appendChild(option);

    }
);



municipalitySelect.addEventListener(
    "change",
    function () {

        const municipality =
            municipalitySelect.value;


        if (municipality === "") {

            municipalityResult.innerHTML =
                "";

            return;

        }


        const location =
            municipality +
            " MDRRMO, Iloilo, Philippines";


        municipalityResult.innerHTML = `

            <div class="municipality-card">

                <h3>
                    ${municipality}
                </h3>

                <p>
                    Search for the local Disaster
                    Risk Reduction and Management
                    Office or local government
                    emergency services.
                </p>

                <p>
                    <strong>
                        Map search only:
                    </strong>

                    confirm the exact office and
                    current emergency information
                    with the local government.
                </p>


                <div class="actions">

                    <a
                        href="${googleMapsLink(location)}"
                        target="_blank"
                        rel="noopener"
                        class="button"
                    >
                        Google Maps
                    </a>

                    <a
                        href="${appleMapsLink(location)}"
                        target="_blank"
                        rel="noopener"
                        class="button"
                    >
                        Apple Maps
                    </a>

                    <a
                        href="${wazeLink(location)}"
                        target="_blank"
                        rel="noopener"
                        class="button"
                    >
                        Waze
                    </a>

                </div>

            </div>

        `;

    }
);



// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const backToTop =
    document.getElementById(
        "back-to-top"
    );


window.addEventListener(
    "scroll",
    function () {

        if (
            window.scrollY > 600
        ) {

            backToTop
                .classList
                .add("show");

        }

        else {

            backToTop
                .classList
                .remove("show");

        }

    }
);


backToTop.addEventListener(
    "click",
    function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);