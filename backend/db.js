const { MongoClient } = require('mongodb');
const dns = require('dns');

const databaseName = process.env.MONGODB_DB || 'portfolio';
const dnsServers = (process.env.MONGODB_DNS_SERVERS || '')
    .split(',')
    .map((server) => server.trim())
    .filter(Boolean);

if (dnsServers.length > 0) {
    dns.setServers(dnsServers);
}

let clientPromise;
let dbInstance;

const getMongoUri = () => {
    if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI is not configured. Add it to backend/.env.');
    }

    return process.env.MONGODB_URI;
};

const getDb = async () => {
    if (dbInstance) {
        return dbInstance;
    }

    if (!clientPromise) {
        const client = new MongoClient(getMongoUri(), {
            serverSelectionTimeoutMS: 10000,
        });

        clientPromise = client.connect().catch((error) => {
            clientPromise = null;
            throw error;
        });
    }

    const client = await clientPromise;
    dbInstance = client.db(databaseName);
    return dbInstance;
};

const getCollection = async (name) => {
    const db = await getDb();
    return db.collection(name);
};

const initDatabase = async () => {
    const contacts = await getCollection('contacts');
    await Promise.all([
        contacts.createIndex({ isBinned: 1, createdAt: -1 }),
        contacts.createIndex({ isBinned: 1, binnedAt: -1 }),
        contacts.createIndex({ email: 1, createdAt: -1 }),
    ]);
};

module.exports = {
    getCollection,
    getDb,
    initDatabase,
};
