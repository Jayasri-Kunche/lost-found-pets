function shortText(t) {
    return t.length > 40 ? t.substring(0, 40) + "..." : t;
}

window.onload = () => {

    // LOST PETS
    let lost = JSON.parse(localStorage.getItem("lostPets")) || [];
    let lostDiv = document.getElementById("lostPetsList");

    lost.forEach(p => {
        lostDiv.innerHTML += `
        <div class="pet-card">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p><b>Breed:</b> ${p.breed}</p>
            <p><b>Location:</b> ${p.location}</p>
            <p>${shortText(p.desc)}</p>
        </div>
        `;
    });

    // FOUND PETS
    let found = JSON.parse(localStorage.getItem("foundPets")) || [];
    let foundDiv = document.getElementById("foundPetsList");

    found.forEach(p => {
        foundDiv.innerHTML += `
        <div class="pet-card">
            <img src="${p.image}">
            <h3>${p.type}</h3>
            <p><b>Breed:</b> ${p.breed}</p>
            <p><b>Location:</b> ${p.location}</p>
            <p>${shortText(p.desc)}</p>
        </div>
        `;
    });
};
