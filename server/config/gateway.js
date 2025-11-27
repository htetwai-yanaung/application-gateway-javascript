// server/config/gateway.js

const fs = require('fs');
const path = require('path');
const { Gateway, Wallets } = require('fabric-network');
// const fabricConfig = require('./fabric');

let gatewayInstance = null; // Optional caching

async function getGateway() {
    if (gatewayInstance) return gatewayInstance;

    try {
        // Load connection profile
        const ccpPath = path.resolve(__dirname, '..', '..', '..', '..', 'fabric-samples', 'test-network', 'organizations', 'peerOrganizations', 'org1.example.com', 'connection-org1.json');
        const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));

        // Load wallet
        // const wallet = await Wallets.newFileSystemWallet('./identities/wallet');
        const walletPath = path.join(process.cwd(), './identities/wallet');
        const wallet = await Wallets.newFileSystemWallet(walletPath);
        console.log(`Wallet path: ${walletPath}`);

        // Check identity exists
        const userIdentity = await wallet.get('appUser');
        if (!userIdentity) {
            throw new Error(`Identity appUser not found in wallet`);
        }

        // Create new gateway
        const gateway = new Gateway();
        await gateway.connect(ccp, {
            wallet,
            identity: 'appUser',
            discovery: { enabled: true, asLocalhost: true },
        });

        console.log('🔗 Connected to Fabric Gateway');
        gatewayInstance = gateway;
        return gateway;
    } catch (error) {
        console.error('❌ Failed to connect to gateway:', error);
        throw error;
    }
}

async function getContract() {
    const gateway = await getGateway();
    const network = await gateway.getNetwork('mychannel');
    const contract = network.getContract('basic');
    // console.log(contract)
    return contract;
}

module.exports = { getGateway, getContract };
