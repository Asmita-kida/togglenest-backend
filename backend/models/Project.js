const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['Active', 'In Progress', 'Planning', 'Complete', 'On Hold'], 
        default: 'Planning' 
    },
    priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
    deadline: { type: String },
    progress: { type: Number, default: 0 },
    // FIX: Reference the User model
    manager: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    managerName: { type: String } // Optional: Store name for easy display
});

module.exports = mongoose.model('Project', ProjectSchema);