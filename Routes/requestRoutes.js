const express = require("express");
const router = express.Router();

const {
  sendRequest,
  getRequests,
  updateRequest,
  deleteRequest
} = require("../Controller/requestController");

router.post("/requests", sendRequest);
router.get("/requests", getRequests);
router.put("/requests/:id", updateRequest);
router.delete("/requests/:id", deleteRequest);

module.exports = router;