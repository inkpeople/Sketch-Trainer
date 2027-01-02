(() => {
  const stages = [
    {title:"Геометрические формы", subtitle:"Начинаем с простого: учимся видеть форму и объём", tasks:["Кубы в разных ракурсах","Шары и сферы","Цилиндры и эллипсы","Конусы и пирамиды","Призмы и составные тела","Композиция из 3–5 геометрических тел"]},
    {title:"Предметы и натюрморт",subtitle:"Переходим от простых фигур к привычным предметам",tasks:["Бутылки и простые сосуды","Вазы с разными силуэтами","Кувшины и чаши","Предметы быта","Натюрморт из двух предметов","Натюрморт из 3–5 предметов"]},
    {title:"Архитектура и городская среда",subtitle:"Учимся строить здания, улицы и пространства в перспективе",tasks:["Простые здания из геометрических форм","Фасад: окна, двери и пропорции","Дом в угловой перспективе","Улица с точкой схода","Архитектурные детали: арки, колонны и лестницы","Городской фрагмент с несколькими зданиями","Интерьер с мебелью и глубиной пространства"]},
    {title:"Гипсовые орнаменты и розетки",subtitle:"Разбираемся с рельефом, симметрией и светом",tasks:["Простая гипсовая розетка","Симметричный орнамент","Лист аканта","Растительный фрагмент","Сложная розетка","Орнамент с глубоким рельефом"]},
    {title:"Части лица",subtitle:"Учимся рисовать глаза, нос, губы и уши",tasks:["Нос анфас и в профиль","Губы анфас и в три четверти","Глаз и глазница","Ухо с разных ракурсов","Парные элементы лица","Композиция из нескольких частей лица"]},
    {title:"Обрубовка головы",subtitle:"Разбираем голову на простые плоскости",tasks:["Обрубовка анфас","Обрубовка в профиль","Обрубовка в три четверти","Наклон головы вверх и вниз","Плоскости при боковом освещении","Обрубовка в сложном ракурсе"]},
    {title:"Череп",subtitle:"Знакомимся со строением черепа",tasks:["Череп анфас","Череп в профиль","Череп в три четверти","Череп снизу или сверху","Череп в перспективном сокращении","Череп с передачей светотени"]},
    {title:"Голова человека",subtitle:"Переходим к настоящей человеческой голове",tasks:["Голова анфас","Голова в профиль","Голова в три четверти","Наклон и поворот головы","Голова с индивидуальными чертами","Портрет с цельной светотенью"]},
    {title:"Человеческая фигура",subtitle:"Учимся рисовать человека целиком. Выбери, с чего начать",tracks:[
      {name:"Мужская фигура в одежде",tasks:["Стоячая поза","Сидячая поза","Движение и шаг","Сложный ракурс и складки"]},
      {name:"Женская фигура в одежде",tasks:["Стоячая поза","Сидячая поза","Движение и шаг","Сложный ракурс и складки"]},
      {name:"Обнажённая мужская фигура — академический рисунок",tasks:["Общие пропорции взрослой фигуры","Костные ориентиры и основные мышечные массы","Поворот корпуса и конечностей","Стоячая и сидячая позы","Цельная фигура в сложной позе"]},
      {name:"Обнажённая женская фигура — академический рисунок",tasks:["Общие пропорции взрослой фигуры","Костные ориентиры и основные мышечные массы","Поворот корпуса и конечностей","Стоячая и сидячая позы","Цельная фигура в сложной позе"]}
    ]}
  ];
  const categories=["Геометрические формы","Предметы и натюрморт","Архитектура и городская среда","Гипсовые орнаменты и розетки","Части лица","Обрубовка головы","Череп","Голова человека","Человеческая фигура"];
  const categoryDescriptions=[
    "Начнём с основ: кубы, шары, цилиндры, конусы и другие простые тела. Научимся строить их в перспективе, понимать объём, пропорции и расположение в пространстве.",
    "Перейдём к знакомым предметам — бутылкам, вазам, чашам и кувшинам. Разберём силуэт, пропорции, эллипсы и научимся собирать предметы в цельный натюрморт.",
    "Познакомимся с архитектурой: разберём простые объёмы зданий, фасады, окна, двери и архитектурные детали. Потренируем перспективу улиц и домов, а затем соберём цельный городской фрагмент или интерьер.",
    "Познакомимся с гипсовыми розетками и орнаментами. Будем разбирать симметрию, ритм, выступающие и углублённые части рельефа, а также передавать объём светом и тенью.",
    "Отдельно изучим нос, губы, глаза и уши. Разберём их строение, пропорции и объём, чтобы потом уверенно собирать из этих частей цельную голову.",
    "Научимся видеть голову как набор крупных плоскостей. Это поможет понимать её поворот, наклон, освещение и правильно передавать объём без мелких деталей.",
    "Разберём череп как основу строения головы: основные пропорции, костные ориентиры и форму с разных ракурсов. Это даст опору для дальнейшего портретного рисунка.",
    "Перейдём к человеческой голове и портрету. Поработаем с пропорциями, поворотами, наклонами и индивидуальными чертами, а затем соберём всё в цельный рисунок со светотенью.",
    "Научимся рисовать фигуру целиком: понимать пропорции, равновесие, движение и положение частей тела. Изучим фигуру в одежде и на академических изображениях взрослых моделей без одежды — с акцентом на пропорции, строение и движение тела."
  ];
  const hints=[
    ["куб","шар","сфера","цилиндр","конус","пирамида","призма","геометр"],
    ["ваза","бутыл","кувшин","чаш","стакан","натюрморт","предмет"],
    ["здание","дом","фасад","архитект","улица","интерьер","колонна","арка"],
    ["розет","орнамент","акант","гипс","рельеф"],
    ["нос","губ","глаз","ухо","часть лица"],
    ["обруб","плоскост","asaro"],
    ["череп","skull"],
    ["голова","портрет","бюст","head"],
    ["фигура","человек","поза","мужск","женск","full body","figure"]
  ];
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const key = "sketchTrainerCourseProgressV2";
  let progress = JSON.parse(localStorage.getItem(key)||"null");
  if(!progress){
    const previous=JSON.parse(localStorage.getItem("sketchTrainerCourseProgressV1")||"{}");
    progress={};
    Object.entries(previous).forEach(([id,value])=>{
      const match=id.match(/^s(\d+)(t\d+_.*|_.*)$/);
      if(!match){progress[id]=value;return}
      const stage=Number(match[1]);
      progress["s"+(stage>=2?stage+1:stage)+match[2]]=value;
    });
    localStorage.setItem(key,JSON.stringify(progress));
  }
  let db;
  const worksByTask=new Map();
  const req = indexedDB.open("SketchTrainerCourseSubmissions",1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains("works"))req.result.createObjectStore("works",{keyPath:"id",autoIncrement:true})};
  req.onsuccess=()=>{db=req.result;loadWorkRecords().then(renderStages)};
  req.onerror=()=>{renderStages()};
  function save(){localStorage.setItem(key,JSON.stringify(progress))}
  async function loadWorkRecords(){
    if(!db)return;
    const records=await new Promise(resolve=>{
      const request=db.transaction("works","readonly").objectStore("works").getAll();
      request.onsuccess=()=>resolve(request.result||[]);
      request.onerror=()=>resolve([]);
    });
    for(const saved of worksByTask.values())URL.revokeObjectURL(saved.url);
    worksByTask.clear();
    records.forEach(record=>{
      const previous=worksByTask.get(record.taskId);
      if(previous)URL.revokeObjectURL(previous.url);
      worksByTask.set(record.taskId,{record,url:URL.createObjectURL(record.blob)});
    });
  }
  function ensureWorkViewer(){
    if($("#workViewer"))return;
    const viewer=document.createElement("div");
    viewer.id="workViewer";viewer.className="work-viewer";viewer.hidden=true;
    viewer.innerHTML='<div class="work-viewer-backdrop" data-close-viewer></div><section class="work-viewer-panel" role="dialog" aria-modal="true" aria-labelledby="workViewerTitle"><div class="work-viewer-head"><b id="workViewerTitle">Референс задания</b><button type="button" class="work-viewer-close" data-close-viewer aria-label="Закрыть">×</button></div><div class="work-viewer-image-wrap"><img id="workViewerImage" alt="Загруженное изображение для задания"></div><p class="work-viewer-hint">Используй изображение как образец во время рисунка.</p></section>';
    document.body.appendChild(viewer);
    viewer.querySelectorAll("[data-close-viewer]").forEach(el=>el.addEventListener("click",closeWorkViewer));
  }
  function openWorkViewer(taskId,title){
    const saved=worksByTask.get(taskId);if(!saved)return;
    ensureWorkViewer();
    $("#workViewerTitle").textContent=title;
    $("#workViewerImage").src=saved.url;
    $("#workViewer").hidden=false;
    document.body.classList.add("work-viewer-open");
  }
  function closeWorkViewer(){
    const viewer=$("#workViewer");if(viewer)viewer.hidden=true;
    document.body.classList.remove("work-viewer-open");
  }
  function done(id){return !!progress[id]}
  function stageDone(i){const tasks=stages[i].tracks?stages[i].tracks.flatMap((t,j)=>t.tasks.map((_,k)=>"s"+i+"t"+j+"_"+k)):stages[i].tasks.map((_,k)=>"s"+i+"_"+k);return tasks.length>0&&tasks.every(done)}
  function unlocked(i){return true}
  function taskList(i){const s=stages[i];return s.tracks?s.tracks.flatMap((t,j)=>t.tasks.map((name,k)=>({id:"s"+i+"t"+j+"_"+k,name,track:t.name}))):s.tasks.map((name,k)=>({id:"s"+i+"_"+k,name}))}
  function renderStages(){
    const root=$("#levels");if(!root)return;
    root.innerHTML=stages.map((s,i)=>{const tasks=taskList(i),finished=tasks.filter(t=>done(t.id)).length;return '<button class="course-card" data-stage="'+i+'"><span class="course-number">0'+(i+1)+'</span><b>'+esc(s.title)+'</b><small>'+esc(s.subtitle)+'</small><span class="course-progress">'+finished+' / '+tasks.length+' работ готово</span><span class="course-bar"><i style="width:'+(finished/tasks.length*100)+'%"></i></span></button>'}).join('');
    root.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>openStage(Number(b.dataset.stage)));
    const count=$("#count");if(count)count.textContent="9 шагов — от простых форм до фигуры человека";
    const cats=$("#categories");if(cats)cats.innerHTML='<div class="category-empty">Выбери один из 9 этапов в разделе «Путь обучения» — здесь появится его описание.</div>';
  }
  function openStage(i){
    const s=stages[i],tasks=taskList(i);
    const cats=$("#categories");
    if(cats)cats.innerHTML='<article class="category-selected"><span class="about-number">0'+(i+1)+'</span><h3>'+esc(categories[i])+'</h3><p>'+esc(categoryDescriptions[i])+'</p></article>';
    const panel=$("#courseWorkspace");panel.hidden=false;
    panel.innerHTML='<div class="section-title"><h2>Этап '+(i+1)+'. '+esc(s.title)+'</h2><span>'+tasks.filter(t=>done(t.id)).length+'/'+tasks.length+'</span></div><p class="muted">'+esc(s.subtitle)+'</p>'+
      (s.tracks?s.tracks.map((t,j)=>'<h3 class="track-title">'+esc(t.name)+'</h3>'+t.tasks.map((n,k)=>taskCard({id:"s"+i+"t"+j+"_"+k,name:n,track:t.name})).join('')).join(''):tasks.map(taskCard).join(''))+
      '<div class="course-foot">'+(stageDone(i)?'<b class="success">Отличная работа! Этот этап пройден. Можно двигаться дальше.</b>':'<b>Загрузи рисунок к каждому заданию — и откроется следующий этап.</b>')+'</div>';
    panel.querySelectorAll('[data-submit]').forEach(b=>b.onclick=()=>{$("#workFile_"+b.dataset.submit).click()});
    panel.querySelectorAll('[data-view-work]').forEach(b=>b.onclick=()=>{const task=tasks.find(t=>t.id===b.dataset.viewWork);if(task)openWorkViewer(task.id,task.name)});
    panel.querySelectorAll('[data-work-file]').forEach(input=>input.onchange=()=>submitWork(input.dataset.workFile,input.files[0],i));
    panel.scrollIntoView({behavior:"smooth"});
  }
  function taskCard(t){
    const saved=worksByTask.get(t.id);
    return '<article class="task-card '+(saved?'has-work':'')+'"><div class="task-card-info"><b>'+esc(t.name)+'</b>'+(t.track?'<small>'+esc(t.track)+'</small>':'')+'<span class="task-status '+(saved?'success':'')+'">'+(saved?'✓ Рисунок добавлен':'Ждёт твоего рисунка')+'</span>'+(saved?'<button type="button" class="work-preview-button" data-view-work="'+t.id+'"><img src="'+saved.url+'" alt=""><span>Открыть изображение ↗</span></button>':'<small class="task-no-preview">После загрузки изображение появится здесь.</small>')+'</div><input hidden type="file" id="workFile_'+t.id+'" data-work-file="'+t.id+'" accept="image/*"><button class="secondary" data-submit="'+t.id+'">'+(saved?'Заменить рисунок':'Добавить рисунок')+'</button></article>'
  }
  function submitWork(id,file,stage){
    if(!file)return;
    if(!file.type.startsWith("image/")){alert("Выбери фотографию или изображение.");return}
    if(!db){alert("Хранилище работ ещё не готово. Обнови страницу и попробуй снова.");return}
    const tx=db.transaction("works","readwrite");
    const store=tx.objectStore("works");
    const read=store.getAll();
    read.onsuccess=()=>{
      read.result.filter(item=>item.taskId===id).forEach(item=>store.delete(item.id));
      store.add({taskId:id,name:file.name,blob:file,createdAt:Date.now()});
    };
    tx.oncomplete=async()=>{await loadWorkRecords();progress[id]=true;save();openStage(stage);renderStages()};
    tx.onerror=()=>alert("Не получилось сохранить рисунок. Работа не засчитана — попробуй ещё раз.");
  }
  function init(){
    ensureWorkViewer();
    const path=$("#levels")?.parentElement;
    if(path&&!$("#courseWorkspace")){const panel=document.createElement("section");panel.id="courseWorkspace";panel.className="course-workspace";panel.hidden=true;path.insertAdjacentElement("afterend",panel)}
    renderStages();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();