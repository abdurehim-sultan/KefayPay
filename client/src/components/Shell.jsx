
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from '../lib/supabase.js';

export default function ProtectedRoute({ children }) {
  const [allowed, setAllowed] = useState(null);

  useEffect(() => {
    if (sessionStorage.getItem('kefaypay_demo_login') === 'true') {
      setAllowed(true);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setAllowed(!!data.session);
    });
  }, []);

  if (allowed === null) return <p>Loading...</p>;

  return allowed
    ? children
    : <Navigate to="/login" replace />;
}