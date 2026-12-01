const addForm = document.getElementById("add-form");
const emailInput = document.getElementById("email-input");
const nameInput = document.getElementById("name-input");
const passwordInput = document.getElementById("password-input");
const searchForm = document.getElementById("search-form");
const idInput = document.getElementById("id-input");
const allButton = document.getElementById("all-button");
const userList = document.getElementById("user-list");

// shows the message that came from the server
async function showError(response) {
    const answer = await response.json();
    alert(answer.message);
}

// makes one line of text
function makeText(text) {
    const line = document.createElement("p");
    line.textContent = text;
    return line;
}

// makes one button, action is called on click
function makeButton(text, action) {
    const button = document.createElement("button");
    button.textContent = text;
    button.onclick = action;
    return button;
}

// makes one user card
function makeCard(user) {
    const card = document.createElement("div");
    card.className = "card";

    card.appendChild(makeText(`ID: ${user.id}`));
    card.appendChild(makeText(`Email: ${user.email}`));
    card.appendChild(makeText(`Name: ${user.name || ""}`));
    card.appendChild(makeButton("Edit", () => changeUser(user)));
    card.appendChild(makeButton("Delete", () => removeUser(user.id)));

    return card;
}

// Read all
async function showUsers() {
    const response = await fetch("/users");
    const users = await response.json();

    searchForm.reset();
    userList.textContent = "";

    for (const user of users) {
        const card = makeCard(user);
        userList.appendChild(card);
    }
}

// Read one
async function findUser(event) {
    event.preventDefault();

    const id = idInput.value;
    const response = await fetch(`/users/${id}`);

    if (response.ok) {
        const user = await response.json();
        const card = makeCard(user);

        userList.textContent = "";
        userList.appendChild(card);
    } else {
        showError(response);
    }
}

// Create
async function addUser(event) {
    event.preventDefault();

    const newUser = {
        email: emailInput.value,
        name: nameInput.value,
        password: passwordInput.value,
    };

    const response = await fetch("/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
    });

    if (response.ok) {
        addForm.reset();
        showUsers();
    } else {
        showError(response);
    }
}

// Update
async function changeUser(user) {
    const newEmail = prompt("New email:", user.email);
    const newName = prompt("New name:", user.name || "");

    if (newEmail === null || newName === null) {
        return;
    }

    const response = await fetch(`/users/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newEmail, name: newName }),
    });

    if (response.ok) {
        showUsers();
    } else {
        showError(response);
    }
}

// Delete
async function removeUser(id) {
    const agreed = confirm("Delete this user?");

    if (!agreed) {
        return;
    }

    await fetch(`/users/${id}`, { method: "DELETE" });
    showUsers();
}

addForm.addEventListener("submit", addUser);
searchForm.addEventListener("submit", findUser);
allButton.onclick = showUsers;
showUsers();
