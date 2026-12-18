
const express = require("express");
const router = express.Router();

const {
    createIssue,
    getIssues,
    updateIssue,
    deleteIssue
} = require("../controllers/issueController");

// Create a new issue
router.post("/", createIssue);

// Get all issues
router.get("/", getIssues);
router.put("/:id", updateIssue);
router.delete("/:id", deleteIssue);

module.exports = router;
