const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  employeeName: {
    type: String,
    required: true
  },
  employeeId: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["Present", "Absent"],
    default: "Present"
  },
  markedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Faculty"
  }
});

module.exports = mongoose.model("Attendance", attendanceSchema);