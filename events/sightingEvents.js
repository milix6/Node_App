import { EventEmitter } from 'node:events';
import { createAlert } from '../utils/createAlert.js';

// Central event emitter for sightings. Keep this file minimal and ESM-safe.
export const sightingEvents = new EventEmitter();
sightingEvents.on('sighting-added', (payload) => {
	try {
		createAlert(payload);
	} catch (err) {
		// don't allow event handlers to crash the app
		console.error('sightingEvents handler error:', err);
	}
});