const interestMessages = {
    adoption: "Learn about our available animals and how to offer them a loving home.",
    foster: "Provide a temporary home for an animal while they wait for adoption.",
    volunteer: "Help our rescue by volunteering your time and supporting animals that need love and care."
};

const interestSelector = document.getElementById("rescueChoice");
const interestMessage = document.getElementById("interestMessage");

function showInterest() {
    const choice = interestSelector.value;

    interestMessage.textContent = interestMessages[choice] || "";
    localStorage.setItem("rescueInterest", choice);
}

function loadInterest() {
    const savedInterest = localStorage.getItem("rescueInterest");

    if (interestSelector && savedInterest) {
        interestSelector.value = savedInterest;
        interestMessage.textContent = interestMessages[savedInterest];
    }

    const contactInterest = document.getElementById("interest");

    if (contactInterest && savedInterest) {
        contactInterest.value = savedInterest;
    }
}

if (interestSelector) {
    interestSelector.addEventListener("change", showInterest);
}

loadInterest();

const form = document.getElementById("interestForm");

const errorMessages = {
    name: "Please enter your full name.",
    email: "Please enter a valid email address."
};

function validateForm(event) {
    event.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");

    nameError.textContent = "";
    emailError.textContent = "";

    let isValid = true;

    if (name.value.trim() === "") {
        nameError.textContent = errorMessages.name;
        isValid = false;
    }

    if (email.value.trim() === "" || !email.validity.valid) {
        emailError.textContent = errorMessages.email;
        isValid = false;
    }

    if (isValid && form.reportValidity()) {
        alert("Your information is valid. This demonstration does not send data.");
    }
}

if (form) {
    form.addEventListener("submit", validateForm);
}