'use strict';
const $=s=>document.querySelector(s),root=$('#root'),pop=$('#pop'),key="mcr.24-117.v1";
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const asset=n=>'files/'+n+'.jpg';
const image=(n,alt='',cls='')=>'<img class="'+cls+'" src="'+asset(n)+'" alt="'+esc(alt)+'">';
const globe='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="32" cy="32" r="26"/><ellipse cx="32" cy="32" rx="14" ry="26"/><path d="M32 0V64M0 32H64M9 19Q32 26 55 19M9 45Q32 38 55 45"/><path d="M47 12L37 35 17 52 27 29Z" fill="#ffdd85" stroke="#291d0b"/><path d="M17 52L37 35 27 29Z" fill="#a47133" stroke="none"/><circle cx="32" cy="32" r="3" fill="#102235"/></svg>';
const folder='<path fill="#dc8b25" d="M1 6h9l3 3h10v13H1Z"/><path fill="#ffdb72" d="M2 7h8l2 3h10v2H2Z"/><path fill="#fffdf3" d="M4 8h15v9H4Z"/><path fill="#ffe17b" d="M1 11h22l-2 10H1Z"/><path stroke="white" d="M2 12h19M2 12v8"/><path stroke="#b37c29" d="M3 20h17l1-6"/>';
const icons={
file:folder,archive:'<path fill="#859ba3" d="M3 2h17l2 3v18H3z"/><path fill="#d3d9d4" d="M2 4h18v18H2Z"/><path fill="#b3bbbf" d="M3 5h16v7H3zm0 9h16v7H3z"/><path fill="#fff4b1" d="M8 6h6v3H8zm0 9h6v3H8z"/><path stroke="#fff" d="M4 5h14M4 14h14"/>',
pc:'<path fill="#b6c2c7" d="M3 2h17v14H3zM8 16h7v3H8ZM2 19h19v4H2Z"/><path fill="#134d69" d="M5 4h13v10H5Z"/><path stroke="#81efe9" d="M6 12V5h11"/><path stroke="white" d="M4 3h15M3 20h17"/><path stroke="#22bd55" d="M16 21h2"/>',
term:'<path fill="#bdbfbe" d="M1 3h22v18H1Z"/><path fill="#09211c" d="M3 6h18v13H3Z"/><path stroke="#89fc9f" stroke-width="1.6" d="M5 9l4 3-4 3m6 0h6"/>',
note:'<path fill="#486080" d="M4 3h17v20H4Z"/><path fill="#fffae1" d="M3 3h16v18H3Z"/><path stroke="#2b5f96" d="M5 8h11M5 11h11M5 14h9M5 17h6"/><path stroke-width="2" d="M6 1v4m4-4v4m4-4v4"/><path fill="#ffa932" d="M10 21l1-4L21 6l2 2-10 12Z"/>',
help:'<path fill="#1958a5" d="M3 5l4-3h14v18l-4 3H3Z"/><path fill="#fff" d="M4 5l3-2h13l-3 2Z"/><path fill="#2677b3" d="M3 6h14v16H3Z"/><path stroke="#ffe765" stroke-width="2" fill="none" d="M7 11V9h2V8h4v4l-3 2v2m0 1v2"/>',
keys:'<path fill="#a8acac" d="M7 13V6h2V4h6v2h2v7h-3V7h-4v6z"/><path fill="#eaa72e" d="M4 10h16v12H4Z"/><path fill="#ffe273" d="M5 11h13v10H5Z"/><path stroke="white" d="M6 20v-8h11M8 8V6h2V5h4"/><path fill="#383122" d="M11 14h2v5h-2Z"/>',
search:'<path stroke-width="5" d="M14 14l8 8"/><path stroke="#af9270" stroke-width="2" d="M14 14l7 7"/><circle fill="#74b4d2" cx="9" cy="9" r="8"/><circle fill="#bdedff" cx="9" cy="9" r="6"/><path stroke="white" stroke-width="2" d="M5 9V7l3-2h3"/>',
id:'<path fill="#f3f5e9" d="M1 4h22v17H1Z"/><path fill="#1361a4" d="M2 5h20v3H2Z"/><path fill="#6ba6c8" d="M3 10h7v9H3Z"/><path fill="#f7cf92" d="M5 11h3v4H5Z"/><path d="M13 11h8m-8 3h8m-8 3h5"/>',
sound:'<path fill="#ffdd6b" d="M2 9h4l7-6v18l-7-6H2Z"/><path stroke-width="2" fill="none" d="M16 8q5 4 0 8m3-11q8 7 0 14"/>',
phone:'<path fill="#24656f" stroke-width="2" d="M3 3h5l2 6-3 2q2 5 6 6l3-3 6 3v4C9 26-2 11 3 3Z"/>',
};
function ico(name){return '<svg class="ico" shape-rendering="crispEdges" aria-hidden="true" viewBox="0 0 24 24" stroke="#101c29" stroke-width="1">'+(icons[name]||folder)+'</svg>'}
const b=(ac,t,cl='',attrs='')=>'<button type="button" class="'+cl+'" data-act="'+ac+'" '+attrs+'>'+t+'</button>';
const a=(id,ic,t,cl='')=>b(id,ico(ic)+t,cl);
const pk=['01','01A','01B','01C','02','03','04','05','06','07'],ranges=[[1,15],[16,17],[18,23],[24,25],[26,27],[28,31],[32,35],[36,38],[39,43],[44,44]];
const names=['Первинний огляд','Архівний запит','Камбрія','Перевірка водія','Адресна перевірка','Рух коштів','Час і сліди','Висновок','Реконструкція','Листівка'];
const titles=['','Обкладинка справи','Кабінет 3B • Лінда Брукс','Реєстр речових доказів','Manchester Chronicle','Bristol Evening Post','Емілі Картер','Ребекка Г’юз','Софі Мітчелл','Ханна Волш','Тека V','Картка і дзвінок з Йорка','Телефонна лінія Беннета','Перші свідчення','Останній сеанс','Службовий лист • 20A','Свідок RT-402 і лінії T1–T4','Друге опитування та витяги','Відеозвірка й каса допомоги','Особиста пошта','Cumbria Gazette','Кам’яні сходи • CU-321','Журнал мосту','Непрочитане','Мостова камера 02','Копія на пристрої NP','Mills Lettings','Три розмови','Перевірка у Лідсі','Виписка Northline','Три надходження','Перевірка алібі','Хвилини тиші','Паркінг та камери','Лист майстра','Емаль • порівняльний лист','Результати експертиз','Висновок • частина 1','Висновок • частина 2','Останні свідчення','П’ятнадцять днів','Що сталося насправді','Остання справа Беннета','Через три місяці','Від Емілі'];
titles.ps='Внутрішня перевірка PS-13-41';
const ids=['','01','02 03','04 05 06 07','08','19','09 18','09 24','09 21','09 26','10','10 11','12 17','13 16 48','31','20A','20 22 32','23 33 35','27 28 29','30 34','36','37 38 39 40','40 41','44','25 41 45','45','49 51','49 51','52 46 47 58','42','42 43 47 53','50 54 55 56 57 59','14 15','60 61 62 63 64','59 65','04 64 65','66 67 68 69 70','71','71','72 73','74','75','75','75','76'];ids.ps='31';
let S={stage:0,open:false,ps:false,seen:[],pins:[],notes:'',fields:{},msg:[],tries:[],parts:[7,1,10,6,3,11,4,8,2,0,9,5],sound:true,flags:{},correct:[]},storage=true;
try{Object.assign(S,JSON.parse(localStorage.getItem(key)||'{}'))}catch{storage=false}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{storage=false}}
save();
let view=S.open?'home':'login',stage=S.stage,activeGap=Math.max(0,Array.from({length:11},(_,i)=>i).findIndex(i=>!S.msg[i])),strip=null,scope='all',query='',filter='',toastTimer,audio;
const nav=[['home','file','Справа'],['archive','archive','Матеріали'],['calls','phone','Дзвінки'],['terminal','term','Термінал'],['notes','note','Блокнот'],['help','help','Довідка']];
function sound(err=false){if(!S.sound)return;try{audio??=new AudioContext();audio.resume();const o=audio.createOscillator(),v=audio.createGain();o.type='square';o.frequency.value=err?160:730;v.gain.value=.022;v.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.09);o.connect(v).connect(audio.destination);o.start();o.stop(audio.currentTime+.1)}catch{}}
function notice(t){$('#notice').textContent=t;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#notice').textContent='',2900)}
function clock(){let e=$('#clock');if(e)e.textContent=new Date().toLocaleTimeString('uk-UA',{hour:'2-digit',minute:'2-digit'})}
setInterval(clock,10000)
function bar(t,ic='pc',dialog=false){return '<div class="bar">'+ico(ic)+'<span>'+t+'</span>'+b(dialog?'close':'help',dialog?'×':'?','','aria-label="'+(dialog?'Закрити':'Довідка')+'"')+'</div>'}
function modal(title,content,cl='',ic='file'){pop.className=cl;pop.innerHTML=bar(title,ic,true)+content;if(!pop.open)pop.showModal();pop.scrollTop=0}
function statusLine(){return '<div class="status"><span><i class="lamp"></i>MCR-01 &nbsp;•&nbsp; '+(storage?'Локальний вузол':'Без збереження')+'</span><span>MERIDIAN 4.7.2</span></div>'}
function login(){return '<nav class="desk">'+[['case','file','Справа 24-117'],['brief','id','Доручення'],['notes','note','Блокнот'],['help','help','Довідка']].map(x=>a(...x)).join('')+'</nav><section class="win login">'+bar('MERIDIAN  —  Службовий вхід','keys')+
'<div class="hero"><div class="brand">'+globe+'<b>MERIDIAN</b></div><div class="sub">Manchester Police Archive</div><div class="build">MCR &nbsp; // &nbsp; ANCOATS</div></div>'+
'<form class="auth" id="auth"><div class="authinfo">'+ico('id')+'<div><h1>Вхід до системи</h1><p>Введіть код із посвідчення детективки.</p></div></div><label>Номер справи<input readonly value="24-117"></label><label>Код доступу<input type="text" inputmode="numeric" name="pin" id="pin" spellcheck="false" autocomplete="off" placeholder="MCR • _ _ _" maxlength="24" required></label><div class="error" role="alert"></div><hr><div class="actions">'+b('help','Довідка')+'<button class="primary">Увійти →</button></div></form>'+statusLine()+'</section>'}
function footer(){$('footer').innerHTML=a('menu','pc','Меню')+a(S.open?'home':'case',S.open?'file':'keys',S.open?'24-117':'MERIDIAN','down')+'<button class="clock" data-act="sound" aria-label="Звук" aria-pressed="'+S.sound+'">'+(S.sound?ico('sound'):'×  ♪')+'<span id="clock"></span></button>';clock()}
function help(){modal('Довідка MERIDIAN','<div class="pad"><h3>Як працювати зі справою</h3><p>Код входу — три цифри після MCR на посвідченні з комплекту Extras. Збережіть початковий нуль.</p><p>Відкрийте пакет 01. Почніть із листа у смужках 20A. Вводьте результати у вкладці «Справа». Наступний конверт відкривайте після підтвердження на екрані.</p><p>У «Матеріалах» є копії відкритих аркушів. Шукайте за прізвищем, словом або номером доказу. «Термінал» відкриває додаткову справу PS.</p><p>Підказки мають два рівні. Помилки не блокують справу. Прогрес і нотатки зберігаються в цьому браузері. Якщо відкрили сайт через QR-код, залишайтеся в тому самому браузері без приватного режиму. Повертайтеся за тим самим посиланням.</p><hr><div class="small">Ігровий архів • Усі події та особи вигадані. Справа містить тему домашнього насильства.</div></div>','','help')}
function notes(){modal('Блокнот детективки','<div class="pad"><textarea rows="11" id="notes" placeholder="Час, імена, номери доказів…">'+esc(S.notes)+'</textarea><div class="flex"><span class="small grow">'+(storage?'Автозбереження на пристрої':'Збережіть окрему копію')+'</span>'+b('download','Завантажити .txt')+'</div></div>','','note')}
function menu(){pop.className='menu';pop.innerHTML=(S.open?nav:[['case','keys','Увійти'],['brief','id','Доручення'],['notes','note','Блокнот'],['help','help','Довідка']]).map(x=>a(...x)).join('')+(S.open?a('logout','keys','Вийти'):'')+b('reset','Почати спочатку');pop.showModal()}
function fail(t){sound(true);const el=$('.error');if(el){el.textContent=t;el.scrollIntoView({block:'nearest'})}else notice(t)}
const norm=t=>String(t||'').trim().toUpperCase().replace(/[^A-ZА-ЯІЇЄҐ0-9]/g,'');
const num=n=>String(n).padStart(2,'0');
function goto(v,idx=S.stage){pop.close();view=v;stage=idx;filter='';render();window.scrollTo(0,0)}
function render(){footer();if(!S.open){root.innerHTML=login();return}
let active=nav.find(x=>x[0]===view)||nav[0];
root.innerHTML='<section class="win work">'+bar('MERIDIAN   /   24-117   —   '+active[2],active[1])+
'<div class="nav">'+nav.map(x=>a(...x,view===x[0]?'active':'')).join('')+'</div><div class="layout"><aside><div class="treehead">MCR  /  24-117</div>'+tree()+'</aside><section class="main">'+(!storage?'<p class="error">Збереження вимкнено браузером. Не закривайте сторінку.</p>':'')+({home:home,terminal:terminal,archive:archive,calls:calls}[view]||home)()+'</section></div>'+statusLine()+'</section>';
if(view==='archive')results();if(view==='calls')phoneRows();if(view==='home'&&stage===2&&S.stage===2)gap(activeGap);
}
function tree(){return pk.map((p,i)=>b('stage:'+i,ico(i>S.stage?'keys':'file')+p+'<span>'+(i<S.stage?'✓':i===S.stage?'◀':'')+'</span>',stage===i&&view==='home'?'active':'',i>S.stage?'disabled':'')).join('')+'<hr>'+b('pins','★ Обране ('+S.pins.length+')')}
function unlocked(){return [...Array(ranges[S.stage][1]).keys()].map(n=>n+1).filter(n=>n!==15||S.stage>0).concat(S.ps?['ps']:[])}
function ref(n){return b('doc:'+n,ico('file')+(n==='ps'?'PS':num(n))+' · '+titles[n],'ref')}
function docs(i){let [start,end]=ranges[i];return '<div class="refs">'+unlocked().filter(n=>n>=start&&n<=end).map(ref).join('')+'</div>'}
function home(){
const done=stage<S.stage,content=done?'<p class="ok">✓ Перевірку завершено. '+summaries[stage]+'</p>'+b('home','До поточного пакета →'):tasks[stage]();
return '<div class="flex"><span class="badge">ПАКЕТ '+pk[stage]+'</span><span class="small grow">'+(stage===9?'Аркуш ':'Аркуші ')+[...new Set(ranges[stage])].join('–')+'</span>'+b('stageMenu','Пакети ▾','mobile')+'</div><h2>'+names[stage]+'</h2>'+
(stage===0?'<div class="casepic">'+image('cab','Кабінет Беннета')+'<div><b>Томас Беннет</b><br>Анкоутс, кабінет 3B<br>18.11.2024 • 07:42</div></div>':'')+
'<div class="brief">'+instructions[stage]+'</div>'+(stage===0?'<details class="startdocs"><summary>Матеріали пакета 01 · скани</summary>'+docs(0)+'</details>':docs(stage))+content+(stage<8&&!done?'<div class="error" role="alert"></div>':'')
}
function advance(){S.stage++;save();goto('home');modal('Доступ надано','<div class="pad"><h2>Відкрийте пакет '+pk[stage]+'</h2><p>'+summaries[stage-1]+'</p>'+b('close','Продовжити →','primary')+'</div>')}
const instructions=[
'Пані детективко, відкрийте пакет 01. У кабінеті знайшли чотири розшукові справи та п’яту теку без номера. Розкрийте конверт 20A. Відновіть лист Беннета й витребуйте згадану в ньому заяву.',
'Прочитайте матеріали 01A. Звірте підпис на заяві, контакти чотирьох телефонів і документи з Йорка.',
'Визначте, ким була Люсі Морган. Потім відновіть її останнє повідомлення й знайдіть автомобіль зі знімка V.',
'Звірте показання Шерон із листуванням. Звідки автор повідомлення міг знати про свідка?',
'Артур надав три порожні помешкання. Встановіть, кому Беннет назвав кожну адресу. Кожне місто можна використати лише раз.',
'Перевірте, кому належить рахунок NP • 401. Зіставте квитанції з вибіркою великих переказів на аркуші 30.',
'Перевірте алібі за незалежними записами. Встановіть час удару й зіставте емалеву вставку зі зразками.',
'Ознайомтеся з експертизами. Запишіть свої висновки та номери доказів на аркушах 37–38. Потім звірте версію з архівом.',
'Відкрийте 06. Спершу прочитайте останні свідчення, потім листування і реконструкцію подій. Залиште 07 запечатаним до останньої записки.',
'Відкрийте останній конверт. Цю листівку передали особисто вам.'];
const summaries=['Заяву й пов’язані записи знайдено. Звірте особи та номери телефонів.','Підпис, телефон і родинний зв’язок підтверджено. Доступні нові свідчення.','Знайдено потрібний кадр мостової камери й відновлено повідомлення Люсі.','Показання збігаються з деталлю, якої не оприлюднювали.','Три адреси зіставлено. Надійшла відповідь щодо будинку №17.','Квитанції звірено. Тепер перевірте час удару й алібі.','Зразок і часовий проміжок підтверджено. Лабораторія надіслала висновки.','Висновок прийнято. Доступ до останніх свідчень відкрито.','Справу 24-117 закрито.'];
function field(id,label,ph='',mode='text'){return '<label>'+label+'<input autocomplete="off" spellcheck="false" data-field="'+id+'" inputmode="'+mode+'" placeholder="'+ph+'" value="'+esc(S.fields[id])+'"></label>'}
function sel(id,label,opts){return '<label>'+label+'<select data-field="'+id+'"><option value="">Оберіть…</option>'+opts.map((t,i)=>'<option value="'+i+'" '+(String(i)===S.fields[id]?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'}
const hint=i=>b('hint:'+i,'? Підказка');
function action(i,label='Перевірити'){return '<div class="actions">'+hint(i)+b('check',label+' →','primary')+'</div>'}
function panel(t,c){return '<fieldset><legend>'+t+'</legend>'+c+'</fieldset>'}
function scan(n,alt){return '<button class="scan" data-act="zoom:'+n+'" aria-label="Збільшити знімок">'+image(n,alt)+'</button>'}
function shreds(){
return '<p>Торкніться двох смужок, щоб поміняти їх місцями. Для точного читання прокручуйте поле вбік.</p><div class="stripScroll"><div class="strips">'+S.parts.map((x,i)=>'<button data-act="strip:'+i+'" class="'+(strip===i?'selected':'')+'">'+image('s'+x,'Смужка '+(i+1))+'</button>').join('')+'</div></div>'}
const tasks=[
()=>panel('Запит до дорожнього архіву','<details><summary>Немає смужок під рукою? Зібрати на екрані</summary><div id="strips">'+shreds()+'</div></details><div class="two">'+field('rt','Індекс заяви','AA-000')+field('date','Дата заяви','ДД.ММ.РРРР')+'</div><p class="small">Занотуйте обидві прикмети з анкети Т3 для звірки.</p>'+action(0,'Витребувати заяву'))+
a('terminal','term',S.ps?'PS-13-41 • відкрито':'Додатковий запит PS-13-41'),
()=>panel('Звірка записів',field('who','Прізвище підписантки заяви RT-402')+field('num','Три спільні цифри номера з T1–T4','000','numeric')+field('owner','Прізвище власниці номера')+sel('kin','Ким Олівія доводиться Емілі?',['Матір’ю','Колегою','Сестрою','Донькою'])+action(2)),
()=>panel('01  /  Камера на мосту',scan('scene','Сходи на набережній')+'<p>На фото о 17:17 видно сріблястий універсал із закінченням номера …73 KX. З мосту їхати щонайменше шість хвилин. Іншого в’їзду або виїзду немає. Авто в’їхало після 16:45.</p><p class="small">Торкніться рядка, щоб викреслити його або повернути.</p>'+table(['Номер','Час','Колір','Кузов','Напрям'],data.rows.map(r=>[...r.slice(0,4),r[4]?'до сходів':'від сходів']),'road')+field('car','Номер автомобіля','AA-00 AA')+hint(3))+
panel('02  /  Непрочитане','<p>Впишіть літери у пропуски або торкніться пропуску й виберіть фрагмент. Крапка «·» позначає пробіл. Чотири фрагменти зайві.</p><div class="message">'+message()+'</div><div class="tiles">'+tiles.map((x,i)=>b('tile:'+i,'<small>'+num(i+1)+'</small>'+x)).join('')+'</div><div class="flex">'+b('clearGap','Стерти фрагмент')+hint(4)+'</div>')+field('lucy','Попереднє прізвище Люсі')+b('check','Запросити кадр і листування →','primary'),
()=>panel('Зіставлення джерел',sel('river','Де була Шерон відносно місця падіння?',['На верхньому майданчику','На протилежному березі','На мосту'])+sel('secret','Яка деталь незалежно пов’язує автора з подією?',['Він знав про свідка до публікації','Він був співведучим вечора','Він знав дату народження Люсі'])+field('driver','Прізвище водія з кадру о 17:09')+action(5)),
()=>panel('14 листопада  /  вихідні дзвінки','<p>Звірте журнал дзвінків із записами Артура на аркуші 27.</p>'+['15:21 • Натан','15:24 • Елеанор','15:26 • Клер'].map((l,i)=>sel('house'+i,l,['8 Ashfield Lane · Честер','17 Willow Crescent · Лідс','42 Mill Road · Шеффілд'])).join('')+action(6)),
()=>panel('Northline  /  NP • 401','<details><summary>Виписка за три періоди · 40 операцій</summary>'+table(['Дата','Код','Сума £','Рах.'],data.bank,'bank')+'</details>'+table(['№','Дата','Сума £','Рах.','Код'],data.bank.filter(r=>Math.abs(+r[2])>=2500).map(([d,c,a,n],i)=>[num(i+1),d,a.split('.')[0],n,c]))+field('np','Прізвище одержувача')+'<p>Вкажіть номери операцій у порядку квитанцій. Звірте рахунок, код і напрям платежу.</p>'+['Маргарет Картер • £6 000','Пітер Волш • £2 500','Деніел Г’юз • £4 000'].map((v,i)=>field('pay'+i,v,'№','numeric')).join('')+action(7)),
()=>panel('01  /  Межі розмови','<p>Знайдіть дзвінок дружини Купера на аркуші 32. Визначте межі розмови з точністю до секунди.</p><div class="two">'+field('from','Початок','ГГ:ХХ:СС','numeric')+field('to','Кінець','ГГ:ХХ:СС','numeric')+'</div>'+field('time','Імовірний час удару за годинником D','ГГ:ХХ','numeric')+hint(8))+
panel('02  /  Порівняння емалі','<div class="jewels">'+['А • Лідс','Б • Допит'].map((t,i)=>'<div id="j'+i+'">'+scan('j'+i,t)+b('rotate:'+i,'↻ '+t)+'</div>').join('')+'</div><p>Торкніться знімка для збільшення. Виберіть зразок за формою зламу й двома рисками.</p><div class="samples">'+['21','07','35','14','29'].map((t,i)=>b('sample:'+t,image('p'+i,'')+t,S.fields.sample===t?'selected':'')).join('')+'</div>'+sel('place','Де була вставка на зображенні А до обертання?',['Угорі','Унизу ліворуч','Праворуч','Унизу праворуч'])+action(9,'Передати до лабораторії')),
()=>report(),()=>'<p>'+b('check','Прочитала записку Олівії →','primary')+'</p>'+b('review','Звірити 17 висновків'),()=>'<div class="ok">✓ Справу 24-117 закрито</div>'+b('review','Звірити 17 висновків')+' '+b('notes','Блокнот')];
const tiles=['НЕ·З','ПОГ','РА','ІЛІ','З·ВІ','ЕНЕ','ЯК·В','ЧУ·Д','ОРИ','ВИЙ','НА','ЗНА','ЛА·С','ПЕР','ШЛИ'];
const correctMsg=[4,1,7,6,12,5,8,11,10,2,9].map(n=>tiles[n-1]);
function message(){let i=0;return ['ЕМ#, Я #НАЮ, #ІН М# #ЙШОВ.','#КНА БА#Е#.','#ДУ #ОВ#ТИ.'].map(l=>'<div>'+l.split(' ').map(word=>'<span class="piece">'+word.replace(/#/g,()=>{let idx=i++,pat=correctMsg[idx].replace(/[^·]/g,'_');return '<input class="gap '+(idx===activeGap?'chosen':'')+'" id="gap'+idx+'" data-gap="'+idx+'" maxlength="'+pat.length+'" autocomplete="off" spellcheck="false" aria-label="Пропуск '+i+'" style="width:'+(pat.length+0.55)+'ch" value="'+esc(S.msg[idx])+'" placeholder="'+pat+'">'} )+'</span>').join(' ')+'</div>').join('')}
function gap(i){activeGap=i;document.querySelectorAll('.gap').forEach((el,k)=>el.classList.toggle('chosen',k===i));document.querySelectorAll('.tiles button').forEach((el,k)=>el.classList.toggle('used',S.msg.some(s=>norm(s)===norm(tiles[k]))))}
function put(v){if(v&&v.length!==correctMsg[activeGap].length){notice('Довжина фрагмента не збігається з пропуском.');return}S.msg[activeGap]=v;$('#gap'+activeGap).value=v;let i=correctMsg.findIndex((t,k)=>k>activeGap&&!S.msg[k]);if(i<0)i=correctMsg.findIndex((t,k)=>!S.msg[k]);gap(v&&i>=0?i:activeGap);save()}
function table(cols,rows,id=''){return '<div class="gridScroll"><table id="'+id+'"><thead><tr>'+cols.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,j)=>'<tr '+(id==='road'?'tabindex="0" role="button" aria-pressed="'+!!S.flags[j]+'" data-act="row:'+j+'" class="'+(S.flags[j]?'strike':'')+'"':'')+'>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function check(){
const F=S.fields,N=k=>norm(F[k]),digits=k=>N(k).replace(/\D/g,'');
let why='';
switch(stage){
case 0:if(N('rt').replace('Т','T')!=='RT402'||!['080524','08052024','852024','20240508','8052024','80524','8ТРАВНЯ2024'].includes(N('date')))why='Запису з такою датою й індексом немає. Перевірте, яку саме заяву просив Томас.';break;
case 1:if(!/ПАЛМЕР|ПАЛЬМЕР|PALMER/.test(N('who'))||digits('num')!=='182'||!/ШОУ|SHAW/.test(N('owner'))||F.kin!=='2')why='Записи не узгоджуються. Перевірте підпис у заяві, адресну книжку та витяг з Йорка.';break;
case 2:if(N('car').replaceAll('Х','X').replaceAll('Т','T').replaceAll('М','M').replaceAll('К','K')!=='TM73KX')why='Номер не збігається. Звірте час, напрямок і всі проїзди одного авто.';
else if(correctMsg.some((s,i)=>norm(S.msg[i])!==norm(s)))why='Повідомлення відновлено не повністю. Звірте літери та межі слів.';
else if(!/ГЮЗ|HUGHES|ГЬЮЗ|ХЬЮЗ/.test(N('lucy')))why='Звірте прізвище з кадровим додатком пансіонату.';break;
case 3:if(F.river!=='1'||F.secret!=='0'||!/ГЮЗ|HUGHES|ГЬЮЗ|ХЬЮЗ/.test(N('driver')))why='Перевірте, що бачив автор повідомлення й що на той час було відомо пресі.';break;
case 4:if([0,1,2].map(i=>F['house'+i]).join('')!=='120')why='Розподіл суперечить нотаткам Артура. Звірте черговість розмов.';break;
case 5:if(!/ПРАЙС|PRICE/.test(N('np'))||[8,5,2].some((v,i)=>+digits('pay'+i)!==v))why='Немає повного збігу. Звірте одержувача й усі три квитанції з аркушем 30.';break;
case 6:if(digits('from')!=='193608'||digits('to')!=='194002'||!['1938','193800'].includes(digits('time')))why='Перевірте номер ICE, тривалість розмови та вечірній час на годиннику.';
else if(F.sample!=='14'||F.place!=='1')why='Порівняйте форму краю, нахил рисок і початкове положення на А.';break;
case 7:return submitReport();
case 8:return modal('Останній конверт','<div class="pad"><p>Ви вже прочитали аркуші 39–43?</p>'+b('finish','Так, відкрити 07','primary')+' '+b('close','Ще читаю')+'</div>');
}
if(why)fail(why);else{activeGap=0;advance()}
}
const alternatives=[
['Готував заяви від імені родичів','Повертав зниклих до сімей'],
['Олівія складала маршрути переїздів','Джеймс фінансував нові документи'],
['Усі четверо почали життя в інших містах і досі живі','Загинула Софі, решта підтвердили безпеку'],
['Клієнтка у спадковій справі матері','Свідок із Камбрії, яка просила захисту'],
['Софі Мітчелл за датою народження','Емілі Картер за фото собаки'],
['Свідок бачила випадкове падіння без сторонніх','Натан штовхнув її після сварки щодо грошей'],
['Вистежив її через старий акаунт Емілі','Знайшов фото у газеті до візиту'],
['Лише збіг номера авто та дати народження','Публікація фонду й виписка без камер'],
['Артур отримував орендну плату від трьох осіб','Клер продала два договори оренди'],
['Повідомив одну адресу трьом людям у різні дні','Залишив копії паспортів у трьох будинках'],
['Честер, 8 Ashfield Lane, Клер','Шеффілд, 42 Mill Road, Елеанор'],
['19:06–19:20, приблизно 19:10','19:43–19:51, приблизно 19:48'],
['Натан Прайс. Його телефон був у машині брата.','Деніел Г’юз. Вів вечір дистанційно.'],
['Приховати оплату щоп’ятниці за стеження','Повернути кошти з каси допомоги'],
['Корпусом наручного годинника D','Світлою чашкою B'],
['Службову лінію Т3, за даними оператора','Касу допомоги за випискою Northline'],
['Слід на чашці, запис паркінгу й посвідчення','Волокна, час на годиннику й квитанція']
];
const good=['Організовував добровільні переїзди задля безпеки.','Елеанор Шоу шукала житло й надавала підтримку.','Емілі, Софі й Ханна в безпеці. Ребекка загинула.','Сестра Емілі Олівія. Просила з’ясувати обставини загибелі подруги.','Ребекка Г’юз за даними пансіонату й давньою травмою.','Деніел. Шерон бачила різкий рух рук перед падінням.','Купив адресу в Натана за £4 000.','Камера мосту, куртка, повідомлення Люсі й згадка про свідка.','Натан. Серед оплат £4 000 від Г’юза і £2 500 від Волша.','Повідомив трьом людям різні порожні адреси й відстежив візит.','Лідс, 17 Willow Crescent, Натан.','19:36–19:40, найімовірніше о 19:38.','Маргарет Картер. Натан і Деніел на відео в інших містах.','Хотіла дізнатися адресу Емілі. Довідалась про щотижневий зв’язок сестер.','Металевою нагородою C.','Ноутбук TB-614, за серійним номером.','Злам і волокна, відбиток на нагороді, кров на рукаві.'];
const right=[2,0,1,1,0,2,1,0,2,0,1,2,0,1,1,0,2];
function report(){
if(!S.report)return panel('Протокол 71','<p>Спочатку дайте власні відповіді на всі 17 запитань. Після цього система покаже варіанти для звірки.</p>'+hint(10)+' '+b('startReport','Перейти до звірки','primary'))
return '<div class="flex"><b>Перевірка 17 висновків</b>'+hint(10)+'</div>'+data.report.map((r,j)=>{
let opts=[...alternatives[j]];opts.splice(right[j],0,good[j]);
return '<fieldset id="q'+j+'" class="'+(S.correct.includes(j)?'pass':S.checked?'retry':'')+'"><legend>'+num(j+1)+' / '+(S.correct.includes(j)?'Підтверджено':S.checked?'Перевірте ще раз':'Запит')+'</legend><b>'+esc(r.question)+'</b>'+opts.map((t,i)=>'<label class="opt"><input type="radio" name="r'+j+'" value="'+i+'" data-field="r'+j+'" '+(S.fields['r'+j]===String(i)?'checked':'')+'>'+t+'</label>').join('')+'</fieldset>'
}).join('')+field('sign','Підпис детективки','Ім’я або ініціали')+b('check','Підписати та перевірити','primary')
}
function submitReport(){let first;S.correct=[];right.forEach((v,j)=>{if(S.fields['r'+j]===String(v))S.correct.push(j);else first??=j})
S.checked=true;save()
if(first!==undefined){render();$('#q'+first).scrollIntoView({block:'center'});return notice('Підтверджено '+S.correct.length+' із 17. Звірте виділені запитання з доказами.')}
if(!S.fields.sign?.trim())return fail('Додайте підпис до висновку.')
advance()}
function review(){modal('Висновок • '+esc(S.fields.sign),'<div class="pad">'+data.report.map((r,j)=>'<b>'+num(j+1)+' '+esc(r.question)+'</b><p>'+esc(r.answer.replace('Lucy повідомила про зустріч','Люсі впізнала Дена'))+'</p>').join('')+'</div>')}
function terminal(){
let past=['BREEZE','CANDLE',...S.tries],locked=S.tries.length>=4;
return '<h2>Останній сеанс</h2><p>Знайдіть шестилітерну мітку вкладення PS-13-41. Рахуються літери, що стоять на тих самих позиціях. У PAPER і PAGES таких три. Мітка має відповідати всім записам журналу.</p><div class="crt"><div>MERIDIAN // LEGACY INDEX</div><div>PS-13-41 &nbsp; • &nbsp; 2013</div><hr>'+past.map((w,i)=>'<div>'+num(i+1)+' &gt; '+w.split('').join(' ')+' &nbsp; '+w.split('').filter((v,j)=>v==='BRIDGE'[j]).length+' / 6</div>').join('')+'<hr>'+(S.ps?'ACCESS OK &gt; 31':locked?'SESSION END':'СПРОБИ '+('■ '.repeat(4-S.tries.length)))+'<div class="words">'+(!S.ps&&!locked?'BANNER BREACH BOTTLE BRIGHT BRIDGE BORDER FRIDGE BRIDLE DRIVER'.split(' ').map(w=>b('word:'+w,w,'',past.includes(w)?'disabled':'')).join(''):'')+'</div>&gt; <span class="blink">▊</span></div><div class="flex">'+(S.ps?b('doc:ps','Відкрити PS • журнал 31','primary'):locked?b('again','Новий сеанс','primary'):hint(1))+b('home','До справи')+'</div>'}
function calls(){return '<h2>Лінія Беннета</h2><p>Northwire / 14–17 листопада 2024 • UTC+0</p><input type="search" id="filter" placeholder="Час, номер, ім’я або тип дзвінка" aria-label="Фільтр дзвінків"><div id="phones"></div>'+ref(12)}
function phoneRows(){
let by={'118':'Джеймс Вітмор','182':'Елеанор Шоу','216':'Олівія Фостер','451':'Натан Прайс','609':'Finding Home','733':'Клер Доусон','903':'Артур Міллс','674':'Кур’єрська служба'};
let rows=data.calls.map(([d,t,k,n,dur])=>[d+'.11',t,k,n+' · '+by[n],dur]).filter(r=>r.join(' ').toLowerCase().includes(filter.trim().toLowerCase()));
$('#phones').innerHTML='<p class="small">'+rows.length+' / 23 • IN вхідні, OUT вихідні, MISS пропущені</p>'+table(['Дата','Час','Тип','Контакт','Хв:с'],rows)}
function archive(){return '<div class="flex"><h2 class="grow">Матеріали справи</h2>'+b('pins',scope==='pins'?'Усі записи':'★ Обране')+'</div><input id="find" type="search" placeholder="Ім’я, ключове слово, номер доказу…" aria-label="Пошук у відкритих матеріалах" value="'+esc(query)+'"><div id="results"></div>'}
const persons=[
 ['Емілі Картер','BR-0618','Бристоль',6,[[1,17],[2,19],[6,34]]],
 ['Ребекка Г’юз','NE-1120','Ньюкасл',7,[[1,17],[2,20],[2,21],[3,24],[3,25]]],
 ['Софі Мітчелл','BM-0822','Бірмінгем',8,[[1,16],[1,17],[2,18]]],
 ['Ханна Волш','BT-0224','Брайтон',9,[[2,19],[5,28]]]
];
function profiles(){return '<details><summary>Картотека розшуку · 4 особи</summary><div class="people">'+persons.map(([name,number,city],i)=>b('person:'+i,image('f'+i,name)+'<b>'+name+'</b><small>'+number+'</small>')).join('')+'</div></details>'}
function person(k){let [name,number,city,main,records]=persons[k];
modal(number+' / '+name,'<div class="pad"><div class="flex">'+image('f'+k,name,'face')+'<div><b>'+city+'</b><br>'+number+' • T'+(k+1)+'</div></div><p>Пов’язані документи з відкритих пакетів</p><div class="refs">'+ref(main)+records.filter(r=>r[0]<=S.stage).map(r=>ref(r[1])).join('')+'</div></div>','','id')}
function results(){let rows=unlocked().filter(n=>(scope!=='pins'||S.pins.includes(String(n)))&&norm(titles[n]+' '+ids[n]+' '+num(n)+' '+data.pages[n]).includes(norm(query)));
$('#results').innerHTML='<p class="small">'+(scope==='pins'?'Обране':'Відкриті матеріали')+' • '+rows.length+'</p>'+rows.map(n=>b('doc:'+n,'<span class="mono">'+num(n)+'</span>'+ico('file')+'<span class="grow">'+titles[n]+'</span><span class="small">'+ids[n]+'</span>'+(S.pins.includes(String(n))?'★':''),'row')).join('')+(rows.length?'':'Записів немає. Перевірте запит або відкрийте наступний пакет.')}
function doc(n,text=false,zoom=false){
if(!unlocked().map(String).includes(n))return;
let other=unlocked().map(String),j=other.indexOf(n), pinned=S.pins.includes(n);
modal(num(n)+' / '+titles[n],'<div class="docbar">'+b('pin:'+n,pinned?'★':'☆','','aria-label="Обране"')+b((text?'doc:':'text:')+n,text?'Скан':'Текст')+(!text?b((zoom?'doc:':'large:')+n,zoom?'−':'+','','aria-label="Масштаб"'):'')+'<span class="grow"></span>'+b('doc:'+other[j-1],'←','',j===0?'disabled':'aria-label="Попередній"')+b('doc:'+other[j+1],'→','',j===other.length-1?'disabled':'aria-label="Наступний"')+'</div>'+(text?'<div class="transcript">'+esc(data.pages[n])+'</div>':'<div class="viewport '+(zoom?'zoom':'')+'">'+image(n,titles[n])+'</div>'),'full')
}
function showHint(i,level=1){let h=data.hints[i];modal('Підказка • '+h[0],'<div class="pad"><p>'+h[1]+'</p>'+(level===2?'<hr><p>'+h[2]+'</p>':b('hint2:'+i,'Ще одна підказка'))+'</div>','','help')}
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id!=='auth')return;
if(!/^(MCR)?017$/.test(norm($('#pin').value)))return fail('Код не розпізнано. Знайдіть три цифри біля MCR на посвідченні.')
S.open=true;save();sound();goto('home')})
document.addEventListener('input',e=>{let t=e.target,d=t.dataset;
if(t.id==='notes')S.notes=t.value;
else if(t.id==='find'){query=t.value;return results()}
else if(t.id==='filter'){filter=t.value;return phoneRows()}
else if(d.gap!=null){let k=+d.gap;let value=t.value.toUpperCase().replace(/ /g,'·');
let dot=correctMsg[k].indexOf('·');
if(e.inputType!=='deleteContentBackward'&&dot>=0&&value.length===correctMsg[k].length-1&&!value.includes('·'))value=value.slice(0,dot)+'·'+value.slice(dot);
S.msg[k]=t.value=value;gap(k)}
else if(d.field){S.fields[d.field]=t.value;if(t.type==='radio'){let i=+d.field.slice(1);S.correct=S.correct.filter(v=>v!==i);$('#q'+i).classList.remove('pass','retry')}}
else return;
save()})
document.addEventListener('focusin',e=>{if(e.target.dataset.gap!=null)gap(+e.target.dataset.gap)})
document.addEventListener('keydown',e=>{if(e.target.matches('tr[data-act]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click()}})
document.addEventListener('click',e=>{
if(e.target===pop){let r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pop.close();return}
let el=e.target.closest('[data-act]');if(!el)return;
let [ac,v]=el.dataset.act.split(':'),k=+v;
if(ac!=='sound')sound();
if(pop.className==='menu')pop.close();
switch(ac){
case 'person':person(k);break;
case 'case':$('#pin')?.focus();break;
case 'close':pop.close();break;
case 'brief':modal('Доручення • 18.11.2024','<div class="pad"><h3>Пані детективко,</h3><p>О 07:42 у колишній прядильні в Анкоутсі знайшли мертвим приватного детектива Томаса Беннета. Чотири прізвища з його тек є в реєстрі зниклих безвісти. Жінка з п’ятої теки сьогодні відповіла на дзвінок.</p><p>Що об’єднує цих жінок? Хто приходив до Томаса вчора ввечері й що сталося в кабінеті?</p><b>Старша інспекторка Еліс Мур</b></div>');break;
case 'help':help();break;
case 'menu':menu();break;
case 'notes':notes();break;
case 'download':{let link=document.createElement('a');let blob=new Blob([S.notes],{type:'text/plain;charset=utf-8'});link.href=URL.createObjectURL(blob);link.download='24-117.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000);break}
case 'logout':S.open=false;save();goto('login');break;
case 'reset':modal('Скинути справу?','<div class="pad"><p>Буде видалено весь прогрес і нотатки цієї справи на пристрої.</p>'+b('close','Скасувати')+' '+b('erase','Видалити прогрес')+'</div>');break;
case 'erase':try{localStorage.removeItem(key)}catch{}location.reload();break;
case 'sound':S.sound=!S.sound;save();sound();footer();notice(S.sound?'Звук увімкнено':'Звук вимкнено');break;
case 'stageMenu':modal('Пакети справи','<div class="packMenu">'+tree()+'</div>');break;
case 'stage':if(k<=S.stage)goto('home',k);break;
case 'home':case 'calls':case 'terminal':goto(ac);break;
case 'archive':case 'pins':scope=ac==='pins'&&!(view==='archive'&&scope==='pins')?'pins':'all';query='';goto('archive');break;
case 'doc':case 'large':case 'text':doc(v,ac==='text',ac==='large');break;
case 'pin':S.pins=S.pins.includes(v)?S.pins.filter(x=>x!==v):[...S.pins,v];save();el.textContent=S.pins.includes(v)?'★':'☆';if(view==='archive')results();$('aside').innerHTML='<div class="treehead">MCR / 24-117</div>'+tree();break;
case 'hint':case 'hint2':showHint(k,ac==='hint'?1:2);break;
case 'check':if(stage===S.stage)check();break;
case 'strip':{let l=$('.stripScroll').scrollLeft;if(strip===null)strip=k;else{[S.parts[strip],S.parts[k]]=[S.parts[k],S.parts[strip]];strip=null;save()}$('#strips').innerHTML=shreds();$('.stripScroll').scrollLeft=l;break}
case 'word':if(!S.ps&&S.tries.length<4){S.tries.push(v);S.ps=v==='BRIDGE';save();render();if(S.ps)doc('ps')}break;
case 'again':S.tries=[];save();render();break;
case 'row':S.flags[k]=!S.flags[k];save();el.classList.toggle('strike');el.setAttribute('aria-pressed',S.flags[k]);break;
case 'tile':put(tiles[k]);break;
case 'clearGap':put('');break;
case 'sample':S.fields.sample=v;save();document.querySelectorAll('.samples button').forEach(t=>t.classList.toggle('selected',t===el));break;
case 'rotate':{let img=$('#j'+k+' img');img.dataset.angle=(+img.dataset.angle||0)+32;img.style.transform='rotate('+img.dataset.angle+'deg)';break}
case 'zoom':modal('Перегляд знімка','<div class="docbar">'+b('magnify','Масштаб + / −')+(v==='j0'||v==='j1'?b('turn','↻ 32°'):'')+'</div><div class="viewport focuspic">'+image(v,'Знімок')+'</div>','full');break;
case 'magnify':$('.focuspic').classList.toggle('zoom');break;
case 'turn':{const pic=$('.focuspic img');pic.dataset.angle=(+pic.dataset.angle||0)+32;pic.style.transform='rotate('+pic.dataset.angle+'deg)';break}
case 'startReport':S.report=true;save();goto('home');break;
case 'review':review();break;
case 'finish':if(S.stage===8)advance();break;
}
})
render()
