'use strict';

const config = require('./dist/config/env').default;
const app = require('./dist/index').default;

const server = app.listen(config.port, () => {
  console.log(`OD Realtor Server running on port ${config.port} [${config.nodeEnv}]`);
});

module.exports = server;
