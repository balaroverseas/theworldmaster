/* Registration form for exhibitions: any element with data-expo opens it.
   Details are e-mailed through formsubmit.co (the first submission sends an activation link to this address). */
(function(){
 const URL_='https://formsubmit.co/ajax/theworldmaster88@gmail.com';
 const d=document.createElement('dialog');d.className='xdlg';
 d.innerHTML='<button type="button" class="xx" aria-label="Close">✕</button><div class="xh"><b>Exhibition registration</b><span id="xfName"></span></div>'+
  '<form class="xf"><label>Your name<input name="Name" required autocomplete="name"></label>'+
  '<label>Mobile number<input name="Mobile" type="tel" required autocomplete="tel" pattern="[0-9+ \\-]{10,15}" title="10 digit mobile number"></label>'+
  '<label>Email<input name="Email" type="email" required autocomplete="email"></label>'+
  '<label>Company name<input name="Company" autocomplete="organization"></label>'+
  '<label>Your city<input name="City" required autocomplete="address-level2"></label>'+
  '<label>Travellers<select name="Travellers"><option>1</option><option>2</option><option>3</option><option>4</option><option>5 or more</option></select></label>'+
  '<fieldset><legend>I need</legend><label><input type="checkbox" value="Visa" checked> Visa</label><label><input type="checkbox" value="Flight" checked> Flight</label><label><input type="checkbox" value="Hotel" checked> Hotel</label></fieldset>'+
  '<label class="xw">Message<textarea name="Message" rows="2"></textarea></label>'+
  '<input type="text" name="_honey" tabindex="-1" autocomplete="off" class="xhp" aria-hidden="true">'+
  '<p class="xe xw" role="alert"></p><button type="submit" class="xs-btn xw">Submit registration</button></form>'+
  '<div class="xok" hidden><b>✅ Registration received</b><p>Thank you! Our team will call you shortly.</p><button type="button" class="xs-btn xx2">Close</button></div>';
 let expo='';
 const q=s=>d.querySelector(s);
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-expo]');if(!b)return;
  if(!d.isConnected)document.body.append(d);
  expo=b.dataset.expo;q('#xfName').textContent=expo;q('form').hidden=false;q('.xok').hidden=true;q('.xe').textContent='';
  d.showModal();d.scrollTop=0;
 });
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.xx,.xx2'))d.close()});
 q('form').addEventListener('submit',async e=>{
  e.preventDefault();
  const f=e.target,btn=q('form .xs-btn'),data=Object.fromEntries(new FormData(f));
  data.Needs=[...f.querySelectorAll('[type=checkbox]:checked')].map(c=>c.value).join(', ');
  data.Exhibition=expo;data._subject='Expo registration: '+expo;data._template='table';
  btn.disabled=true;btn.textContent='Sending…';q('.xe').textContent='';
  try{
   const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
   const j=await r.json();
   if(!r.ok||String(j.success)!=='true')throw 0;
   f.reset();f.hidden=true;q('.xok').hidden=false;
  }catch(x){q('.xe').textContent='Could not send. Please try again or call +91 95869 73697.'}
  btn.disabled=false;btn.textContent='Submit registration';
 });
})();
