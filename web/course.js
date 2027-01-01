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
  let db, libraryDB;
  const req = indexedDB.open("SketchTrainerCourseSubmissions",1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains("works"))req.result.createObjectStore("works",{keyPath:"id",autoIncrement:true})};
  req.onsuccess=()=>{db=req.result;renderStages()};
  req.onerror=()=>{renderStages()};
  const libReq=indexedDB.open("SketchTrainerLibrary",1);libReq.onsuccess=()=>{libraryDB=libReq.result};
  function save(){localStorage.setItem(key,JSON.stringify(progress))}
  function done(id){return !!progress[id]}
  function stageDone(i){const tasks=stages[i].tracks?stages[i].tracks.flatMap((t,j)=>t.tasks.map((_,k)=>"s"+i+"t"+j+"_"+k)):stages[i].tasks.map((_,k)=>"s"+i+"_"+k);return tasks.length>0&&tasks.every(done)}
  function unlocked(i){return true}
  function taskList(i){const s=stages[i];return s.tracks?s.tracks.flatMap((t,j)=>t.tasks.map((name,k)=>({id:"s"+i+"t"+j+"_"+k,name,track:t.name}))):s.tasks.map((name,k)=>({id:"s"+i+"_"+k,name}))}
  function renderStages(){
    const root=$("#levels");if(!root)return;
    root.innerHTML=stages.map((s,i)=>{const tasks=taskList(i),finished=tasks.filter(t=>done(t.id)).length;return '<button class="course-card" data-stage="'+i+'"><span class="course-number">0'+(i+1)+'</span><b>'+esc(s.title)+'</b><small>'+esc(s.subtitle)+'</small><span class="course-progress">'+finished+' / '+tasks.length+' работ готово</span><span class="course-bar"><i style="width:'+(finished/tasks.length*100)+'%"></i></span></button>'}).join('');
    root.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>openStage(Number(b.dataset.stage)));
    const count=$("#count");if(count)count.textContent="9 шагов — от простых форм до фигуры человека";
    const cats=$("#categories");if(cats){
      cats.innerHTML=categories.map((name,i)=>'<div class="category-item"><button type="button" class="category-trigger" data-category="'+i+'" aria-expanded="false"><span class="about-number">0'+(i+1)+'</span><b>'+esc(name)+'</b><span class="category-chevron">＋</span></button><div class="category-description" id="categoryDescription_'+i+'" hidden>'+esc(categoryDescriptions[i])+'</div></div>').join('');
      cats.querySelectorAll('[data-category]').forEach(button=>button.onclick=()=>{
        const index=Number(button.dataset.category),description=$("#categoryDescription_"+index),willOpen=description.hidden;
        cats.querySelectorAll('.category-description').forEach(item=>item.hidden=true);
        cats.querySelectorAll('.category-trigger').forEach(item=>{item.setAttribute('aria-expanded','false');item.querySelector('.category-chevron').textContent='＋'});
        if(willOpen){description.hidden=false;button.setAttribute('aria-expanded','true');button.querySelector('.category-chevron').textContent='−'}
      });
    }
  }
  function openStage(i){
    const s=stages[i],tasks=taskList(i);
    const panel=$("#courseWorkspace");panel.hidden=false;
    panel.innerHTML='<div class="section-title"><h2>Этап '+(i+1)+'. '+esc(s.title)+'</h2><span>'+tasks.filter(t=>done(t.id)).length+'/'+tasks.length+'</span></div><p class="muted">'+esc(s.subtitle)+'</p>'+
      (s.tracks?s.tracks.map((t,j)=>'<h3 class="track-title">'+esc(t.name)+'</h3>'+t.tasks.map((n,k)=>taskCard({id:"s"+i+"t"+j+"_"+k,name:n,track:t.name})).join('')).join(''):tasks.map(taskCard).join(''))+
      '<div class="course-foot">'+(stageDone(i)?'<b class="success">Отличная работа! Этот этап пройден. Можно двигаться дальше.</b>':'<b>Загрузи рисунок к каждому заданию — и откроется следующий этап.</b>')+'</div>';
    panel.querySelectorAll('[data-submit]').forEach(b=>b.onclick=()=>{$("#workFile_"+b.dataset.submit).click()});
    panel.querySelectorAll('[data-work-file]').forEach(input=>input.onchange=()=>submitWork(input.dataset.workFile,input.files[0],i));
    panel.scrollIntoView({behavior:"smooth"});
  }
  function taskCard(t){return '<article class="task-card"><div><b>'+esc(t.name)+'</b>'+(t.track?'<small>'+esc(t.track)+'</small>':'')+'<span class="task-status '+(done(t.id)?'success':'')+'">'+(done(t.id)?'✓ Рисунок добавлен':'Ждёт твоего рисунка')+'</span></div><input hidden type="file" id="workFile_'+t.id+'" data-work-file="'+t.id+'" accept="image/*"><button class="secondary" data-submit="'+t.id+'">'+(done(t.id)?'Заменить рисунок':'Добавить рисунок')+'</button></article>'}
  function submitWork(id,file,stage){
    if(!file)return;
    if(!file.type.startsWith("image/")){alert("Выбери фотографию или изображение.");return}
    const record={taskId:id,name:file.name,blob:file,createdAt:Date.now()};
    const finish=()=>{progress[id]=true;save();openStage(stage);renderStages()};
    if(db){const tx=db.transaction("works","readwrite");tx.objectStore("works").add(record);tx.oncomplete=finish;tx.onerror=()=>alert("Не получилось сохранить рисунок. Попробуй ещё раз.")}else{progress[id]=true;save();openStage(stage);renderStages()}
  }
  function suggestedStage(filename){
    const f=filename.toLowerCase();
    const matches=hints.map((words,i)=>({i,score:words.reduce((n,w)=>n+(f.includes(w)?1:0),0)})).filter(x=>x.score).sort((a,b)=>b.score-a.score);
    return matches.length?matches[0].i:-1;
  }
  function showAnalysis(file){
    const out=$("#courseAnalysis");if(!out)return;
    if(!file||!file.type.startsWith("image/")){out.innerHTML='<b class="warning">Кажется, это не изображение. Выбери фотографию.</b>';return}
    const guess=suggestedStage(file.name);
    const reader=new FileReader();
    reader.onload=e=>{const img=new Image();img.onload=()=>{
      const quality=img.width>=500&&img.height>=500;
      out.innerHTML='<div class="analysis-result"><b>Посмотрим, куда подойдёт эта фотография</b><p>Файл: '+esc(file.name)+'</p><p>Размер: '+img.width+' × '+img.height+' px · '+(quality?'фотографию можно рассмотреть':'фото небольшое. Лучше выбрать вариант почётче')+'</p>'+
      (guess>=0?'<p class="success">По названию файла похоже на этап '+(guess+1)+' — '+esc(categories[guess])+'</p>':'<p class="warning">По имени файла пока не получается понять, что на фото.</p>')+
      '<p class="hint">Пока приложение не умеет само определять, что именно изображено. Оно проверяет размер и имя файла. Посмотри на фото и выбери подходящий раздел.</p><img class="analysis-preview" src="'+e.target.result+'" alt="Предпросмотр"><label>Куда, по-твоему, подходит эта фотография?</label><select id="confirmedCategory" class="upload-select">'+categories.map((c,i)=>'<option value="'+i+'" '+(i===guess?'selected':'')+'>Этап '+(i+1)+' · '+esc(c)+'</option>').join('')+'<option value="none">Не подходит ни к одному разделу</option></select><button id="saveCourseReference" class="primary full">Добавить фотографию в этот раздел</button></div>';
      $("#saveCourseReference").onclick=()=>{const value=$("#confirmedCategory").value;if(value==="none"){out.innerHTML='<b class="warning">Эта фотография пока не подойдёт.</b><p>Не будем добавлять её в упражнения.</p>';return}const cat=Number(value);if(libraryDB){const tx=libraryDB.transaction("photos","readwrite");tx.objectStore("photos").add({title:file.name.replace(/\\.[^.]+$/,""),category:categories[cat],blob:file,createdAt:Date.now()});tx.oncomplete=()=>{out.insertAdjacentHTML("beforeend",'<p class="success">Готово! Фотография добавлена в раздел «'+esc(categories[cat])+'». Обнови страницу, чтобы он появился в тренировке.</p>')}}else out.insertAdjacentHTML("beforeend",'<p class="warning">Библиотека ещё загружается. Подожди немного и попробуй снова.</p>')};
    };img.src=e.target.result};
    reader.readAsDataURL(file);
  }
  function setupUpload(){
    const select=$("#coursePhotoCategory");if(select)select.innerHTML=categories.map((c,i)=>'<option value="'+i+'">Этап '+(i+1)+' · '+esc(c)+'</option>').join('');
    $("#coursePhotoInput")?.addEventListener("change",e=>showAnalysis(e.target.files[0]));
  }
  function init(){
    const path=$("#levels")?.parentElement;
    if(path&&!$("#courseWorkspace")){const panel=document.createElement("section");panel.id="courseWorkspace";panel.className="course-workspace";panel.hidden=true;path.insertAdjacentElement("afterend",panel)}
    const upload=document.createElement("section");upload.id="courseUploadPanel";upload.className="upload-panel";
    upload.innerHTML='<div class="section-title"><h2>Добавь свою фотографию</h2><span>Загрузить фото</span></div><p class="muted">Нашёл интересную картинку для зарисовки? Загрузи её сюда. Мы поможем выбрать подходящий раздел.</p><label class="upload-label" for="coursePhotoInput">＋ Добавить фотографию</label><input id="coursePhotoInput" type="file" accept="image/*" hidden><label class="upload-caption" for="coursePhotoCategory">Если уже знаешь, к какому разделу она относится</label><select id="coursePhotoCategory" class="upload-select"></select><div id="courseAnalysis" class="upload-status">Выбери фото — посмотрим его вместе.</div>';
    const old=$("#categories")?.parentElement;if(old&&!$("#courseUploadPanel"))old.insertAdjacentElement("afterend",upload);
    setupUpload();renderStages();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();