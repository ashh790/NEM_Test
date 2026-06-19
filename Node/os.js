const os = require('os');
const platform = os.platform();
const arch = os.arch();
const totalMemory = os.totalmem();
const freeMemory = os.freemem();
const cpuInfo = os.cpus();
const homedir = os.homedir();