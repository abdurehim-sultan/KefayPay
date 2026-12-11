import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import './App.css'

function App() {
  const [connection, setConnection] = useState('Checking...')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function checkConnection() {
      try {
        const { error } = await supabase
          .from('payments')
          .select('id')
          .limit(1)

        if (error) {
          console.error('Supabase response:', error)
          setConnection(
            'Connected, but the payments table needs checking.'
          )
        } else {
          setConnection('Supabase connected successfully!')
        }
      } catch (error) {
        console.error(error)
        setConnection('Connection failed. Check your configuration.')
      } finally {
        setLoading(false)
      }
    }

    checkConnection()
  }, [])

  return (
    <div className="app">
      <div className="card">
        <h1>KefayPay</h1>
        <p>Smart Digital Payment Platform</p>

        <div className="status">
          {loading ? 'Connecting...' : connection}
        </div>

        <p className="description">
          Welcome to KefayPay. Your payment platform
          is being configured with Supabase.
        </p>
      </div>
    </div>
  )
}

export default App
