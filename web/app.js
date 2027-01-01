const tg=window.Telegram?.WebApp;tg?.ready();tg?.expand();
const apiBase=new URLSearchParams(location.search).get('api')||'';
const apiHeaders={'Content-Type':'application/json','X-Telegram-Init-Data':tg?.initData||''};
async function apiPost(path,data={}){if(!apiBase||!tg?.initData)return null;const response=await fetch(apiBase.replace(/\/$/,'')+path,{method:'POST',headers:apiHeaders,body:JSON.stringify(data)});if(!response.ok)throw new Error((await response.json().catch(()=>({}))).error||'Ошибка сервера');return response.json()}
if(apiBase&&tg?.initData)apiPost('/api/init').catch(error=>console.warn('Sketch Trainer API:',error.message));
const levels=['Новичок','Начинающий','Средний','Продвинутый','PRO','Академическая фигура','PRO — композиция'];
const cats=[['Геометрические формы','Кубы, цилиндры, конусы и перспектива'],['Предметы и натюрморт','Предметы, пропорции и постановка'],['Архитектура и городская среда','Перспектива зданий, улиц и интерьеров'],['Гипсовые орнаменты и розетки','Симметрия, ритм и рельеф'],['Части лица','Глаза, нос, губы и уши'],['Обрубовка головы','Плоскости, ракурс и объём'],['Череп','Пропорции и костные ориентиры'],['Голова человека','Портрет, поворот и светотень'],['Человеческая фигура','Поза, пропорции и движение']];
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
function start(){if(running)return;running=true;document.querySelector('#pauseBtn').textContent='Пауза';interval=setInterval(()=>{if(remaining>0){remaining--;draw()}else{clearInterval(interval);interval=null;running=false;localStorage.sessions=Number(localStorage.sessions||0)+1;localStorage.minutes=Number(localStorage.minutes||0)+Math.max(1,Math.round(seconds/60));
 const today=localDateKey(),last=localStorage.lastSessionDate||'';
 if(last!==today){const yesterday=previousLocalDateKey(today);localStorage.streak=last===yesterday?Number(localStorage.streak||0)+1:1;localStorage.lastSessionDate=today}
 document.querySelector('#sessions').textContent=localStorage.sessions;document.querySelector('#minutes').textContent=localStorage.minutes;document.querySelector('#streak').textContent=localStorage.streak||0;refreshStreakWarning();document.querySelector('#pauseBtn').textContent='Продолжить';refIndex=(refIndex+1)%activeReferences.length;renderReference();recordCompletedSession(seconds);apiPost('/api/activity').then(data=>{if(data?.streak!=null){localStorage.streak=String(data.streak);document.querySelector('#streak').textContent=data.streak}}).catch(error=>console.warn('Не удалось синхронизировать тренировку:',error.message));alert('Тренировка завершена! Результат добавлен в прогресс.')}} ,1000)}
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
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'Локальное время';const offsetFmt=new Intl.DateTimeFormat('ru-RU',{timeZone:zone,timeZoneName:'longOffset'});const offset=offsetFmt.formatToParts(new Date()).find(p=>p.type==='timeZoneName')?.value||'';document.querySelector('#timezoneName').textContent=zone.replaceAll('_',' ');document.querySelector('#timezoneOffset').textContent=offset+' · автоматически с телефона';
document.querySelector('#reminderOn').checked=localStorage.reminderOn==='true';
let reminderTimes=JSON.parse(localStorage.reminderTimes||'null');
if(!Array.isArray(reminderTimes)||!reminderTimes.length)reminderTimes=[localStorage.reminderTime||'19:00'];
reminderTimes=[...new Set(reminderTimes)].filter(t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t)).sort();
const timeInput=document.querySelector('#newReminderTime'),timeList=document.querySelector('#reminderTimesList');
function renderReminderTimes(){
 timeList.innerHTML=reminderTimes.length?reminderTimes.map((time,i)=>'<div class="reminder-time-chip"><span class="reminder-time-icon">◷</span><b>'+time+'</b><button type="button" data-remove-time="'+i+'" aria-label="Удалить время '+time+'">×</button></div>').join(''):'<p class="empty-reminder-times">Пока нет времени. Добавь хотя бы одно.</p>';
 timeList.querySelectorAll('[data-remove-time]').forEach(button=>button.onclick=()=>{reminderTimes.splice(Number(button.dataset.removeTime),1);renderReminderTimes()});
}
document.querySelector('#addReminderTime').onclick=()=>{
 const value=timeInput.value;if(!value)return;
 if(reminderTimes.includes(value)){alert('Это время уже добавлено.');return}
 reminderTimes.push(value);reminderTimes.sort();renderReminderTimes();
};
renderReminderTimes();
const dayNames=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
const savedDays=localStorage.reminderDays?localStorage.reminderDays.split(',').map(Number):[0,1,2,3,4];
document.querySelector('#days').innerHTML=dayNames.map((d,i)=>'<button class="day '+(savedDays.includes(i)?'active':'')+'" data-day="'+i+'">'+d+'</button>').join('');
document.querySelectorAll('.day').forEach(button=>button.onclick=()=>button.classList.toggle('active'));
document.querySelector('#saveReminder').onclick=async()=>{
 if(document.querySelector('#reminderOn').checked&&!reminderTimes.length){alert('Добавь хотя бы одно время напоминания.');return}
 localStorage.reminderOn=document.querySelector('#reminderOn').checked;
 localStorage.reminderTimes=JSON.stringify(reminderTimes);localStorage.reminderTime=reminderTimes[0]||'';
 localStorage.reminderDays=[...document.querySelectorAll('.day.active')].map(x=>x.dataset.day).join(',');
 localStorage.reminderTimezone=zone;
 try{
  await apiPost('/api/settings',{enabled:document.querySelector('#reminderOn').checked,times:reminderTimes,days:[...document.querySelectorAll('.day.active')].map(x=>Number(x.dataset.day)),timeZone:zone});
  alert(apiBase&&tg?.initData?'Настройки сохранены. Telegram напомнит, если сегодня не будет тренировки.':'Настройки сохранены на этом устройстве. Для Telegram-напоминаний открой приложение через бота.');
 }catch(error){alert('Настройки сохранены на устройстве, но сервер не ответил: '+error.message)}

};
// Daily streak warning is shown when the user opens the app and has not practised today.
function localDateKey(date=new Date()){
 return new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
}
function previousLocalDateKey(key){const [y,m,d]=key.split('-').map(Number);return new Date(Date.UTC(y,m-1,d-1)).toISOString().slice(0,10)}
function recordCompletedSession(duration){
 const history=JSON.parse(localStorage.trainingHistory||'[]');
 history.unshift({date:new Date().toISOString(),category:document.querySelector('#categoryLabel').textContent,duration:Math.max(1,Math.round(duration/60))});
 localStorage.trainingHistory=JSON.stringify(history.slice(0,100));renderTrainingHistory();
}
function refreshStreakWarning(){
 const today=localDateKey(),last=localStorage.lastSessionDate||'',streak=Number(localStorage.streak||0);
 let banner=document.querySelector('#streakWarning');
 if(!banner){banner=document.createElement('div');banner.id='streakWarning';banner.className='streak-warning';document.querySelector('.stats').parentElement.appendChild(banner)}
 if(streak>0&&last!==today){
  banner.hidden=false;banner.innerHTML='<b>Не потеряй серию!</b><span>Сегодня ещё нет тренировки. Зайди и заверши хотя бы одну практику, чтобы сохранить серию из '+streak+' '+(streak===1?'дня':'дней')+'.</span>';
 }else{banner.hidden=true}
}
refreshStreakWarning();
function renderTrainingHistory(){
 let panel=document.querySelector('#trainingHistory');
 if(!panel){panel=document.createElement('section');panel.id='trainingHistory';panel.className='training-history';document.querySelector('.stats').parentElement.insertAdjacentElement('afterend',panel)}
 const history=JSON.parse(localStorage.trainingHistory||'[]');
 const achievements=[{label:'Первая практика',ok:history.length>=1},{label:'5 тренировок',ok:history.length>=5},{label:'10 тренировок',ok:history.length>=10},{label:'60 минут практики',ok:Number(localStorage.minutes||0)>=60},{label:'Серия 3 дня',ok:Number(localStorage.streak||0)>=3}];
 panel.innerHTML='<div class="section-title"><h2>История и достижения</h2><span>'+history.length+' записей</span></div><div class="achievement-list">'+achievements.map(x=>'<span class="achievement '+(x.ok?'earned':'')+'">'+(x.ok?'✓ ':'○ ')+x.label+'</span>').join('')+'</div><div class="history-list">'+(history.length?history.slice(0,7).map(x=>'<div class="history-item"><b>'+escapeText(x.category)+'</b><span>'+new Date(x.date).toLocaleString('ru-RU',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})+' · '+x.duration+' мин</span></div>').join(''):'<p class="muted">Завершённые тренировки появятся здесь.</p>')+'</div>';
}
renderTrainingHistory();
// ── Personal reference library (IndexedDB; files stay on this device) ──
const curriculum=[
 {name:'Геометрические формы',desc:'Линия, силуэт и простые объёмы',cats:['Геометрические формы']},
 {name:'Предметы и натюрморт',desc:'Предметы, пропорции и постановка',cats:['Предметы и натюрморт']},
 {name:'Архитектура и городская среда',desc:'Перспектива зданий, улиц и интерьеров',cats:['Архитектура и городская среда']},
 {name:'Гипсовые орнаменты и розетки',desc:'Симметрия, ритм и рельеф',cats:['Гипсовые орнаменты и розетки']},
 {name:'Части лица',desc:'Глаза, нос, губы и уши',cats:['Части лица']},
 {name:'Обрубовка головы',desc:'Плоскости, ракурс и объём',cats:['Обрубовка головы']},
 {name:'Череп',desc:'Пропорции и костные ориентиры',cats:['Череп']},
 {name:'Голова человека',desc:'Портрет, поворот и светотень',cats:['Голова человека']},
 {name:'Человеческая фигура',desc:'Поза, пропорции и движение',cats:['Человеческая фигура']}
];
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
function levelForCategory(category){const group=curriculum.find(x=>x.cats.includes(category));return group?.name||'Геометрические формы'}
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
document.querySelector('#clearMyPhotos').onclick=()=>{
 if(!personalDB){document.querySelector('#myPhotoStatus').textContent='Хранилище ещё загружается.';return}
 if(!confirm('Удалить все фотографии, загруженные тобой на этом устройстве?'))return;
 const req=photoStore('readwrite').clear();
 req.onsuccess=async()=>{personalRefs.forEach(p=>URL.revokeObjectURL(p.image));personalRefs=[];activeReferences=references.slice();refIndex=0;document.querySelector('#myPhotoStatus').textContent='Личная библиотека очищена.';renderMyPhotos();};
};
