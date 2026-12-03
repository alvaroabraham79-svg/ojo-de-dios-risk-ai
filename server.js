const express = require('express');
const path = require('path');
const app = express();
app.use(express.json({limit:'15mb'}));
app.use(express.static(path.join(__dirname,'public')));
app.get('/api/health',(req,res)=>res.json({ok:true,app:'Ojo de Dios - Risk AI'}));
app.post('/api/analyze', async (req,res)=>{
  try {
    const { image, context = {} } = req.body || {};
    if (!image || !/^data:image\/(png|jpeg|webp);base64,/.test(image)) return res.status(400).json({error:'Adjunta una imagen PNG, JPG o WEBP.'});
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({error:'Falta configurar OPENAI_API_KEY en las variables del servicio.'});
    const prompt = `Actúa como especialista en Seguridad e Higiene y Protección Civil en México. Analiza la fotografía con prudencia: no inventes peligros que no sean visibles; distingue observaciones de inferencias. Contexto: ${JSON.stringify(context)}. Devuelve SOLO JSON válido con esta estructura: {"resumen":"","hallazgos":[{"titulo":"","evidencia_visible":"","peligro":"","consecuencia":"","probabilidad":1,"severidad":1,"nivel":"Bajo|Medio|Alto|Crítico","medida_preventiva":"","medida_correctiva":"","prioridad":"Inmediata|Alta|Media|Baja","referencias_normativas_sugeridas":[""],"confianza":"Alta|Media|Baja"}],"limitaciones":""}. Probabilidad y severidad de 1 a 5; puntuación = probabilidad x severidad. Usa referencias NOM-STPS o Protección Civil solo como posibles referencias a verificar, no declares cumplimiento/incumplimiento legal a partir de una foto. Si no hay hallazgos claros, devuelve lista vacía.`;
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST', headers:{'Authorization':`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({model:process.env.OPENAI_MODEL || 'gpt-4.1-mini',temperature:0.2,response_format:{type:'json_object'},messages:[{role:'user',content:[{type:'text',text:prompt},{type:'image_url',image_url:{url:image,detail:'high'}}]}]})
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({error:data.error?.message || 'No fue posible consultar el servicio de IA.'});
    const result = JSON.parse(data.choices?.[0]?.message?.content || '{}');
    result.hallazgos = (result.hallazgos || []).map(h=>{ const prob=Math.min(5,Math.max(1,Number(h.probabilidad)||1)); const sev=Math.min(5,Math.max(1,Number(h.severidad)||1)); const puntuacion=prob*sev; const nivel=puntuacion>=17?'Crítico':puntuacion>=10?'Alto':puntuacion>=5?'Medio':'Bajo'; const prioridad=nivel==='Crítico'?'Inmediata':nivel==='Alto'?'Alta':nivel==='Medio'?'Media':'Baja'; return {...h,probabilidad:prob,severidad:sev,puntuacion,nivel,prioridad}; });
    res.json(result);
  } catch(e) { console.error(e); res.status(500).json({error:'Ocurrió un error al analizar la imagen.'}); }
});
const port=process.env.PORT||3000; app.listen(port,'0.0.0.0',()=>console.log(`Ojo de Dios listo en puerto ${port}`));
