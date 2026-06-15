require('dotenv').config();
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const { MongoClient } = require('mongodb');

const app = express();
const port = process.env.PORT || 5001;
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const mongoDbName = process.env.MONGO_DB_NAME || 'karthik_portfolio';

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'client', 'build')));

const localDataPath = path.join(__dirname, 'data', 'messages.json');
let messagesCollection;
let mongoConnected = false;

async function startServer() {
  try {
    const client = new MongoClient(mongoUri);

    await client.connect();
    const db = client.db(mongoDbName);
    messagesCollection = db.collection('messages');
    mongoConnected = true;

    console.log(`Connected to MongoDB at ${mongoUri}`);
  } catch (error) {
    console.warn('MongoDB not available, falling back to local JSON storage.');
    console.warn(error.message || error);
  }

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

async function saveLocalMessage(newMessage) {
  try {
    const data = fs.existsSync(localDataPath)
      ? JSON.parse(fs.readFileSync(localDataPath, 'utf8') || '[]')
      : [];
    data.push(newMessage);
    fs.writeFileSync(localDataPath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Unable to save local message:', error);
  }
}

async function loadLocalMessages() {
  if (!fs.existsSync(localDataPath)) {
    return [];
  }

  try {
    return JSON.parse(fs.readFileSync(localDataPath, 'utf8') || '[]');
  } catch (error) {
    console.error('Unable to read local messages:', error);
    return [];
  }
}

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ status: 'error', message: 'All fields are required.' });
  }

  const newMessage = {
    name,
    email,
    message,
    receivedAt: new Date(),
  };

  try {
    if (mongoConnected) {
      await messagesCollection.insertOne(newMessage);
    } else {
      await saveLocalMessage(newMessage);
    }

    return res.json({ status: 'success', message: 'Message received.' });
  } catch (error) {
    console.error('Failed to save message:', error);
    return res.status(500).json({ status: 'error', message: 'Unable to save message.' });
  }
});

app.get('/api/messages', async (req, res) => {
  if (mongoConnected) {
    try {
      const messages = await messagesCollection.find().sort({ receivedAt: -1 }).toArray();
      return res.json(messages);
    } catch (error) {
      console.error('Failed to fetch messages from MongoDB:', error);
      return res.status(500).json([]);
    }
  }

  const messages = await loadLocalMessages();
  res.json(messages);
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'build', 'index.html'));
});

startServer();
