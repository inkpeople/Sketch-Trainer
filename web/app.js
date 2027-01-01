const tg=window.Telegram?.WebApp;tg?.ready();tg?.expand();
const levels=['Новичок','Начинающий','Средний','Продвинутый','PRO'];
const cats=[['Геометрические тела','Шар, куб, цилиндр, конус'],['Гипсовый орнамент','Розетки, листья, акант, рельеф'],['Предметы и драпировка','Кувшины, вазы, складки ткани'],['Гипсовые детали','Кисти и отдельные анатомические формы'],['Гипсовая голова','Череп, обрубовка, портретный бюст'],['Фигура в драпировке','Поза, пропорции, оси, движение']];
document.querySelector('#levels').innerHTML=levels.map((x,i)=>`<button class="level" data-level="${x}"><b>0${i+1}</b><span>${x}</span><small>Открыть задания ↗</small></button>`).join('');
document.querySelector('#categories').innerHTML=cats.map((x,i)=>`<button class="cat" data-cat="${i}"><b>${x[0]}</b><small>${x[1]}</small></button>`).join('');
let references=[],activeReferences=[],refIndex=0,selectedCategory=null;
const visual=document.querySelector('#visual');
function showReference(){if(!activeReferences.length){visual.innerHTML='<p>В этой категории пока нет заданий</p>';return}
const r=activeReferences[refIndex%activeReferences.length];
visual.innerHTML=`<img class="reference-photo" src="${r.image}" alt="${r.title}" loading="lazy" referrerpolicy="no-referrer"><div class="reference-meta"><b>${r.title}</b><p>${r.instruction||''}</p><small>${r.level} · ${r.category} · ${r.duration} сек.</small><a href="${r.source}" target="_blank" rel="noopener">Источник: ${r.author} · ${r.license}</a></div>`;
visual.querySelector('img').onerror=()=>{visual.querySelector('img').replaceWith(Object.assign(document.createElement('div'),{className:'image-error',textContent:'Изображение временно недоступно — открой источник ниже'}))};
document.querySelector('#categoryLabel').textContent=r.category;
document.querySelector('#levelLabel').textContent=r.level;
document.querySelector('#counter').textContent=`Референс ${refIndex+1} / ${activeReferences.length}`;
seconds=r.duration||180;remaining=seconds;draw();
document.querySelectorAll('.duration').forEach(x=>x.classList.toggle('active',Number(x.dataset.time)===seconds));
}
async function loadReferences(){try{const response=await fetch('./data/references.json?v=1');if(!response.ok)throw new Error('HTTP '+response.status);references=await response.json();document.querySelector('#count').textContent=`${references.length} референсов`;activeReferences=references;showReference()}catch(e){document.querySelector('#count').textContent='Не удалось загрузить каталог';visual.innerHTML='<p>Каталог референсов пока недоступен. Попробуй обновить страницу.</p>'}}
document.querySelector('#count').textContent='Загружаем…';
let seconds=180,remaining=180,running=false,interval=null,index=1;
const clock=document.querySelector('#clock');const fmt=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
function draw(){clock.textContent=fmt(remaining)}function stop(){clearInterval(interval);interval=null;running=false}
function start(){if(running)return;running=true;interval=setInterval(()=>{if(remaining>0){remaining--;draw()}else{next()}},1000)}
function next(){if(activeReferences.length){refIndex=(refIndex+1)%activeReferences.length;showReference()}else{remaining=seconds;draw()}index++;let n=Number(localStorage.sessions||0)+1;localStorage.sessions=n;document.querySelector('#sessions').textContent=n;stop()}
loadReferences();
document.querySelector('#startBtn').onclick=()=>{document.querySelector('#training').scrollIntoView({behavior:'smooth'});start()};
document.querySelector('#nextBtn').onclick=next;document.querySelector('#pauseBtn').onclick=()=>{if(running){stop();document.querySelector('#pauseBtn').textContent='Продолжить'}else{start();document.querySelector('#pauseBtn').textContent='Пауза'}};
const durations=[['30 сек',30],['1 мин',60],['3 мин',180],['5 мин',300],['10 мин',600],['20 мин',1200]];
document.querySelector('#durations').innerHTML=durations.map((d,i)=>`<button class="duration ${i===2?'active':''}" data-time="${d[1]}">${d[0]}</button>`).join('');
document.querySelectorAll('.duration').forEach(b=>b.onclick=()=>{seconds=Number(b.dataset.time);remaining=seconds;draw();document.querySelectorAll('.duration').forEach(x=>x.classList.toggle('active',x===b))});
document.querySelector('#sessions').textContent=localStorage.sessions||0;document.querySelector('#minutes').textContent=localStorage.minutes||0;document.querySelector('#streak').textContent=localStorage.streak||0;draw();
const dayNames=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];document.querySelector('#days').innerHTML=dayNames.map((d,i)=>`<button class="day ${i<5?'active':''}" data-day="${i}">${d}</button>`).join('');document.querySelectorAll('.day').forEach(b=>b.onclick=()=>b.classList.toggle('active'));
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'Локальное время';const offsetFmt=new Intl.DateTimeFormat('ru-RU',{timeZone:zone,timeZoneName:'longOffset'});const offset=offsetFmt.formatToParts(new Date()).find(p=>p.type==='timeZoneName')?.value||'';
document.querySelector('#timezoneName').textContent=zone.replaceAll('_',' ');document.querySelector('#timezoneOffset').textContent=offset+' · автоматически с телефона';
document.querySelector('#reminderOn').checked=localStorage.reminderOn==='true';
let savedTime=localStorage.reminderTime||'19:00';let [hour,minute]=savedTime.split(':').map(Number);let mode='hour';
const dial=document.querySelector('#timeDial'),dialValue=document.querySelector('#dialValue'),dialUnit=document.querySelector('#dialUnit');
function updateTime(){const val=`${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}`;document.querySelector('#pickedTime').textContent=val;localStorage.reminderTime=val}
function buildDial(){dial.innerHTML='';const vals=mode==='hour'?Array.from({length:24},(_,i)=>i):Array.from({length:12},(_,i)=>i*5);vals.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.className='dial-number';b.textContent=String(v).padStart(2,'0');const angle=(i/vals.length)*Math.PI*2-Math.PI/2;const radius=mode==='hour'&&v>=13?66:mode==='hour'?108:108;const x=50+Math.cos(angle)*radius/2.5,y=50+Math.sin(angle)*radius/2.5;b.style.left=x+'%';b.style.top=y+'%';const active=mode==='hour'?hour===v:minute===v;b.classList.toggle('selected',active);b.onclick=()=>{if(mode==='hour'){hour=v;mode='minute';document.querySelector('#hourTab').classList.remove('active');document.querySelector('#minuteTab').classList.add('active')}else{minute=v;minute=Math.min(55,Math.round(minute/5)*5);mode='hour';document.querySelector('#minuteTab').classList.remove('active');document.querySelector('#hourTab').classList.add('active')}updateTime();buildDial()};dial.append(b)});dialValue.textContent=mode==='hour'?String(hour).padStart(2,'0'):String(minute).padStart(2,'0');dialUnit.textContent=mode==='hour'?'ЧАС':'МИН';document.querySelector('#pickerMode').textContent=mode==='hour'?'ВЫБЕРИ ЧАС':'ВЫБЕРИ МИНУТЫ'}
document.querySelector('#hourTab').onclick=()=>{mode='hour';document.querySelector('#hourTab').classList.add('active');document.querySelector('#minuteTab').classList.remove('active');buildDial()};
document.querySelector('#minuteTab').onclick=()=>{mode='minute';document.querySelector('#minuteTab').classList.add('active');document.querySelector('#hourTab').classList.remove('active');buildDial()};
document.querySelector('#minuteQuick').innerHTML=[0,15,30,45].map(v=>`<button type="button" data-minute="${v}">:${String(v).padStart(2,'0')}</button>`).join('');
document.querySelectorAll('#minuteQuick button').forEach(b=>b.onclick=()=>{minute=Number(b.dataset.minute);updateTime();buildDial()});
buildDial();updateTime();
document.querySelector('#saveReminder').onclick=()=>{localStorage.reminderOn=document.querySelector('#reminderOn').checked;localStorage.reminderTime=`${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}`;localStorage.reminderDays=[...document.querySelectorAll('.day.active')].map(x=>x.dataset.day).join(',');localStorage.reminderTimezone=zone;alert('Настройки сохранены на этом устройстве. Для отправки Telegram-уведомлений подключите сервер бота.')};function selectRefs(list,label){activeReferences=list;refIndex=0;document.querySelector('#count').textContent=`${list.length} заданий · ${label}`;showReference();document.querySelector('#training').scrollIntoView({behavior:'smooth'})}
document.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{const cat=cats[Number(b.dataset.cat)][0];selectRefs(references.filter(r=>r.category===cat),cat)});
document.querySelectorAll('.level').forEach(b=>b.onclick=()=>{const level=b.dataset.level;selectRefs(references.filter(r=>r.level===level),level)});

