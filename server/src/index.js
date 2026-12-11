import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import payments from './payments.js'
import {createTelegramBot,validateTelegramInitData} from './telegram.js'
const app=express(),port=Number(process.env.PORT||4000),origin=process.env.CLIENT_ORIGIN||'http://localhost:5173',bot=createTelegramBot()
app.use(helmet({contentSecurityPolicy:false,crossOriginEmbedderPolicy:false}));app.use(cors({origin:[origin,'http://localhost:5173'],credentials:true}));app.use(express.json({limit:'1mb'}))
app.get('/api/health',(_req,res)=>res.json({status:'ok',app:'KefayPay JU',paymentMode:process.env.PAYMENT_MODE||'mock'}))
app.use('/api/payments',payments)
app.post('/api/telegram/validate',(req,res)=>{try{const user=validateTelegramInitData(req.body.initData,process.env.TELEGRAM_BOT_TOKEN);res.json({user})}catch(error){res.status(401).json({error:error.message})}})
app.post('/api/telegram/support',async(req,res)=>{try{const user=validateTelegramInitData(req.body.initData,process.env.TELEGRAM_BOT_TOKEN);const message=String(req.body.message||'').trim();if(!message||message.length>1000)return res.status(400).json({error:'Enter a message under 1000 characters'});if(!bot||!process.env.TELEGRAM_SUPPORT_CHAT_ID)return res.status(503).json({error:'Student support bot is not configured yet'});await bot.telegram.sendMessage(process.env.TELEGRAM_SUPPORT_CHAT_ID,`KefayPay student support from ${user.username||user.id}:\n${message}`);res.json({accepted:true})}catch(error){res.status(401).json({error:error.message})}})
const __dirname=path.dirname(fileURLToPath(import.meta.url)),dist=path.resolve(__dirname,'../../client/dist')
app.use(express.static(dist));app.get('*',(req,res,next)=>{if(req.path.startsWith('/api/'))return next();res.sendFile(path.join(dist,'index.html'))})
app.listen(port,async()=>{console.log(`KefayPay API listening on ${port}`);if(bot){try{await bot.launch();console.log('Telegram bot started')}catch(error){console.error('Telegram bot could not start:',error.message)}}})
process.once('SIGINT',()=>bot?.stop('SIGINT'));process.once('SIGTERM',()=>bot?.stop('SIGTERM'))
