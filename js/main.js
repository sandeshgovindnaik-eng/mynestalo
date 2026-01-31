const container = document.getElementById("pgContainer");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchCity");

let allPGs = [];

// Fetch data
fetch("data/pgData.json")
    .then(res => res.json())
    .then(data => {
        allPGs = data;
        displayPGs(allPGs); // Show all on load
    })
    .catch(err => console.error(err));

function displayPGs(data) {
    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = `<p class="text-center text-danger">No matching PG found</p>`;
        return;
    }

    data.forEach(pg => {
        const col = document.createElement("div");
        col.className = "col-md-4 mb-4";

        const card = document.createElement("div");
        card.className = "card shadow-sm h-100";

        // Image clickable → go to details page
        const link = document.createElement("a");
        link.href = `pgDetails.html?id=${pg.id}`;
        const img = document.createElement("img");
        img.src = pg.image;
        img.className = "card-img-top";
        img.style.height = "200px";
        img.style.objectFit = "cover";
        link.appendChild(img);

        const body = document.createElement("div");
        body.className = "card-body";
        body.innerHTML = `
            <h5 class="card-title">${pg.name}</h5>
            <p class="card-text">
                <strong>Address:</strong> ${pg.address}<br>
                <strong>City:</strong> ${pg.city}<br>
                <strong>Rent:</strong> ₹${pg.rent}
            </p>
            <span class="badge ${pg.available ? "bg-success" : "bg-danger"}">
                ${pg.available ? "Available" : "Not Available"}
            </span>
        `;

        card.appendChild(link);
        card.appendChild(body);
        col.appendChild(card);
        container.appendChild(col);
    });
}

// Search
searchBtn.addEventListener("click", () => {
    const searchValue = searchInput.value.trim().toLowerCase();
    if (!searchValue) { displayPGs(allPGs); return; }

    const filtered = allPGs.filter(pg =>
        pg.city.toLowerCase().includes(searchValue) ||
        pg.name.toLowerCase().includes(searchValue) ||
        pg.address.toLowerCase().includes(searchValue)
    );
    displayPGs(filtered);
});

// Enter key
searchInput.addEventListener("keyup", e => {
    if (e.key === "Enter") searchBtn.click();
});
