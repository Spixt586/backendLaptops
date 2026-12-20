const EXPRESS = require("express");
const APP = EXPRESS();
const PUERTO = 3000;

APP.use(EXPRESS.json());

APP.listen(PUERTO), ()=> {console.log("Servidor listo en el puerto: " + PUERTO)}