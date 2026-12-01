import express from "express";
import * as controller from "../controller/user.controller.js";

const userRouter = express.Router();

// Create
userRouter.post("/", controller.addUser);

// Read
userRouter.get("/", controller.getUsers);
userRouter.get("/:id", controller.getOneUser);

// Update
userRouter.put("/:id", controller.changeUser);

// Delete
userRouter.delete("/:id", controller.removeUser);

export default userRouter;
