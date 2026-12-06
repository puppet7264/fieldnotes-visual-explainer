import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {buildLesson} from '../../runtime.mjs';
const lesson=JSON.parse(await readFile(new URL('./lesson.json',import.meta.url),'utf8'));
const model=await import(pathToFileURL(new URL('./model.mjs',import.meta.url).pathname));
const scene=await import(pathToFileURL(new URL('./scene.mjs',import.meta.url).pathname));
await writeFile(new URL('./dist.html',import.meta.url),buildLesson(lesson,model.simModel,scene.renderScene));
console.log('Built dist.html');
