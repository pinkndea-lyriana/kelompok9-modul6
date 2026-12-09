
import { INITIAL_EVENTS } from './src/data/mockData.js';
import fs from 'fs';
fs.mkdirSync('./public/data', { recursive: true });
fs.writeFileSync('./public/data/events.json', JSON.stringify(INITIAL_EVENTS, null, 2), 'utf-8');
console.log('Exported events count:', INITIAL_EVENTS.length);
