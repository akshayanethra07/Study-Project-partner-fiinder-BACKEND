const Request = require("../Model/Request");

// SEND REQUEST
const sendRequest = async (req, res) => {
  try {
    const request = new Request(req.body);
    await request.save();
    res.json({
      message: "Request sent successfully",
      request
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to send request"
    });
  }
};

// GET REQUESTS
const getRequests = async (req, res) => {
  try {
    const requests = await Request.find();
    res.json(requests);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch requests"
    });
  }
};

// UPDATE REQUEST STATUS
const updateRequest = async (req, res) => {
  try {
    const updatedRequest = await Request.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json({
      message: "Request updated",
      request: updatedRequest
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update request"
    });
  }
};

// DELETE REQUEST
const deleteRequest = async (req, res) => {
  try {
    await Request.findByIdAndDelete(req.params.id);
    res.json({
      message: "Request deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete request"
    });
  }
};

module.exports = {
  sendRequest,
  getRequests,
  updateRequest,
  deleteRequest
};