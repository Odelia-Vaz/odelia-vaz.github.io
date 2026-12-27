(function(){
 const root=document.getElementById('odelia-landing-preview'), portrait=root.querySelector('.portrait-hit'), container=root.querySelector('.ode-photo');
 const noteTemplate=root.querySelector('.ode-note');
 const content={
  create:{title:'Well Put Together',desc:'Bridging the gap between voluntary sector organisations and public services.',tone:'yellow',pos:'tl',href:'projects/well-put-together/page.html'},
  think:{title:'Thought Stimulus',desc:'An exploration of inspiration through a stimulus of thoughts.',tone:'pink',pos:'br',href:'ideas/thought-stimulus/page.html'},
  explore:{title:'Little observations',desc:'Things I notice, places I wander, and the moments in between.',tone:'green',pos:'bl',href:'photos.html'},
  write:{title:'Perspectives',desc:'Engravings and reflections on the things I notice and create.',tone:'lilac',pos:'tr',href:'notes/engravings/page.html'}
 };
 const order=Object.keys(content), elements={};
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let sequence=[], expiry=0, portraitDelay=0, activeMode='intro', currentKey='create';
 let held=new Set();
 function cancelExpiry(){clearTimeout(expiry);}
 function stopSequence(){sequence.forEach(clearTimeout);sequence=[];}
 function hideOne(el){el.classList.remove('stick','is-visible');el.setAttribute('aria-hidden','true');el.tabIndex=-1;}
 function hideAll(){stopSequence();cancelExpiry();Object.values(elements).forEach(hideOne);activeMode='';currentKey=null;}
 function hideLater(ms=3500){cancelExpiry();if(held.size)return;expiry=setTimeout(()=>{if(!held.size)hideAll();},ms);}
 function showSticky(key){
  const el=elements[key]; el.classList.remove('stick'); el.classList.add('is-visible');el.removeAttribute('aria-hidden');el.tabIndex=0;
  if(!reduced){void el.offsetWidth;el.classList.add('stick');}
 }
 order.forEach((key,i)=>{
   const n=content[key], el=i===0?noteTemplate:noteTemplate.cloneNode(true);
   el.dataset.key=key;el.dataset.pos=n.pos;el.dataset.tone=n.tone;el.href=n.href;
   el.querySelector('.note-title').textContent=n.title;el.querySelector('.note-description').textContent=n.desc;
   el.setAttribute('aria-label','Open '+n.title);if(i!==0){hideOne(el);container.appendChild(el);}
   elements[key]=el;
   el.addEventListener('pointerenter',()=>{held.add(el);cancelExpiry();clearTimeout(portraitDelay);});
   el.addEventListener('pointerleave',()=>{held.delete(el);hideLater(activeMode==='all'?4500:3500);});
   el.addEventListener('focus',()=>{held.add(el);cancelExpiry();});
   el.addEventListener('blur',()=>{held.delete(el);hideLater(activeMode==='all'?4500:3500);});
 });
 function showSingle(key){
  clearTimeout(portraitDelay);cancelExpiry();
  if(activeMode==='single'&&currentKey===key&&elements[key].classList.contains('is-visible'))return;
  stopSequence();held.clear();Object.values(elements).forEach(hideOne);
  activeMode='single';currentKey=key;showSticky(key);
 }
 function showAll(){
  if(activeMode==='all')return;
  clearTimeout(portraitDelay);cancelExpiry();stopSequence();held.clear();Object.values(elements).forEach(hideOne);
  activeMode='all';currentKey=null;
  const step=reduced?0:350;
  order.forEach((key,i)=>sequence.push(setTimeout(()=>showSticky(key),i*step)));
  sequence.push(setTimeout(()=>hideLater(5000),step*(order.length-1)+650));
 }
 root.querySelectorAll('[data-note]').forEach(el=>{
  const key=el.dataset.note;
  el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')showSingle(key);});
  el.addEventListener('pointerleave',()=>hideLater());
  el.addEventListener('focus',()=>showSingle(key));
  el.addEventListener('blur',()=>hideLater());
 });
 portrait.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){clearTimeout(portraitDelay);portraitDelay=setTimeout(showAll,240);}});
 portrait.addEventListener('pointerleave',()=>clearTimeout(portraitDelay));
 portrait.addEventListener('click',()=>{if(activeMode==='all')hideAll();else showAll();});
 root.addEventListener('keydown',e=>{if(e.key==='Escape'){held.clear();hideAll();}});
 hideLater(3500);
 const greetings=['Hi','Bonjour','Namaste','Ciao','Hola','Olá','Hallo'];let i=0;const hello=root.querySelector('.hello');
 if(!reduced)setInterval(()=>{hello.classList.add('swapping');setTimeout(()=>{i=(i+1)%greetings.length;hello.textContent=greetings[i];hello.classList.remove('swapping');},180);},3300);
})();
