import React, { useState } from 'react';
import axios from 'axios';

export default function ChatBox(){
  const [text, setText] = useState('');
  const [reply, setReply] = useState(null);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/messages/send', { text });
      setReply(res.data.reply);
    } catch (e) {
      setReply('Network error or backend not running');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{maxWidth:600}}>
      <textarea value={text} onChange={e=>setText(e.target.value)} rows={4} style={{width:'100%'}} placeholder="Write message..." />
      <button onClick={send} disabled={loading} style={{marginTop:8, padding:'8px 12px'}}>Send</button>
      {reply && <div style={{marginTop:12, padding:12, border:'1px solid #ddd'}}>{reply}</div>}
    </div>
  )
}
