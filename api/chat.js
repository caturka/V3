export default async function handler(req,res){
  const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{
    method:'POST',
    headers:{'Authorization':`Bearer ${process.env.OPENROUTER_API_KEY}`,'Content-Type':'application/json'},
    body:JSON.stringify({
      model:'google/gemma-3-27b-it:free',
      messages:[{role:'user',content:req.body.msg}]
    })
  });
  const d=await r.json();
  res.json({reply:d.choices?.[0]?.message?.content || 'Error: '+d.error?.message});
}
