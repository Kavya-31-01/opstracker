
const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Issue title is required"],
            trim: true,
            maxlength: 100
        },

        description: {
            type: String,
            required: [true, "Issue description is required"],
            trim: true
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium"
        },

        status: {
            type: String,
            enum: ["Open", "In Progress", "Resolved"],
            default: "Open"
        },

        assignedTo: {
            type: String,
            trim: true,
            default: "Unassigned"
        }
    },
    {
        timestamps: true
    }
);

const Issue = mongoose.model("Issue", issueSchema);

module.exports = Issue;
