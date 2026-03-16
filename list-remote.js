
// Fetch function
async function fetchCountriesData() {
    try {
        const response = await fetch("https://restcountries.com/v3.1/region/europe");
        if (!response.ok) {
            console.log(`Network response was not ok - Status: ${response.status}`);
            return;
        }
        const data = await response.json();
        displayCountriesData(data);
    } catch (error) {
        const container = document.getElementById("remote-data-container");
        container.innerHTML = '<p class="error">⚠️ Failed to load data. Please try again later.</p>';   
        console.error(`Error fetching data: ${error}`);
    }
}

async function fetchUsersData() {
    try {
        const response = await fetch("https://randomuser.me/api/?results=10");
        if (!response.ok) {
            console.log(`Network response was not ok - Status: ${response.status}`);
            return;
        }
        const data = await response.json();
        displayUsersData(data.results);
    } catch (error) {
        const container = document.getElementById("remote-data-container");
        container.innerHTML = '<p class="error">⚠️ Failed to load data. Please try again later.</p>';   
        console.error(`Error fetching data: ${error}`);
    }
}

async function fetchCharacterData() {
    try {
        const response = await fetch("https://rickandmortyapi.com/api/character");
        if (!response.ok) {
            console.log(`Network response was not ok - Status: ${response.status}`);
            return;
        }
        const data = await response.json();
        displayCharacterData(data.results);
    } catch (error) {
        const container = document.getElementById("remote-data-container");
        container.innerHTML = '<p class="error">⚠️ Failed to load data. Please try again later.</p>';   
        console.error(`Error fetching data: ${error}`);
    }
}

async function fetchGhibliData() {
    try {
        const response = await fetch("https://ghibliapi.vercel.app/films");
        if (!response.ok) {
            console.log(`Network response was not ok - Status: ${response.status}`);
            return;
        }
        const film = await response.json();
        displayGhibliData(film);
    } catch (error) {
        const container = document.getElementById("remote-data-container");
        container.innerHTML = '<p class="error">⚠️ Failed to load data. Please try again later.</p>';   
        console.error(`Error fetching data: ${error}`);
    }
}


// Display function for countries data
function displayCountriesData(countriesArray) {
    const container = document.getElementById("remote-data-container");
    let htmlOutput = "";

    countriesArray.forEach(country => {
        htmlOutput += `
        <div style="border: 1px solid #ccc; padding: 12px; border-radius: 6px;">
        <p><img src="${country.flags.png}" alt="Flag of ${country.name.common}" width="50"></p>
            <p>
            <b>${country.name.common}</b><br>
            Capital: ${country.capital[0]}<br>
            Population: ${country.population.toLocaleString()}<br>    
            Region: ${country.region}
            </p>
            <p>------------------</p>
        </div>`;
        
    });

    container.innerHTML = htmlOutput;
}

// Display function for users data
function displayUsersData(usersArray) {
    const container = document.getElementById("remote-data-container");
    let htmlOutput = "";

    usersArray.forEach(user => {
        htmlOutput += `
        <div style="border: 1px solid #ccc; padding: 12px; border-radius: 6px;">
        <p><img src="${user.picture.thumbnail}" alt="Picture of ${user.name.first} ${user.name.last}" width="50"></p>
            <p>
            <b>${user.name.first} ${user.name.last}</b><br>
            Email: ${user.email}<br>              
            Location: ${user.location.city}, ${user.location.country}
            </p> </div>
        `;
    });
    container.innerHTML = htmlOutput;
}

// Display function for character data


function displayCharacterData(charactersArray) {
    const container = document.getElementById("remote-data-container");
    let htmlOutput = "";
    

    
    charactersArray.forEach(character => {
        htmlOutput += `
        <div style="border: 1px solid #ccc; padding: 12px; border-radius: 6px;">
        <p><img src="${character.image}" alt="Picture of ${character.name}" width="50"></p>
            <p>
            <b>${character.name}</b><br>
            Status: ${character.status}<br>              
            Species: ${character.species}
            </p> </div>
        `;
    });
    
    container.innerHTML = htmlOutput;
}

// Display function for Ghibli data
function displayGhibliData(GhibliArray) {
    const container = document.getElementById("remote-data-container");
    let htmlOutput = "";

    GhibliArray.forEach(film => {
        htmlOutput += `
        <div style="border: 1px solid #ccc; padding: 12px; border-radius: 6px; margin-bottom: 12px;">
            <h3>${film.title} (${film.release_date})</h3>
            <img src="${film.image}" alt="Poster of ${film.title}" style="max-width: 200px; display: block; margin-bottom: 8px;">
            <p><strong>Director:</strong> ${film.director}</p>
            <p>${film.description}</p>
        </div>
        `;
    });

    container.innerHTML = htmlOutput;
}



// Event listener on the parent container
document.getElementById("button-container").addEventListener("click", function(e) {
    if (e.target.id === "btn-countries") {
        fetchCountriesData();
    } else if (e.target.id === "btn-users") {
        fetchUsersData();   
    } else if (e.target.id === "btn-characters") {
        fetchCharacterData();
    } else if (e.target.id === "btn-Ghibli") {
        fetchGhibliData();
    }
}); 


// add search functionality for all the api data, by filtering the displayed cards based on the search term matching the country name (for countries), user name (for users), character name (for characters), or film title (for Ghibli films). The search will be case-insensitive and will update the displayed cards in real-time as the user types in the search input.

document.getElementById("search-input").addEventListener("input", function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const cards = document.querySelectorAll("#remote-data-container > div");
    cards.forEach(card => {        const text = card.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
});

