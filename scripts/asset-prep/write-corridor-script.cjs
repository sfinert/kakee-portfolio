const fs = require('node:fs');
const path = require('node:path');
const input = process.argv[2];
if (!input) throw new Error('Usage: node write-corridor-script.cjs corridor.json');
const corridor = JSON.parse(fs.readFileSync(input, 'utf8'));
// The page draws the room from assets/revenant-room/, so only the figure and the bounds are needed.
delete corridor.meshes;
const target = path.resolve(__dirname, '../../public/assets/revenant-corridor-data.js');
fs.writeFileSync(target, 'window.REVENANT_CORRIDOR = ' + JSON.stringify(corridor) + ';\n');
console.log('Updated public/assets/revenant-corridor-data.js.');
