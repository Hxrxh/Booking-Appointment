const express = require("express");
const appointController = require("../controller/appointController");
const router = express.Router();

router.post("/", appointController.postAppointData);
router.get("/", appointController.getAppointData);
router.delete("/:id", appointController.deleteAppointData);
module.exports = router;
