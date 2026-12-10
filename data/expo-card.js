/* Exhibition card used by the home page and exhibitions.html (styles in expo.css). */
(function(){
 /* industry -> [colour, 24x24 line icon] */
 const K={
  'Machinery & Industrial':['#3d6ea8','<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.100 4.900 17 7M7 17l-2.100 2.100"/><circle cx="12" cy="12" r="7"/>'],
  'Electronics & Tech':['#0e8aa8','<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'],
  'Home & Furniture':['#9a6a3a','<path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v6H3z"/><path d="M5 18v2M19 18v2"/>'],
  'Fashion & Textile':['#b0447a','<path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0z"/>'],
  'Jewellery':['#7a52c7','<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M8 9l4 12 4-12M8 9l2-6M16 9l-2-6"/>'],
  'Food & Hospitality':['#c8641e','<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 10h1.500a2.500 2.500 0 0 1 0 5H17M8 3v3M12 3v3M3 22h16"/>'],
  'Health & Beauty':['#2c9a6a','<path d="M12 21s-8-5-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 10c0 6-8 11-8 11z"/><path d="M7 12h3l1.500-3 2 5 1.500-2h3"/>'],
  'Auto & Transport':['#c0453b','<path d="M5 11l2-5h10l2 5"/><rect x="3" y="11" width="18" height="7" rx="2"/><path d="M6 18v2M18 18v2M7 14.500h1M16 14.500h1"/>'],
  'Printing & Packaging':['#5b6b9e','<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10M7.500 4.500l9 5"/>'],
  'Gifts, Toys & Stationery':['#d0527a','<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M2 9h20M12 9v12M12 9C9 9 7 8 7 6s3-3 5 3c2-6 5-5 5-3s-2 3-5 3"/>'],
  'Building & Environment':['#4f7d3a','<path d="M3 21h18M5 21V5l8-2v18M13 9l6 2v10M8 8h2M8 12h2M8 16h2M16 14h0M16 17h0"/>'],
  'Other':['#2a3f5a','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>']
 };
 /* industry -> picture in expo-art/ */
 const ART={'Machinery & Industrial':'machinery.jpg','Electronics & Tech':'electronics.jpg','Home & Furniture':'home.jpg','Fashion & Textile':'fashion.jpg','Jewellery':'jewellery.jpg','Food & Hospitality':'food.jpg','Health & Beauty':'health.jpg','Auto & Transport':'auto.jpg','Printing & Packaging':'packaging.jpg','Gifts, Toys & Stationery':'gifts.svg','Building & Environment':'building.jpg','Other':'other.jpg'};
 const day=d=>new Date(d+'T00:00:00'),today=()=>{const n=new Date();n.setHours(0,0,0,0);return n};
 const f=(d,o)=>day(d).toLocaleDateString('en-GB',o);
 const esc=s=>s.replace(/&/g,'&amp;');
 const dates=(s,e)=>(s.slice(0,7)===e.slice(0,7)?f(s,{day:'numeric'}):f(s,{day:'numeric',month:'short'}))+' – '+f(e,{day:'numeric',month:'short',year:'numeric'});
 window.EXPO={
  upcoming:()=>EXPOLIST.filter(x=>day(x[3])>=today()),
  month:m=>f(m+'-01',{month:'long',year:'numeric'}),
  card:x=>{const [,name,s,e,city,cat]=x,[col,icon]=K[cat]||K.Other,n=Math.round((day(s)-today())/864e5);
   return '<article class="xc" style="--c:'+col+'"><div class="xd"><img src="expo-art/'+(ART[cat]||ART.Other)+'" alt="" loading="lazy" width="400" height="240"><span class="xdate"><b>'+f(s,{day:'numeric'})+'</b><i>'+f(s,{month:'short'})+'</i><small>'+f(s,{year:'numeric'})+'</small></span></div>'+
         '<div class="xb"><h3>'+esc(name)+'</h3><p>'+dates(s,e)+' • '+city+'</p><div class="xt"><span class="xk"><svg viewBox="0 0 24 24" aria-hidden="true">'+icon+'</svg>'+esc(cat)+'</span><span class="xs'+(n<=0?' now':'')+'">'+(n<=0?'On now':n===1?'Tomorrow':'In '+n+' days')+'</span></div></div>'+
    '<button type="button" class="xr" data-expo="'+esc(name+' ('+dates(s,e)+', '+city+')').replace(/"/g,'&quot;')+'">Register</button></article>'}
 };
})();
