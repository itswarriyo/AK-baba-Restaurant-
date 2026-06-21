let express = require("express");
const { enqueryInsert } = require("../Controoller/Khan-controller");


let enqueryroute = express.Router();

enqueryroute.post("/insert", enqueryInsert );

module.exports = enqueryroute;


