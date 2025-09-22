const appointment = require("../models/appointmentModel");

const postAppointData = async (req, res) => {
  try {
    const { username, email, phone } = req.body;
    const appointmentData = await appointment.create({
      username: username,
      email: email,
      phone: phone,
    });
    res.status(201).send(appointmentData);
  } catch (err) {
    console.log(err);
    res.status(500).send("Something Wrong!");
  }
};

const getAppointData = async (req, res) => {
  try {
    const appointData = await appointment.findAll();
    if (!appointData) {
      res.status(404).send("No data found");
    }
    res.status(200).json(appointData);
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong");
  }
};
const deleteAppointData = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedAppoint = await appointment.destroy({
      where: {
        id: id,
      },
    });
    res.status(200).send("Successfully deleted");
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong");
  }
};

module.exports = {
  getAppointData,
  postAppointData,
  deleteAppointData,
};
