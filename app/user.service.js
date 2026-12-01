import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// these columns are never sent to the browser
const hiddenColumns = { password: true };

// Create
export async function addUser(email, name, password) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
        data: {
            email: email,
            name: name,
            password: hashedPassword,
        },
        omit: hiddenColumns,
    });

    return newUser;
}

// Read all
export async function getUsers() {
    const users = await prisma.user.findMany({
        omit: hiddenColumns,
    });

    return users;
}

// Read one
export async function getOneUser(id) {
    const user = await prisma.user.findUnique({
        where: { id: id },
        omit: hiddenColumns,
    });

    return user;
}

// Update
export async function changeUser(id, email, name) {
    const changedUser = await prisma.user.update({
        where: { id: id },
        data: {
            email: email,
            name: name,
        },
        omit: hiddenColumns,
    });

    return changedUser;
}

// Delete
export async function removeUser(id) {
    await prisma.user.delete({
        where: { id: id },
    });
}
