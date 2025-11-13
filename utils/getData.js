import path from 'node:path';
import fs from 'node:fs/promises';
 
const dataFilePath = '/data/data.json';

export async function getData(){
try{
    const pathJSON = path.join('data', 'data.json');
   const jsonData =  await fs.readFile(pathJSON, 'utf-8');
    const jsData =  JSON.parse(jsonData);
    return jsData;
}catch(err){
    return []
}
  
}