import express from "express";
import cors from "cors";
import "dotenv/config";
const app=express();
const PORT=Number(process.env.PORT||3000);
const API_KEY=process.env.OPENAI_API_KEY;
const MODEL=process.env.OPENAI_MODEL||"gpt-6-luna";
const origins=(process.env.ALLOWED_ORIGIN||"*").split(",").map(x=>x.trim()).filter(Boolean);
app.use(cors({origin:origins.includes("*")?true:origins}));
app.use(express.json({limit:"8mb"}));
const hits=new Map();
function rateLimit(req,res,next){const now=Date.now(),key=req.ip||req.socket.remoteAddress||"unknown",recent=(hits.get(key)||[]).filter(t=>now-t<60000);if(recent.length>=20)return res.status(429).json({error:"Жуда кўп сўров. Бир дақиқадан кейин қайта урининг."});recent.push(now);hits.set(key,recent);next();}
app.get("/",(_req,res)=>res.json({status:"online",app:"Olami Niholi Server",model:MODEL}));
app.get("/health",(_req,res)=>res.json({status:"ok",apiKeyConfigured:Boolean(API_KEY),model:MODEL}));
async function askOpenAI(input){if(!API_KEY)throw new Error("OPENAI_API_KEY Render муҳитида созланмаган.");const r=await fetch("https://api.openai.com/v1/responses",{method:"POST",headers:{"Content-Type":"application/json","Authorization":`Bearer ${API_KEY}`},body:JSON.stringify({model:MODEL,instructions:"Сен Али — AI Агрономсан. Ўзбек тилида, кирилл ёзувида амалий ва эҳтиёткор агрономик маслаҳат бер. Дори меъёрини маҳсулот ёрлиғи ва маҳаллий рухсат маълумотисиз тахмин қилма. Расмдан ташхис қўйганда ноаниқликни айт ва бир нечта эҳтимолни кўрсат.",input,max_output_tokens:900})});const d=await r.json().catch(()=>({}));if(!r.ok){console.error("OpenAI API error",r.status,d?.error?.code||d?.error?.type||"unknown");throw new Error(r.status===401?"OpenAI API калити нотўғри.":r.status===429?"OpenAI API лимити ёки балансини текширинг.":"AI хизмати жавоб бермади.");}const a=(d.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==="output_text").map(x=>x.text).join("\n").trim();if(!a)throw new Error("AI бўш жавоб қайтарди.");return a;}
app.post("/api/chat",rateLimit,async(req,res)=>{try{const m=req.body?.message;if(typeof m!=="string"||!m.trim()||m.length>5000)return res.status(400).json({error:"Саволни 1–5000 белги оралиғида киритинг."});res.json({answer:await askOpenAI(m.trim())});}catch(e){console.error("chat",e.message);res.status(502).json({error:e.message||"Серверда хатолик."});}});
app.post("/api/diagnose",rateLimit,async(req,res)=>{try{const {message="",image}=req.body||{};if(typeof image!=="string"||!/^data:image\/(jpeg|jpg|png|webp);base64,/i.test(image))return res.status(400).json({error:"JPEG, PNG ёки WEBP расм юборинг."});if(image.length>7*1024*1024)return res.status(413).json({error:"Расм ҳажми катта. 5 MB дан кичик расм танланг."});const prompt=(typeof message==="string"?message:"").slice(0,3000)||"Расмдаги ўсимликни таҳлил қилинг.";const answer=await askOpenAI([{role:"user",content:[{type:"input_text",text:prompt+"\nКўринаётган аломатлар, эҳтимолий сабаблар ва хавфсиз текширувларни айтинг. Қатъий ташхис қўйманг."},{type:"input_image",image_url:image}]}]);res.json({answer});}catch(e){console.error("diagnose",e.message);res.status(502).json({error:e.message||"Фото таҳлилда хатолик."});}});
app.listen(PORT,"0.0.0.0",()=>console.log(`Olami Niholi server on ${PORT}; model=${MODEL}`));
