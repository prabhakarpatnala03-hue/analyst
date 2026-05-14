const express = require('express');
const router = express.Router();
const { getCollection } = require('../db');

const createMessageId = () => `msg-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
const getContactCollection = () => getCollection('contacts');

// Save a new contact message
router.post('/', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Name, email, and message are required' });
        }

        const newMessage = {
            _id: createMessageId(),
            name,
            email,
            message,
            isBinned: false,
            binnedAt: null,
            createdAt: new Date().toISOString(),
        };

        const collection = await getContactCollection();
        await collection.insertOne(newMessage);
        res.status(201).json(newMessage);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all messages (for admin purposes, if needed later)
router.get('/', async (req, res) => {
    try {
        const collection = await getContactCollection();
        const messages = await collection
            .find({ isBinned: { $ne: true } })
            .sort({ createdAt: -1 })
            .toArray();
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/bin', async (req, res) => {
    try {
        const collection = await getContactCollection();
        const messages = await collection
            .find({ isBinned: true })
            .sort({ binnedAt: -1, createdAt: -1 })
            .toArray();
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

const moveMessageToBin = async (req, res) => {
    try {
        const collection = await getContactCollection();
        const binnedAt = new Date().toISOString();
        const result = await collection.updateOne(
            { _id: req.params.id },
            {
                $set: {
                    isBinned: true,
                    binnedAt,
                },
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: 'Message not found' });
        }

        const binnedMessage = await collection.findOne({ _id: req.params.id });
        res.json({ message: 'Message moved to bin successfully', item: binnedMessage });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const restoreMessageFromBin = async (req, res) => {
    try {
        const collection = await getContactCollection();
        const result = await collection.updateOne(
            { _id: req.params.id },
            {
                $set: {
                    isBinned: false,
                    binnedAt: null,
                },
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: 'Message not found' });
        }

        const restoredMessage = await collection.findOne({ _id: req.params.id });
        res.json({ message: 'Message restored successfully', item: restoredMessage });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

router.patch('/:id/bin', moveMessageToBin);
router.post('/:id/bin', moveMessageToBin);

router.patch('/:id/restore', restoreMessageFromBin);
router.post('/:id/restore', restoreMessageFromBin);

router.delete('/:id', async (req, res) => {
    try {
        const collection = await getContactCollection();
        const result = await collection.deleteOne({ _id: req.params.id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'Message not found' });
        }

        res.json({ message: 'Message deleted permanently' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
