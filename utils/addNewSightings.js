import fs from 'node:fs/promises';
import path from 'node:path';
import { getData } from './getData.js';


export async function addNewSightings(sighting) {
 try{
    const sightings = await getData();
    sightings.push(sighting);
    const dataFilePath = path.join('data', 'data.json');
    await fs.writeFile(dataFilePath, JSON.stringify(sightings, null, 2), 'utf-8');

 }  catch(err){
    throw new Error('Could not add new sighting');
 } 
}