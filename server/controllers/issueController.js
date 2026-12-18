
const Issue = require("../models/Issue");

// Create a new issue
const createIssue = async (req, res) => {
    try {
        const { title, description, priority, assignedTo } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const issue = await Issue.create({
            title,
            description,
            priority,
            assignedTo
        });

        res.status(201).json({
            message: "Issue created successfully",
            issue
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all issues
const getIssues = async (req, res) => {
    try {
        const issues = await Issue.find().sort({ createdAt: -1 });

        res.status(200).json(issues);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// Update an existing issue
const updateIssue = async (req, res) => {
    try {
        const updatedIssue = await Issue.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedIssue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        res.status(200).json({
            message: "Issue updated successfully",
            issue: updatedIssue
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Delete an existing issue
const deleteIssue = async (req, res) => {
    try {
        const deletedIssue = await Issue.findByIdAndDelete(
            req.params.id
        );

        if (!deletedIssue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        res.status(200).json({
            message: "Issue deleted successfully",
            issue: deletedIssue
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createIssue,
    getIssues,
    updateIssue,
    deleteIssue
};
