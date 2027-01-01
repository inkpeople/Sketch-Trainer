const tg=window.Telegram?.WebApp;tg?.ready();tg?.expand();
const levels=['Новичок','Начинающий','Средний','Продвинутый','PRO'];
const cats=[['Линии и геометрия','Круги, эллипсы, кубы и цилиндры','Новичок'],['Орнаменты и розетки','Гипсовые розетки и симметрия','Новичок'],['Предметы и натюрморт','Кувшины, вазы, фрукты, драпировки','Начинающий'],['Перспектива и объём','Архитектура, гипсовые формы','Средний'],['Портрет','Голова, лицо, ракурсы','Продвинутый'],['Анатомия','Руки, ноги, мышцы, пропорции','Продвинутый'],['Фигура человека','Одежда и академические референсы взрослых моделей','PRO']];
document.querySelector('#levels').innerHTML=levels.map((x,i)=>`<div class="level"><b>0${i+1}</b>${x}</div>`).join('');
document.querySelector('#categories').innerHTML=cats.map((x,i)=>`<button class="cat" data-cat="${i}"><b>${x[0]}</b><small>${x[1]}</small></button>`).join('');
document.querySelector('#count').textContent=`${cats.length} категорий`;
let seconds=180,remaining=180,running=false,interval=null,index=1;
const clock=document.querySelector('#clock');const fmt=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
function draw(){clock.textContent=fmt(remaining)}function stop(){clearInterval(interval);interval=null;running=false}
function start(){if(running)return;running=true;interval=setInterval(()=>{if(remaining>0){remaining--;draw()}else{next()}},1000)}
function next(){index++;remaining=seconds;draw();document.querySelector('#counter').textContent=`Задание ${index}`;document.querySelector('#visual').innerHTML=`<div class="shape">${['◯','▢','△','◈','◉'][index%5]}</div><p>Следующий референс</p><small>Добавьте изображение в каталог references.json</small>`;let n=Number(localStorage.sessions||0)+1;localStorage.sessions=n;document.querySelector('#sessions').textContent=n;stop()}
document.querySelector('#startBtn').onclick=()=>{document.querySelector('#training').scrollIntoView({behavior:'smooth'});start()};
document.querySelector('#nextBtn').onclick=next;document.querySelector('#pauseBtn').onclick=()=>{if(running){stop();document.querySelector('#pauseBtn').textContent='Продолжить'}else{start();document.querySelector('#pauseBtn').textContent='Пауза'}};
const durations=[['30 сек',30],['1 мин',60],['3 мин',180],['5 мин',300],['10 мин',600],['20 мин',1200]];
document.querySelector('#durations').innerHTML=durations.map((d,i)=>`<button class="duration ${i===2?'active':''}" data-time="${d[1]}">${d[0]}</button>`).join('');
document.querySelectorAll('.duration').forEach(b=>b.onclick=()=>{seconds=Number(b.dataset.time);remaining=seconds;draw();document.querySelectorAll('.duration').forEach(x=>x.classList.toggle('active',x===b))});
document.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{document.querySelector('#categoryLabel').textContent=cats[Number(b.dataset.cat)][0];document.querySelector('#training').scrollIntoView({behavior:'smooth'})});
document.querySelector('#sessions').textContent=localStorage.sessions||0;document.querySelector('#minutes').textContent=localStorage.minutes||0;document.querySelector('#streak').textContent=localStorage.streak||0;draw();
const dayNames=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];document.querySelector('#days').innerHTML=dayNames.map((d,i)=>`<button class="day ${i<5?'active':''}" data-day="${i}">${d}</button>`).join('');document.querySelectorAll('.day').forEach(b=>b.onclick=()=>b.classList.toggle('active'));
document.querySelector('#reminderOn').checked=localStorage.reminderOn==='true';document.querySelector('#reminderTime').value=localStorage.reminderTime||'19:00';
document.querySelector('#saveReminder').onclick=()=>{localStorage.reminderOn=document.querySelector('#reminderOn').checked;localStorage.reminderTime=document.querySelector('#reminderTime').value;localStorage.reminderDays=[...document.querySelectorAll('.day.active')].map(x=>x.dataset.day).join(',');alert('Настройки сохранены на этом устройстве. Для отправки Telegram-уведомлений подключите сервер бота.')};