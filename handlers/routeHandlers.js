import {getData} from '../utils/getData.js';
import {sendResponse} from '../utils/sendresponse.js';
import {parseJSONBody} from '../utils/parseJSONBody.js';
import { addNewSightings} from '../utils/addNewSightings.js';
import { sanitizeInput } from '../utils/sanitizeinput.js';
import { sightingEvents } from '../events/sightingEvents.js';           
import { stories } from '../data/stories.js';
export async function handleGet(res){
    const data = await getData();
    const payload = JSON.stringify(data);
    sendResponse(res, 200, 'application/json', payload);
}

export async function handlePost(req, res){
try{
    const parsedBody = await parseJSONBody(req);
    const sanitizedBody = sanitizeInput(parsedBody);
    await addNewSightings(sanitizedBody);
    sightingEvents.emit('sighting-added', sanitizedBody);

    sendResponse(res, 201, 'application/json', JSON.stringify({ message: 'Sighting added successfully' }));
} catch (err) {
    sendResponse(res, 400, 'application/json', JSON.stringify({ error: err.message }));
}
}

export async function handleNews(req, res) {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    setInterval(() => {
let randomIndex = Math.floor(Math.random() * stories.length);
 res.write( 
    `data: ${JSON.stringify({
        event: 'news-update',
        data: stories[randomIndex]
    })}\n\n`
 )
    },3000);
}