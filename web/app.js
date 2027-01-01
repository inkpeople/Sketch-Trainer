const tg=window.Telegram?.WebApp;tg?.ready();tg?.expand();
const levels=['Новичок','Начинающий','Средний','Продвинутый','PRO','Академическая фигура','PRO — композиция'];
const cats=[['Геометрические формы','Кубы, цилиндры, конусы и перспектива'],['Предметы и натюрморт','Простые предметы и постановки'],['Гипсовые орнаменты и розетки','Симметрия, ритм и рельеф'],['Гипсовые части тела','Кисти, стопы и фрагменты'],['Гипсовые головы','Плоскости и пропорции головы'],['Портреты','Оси, ракурс и светотень'],['Фигура в одежде','Силуэт, поза и складки'],['Динамическая поза','Линия действия и баланс'],['Академические композиции','Сложные постановки и планы']];
document.querySelector('#levels').innerHTML=levels.map((x,i)=>'<button class="level" data-level="'+x+'"><b>0'+(i+1)+'</b><span>'+x+'</span><small>Открыть ↗</small></button>').join('');
document.querySelector('#categories').innerHTML=cats.map((x,i)=>'<button class="cat" data-cat="'+i+'"><b>'+x[0]+'</b><small>'+x[1]+'</small></button>').join('');
let references=[],activeReferences=[],refIndex=0,seconds=180,remaining=180,running=false,interval=null,mirror=false;
const visual=document.querySelector('#visual'),clock=document.querySelector('#clock');
const fmt=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
function draw(){clock.textContent=fmt(remaining)}
function stop(){clearInterval(interval);interval=null;running=false;document.querySelector('#pauseBtn').textContent='Продолжить'}
function renderReference(){
 if(!activeReferences.length){visual.innerHTML='<div class="image-error">В этой категории пока нет подборки.</div>';return}
 const r=activeReferences[refIndex%activeReferences.length];
 const media=r.image?'<img class="reference-photo" src="'+r.image+'" alt="'+r.title+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML=\'<div class=\\\'image-error\\\'>Изображение временно недоступно. Открой источник.</div>\'">':'<div class="external-reference"><div class="external-icon">✎</div><div class="external-kicker">ФОТОПОДБОРКА ДЛЯ ХУДОЖНИКОВ</div><h3>'+r.title+'</h3><p>'+r.instruction+'</p><a class="open-reference" href="'+r.source+'" target="_blank" rel="noopener noreferrer">Открыть фотоподборку ↗</a></div>';
 visual.innerHTML=media+(r.image?'<div class="reference-meta"><small>УЧЕБНЫЙ РЕФЕРЕНС · '+r.sourceName+'</small><b>'+r.title+'</b><p>'+r.instruction+'</p><small class="credit">'+(r.credit||'')+'</small><a href="'+r.source+'" target="_blank" rel="noopener noreferrer">Источник и лицензия ↗</a></div>':'<div class="reference-meta"><small>'+r.sourceName+'</small><small class="credit">'+(r.credit||'')+'</small></div>');
 document.querySelector('#categoryLabel').textContent=r.category;document.querySelector('#levelLabel').textContent=r.level;document.querySelector('#counter').textContent='Референс '+(refIndex+1)+' / '+activeReferences.length;
 seconds=r.duration||180;remaining=seconds;draw();document.querySelectorAll('.duration').forEach(b=>b.classList.toggle('active',Number(b.dataset.time)===seconds));
}
function selectRefs(list,label){activeReferences=list;refIndex=0;document.querySelector('#count').textContent=list.length+' референсов · '+label;renderReference();document.querySelector('#training').scrollIntoView({behavior:'smooth'})}
async function loadReferences(){try{const res=await fetch('./data/references.json?v=20270101-clean');if(!res.ok)throw Error(res.status);references=await res.json();activeReferences=references;document.querySelector('#count').textContent=references.length+' референсов';renderReference()}catch(e){document.querySelector('#count').textContent='Каталог недоступен';visual.innerHTML='<div class="image-error">Не удалось загрузить каталог. Обнови страницу.</div>'}}
function start(){if(running)return;running=true;document.querySelector('#pauseBtn').textContent='Пауза';interval=setInterval(()=>{if(remaining>0){remaining--;draw()}else{clearInterval(interval);interval=null;running=false;localStorage.sessions=Number(localStorage.sessions||0)+1;localStorage.minutes=Number(localStorage.minutes||0)+Math.max(1,Math.round(seconds/60));document.querySelector('#sessions').textContent=localStorage.sessions;document.querySelector('#minutes').textContent=localStorage.minutes;document.querySelector('#pauseBtn').textContent='Продолжить';refIndex=(refIndex+1)%activeReferences.length;renderReference();alert('Тренировка завершена! Результат добавлен в прогресс.')}} ,1000)}
function next(){if(!activeReferences.length)return;refIndex=(refIndex+1)%activeReferences.length;renderReference();if(running){clearInterval(interval);interval=null;running=false;start()}}
loadReferences();
document.querySelector('#startBtn').onclick=()=>{document.querySelector('#training').scrollIntoView({behavior:'smooth'});start()};
document.querySelector('#nextBtn').onclick=next;document.querySelector('#pauseBtn').onclick=()=>running?stop():start();
const durations=[['30 сек',30],['1 мин',60],['3 мин',180],['5 мин',300],['10 мин',600],['20 мин',1200]];
document.querySelector('#durations').innerHTML=durations.map((d,i)=>'<button class="duration '+(i===2?'active':'')+'" data-time="'+d[1]+'">'+d[0]+'</button>').join('');
document.querySelectorAll('.duration').forEach(b=>b.onclick=()=>{seconds=Number(b.dataset.time);remaining=seconds;draw();document.querySelectorAll('.duration').forEach(x=>x.classList.toggle('active',x===b))});
document.querySelector('#shuffleBtn').onclick=()=>{activeReferences=[...activeReferences].sort(()=>Math.random()-.5);refIndex=0;renderReference()};
document.querySelector('#mirrorBtn').onclick=()=>{mirror=!mirror;visual.classList.toggle('mirrored',mirror)};
if(localStorage.progressVersion!=='2'){localStorage.sessions='0';localStorage.minutes='0';localStorage.removeItem('lastSessionDate');localStorage.progressVersion='2'}document.querySelector('#sessions').textContent=localStorage.sessions||0;document.querySelector('#minutes').textContent=localStorage.minutes||0;document.querySelector('#streak').textContent=localStorage.streak||0;draw();
document.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{const name=cats[Number(b.dataset.cat)][0];selectRefs(references.filter(r=>r.category===name),name)});
document.querySelectorAll('.level').forEach(b=>b.onclick=()=>{const name=b.dataset.level;selectRefs(references.filter(r=>r.level===name||((name==='PRO — композиция')&&r.level==='PRO')),name)});
const dayNames=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];document.querySelector('#days').innerHTML=dayNames.map((d,i)=>'<button class="day '+(i<5?'active':'')+'" data-day="'+i+'">'+d+'</button>').join('');document.querySelectorAll('.day').forEach(b=>b.onclick=()=>b.classList.toggle('active'));
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'Локальное время';const offsetFmt=new Intl.DateTimeFormat('ru-RU',{timeZone:zone,timeZoneName:'longOffset'});const offset=offsetFmt.formatToParts(new Date()).find(p=>p.type==='timeZoneName')?.value||'';document.querySelector('#timezoneName').textContent=zone.replaceAll('_',' ');document.querySelector('#timezoneOffset').textContent=offset+' · автоматически с телефона';
document.querySelector('#reminderOn').checked=localStorage.reminderOn==='true';let savedTime=localStorage.reminderTime||'19:00';let [hour,minute]=savedTime.split(':').map(Number),mode='hour';
const dial=document.querySelector('#timeDial'),dialValue=document.querySelector('#dialValue'),dialUnit=document.querySelector('#dialUnit');
function updateTime(){const val=String(hour).padStart(2,'0')+':'+String(minute).padStart(2,'0');document.querySelector('#pickedTime').textContent=val;localStorage.reminderTime=val}
function buildDial(){dial.innerHTML='';const vals=mode==='hour'?Array.from({length:24},(_,i)=>i):Array.from({length:12},(_,i)=>i*5);vals.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.className='dial-number';b.textContent=String(v).padStart(2,'0');const a=i/vals.length*Math.PI*2-Math.PI/2,r=mode==='hour'&&v>=13?66:108;b.style.left=(50+Math.cos(a)*r/2.5)+'%';b.style.top=(50+Math.sin(a)*r/2.5)+'%';b.classList.toggle('selected',mode==='hour'?hour===v:minute===v);b.onclick=()=>{if(mode==='hour'){hour=v;mode='minute';document.querySelector('#hourTab').classList.remove('active');document.querySelector('#minuteTab').classList.add('active')}else{minute=v;mode='hour';document.querySelector('#minuteTab').classList.remove('active');document.querySelector('#hourTab').classList.add('active')}updateTime();buildDial()};dial.append(b)});dialValue.textContent=String(mode==='hour'?hour:minute).padStart(2,'0');dialUnit.textContent=mode==='hour'?'ЧАС':'МИН';document.querySelector('#pickerMode').textContent=mode==='hour'?'ВЫБЕРИ ЧАС':'ВЫБЕРИ МИНУТЫ'}
document.querySelector('#hourTab').onclick=()=>{mode='hour';document.querySelector('#hourTab').classList.add('active');document.querySelector('#minuteTab').classList.remove('active');buildDial()};
document.querySelector('#minuteTab').onclick=()=>{mode='minute';document.querySelector('#minuteTab').classList.add('active');document.querySelector('#hourTab').classList.remove('active');buildDial()};
document.querySelector('#minuteQuick').innerHTML=[0,15,30,45].map(v=>'<button type="button" data-minute="'+v+'">:'+String(v).padStart(2,'0')+'</button>').join('');
document.querySelectorAll('#minuteQuick button').forEach(b=>b.onclick=()=>{minute=Number(b.dataset.minute);updateTime();buildDial()});
buildDial();updateTime();
document.querySelector('#saveReminder').onclick=()=>{localStorage.reminderOn=document.querySelector('#reminderOn').checked;localStorage.reminderTime=String(hour).padStart(2,'0')+':'+String(minute).padStart(2,'0');localStorage.reminderDays=[...document.querySelectorAll('.day.active')].map(x=>x.dataset.day).join(',');localStorage.reminderTimezone=zone;alert('Настройки сохранены на этом устройстве. Для отправки Telegram-уведомлений нужен сервер бота.')};


// ── Personal reference library (IndexedDB; files stay on this device) ──
const curriculum=[
 {name:'Новичок',desc:'Линия, силуэт и простые объёмы',cats:['Геометрические формы']},
 {name:'Начинающий',desc:'Вазы, предметы, натюрморт и розетки',cats:['Предметы и натюрморт','Гипсовые орнаменты и розетки']},
 {name:'Средний',desc:'Гипсовые части тела и объёмная форма',cats:['Гипсовые части тела']},
 {name:'Продвинутый',desc:'Гипсовая голова, портрет и ракурс',cats:['Гипсовые головы','Портреты']},
 {name:'Академическая фигура',desc:'Одежда, драпировка, движение и анатомические ориентиры',cats:['Фигура в одежде','Динамическая поза']},
 {name:'PRO',desc:'Сложные академические композиции',cats:['Академические композиции']}
];
document.querySelector('#levels').innerHTML=curriculum.map((x,i)=>'<button class="level" data-curriculum="'+i+'"><b>0'+(i+1)+'</b><span>'+x.name+'</span><small>Открыть ↗</small></button>').join('');
const uploadCategory=document.querySelector('#uploadCategory');
uploadCategory.innerHTML=cats.map((c,i)=>'<option value="'+i+'">'+c[0]+'</option>').join('');
const dbRequest=indexedDB.open('SketchTrainerLibrary',1);
let personalDB=null,personalRefs=[];
dbRequest.onupgradeneeded=()=>{const db=dbRequest.result;if(!db.objectStoreNames.contains('photos'))db.createObjectStore('photos',{keyPath:'id',autoIncrement:true})};
dbRequest.onsuccess=async()=>{personalDB=dbRequest.result;await loadPersonalRefs()};
dbRequest.onerror=()=>{document.querySelector('#myPhotoStatus').textContent='Хранилище недоступно в этом браузере.'};
function photoStore(mode='readonly'){return personalDB.transaction('photos',mode).objectStore('photos')}
async function loadPersonalRefs(){
 if(!personalDB)return;
 const req=photoStore().getAll();
 req.onsuccess=()=>{
  personalRefs=req.result.map(p=>({...p,image:URL.createObjectURL(p.blob),level:levelForCategory(p.category),sourceName:'Моя библиотека',source:'',credit:'Личное изображение · хранится на этом устройстве',duration:180,custom:true}));
  document.querySelector('#myPhotoStatus').textContent=personalRefs.length+' личных изображений сохранено';
  renderMyPhotos();
 };
}
function levelForCategory(category){const group=curriculum.find(x=>x.cats.includes(category));return group?.name||'Начинающий'}
function renderMyPhotos(){
 const root=document.querySelector('#myPhotos');
 root.innerHTML=personalRefs.map(p=>'<div class="my-photo"><img src="'+p.image+'" alt=""><div><b>'+escapeText(p.title)+'</b><small>'+escapeText(p.category)+'</small><button type="button" data-remove-photo="'+p.id+'">Удалить</button></div></div>').join('');
 root.querySelectorAll('[data-remove-photo]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.removePhoto);photoStore('readwrite').delete(id).onsuccess=async()=>{personalRefs.filter(p=>p.id===id).forEach(p=>URL.revokeObjectURL(p.image));await loadPersonalRefs();activeReferences=activeReferences.filter(p=>p.id!==id);}});
}
function escapeText(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
document.querySelector('#photoUpload').addEventListener('change',async e=>{
 const files=[...e.target.files].filter(f=>f.type.startsWith('image/'));
 if(!files.length)return;
 if(!personalDB){document.querySelector('#myPhotoStatus').textContent='Подожди: хранилище ещё загружается.';return}
 const category=cats[Number(uploadCategory.value)][0];
 let saved=0;
 for(const file of files){
  await new Promise(resolve=>{const req=photoStore('readwrite').add({title:file.name.replace(/\\.[^.]+$/,''),category,blob:file,createdAt:Date.now()});req.onsuccess=()=>{saved++;resolve()};req.onerror=resolve});
 }
 document.querySelector('#myPhotoStatus').textContent='Добавлено: '+saved+'. Категория: '+category;
 e.target.value='';await loadPersonalRefs();
});
function renderReference(){
 if(!activeReferences.length){visual.innerHTML='<div class="image-error">В этой категории пока нет изображений. Добавь свои фотографии в раздел «Мои референсы».</div>';return}
 const r=activeReferences[refIndex%activeReferences.length];
 const sourceLink=r.source?'<a href="'+r.source+'" target="_blank" rel="noopener noreferrer">Источник и лицензия ↗</a>':'<small>Личное изображение · не публикуется</small>';
 visual.innerHTML='<img class="reference-photo" src="'+r.image+'" alt="'+escapeText(r.title)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML=\'<div class=\\\'image-error\\\'>Изображение временно недоступно.</div>\'"><div class="reference-meta"><small>УЧЕБНЫЙ РЕФЕРЕНС · '+escapeText(r.sourceName||'')+'</small><b>'+escapeText(r.title)+'</b><p>'+escapeText(r.instruction||'Используй изображение для тренировки силуэта, пропорций и светотени.')+'</p><small class="credit">'+escapeText(r.credit||'')+'</small>'+sourceLink+'</div>';
 document.querySelector('#categoryLabel').textContent=r.category;document.querySelector('#levelLabel').textContent=r.level;document.querySelector('#counter').textContent='Референс '+(refIndex+1)+' / '+activeReferences.length;
 seconds=r.duration||180;remaining=seconds;draw();document.querySelectorAll('.duration').forEach(b=>b.classList.toggle('active',Number(b.dataset.time)===seconds));
}
document.querySelectorAll('[data-curriculum]').forEach(b=>b.onclick=()=>{
 const group=curriculum[Number(b.dataset.curriculum)];
 const list=references.filter(r=>group.cats.includes(r.category)).concat(personalRefs.filter(r=>group.cats.includes(r.category)));
 selectRefs(list,group.name);
});
document.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{
 const category=cats[Number(b.dataset.cat)][0];
 selectRefs(references.filter(r=>r.category===category).concat(personalRefs.filter(r=>r.category===category)),category);
});

document.querySelector('#clearMyPhotos').onclick=()=>{
 if(!personalDB){document.querySelector('#myPhotoStatus').textContent='Хранилище ещё загружается.';return}
 if(!confirm('Удалить все фотографии, загруженные тобой на этом устройстве?'))return;
 const req=photoStore('readwrite').clear();
 req.onsuccess=async()=>{personalRefs.forEach(p=>URL.revokeObjectURL(p.image));personalRefs=[];activeReferences=references.slice();refIndex=0;document.querySelector('#myPhotoStatus').textContent='Личная библиотека очищена.';renderMyPhotos();};
};
