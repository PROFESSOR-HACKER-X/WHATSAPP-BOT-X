const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');
const cron = require('node-cron');
require('dotenv').config();

const accounts = require('./config/accounts');
const commandHandler = require('./handlers/commandHandler');
const messageHandler = require('./handlers/messageHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Store all bot instances
const botInstances = {};

// Initialize all accounts
const initializeBots = () => {
    accounts.forEach(account => {
        console.log(`Initializing bot for: ${account.name}`);
        
        const client = new Client({
            authStrategy: new LocalAuth({ clientId: account.name }),
            puppeteer: {
                headless: true,
                args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-accelerated-2d-canvas',
                    '--no-first-run',
                    '--no-zygote',
                    '--single-process',
                    '--disable-gpu'
                ]
            }
        });

        client.on('qr', (qr) => {
            console.log(`QR Code for ${account.name}:`);
            qrcode.generate(qr, { small: true });
        });

        client.on('ready', () => {
            console.log(`${account.name} is ready!`);
        });

        client.on('message', async (message) => {
            // Handle incoming messages
            await messageHandler.handle(message, client);
            
            // Check if it's a command
            if (message.body.startsWith('.')) {
                await commandHandler.handle(message, client);
            }
        });

        client.on('disconnected', (reason) => {
            console.log(`${account.name} disconnected: ${reason}`);
            // Attempt to reconnect after 10 seconds
            setTimeout(() => {
                client.initialize();
            }, 10000);
        });

        client.initialize();
        botInstances[account.name] = client;
    });
};

// Health check endpoint
app.get('/health', (req, res) => {
    const status = {};
    Object.keys(botInstances).forEach(name => {
        status[name] = botInstances[name].info ? 'connected' : 'disconnected';
    });
    res.json(status);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    initializeBots();
});

// Schedule periodic tasks (like checking connection status)
cron.schedule('*/5 * * * *', () => {
    console.log('Checking bot connections...');
    Object.keys(botInstances).forEach(name => {
        if (!botInstances[name].info) {
            console.log(`${name} seems disconnected. Reinitializing...`);
            botInstances[name].initialize();
        }
    });
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('Shutting down...');
    Object.keys(botInstances).forEach(name => {
        botInstances[name].destroy();
    });
    process.exit(0);
});