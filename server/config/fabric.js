// server/config/fabric.js
require('dotenv').config();

module.exports = {
    mspId: process.env.ORG_MSP || 'Org1MSP',
    channelName: process.env.CHANNEL_NAME || 'mychannel',
    chaincodeName: process.env.CHAINCODE_NAME || 'basic',

    // Connection profile & wallet paths
    connectionProfilePath: process.env.CONNECTION_PROFILE || './identities/connection-org1.json',
    walletPath: process.env.WALLET_PATH || './identities/wallet',

    // Default application user that gateway uses
    appUserId: process.env.USER_ID || 'appUser',
};
