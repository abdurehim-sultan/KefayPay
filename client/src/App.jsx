import {useEffect,useState} from 'react'
import {Routes,Route,Navigate} from 'react-router-dom'
import Shell from './components/Shell'
import Dashboard from './pages/Dashboard'
import Payments from './pages/Payments'
import Scan from './pages/Scan'
import Login from './pages/Login'
import Settings from './pages/Settings'
import TelegramMiniApp from './pages/TelegramMiniApp'
import {supabase} from './lib/supabase'
export default function App(){
 const [session,setSession]=useState(null)
 const [theme,setTheme]=useState(localStorage.getItem('kp-theme')||'light')
 const [language,setLanguage]=useState(localStorage.getItem('kp-language')||'en')
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('kp-theme',theme)},[theme])
 useEffect(()=>{localStorage.setItem('kp-language',language)},[language])
 useEffect(()=>{if(!supabase)return;supabase.auth.getSession().then(({data})=>setSession(data.session));const {data}=supabase.auth.onAuthStateChange((_event,next)=>setSession(next));return()=>data.subscription.unsubscribe()},[])
 return <Routes><Route path="/login" element={<Login language={language}/>}/><Route path="/telegram" element={<TelegramMiniApp/>}/><Route path="/" element={session?<Shell theme={theme} setTheme={setTheme} language={language} setLanguage={setLanguage}/>:<Navigate to="/login" replace/>}><Route index element={<Dashboard language={language}/>}/><Route path="payments" element={<Payments language={language}/>}/><Route path="scan" element={<Scan/>}/><Route path="settings" element={<Settings theme={theme} setTheme={setTheme} language={language} setLanguage={setLanguage}/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes>
}
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Shell>
        <Dashboard />
      </Shell>
    </ProtectedRoute>
  }
/>
