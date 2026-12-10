import express from 'express';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
// Rutas relativas a este archivo, no a la carpeta desde la que se ejecuta.
const dataDir=fileURLToPath(new URL('./data/',import.meta.url));
const resultsFile=dataDir+'results.json';
const frontendDist=fileURLToPath(new URL('../frontend/dist/',import.meta.url));
const app=express();app.use(express.json({limit:'8kb'}));
app.get('/api/health',(_,res)=>res.json({status:'ok'}));
app.post('/api/results',async(req,res)=>{const {score,mission}=req.body;if(!Number.isInteger(score)||score<0||score>2000||mission!==5)return res.status(400).json({error:'Resultado inválido'});await mkdir(dataDir,{recursive:true});let rows=[];try{rows=JSON.parse(await readFile(resultsFile,'utf8'))}catch{}rows.push({score,mission,date:new Date().toISOString()});await writeFile(resultsFile,JSON.stringify(rows.slice(-100)));res.json({saved:true})});
const port=Number(process.env.PORT)||3000;app.use(express.static(frontendDist));app.listen(port,()=>console.log(`ATOM disponible en http://localhost:${port}`));

