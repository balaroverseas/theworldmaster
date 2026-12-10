/* Enquiry forms with data-send="Subject" are e-mailed through formsubmit.co. */
document.querySelectorAll('form[data-send]').forEach(f=>{
 const btn=f.querySelector('button[type=submit]'),label=btn.textContent,ok=f.querySelector('.ok');
 const err=document.createElement('p');err.setAttribute('role','alert');
 err.style.cssText='grid-column:1/-1;color:#c0453b;font-size:.82rem;font-weight:600;text-align:center;margin:0';
 f.addEventListener('submit',async e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(f)),what=data.For||data.Destination||'';
  data._subject=f.dataset.send+(what?': '+what:'');data._template='table';data.Page=location.href;
  btn.disabled=true;btn.textContent='Sending…';ok.style.display='none';err.remove();
  try{
   const r=await fetch('https://formsubmit.co/ajax/theworldmaster88@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
   const j=await r.json();
   if(!r.ok||String(j.success)!=='true')throw 0;
   ok.style.display='block';btn.textContent='Sent ✓';
   if(!data.For){f.reset();btn.disabled=false;btn.textContent=label}
  }catch(x){err.textContent='Could not send. Please try again or call +91 95869 73697.';btn.after(err);btn.disabled=false;btn.textContent=label}
 });
});
