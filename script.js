// Dynamic Breeds
const dogBreeds = ["Labrador", "Beagle", "Pug", "German Shepherd"];
const catBreeds = ["Persian", "Siamese", "Bengal"];

if (document.getElementById("petType")) {
    document.getElementById("petType").addEventListener("change", () => {
        let breed = document.getElementById("breed");
        breed.innerHTML = "";
        let list = petType.value === "Dog" ? dogBreeds : catBreeds;
        list.forEach(b => {
            breed.innerHTML += `<option>${b}</option>`;
        });
    });
}

// Show custom color
if (document.getElementById("color")) {
    color.addEventListener("change", () => {
        customColor.classList.toggle("hidden", color.value !== "Other");
    });
}

// Show custom size
if (document.getElementById("size")) {
    size.addEventListener("change", () => {
        customSize.classList.toggle("hidden", size.value !== "Other");
    });
}


// LOST FORM SUBMIT
if (document.getElementById("lostForm")) {

    lostForm.addEventListener("submit", (e) => {
        e.preventDefault();

        if (contact.value.length !== 10) return alert("Enter 10 digit number");

        let reader = new FileReader();
        reader.onload = () => {

            let lostPets = JSON.parse(localStorage.getItem("lostPets")) || [];

            lostPets.push({
                name: petName.value,
                type: petType.value,
                breed: breed.value,
                color: color.value === "Other" ? customColor.value : color.value,
                size: size.value === "Other" ? customSize.value : size.value,
                contact: contact.value,
                date: dateLost.value,
                location: location.value,
                desc: description.value,
                image: reader.result
            });

            localStorage.setItem("lostPets", JSON.stringify(lostPets));

            alert("Lost Pet Added!");
            window.location.href = "index.html";
        };

        reader.readAsDataURL(image.files[0]);
    });
}


// FOUND FORM SUBMIT
if (document.getElementById("foundForm")) {

    foundForm.addEventListener("submit", (e) => {
        e.preventDefault();

        let reader = new FileReader();
        reader.onload = () => {

            let foundPets = JSON.parse(localStorage.getItem("foundPets")) || [];

            foundPets.push({
                type: fPetType.value,
                breed: fBreed.value,
                color: fColor.value,
                location: fLocation.value,
                date: fDate.value,
                desc: fDesc.value,
                image: reader.result
            });

            localStorage.setItem("foundPets", JSON.stringify(foundPets));

            alert("Found Pet Added!");
            window.location.href = "index.html";
        };

        reader.readAsDataURL(fImage.files[0]);
    });
}
