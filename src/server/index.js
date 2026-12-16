import { createApp } from './app.js';
import { Store } from './store.js';
import { ItemService } from './service.js';
import { seedItems } from './seed.js';
import { PORT, HOST, DB_FILE } from './config.js';

const service = new ItemService(new Store(DB_FILE, seedItems));
createApp(service).listen(PORT, HOST, () => console.log(`MealBridge on http://localhost:${PORT}`));
