import "dotenv/config";
import express from "express";
import userRouter from "./router/user.router.js";

const server = express();
const port = Number(process.env.PORT) || 3000;

server.use(express.json());
server.use(express.static("public"));
server.use("/users", userRouter);

function onStart() {
    console.log(`Server started: http://localhost:${port}`);
}

server.listen(port, onStart);
