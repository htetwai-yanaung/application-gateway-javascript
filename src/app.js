/*
 * Hyperledger Fabric Gateway + Express API
 * Inspired by the original application-gateway-javascript sample.
 */

const express = require("express");
const grpc = require("@grpc/grpc-js");
const { connect, signers, hash } = require("@hyperledger/fabric-gateway");
const crypto = require("node:crypto");
const fs = require("node:fs/promises");
const path = require("node:path");
const { TextDecoder } = require("node:util");
const { gateway } = require("../server/config");

const app = express();
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));






// -----------------------------------------------------------------------------
// EXPRESS ROUTES (API ENDPOINTS)
// -----------------------------------------------------------------------------
const api_routes = require('../server/routes/api_routes');
app.use('/api/', api_routes);













// -----------------------------------------------------------------------------
// START SERVER
// -----------------------------------------------------------------------------
const PORT = process.env.PORT || 3000;

(async () => {
    await gateway.getContract();
    app.listen(PORT, () => console.log(`🚀 API Server running on port ${PORT}`));
})();
