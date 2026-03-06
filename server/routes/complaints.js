const router = require('express').Router();
const Complaint = require('../models/Complaint');

// Create Complaint
router.post('/', async (req, res) => {
    const newComplaint = new Complaint(req.body);
    try {
        const savedComplaint = await newComplaint.save();
        res.status(200).json(savedComplaint);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Get All Complaints (for Admin)
router.get('/', async (req, res) => {
    try {
        const complaints = await Complaint.find().populate('user', 'firstName lastName email');
        res.status(200).json(complaints);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Get User Complaints
router.get('/:userId', async (req, res) => {
    try {
        const complaints = await Complaint.find({ user: req.params.userId });
        res.status(200).json(complaints);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Update Complaint
router.put('/:id', async (req, res) => {
    console.log("Updating complaint ID:", req.params.id);
    console.log("Update data:", req.body);
    try {
        const { _id, user, createdAt, updatedAt, ...updateData } = req.body;
        const updatedComplaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { $set: updateData },
            { new: true }
        );
        if (!updatedComplaint) {
            console.log("Complaint not found for update");
            return res.status(404).json("Complaint not found");
        }
        res.status(200).json(updatedComplaint);
    } catch (err) {
        console.error("Update error:", err);
        res.status(500).json(err);
    }
});

// Delete Complaint
router.delete('/:id', async (req, res) => {
    try {
        await Complaint.findByIdAndDelete(req.params.id);
        res.status(200).json("Complaint has been deleted...");
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
