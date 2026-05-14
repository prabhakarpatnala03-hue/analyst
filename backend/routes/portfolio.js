const express = require('express');
const router = express.Router();
const defaultPortfolio = require('../data/defaultPortfolio');
const { getCollection } = require('../db');

const PORTFOLIO_ID = 'main';

const removeDatabaseFields = (document) => {
    if (!document) return null;

    const { _id, createdAt, updatedAt, ...portfolio } = document;
    return {
        ...defaultPortfolio,
        ...portfolio,
    };
};

const getPortfolioCollection = () => getCollection('portfolio');

const getOrCreatePortfolio = async () => {
    const collection = await getPortfolioCollection();
    const existingPortfolio = await collection.findOne({ _id: PORTFOLIO_ID });

    if (existingPortfolio) {
        return removeDatabaseFields(existingPortfolio);
    }

    const now = new Date().toISOString();
    await collection.insertOne({
        _id: PORTFOLIO_ID,
        ...defaultPortfolio,
        createdAt: now,
        updatedAt: now,
    });

    return { ...defaultPortfolio };
};

// Get portfolio data
router.get('/', async (req, res) => {
    try {
        const portfolio = await getOrCreatePortfolio();
        res.json(portfolio);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update portfolio data
router.put('/', async (req, res) => {
    try {
        const collection = await getPortfolioCollection();
        const currentPortfolio = await getOrCreatePortfolio();
        const { _id, createdAt, updatedAt, ...incomingPortfolio } = req.body || {};
        const portfolio = {
            ...currentPortfolio,
            ...incomingPortfolio,
        };
        const now = new Date().toISOString();

        await collection.updateOne(
            { _id: PORTFOLIO_ID },
            {
                $set: {
                    ...portfolio,
                    updatedAt: now,
                },
                $setOnInsert: {
                    createdAt: now,
                },
            },
            { upsert: true }
        );

        res.json(portfolio);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
