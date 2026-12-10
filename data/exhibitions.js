/* Trade fairs shown on the home page. Add new ones to this list; finished phases hide automatically.
   phases: [label, start (YYYY-MM-DD), end (YYYY-MM-DD), products]. Set expected:true if dates are not announced yet. */
window.EXPOS = [
 {name:'Canton Fair', edition:'141st • Spring 2027', city:'Guangzhou, China', venue:'Canton Fair Complex, Pazhou', site:'https://www.cantonfair.org.cn/',
  phases:[
   ['Phase 1','2027-04-15','2027-04-19','Electronics, appliances, machinery, lighting, hardware'],
   ['Phase 2','2027-04-23','2027-04-27','Home & living, gifts, decorations, building materials, furniture'],
   ['Phase 3','2027-05-01','2027-05-05','Fashion, textiles, toys, baby products, health & medical']]},
 {name:'Canton Fair', edition:'142nd • Autumn 2027', city:'Guangzhou, China', venue:'Canton Fair Complex, Pazhou', site:'https://www.cantonfair.org.cn/', expected:true,
  phases:[
   ['Phase 1','2027-10-15','2027-10-19','Electronics, appliances, machinery, lighting, hardware'],
   ['Phase 2','2027-10-23','2027-10-27','Home & living, gifts, decorations, building materials, furniture'],
   ['Phase 3','2027-10-31','2027-11-04','Fashion, textiles, toys, baby products, health & medical']]}
];
