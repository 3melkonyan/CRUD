import * as service from "../service/user.service.js";

// Prisma error codes
const EMAIL_EXISTS = "P2002";
const NOT_FOUND = "P2025";

function sendMessage(res, status, text) {
    res.status(status).json({ message: text });
}

// Create
export async function addUser(req, res) {
    try {
        const email = req.body.email;
        const name = req.body.name;
        const password = req.body.password;

        const newUser = await service.addUser(email, name, password);
        res.status(201).json(newUser);
    } catch (error) {
        if (error.code === EMAIL_EXISTS) {
            sendMessage(res, 409, "This email is already used");
        } else {
            sendMessage(res, 400, "User was not created. Check email and password.");
        }
    }
}

// Read all
export async function getUsers(req, res) {
    try {
        const users = await service.getUsers();
        res.json(users);
    } catch (error) {
        sendMessage(res, 500, "Server error");
    }
}

// Read one
export async function getOneUser(req, res) {
    try {
        const id = Number(req.params.id);
        const user = await service.getOneUser(id);

        if (user === null) {
            sendMessage(res, 404, "User not found");
        } else {
            res.json(user);
        }
    } catch (error) {
        sendMessage(res, 500, "Server error");
    }
}

// Update
export async function changeUser(req, res) {
    try {
        const id = Number(req.params.id);
        const email = req.body.email;
        const name = req.body.name;

        const changedUser = await service.changeUser(id, email, name);
        res.json(changedUser);
    } catch (error) {
        if (error.code === NOT_FOUND) {
            sendMessage(res, 404, "User not found");
        } else if (error.code === EMAIL_EXISTS) {
            sendMessage(res, 409, "This email is already used");
        } else {
            sendMessage(res, 400, "User was not changed");
        }
    }
}

// Delete
export async function removeUser(req, res) {
    try {
        const id = Number(req.params.id);

        await service.removeUser(id);
        sendMessage(res, 200, "User deleted");
    } catch (error) {
        if (error.code === NOT_FOUND) {
            sendMessage(res, 404, "User not found");
        } else {
            sendMessage(res, 500, "Server error");
        }
    }
}
