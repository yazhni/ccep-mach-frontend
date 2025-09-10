import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BASE_URL from "../config/api.tsx"

export default function GoalsList(){
  const [items,setItems]=useState<any[]>([]);
  useEffect(()=>{
    const load = async ()=>{
      const token = localStorage.getItem('token'); if(!token) return;
      try{ const r = await axios.get(`${BASE_URL}/api/health-goals`, { headers: { authorization: `Bearer ${token}` } }); setItems(r.data); }catch(err){}
    };
    load();
  },[]);
  return (<div><h3>Your Goals</h3><ul>{items.map(i=><li key={i._id}><strong>{i.title}</strong> - {new Date(i.targetDate).toLocaleDateString()}</li>)}</ul></div>);
}
