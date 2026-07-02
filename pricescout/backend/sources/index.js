// Central registry of every source adapter.
// To add a new source in the future: create sources/<name>.js exporting
// an async search(query, location) function, then register it here.
const amazon = require("./amazon");
const flipkart = require("./flipkart");
const meesho = require("./meesho");
const myntra = require("./myntra");
const ajio = require("./ajio");
const shopsy = require("./shopsy");

module.exports = {
  amazon,
  flipkart,
  meesho,
  myntra,
  ajio,
  shopsy,
};
