const express = require("express");
const http = require("http");
const { Server } = require("socket.io");


const app = express();

const server = http.createServer(app);

const io = new Server(server);


// Servir archivos del frontend
app.use(express.static("public"));


// Usuarios conectados
io.on("connection", (socket) => {

    console.log("Usuario conectado:", socket.id);



    // Entrar a una sala
    socket.on("join-room", (room) => {

        socket.join(room);


        console.log(
            socket.id,
            "entro a la sala:",
            room
        );


        // Avisar a los demás que alguien llegó
        socket.to(room).emit(
            "user-joined"
        );


    });



    // Señalización WebRTC
    // Solo pasa mensajes entre navegadores
    socket.on("signal", (data) => {


        socket.to(data.room).emit(
            "signal",
            data.signal
        );


    });



    // Usuario desconectado
    socket.on("disconnect", () => {


        console.log(
            "Usuario desconectado:",
            socket.id
        );


    });


});



// Iniciar servidor

server.listen(3000, () => {


    console.log(
        "Servidor funcionando en http://localhost:3000"
    );


});