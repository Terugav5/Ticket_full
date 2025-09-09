const {
    JsonDatabase,
  } = require("wio.db");
  
  const Configs = new JsonDatabase({
    databasePath: "./DataBaseJson/Configs.json"
  });
  
  
  module.exports = {
    Configs
  }