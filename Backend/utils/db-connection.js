const { Sequelize } = require("sequelize");
const mysql = require("mysql");
const sequelize = new Sequelize("appointment", "root", "lenovog5012345", {
  host: "localhost",
  dialect: "mysql",
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("connection establishd.");
  } catch (err) {
    console.log(err);
  }
})();

module.exports = sequelize;
