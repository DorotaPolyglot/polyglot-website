'use strict';
const app=document.querySelector('#app'),modal=document.querySelector('#modal'),key='polyglot.B149.v1';
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const opts=()=>shuffle([0,1,2]),six=[0,1,2,3,4,5];
function challengeOrders(){
 return {meal:[opts(),shuffle(six),opts(),shuffle([0,1,2,3])],editions:shuffle([0,1,2,3]),repair:[opts(),opts()]}
}
function fresh(l,m){
 let order=shuffle(six);if(order.join('')==='012345')order.reverse();
 return {l,m,tableV6:true,studyV5:true,speakingV5:true,challenge:l?challengeOrders():null,page:'intro',done:[],visited:[],h:six.map(()=>0),cards:[],wordOrder:mixWords(),choice:null,order,assign:[-1,-1,-1,-1],chat:[],turn:0,fix:false,options:[opts(),opts(),opts()],guest:0,dishes:[],seen:[],studyWords:mixWords([0,1,2,3,4]),studyChoice:null,shelf:false,code:'',tries:0,jokes:[],last:-1,pl:false,feedback:'',positive:false}
}
let saved,canSave=true;
try{localStorage.setItem(key+'.test','1');localStorage.removeItem(key+'.test');saved=JSON.parse(localStorage.getItem(key));if(!Array.isArray(saved?.done))saved=null}catch{canSave=false}
let s=saved||fresh(0,0),home=true,level=s.l,mode=s.m,pl=s.pl,overlay='',drag=-1;
if(s.l&&!s.challenge){
 s.challenge=challengeOrders();s.feedback='';s.h=six.map(()=>0)
}
if(!s.tableV6){
 s.tableV6=true;s.dishes=[];s.h[3]=0;
 if(!s.done.includes(3))s.guest=0;
 if(s.page===3)s.feedback='';
}
const count=()=>s.done.length, done=i=>s.done.includes(i), available=i=>i<3||i===3&&done(0)&&done(2)||i===4&&[0,1,2,3].every(done)||i===5&&[0,1,2,3,4].every(done);
function save(){if(home)return;s.pl=pl;saved=s;try{localStorage.setItem(key,JSON.stringify(s))}catch{canSave=false}}
const icons={
note:'M5 3h15v18H5z M3 7h4M3 12h4M3 17h4M10 8h6M10 12h5',
map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6 2V5',
hint:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4',
lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3M12 14v3',
right:'M3 12h17M14 5l7 7-7 7',close:'M5 5l14 14M19 5L5 19',
check:'M4 13l5 5L20 6', up:'M6 14l6-6 6 6',down:'M6 10l6 6 6-6',
solo:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 8 0 0 1 16 0',
guided:'M2 4h15v11H9l-5 4v-4H2zM19 9h3v10h-2v3l-5-3h-5V17',
0:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
1:'M4 18c5-6-1-14 8-14s3 8 8 14zM10 21h4M12 2v2',
2:'M12 1v22M2.5 6.5l19 11M2.5 17.5l19-11M9 3l3 3 3-3M9 21l3-3 3 3M3 10l4-1-1-4M18 19l-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1',
3:'M12 2l-5 7h2l-4 5h3l-5 5h18l-5-5h3l-4-5h2zM12 19v3'};
const icon=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[i]}"/></svg>`;
const tr=(a,flag=pl)=>{let [en,pol]=a.split('|');return en+(flag&&pol?`<span class="pol" lang="pl">${pol}</span>`:'')};
const p=a=>`<p>${tr(a)}</p>`;
const b=(act,label,c='',attr='')=>`<button type="button" class="${c}" data-act="${act}" ${attr}>${label}</button>`;
const primary=(a,t)=>b(a,t+icon('right'),'primary');
const img=(a,alt='')=>`<img src="assets/${a}.webp" alt="${alt}" draggable="false">`;
const tag=t=>`<div class="tag">${t}</div>`;
const feedback=()=>s.feedback?`<div class="response ${s.positive?'ok':''}" role="status">${tr(s.feedback)}</div>`:'';
const noteText=()=>icon('note')+'Notebook';
const step=()=>Number.isInteger(s.page)&&!home;
function header(){
 return `<header><div>${b('home','POLYGLOT','logo','aria-label="Polyglot · Home"')}${home?'':`<span class="meta">${s.l?'B1–B2':'A2'} · ${s.m?'Guided':'Solo'} &nbsp; / &nbsp; ${count()} of 6</span>`}
 <nav>${!home&&s.page!=='map'?b('map',icon('map')+'Map'):''}${step()&&!done(s.page)?b('hint',icon('hint')+'Hint'):''}${b('note',noteText())}${b('pl','PL','pl','aria-label="Show Polish help" aria-pressed="'+pl+'"')}</nav></div></header>${canSave?'':'<div class="warn">Progress can only be kept in this tab. <span lang="pl">Zapis lokalny jest niedostępny.</span></div>'}`
}
const ornament=`<div class="ornament" aria-hidden="true"><i></i>${icon(2)}<i></i></div>`;
function start(){
 let pick=(a,i,label,sub)=>b(a+':'+i,`<strong>${label}</strong><small>${sub}</small>`,'pick',`aria-pressed="${(a==='level'?level:mode)===i}"`);
 return `<main class="cover"><div class="hero">${img('house','A snow-covered English cottage at dusk')}<div class="stamp">24 <i></i> DECEMBER &nbsp; · &nbsp; 5 PM</div></div><div class="setup"><div>${ornament}<h1>The Christmas<br>Eve <em>Disaster</em></h1><p class="subtitle">One hour. Five disasters. One chance to save Christmas.</p>
 ${saved?b('resume','Continue your game '+icon('right'),'resume')+tag(`${s.l?'B1–B2':'A2'} · ${s.m?'Guided':'Solo'} · ${count()} / 6`):''}
 ${tag(pl?'Wybierz poziom':'Choose your level')}<div class="pair">${pick('level',0,'A2','Essential English')}${pick('level',1,'B1–B2','Natural English')}</div>
 ${tag(pl?'Wybierz tryb':'Choose your mode')}<div class="pair">${pick('mode',0,icon('solo')+'Solo Mode',pl?'Samodzielna gra':'Play on your own')}${pick('mode',1,icon('guided')+'Guided Mode',pl?'Pytania do rozmowy':'With speaking prompts')}</div>
 ${primary('start',pl?'Rozpocznij przygodę':'Start the adventure')}${b('help',pl?'Jak grać?':'How to play','link')} </div></div></main>`
}
function story(){return `<main class="spread"><aside>${img('house','The house at five o’clock')}${tag('24 December · 5 pm')}</aside><article>${tag('Prologue')}<h1>One hour to go</h1>${opening[s.l].map(p).join('')}<details><summary>What are Christmas crackers?</summary>${img('cracker','A Christmas cracker')}${p(culture)}</details>${primary('map',"Let's do this!")}</article></main>`}
function mapView(){return `<main class="atlas"><div class="maphead">${tag('24 December &nbsp; / &nbsp; '+count()+' of 6 completed')}<h1>Explore the house</h1>${p("Choose a location. You can come back at any time.|Wybierz miejsce. Możesz tu wrócić w każdej chwili.")}</div>
 <div class="tiles">${names.map((name,i)=>{
 let status=done(i)?'Completed':available(i)?(s.visited.includes(i)?'In progress':'Available'):'Locked';
 return b('room:'+i,`<span class="picture">${img(scenes[i])}<span class="num">0${i+1}</span></span><span class="tiletext"><strong>${name}</strong><small>${status}</small></span>${icon(done(i)?'check':available(i)?'right':'lock')}`,'tile '+status.split(' ')[0])}).join('')}</div>
 <div class="row">${b('help','How to play','link')}${done(5)?primary('end','Christmas Survival Kit'):''}${b('reset','Restart game','link')}</div></main>`}
function card(i){return `<div class="clue">${icon(i)}<strong>${digits[i]}</strong><small>${symbols[i]}</small></div>`}
const collected=()=>`<div class="collection">${symbols.map((a,i)=>done(i)?card(i):'<div class="empty">?</div>').join('')}</div>`;
const hasSlip=()=>s.l&&s.seen.includes(1);
const studyReady=()=>[0,1,2,3,4].every(k=>s.seen.includes(k));
if(!done(4)&&!studyReady()){s.shelf=false;if(s.page===4&&!s.studyV5){s.studyChoice=null;s.feedback='';s.h[4]=0}}
s.studyV5=true;
if(!s.speakingV5&&!s.l&&s.scenario>=4){s.scenario=4;s.twisted=false}
s.speakingV5=true;
function notebook(){return `<p>${count()} / 6 completed</p>${collected()}${[0,1,2,4].filter(done).map(i=>tag(['Alex · Kitchen','Alex · Living room','Jamie','','The folded note'][i])+p(evidence[s.l][i])+(i===1&&hasSlip()?tag('Alex · Order form')+p(orderSlip):'')).join('')||p("Your clues will appear here.|Tu pojawią się Twoje wskazówki.")}`}
function popup(type){
 overlay=type;let title,body,i=s.page;
 if(type==='note'){title='Evidence notebook';body=notebook()}
 if(type==='help'){title='How to play';body=p(instructions)+p("In the kitchen, match each number in the photo to a word below it. In the study, match all five objects before you open the bookshelf. Use Hint for up to three clues, and PL for Polish help. There's no time limit. In Guided Mode, pause to discuss the questions.|W kuchni połącz każdy numer na zdjęciu z nazwą poniżej. W gabinecie dopasuj wszystkie pięć nazw, żeby przejść do książek. Hint daje do trzech podpowiedzi, a PL włącza polską pomoc. Nie ma limitu czasu. W trybie Guided zatrzymaj się na rozmowę przy pytaniach.")+b('read','Read the prologue','link')}
 if(type==='blocked'){title='Still locked';body=p(["Complete the kitchen and messages first.|Najpierw ukończ kuchnię i wiadomości.","Complete the first four locations.|Ukończ pierwsze cztery etapy.","Find the folded note in the study.|Znajdź złożoną notatkę w gabinecie."][blocked-3])}
 if(type==='read'){title='Christmas Eve';body=opening[home?level:s.l].map(p).join('')+p(culture)}
 if(type==='reset'){title='Start again?';body=p('Starting a new game will replace your saved progress.|Rozpoczęcie gry od nowa zastąpi dotychczasowy zapis.')+b('new',pl?'Zacznij od nowa':'Replace saved game','primary')+b('close',pl?'Anuluj':'Cancel','link')}
 if(type==='hint'){title='Hints';let h=s.l?(i===3?mealHints[s.guest]:(extraHints[i]||hints[i])):[...hints[i]];
 if(i===3&&!s.l)h=simpleTableHints[s.guest];
 if(i===4&&!s.shelf){
 if(studyReady())h=["You’ve matched everything. Select View books.|Wszystkie pary są gotowe. Wybierz „View books”.","Check Alex’s notes in your notebook.|Sprawdź notatki Alexa w notatniku.","Compare the clues with the books.|Porównaj wskazówki z książkami."];
 else{
 const k=s.studyChoice?.k??s.studyWords.find(v=>!s.seen.includes(v));
 h=["Look at the objects you haven’t matched. What is each one used for?|Spójrz na pozostałe przedmioty. Do czego służy każdy z nich?",studyDescriptions[k],(k+1)+' · '+spots[1][k][0].replace('|',' = ')]
 }
}
 if(i===0&&s.cards.length<6){
 const n=target();
 h=['Look at the shape and material. Pick a number and a word in either order.|Przyjrzyj się kształtowi i materiałowi. Kliknij numer i słowo w dowolnej kolejności.',spots[0][n][0].replace('|',' = '),descriptions[n]]
 }
if(!s.l){if(i===1)h[1]='To wear = nosić na sobie · Drink from = pić z czegoś';if(i===2)h[1]="I'd love you to come = Bardzo chcę, żebyś przyszedł";if(i===5)h[1]='Directly after = bezpośrednio po'}
 body=h.slice(0,s.h[i]).map((v,k)=>tag('Hint '+(k+1)+' / 3')+p(v)).join('')+(s.h[i]<3?primary('more',s.h[i]===2?'Show final hint':'Next hint'):'')}
 modal.innerHTML=`<div class="row">${b('pl','PL','pl','aria-pressed="'+pl+'"')}${b('close',icon('close'),'close','aria-label="Close"')}</div><h2 id="modalHeading">${title}</h2>${body}`;if(!modal.open)modal.showModal()
}
let blocked;
// Never place an item in the slot corresponding to its picture number.
function mixWords(ids=six){
 const words=shuffle(ids);
 for(const i of ids)if(words[i]===i){
  const j=(i+1+Math.floor(Math.random()*(ids.length-1)))%ids.length;
  [words[i],words[j]]=[words[j],words[i]]
 }
 return words
}
if(!s.wordOrder){
 s.wordOrder=mixWords();s.choice=null;delete s.targets;
 if(s.page===0&&s.cards.length<6){s.feedback='';s.h[0]=0}
}
function target(){return s.choice?.k??s.wordOrder.find(n=>!s.cards.includes(n))}
const descriptions=[
 'The flat wooden surface covered in flour|Płaska drewniana powierzchnia oprószona mąką',
 'The large round dish on the left|Duże okrągłe naczynie po lewej',
 'The long wooden tool with two handles|Długie drewniane narzędzie z dwoma uchwytami',
 'The small metal stars|Małe metalowe gwiazdki',
 'The flat metal pan with a raised edge|Płaskie metalowe naczynie z podwyższonym brzegiem',
 'The wire grid on the right|Metalowa kratka po prawej'
];
const spots=[
[['Worktop|Blat',32,68],['Bowl|Miska',14,52],['Rolling pin|Wałek',50,85],['Cutters|Foremki',65,68],['Baking tray|Blacha',55,47],['Cooling rack|Kratka do studzenia',89,68]],
[['Clock|Zegar',18,16],['Desk|Biurko',14,72],['Armchair|Fotel',76,66],['Bookshelf|Regał',53,36],['Cupboard|Szafka',94,35]]];
function hunt(){
 const selected=(type,k)=>s.choice?.type===type&&s.choice.k===k;
 const state=(type,k)=>s.cards.includes(k)?'disabled':'aria-pressed="'+selected(type,k)+'"';
 const pins=spots[0].map(([,x,y],k)=>b('find:'+k,k+1,'pin huntpin '+(s.cards.includes(k)?'got':''),'style="left:'+x+'%;top:'+y+'%" aria-label="Point '+(k+1)+'" '+state('find',k))).join('');
 const words=s.wordOrder.map(k=>b('word:'+k,(s.cards.includes(k)?'<span class="paired">'+(k+1)+'</span>':'')+tr(spots[0][k][0]),'wordtag',state('word',k))).join('');
 const list=six.map(n=>b('find:'+n,(n+1)+'. '+tr(descriptions[n]),'option',state('find',n))).join('');
 const cue=s.choice?(s.choice.type==='word'?'Now select a number in the photo.|Teraz wybierz numer na zdjęciu.':'Now select a word below the photo.|Teraz wybierz słowo pod zdjęciem.'):'Match each number to a word.|Połącz każdy numer z nazwą.';
 return '<div class="hunt"><div class="target" aria-live="polite">'+tag('Recipe cards · '+s.cards.length+' / 6')+'<div class="matchcue">'+tr(cue)+'</div></div><div class="scene">'+img('kitchen','Kitchen worktop and baking tools')+pins+'</div><div class="wordbank">'+words+'</div>'+feedback()+'<details '+(s.textMode?'open':'')+' class="textmode"><summary>'+tr("Show descriptions of the numbered objects|Pokaż opisy ponumerowanych przedmiotów")+'</summary>'+list+'</details></div>'
}
// Older saves can contain previously searched places, including the bookshelf.
if(!s.studyWords){
 s.studyWords=mixWords([0,1,2,3,4]);s.studyChoice=null;
 if(s.page===4)s.feedback='';
 if(s.shelf&&!s.seen.includes(3))s.seen.push(3)
}
const studyDescriptions=[
 'A round object that tells the time|Okrągły przedmiot pokazujący godzinę',
 'A wooden surface for writing, with drawers|Drewniany mebel do pisania z szufladami',
 'A soft seat with arms|Miękkie siedzisko z podłokietnikami',
 'A place with rows of books|Miejsce z rzędami książek',
 'A tall piece of furniture with two closed doors|Wysoki mebel z dwojgiem zamkniętych drzwi'
];
function studySearch(){
 const selected=(type,k)=>s.studyChoice?.type===type&&s.studyChoice.k===k;
 const state=(type,k)=>s.seen.includes(k)?'disabled':'aria-pressed="'+selected(type,k)+'"';
 const pins=spots[1].map(([,x,y],k)=>b('search:'+k,k+1,'pin huntpin '+(s.seen.includes(k)?'got':''),'style="left:'+x+'%;top:'+y+'%" aria-label="Point '+(k+1)+'" '+state('search',k))).join('');
 const words=s.studyWords.map(k=>b('place:'+k,(s.seen.includes(k)?'<span class="paired">'+(k+1)+'</span>':'')+tr(spots[1][k][0]),'wordtag',state('place',k))).join('');
 const list=studyDescriptions.map((t,n)=>b('search:'+n,(n+1)+'. '+tr(t),'option',state('search',n))).join('');
 const cue=studyReady()?'All five pairs matched. You can now view the books.|Wszystkie pary gotowe. Możesz teraz przejść do książek.':s.studyChoice?(s.studyChoice.type==='place'?'Choose its number in the photo.|Wybierz pasujący numer na zdjęciu.':'Choose the matching word below.|Wybierz pasujące słowo poniżej.'):'Match all five words to the numbers in the photo.|Dopasuj wszystkie pięć nazw do numerów na zdjęciu.';
 const back=studyReady()?primary('reopen',pl?'Zobacz książki':'View books'):'';
 return '<div class="hunt studyhunt"><div class="target" aria-live="polite">'+tag('The study · '+s.seen.length+' / 5 matched')+'<div class="matchcue">'+tr(cue)+'</div></div><div class="scene">'+img('study','The study')+pins+'</div><div class="wordbank">'+words+'</div>'+feedback()+back+'<details '+(s.studyText?'open':'')+' class="textmode"><summary>'+tr("Show descriptions of the numbered objects|Pokaż opisy ponumerowanych przedmiotów")+'</summary>'+list+'</details></div>'
}
function editionShelf(){
 const options=s.challenge.editions.map(k=>b('book:'+k,'<span><b>'+tr(editions[k][0])+'</b><small>'+tr(editions[k][1])+'</small></span>','bookpick edition')).join('');
 return '<main class="spread room shelfview"><aside>'+img('study','The bookshelf in the study')+'</aside><article>'+tag('The bookshelf · Four editions')+'<h1>Winter Stories</h1>'+p("Which edition did Alex buy? Use the living room note and the order form in your notebook. Each of the other editions fails one of the three tests.|Które wydanie kupił Alex? Porównaj notatkę z salonu z zamówieniem w notatniku. Każde z pozostałych wydań spełnia tylko dwa z trzech warunków.")+b('note',noteText())+'<div class="booklist editions">'+options+'</div>'+feedback()+b('backStudy',pl?'Wróć do gabinetu':'Back to the study','link')+'</article></main>'
}
function bookshelf(){
 if(s.l)return editionShelf();
 const options=books.map((title,k)=>b('book:'+k,icon('note')+'<span>'+title+'</span>','bookpick')).join('');
 return '<main class="spread room shelfview"><aside>'+img('study','The bookshelf in the study')+'</aside><article>'+tag('Chapter 05 · The study')+'<h1>The bookshelf</h1>'+p("Which book is Grandma getting for Christmas? Choose the title to look behind it.|Którą książkę babcia dostanie na święta? Wybierz tytuł, żeby zajrzeć za książkę.")+'<div class="booklist">'+options+'</div>'+feedback()+p("Check the description in your notebook.|Sprawdź opis w notatniku.")+'<div class="row">'+b('note',noteText())+b('backStudy',pl?'Wróć do gabinetu':'Back to the study','link')+'</div></article></main>'
}
const talk=i=>s.m?`<section class="talk">${tag('Pause & speak')}${p(speech[s.l][i])}</section>`:'';
const bubble=(a,t)=>`<div class="bubble ${a==='You'?'me':''}"><b>${a}</b>${tr(t)}</div>`;
function historyView(){return bubble('Jamie',chats[s.l][0][0])+s.chat.map(([a,t])=>a==='Tip'?p(t):bubble(a,t)).join('')}
function reasoning(i){
 if(!s.l)return '';
 const why=[
 '',
 'Emma and Ben can both wear their gifts. Only Ben has a sticker, so he gets the rechargeable pair. Of the two remaining parcels, only Oliver’s has a sticker. That leaves Grandma with the book.|Emma i Ben mogą założyć swoje prezenty. Tylko Ben z tej dwójki ma naklejkę, więc dostaje słuchawki. Z pozostałych paczek tylko ta dla Olivera ma naklejkę. Dla babci zostaje książka.',
 '',
 'Jamie gets the window seat. Sam needs the other end, so Emma sits between them. The bent fork, wet napkin and dirty teaspoon leave you one short of each. The damaged chair is now in the hallway. The spare plates are on the left, below the bowls.|Jamie siedzi przy oknie, a Sam na drugim końcu rzędu. Emma siedzi między nimi. Przez wygięty widelec, mokrą serwetkę i brudną łyżeczkę brakuje po jednej sztuce każdej z tych rzeczy. Uszkodzone krzesło jest teraz w przedpokoju. Zapasowe talerze są po lewej, pod miskami.',
 'Grandma needs large print and the complete text. “I’d have gone for the hardback” tells us that Alex considered it but bought the paperback instead.|Babcia potrzebuje dużego druku i pełnego tekstu. „I’d have gone for the hardback” pokazuje, że Alex rozważał twardą oprawę, ale ostatecznie wybrał miękką.'
 ];
 return why[i]?'<details><summary>Why does it work?</summary>'+p(why[i])+'</details>':''
}
function solved(i){return `${tag('Completed · 0'+(i+1))}<h2>${success[s.l][i]}</h2>${i===2?bubble('Jamie',s.chat[s.chat.length-1][1])+bubble('Jamie',after[s.l])+p(tone):''}${i===3?bubble('You',call[s.l][2][s.reply])+(s.l&&s.reply===1?p("That works, though it hints at some inconvenience. “Not at all” sounds warmer.|To dobra odpowiedź, choć sugeruje pewną niedogodność. „Not at all” brzmi serdeczniej."):''):''}
 ${i<4?`<div class="reward">${card(i)}<div>${tag('In your notebook')}${p(evidence[s.l][i])}</div></div>`:`<div class="paper">${p(evidence[s.l][i])}</div>`}
 ${reasoning(i)}${talk(i)}${primary(i===4?'room:5':'map',i===4?'Go to the lock':i===0?(pl?'Dalej · Mapa domu':'Continue to the map'):'Back to the map')}
 ${i<4?`<details><summary>Review this chapter</summary>${[()=>recipe[s.l].map(p).join(''),()=>people.map((a,k)=>p(a+' · '+gifts[giftKey[k]])).join('')+giftClues[s.l].map(p).join(''),historyView,()=>p(tableSummary)+p(s.l?'The damaged chair ended up in the hallway. The plates go on the lower shelf to the left of the fridge.|Uszkodzone krzesło trafiło do przedpokoju. Talerze stoją na dolnej półce po lewej stronie lodówki.':'Chair · Study / Plate · Cupboard next to the fridge')][i]()}</details>`:''}`}
function kitchen(){
 if(s.cards.length<6)return p('Choose a number in the photo and the matching word below it, or start with a word. Each correct pair gives you a recipe card.|Wybierz numer na zdjęciu i pasującą nazwę pod nim. Możesz też zacząć od słowa. Za każdą poprawną parę dostaniesz kartę przepisu.')+(s.cards.length?'<details><summary>'+tr('View collected cards|Zobacz zebrane karty')+'</summary>'+s.cards.map(k=>p(recipe[s.l][s.order[k]])).join('')+'</details>':'');
 return tag('Six cards found')+p("Drag the cards or use the arrows. The chapter ends as soon as the order is right.|Przeciągaj karty lub użyj strzałek. Gdy kolejność będzie poprawna, gra automatycznie zaliczy etap.")+
 s.order.map((v,k)=>'<div class="strip" draggable="true" data-pos="'+k+'"><span class="grip" aria-hidden="true">⠿</span><div>'+tr(recipe[s.l][v])+'</div>'+['up','down'].map((a,j)=>b(a+':'+k,icon(a),'','aria-label="Move step '+(k+1)+' '+a+'" '+(k===j*5?'disabled':''))).join('')+'</div>').join('')+feedback()+b('bake',tr('Check my order|Sprawdź kolejność'),'option checkOrder')
}
function presents(){return tag('Gift tags')+p('Choose a name for each gift. Choosing a name again moves its tag.|Przypisz każdemu prezentowi imię. Ponowny wybór imienia przenosi zawieszkę.')+`<div class="pair gifts">${gifts.map((a,k)=>`<label>${img(a)}<b>${tr(['Book|Książka',s.l?'Wireless headphones|Słuchawki bezprzewodowe':'Headphones|Słuchawki','Scarf|Szalik','Mug|Kubek'][k])}</b><select data-gift="${k}"><option value="-1">Choose a name</option>${people.map((v,j)=>`<option value="${j}" ${s.assign[j]===k?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')}</div>`+feedback()+primary('give','Check the presents')}
function chat(){
 if(s.l&&s.fix)return '<div class="messages" tabindex="0">'+historyView()+'</div>'+tag('Make it right')+p(s.turn?"Take responsibility for how your message sounded.|Weź odpowiedzialność za to, jak zabrzmiała Twoja wiadomość.":"Make Jamie feel wanted without putting him under pressure.|Pokaż Jamiemu, że zależy Ci na jego obecności, ale nie wywieraj presji.")+s.challenge.repair[s.turn].map(n=>b('mend:'+n,tr(repairChoices[s.turn][n]),'option')).join('')+feedback();
 return `<div class="messages" tabindex="0">${historyView()}</div>`+tag(s.fix?'Make it right':'Reply to Jamie')+(s.fix?b('repair',tr(fixes[s.turn]),'option'):s.options[s.turn].map(v=>b('say:'+v,tr(chats[s.l][s.turn][1][v]),'option')).join(''))}
const choices=(act,items)=>items.map((a,i)=>b(act+':'+i,tr(a),'option')).join('');
function dining(){
 let g=s.guest;
 if(s.l&&dilemma[g]){
 const data=dilemma[g],act=['evidence','','chair','plate'][g];
 return tag(['01 · The seating plan','','03 · The spare chair','04 · The spare plate'][g])+p(data.ask)+(g!==3?b('note',noteText()):'')+s.challenge.meal[g].map(k=>b(act+':'+k,tr(data.choices[k]),'option')).join('')+feedback()
 }
 return tag(['01 · The seating plan','02 · Set the table','03 · Another chair','04 · Another plate','05 · Reply to Emma'][g])+
 [()=>p('Read Jamie’s note in your notebook. Three people sit in a row. Which order is right? Start at the window.|Przeczytaj wiadomość Jamiego w notatniku. Trzy osoby siedzą obok siebie. Wybierz właściwą kolejność, zaczynając od okna.')+b('note',noteText())+choices('evidence',seats),
 ()=>p(s.l?"Six people will be sitting down to dinner. Each needs one of every item below. Which three items are you one short of? Count only what’s ready to use right now.|Do kolacji zasiądzie sześć osób. Każda potrzebuje po jednej sztuce każdej z poniższych rzeczy. W których trzech grupach brakuje po jednej sztuce? Policz tylko to, co od razu nadaje się do użycia.":"There are six people. Everyone needs one of each item. Choose the three things you need one more of.|Jest sześć osób. Każda potrzebuje po jednej sztuce każdej rzeczy. Z których trzech grup trzeba dobrać po jednej sztuce?")+(s.l?s.challenge.meal[1]:six).map(k=>{const a=tableItems[k];return b('dish:'+k,`<b>${s.dishes.includes(k)?'✓ ':''}${tr(a[0])}</b><span>${tr(a[s.l+1])}</span>`,'option dish',`aria-pressed="${s.dishes.includes(k)}"`)}).join(''),
 ()=>p('Where can you find a spare chair? Check the note from Alex.|Gdzie znajdziesz dodatkowe krzesło? Sprawdź notatkę od Alexa.')+choices('chair',['The hallway|Przedpokój','The study|Gabinet','The kitchen|Kuchnia']),
 ()=>p('Alex left a message. “Look for the plates next to the place where we keep the milk cold.” Where are they?|Alex zostawił wiadomość. „Szukaj talerzy obok miejsca, w którym chłodzimy mleko”. Gdzie są?')+choices('plate',['The drawer under the sink|Szuflada pod zlewem','The cupboard above the oven|Szafka nad piekarnikiem','The cupboard next to the fridge|Szafka obok lodówki']),
 ()=>bubble('Emma',call[s.l][1])+choices('reply',s.options[2].map(j=>call[s.l][2][j]))][g]()+feedback()+(g===1?primary('serve','Check the table'):'')
}
function study(){
 if(s.l)return bubble('Alex',searchMsg[1])+(hasSlip()?tag('Order form · Saved in your notebook')+p(orderSlip):p("Search all five places to collect the clues. Then select View books.|Przeszukaj wszystkie pięć miejsc, żeby zebrać wskazówki. Następnie wybierz „Zobacz książki”."));
 return bubble('Alex',searchMsg[s.l])+p("Match all five objects in any order. Then select View books and choose the title that fits Alex’s description.|Dopasuj wszystkie pięć nazw w dowolnej kolejności. Następnie wybierz „Zobacz książki” i znajdź tytuł pasujący do opisu Alexa.")
}
function lock(){return tag('Enter four digits')+`<div class="number" aria-live="polite">${[0,1,2,3].map(k=>'<span>'+(s.code[k]||'·')+'</span>').join('')}</div><div class="pad">${[1,2,3,4,5,6,7,8,9,'Clear',0,'Backspace'].map(a=>b('num:'+a,a)).join('')}</div>`+feedback()+primary('unlock','Unlock')}
function leftSide(i){
 if(done(i))return i===4?`<div class="coverbook">${img('winter')}<strong>Winter<br>Stories</strong></div>`:img(i===3?'table':scenes[i]);
 if(i===0&&s.cards.length<6)return hunt();if(i===4)return studySearch();
 if(i===5)return img('lock')+collected()+p(evidence[s.l][4]);
 return img(scenes[i])+[()=>'',()=>'<ol>'+giftClues[s.l].map(a=>'<li>'+tr(a)+'</li>').join('')+'</ol>',()=>'',()=>s.guest===0?bubble('Emma',call[s.l][0])+bubble('You','Of course!|Oczywiście!')+(s.l?bubble('Emma',"Are you sure? I know it's rather last-minute.|Na pewno? Wiem, że to w ostatniej chwili."):''):s.guest>3?p('A card was hidden under the extra plate.|Pod dodatkowym talerzem była karta.'):''][i]()
}
function room(i){
 if(i===5&&done(i))return conclusion();
 if(i===4&&!done(4)&&s.shelf&&studyReady())return bookshelf();
 let lead=done(i)||i===0&&s.cards.length===6||i===3&&s.l&&s.guest>0?'':p(intro[s.l][i]);
 return `<main class="spread room r${i} ${done(i)?'complete':''}"><aside>${leftSide(i)}</aside><article>${tag('Chapter 0'+(i+1)+' &nbsp; / &nbsp; '+names[i])}<h1>${titles[i]}</h1>${lead}${done(i)?solved(i):[kitchen,presents,chat,dining,study,lock][i]()}</article></main>`
}
function conclusion(){return `<main class="spread open"><aside>${img('open','Six Christmas crackers in the open chest')}</aside><article>${tag('06 / 06 · The final lock')}<h1>${s.l?'You saved Christmas!':'Christmas is saved!'}</h1>${endings[s.l].map(p).join('')}${talk(5)}${primary('end','Join the guests')}</article></main>`}
function speaking(){
 const cards=finalQs[s.l],n=(s.scenario||0)%cards.length,[name,question,twist]=cards[n];
 const phrases=speakingHelp[s.l][n][s.twisted?1:0];
 const support='<div class="support">'+tag('Useful phrases')+phrases.map(t=>{let [en,pol]=t.split('|');return '<div><strong>'+en+'</strong><span lang="pl">'+pol+'</span></div>'}).join('')+'</div>';
 const task=s.twisted?'<div class="change">'+tag('Plot twist')+p(twist)+'</div>':'';
 return tag('Final Speaking Challenge · '+(n+1)+' / '+cards.length)+'<h2>'+name+'</h2>'+p(question)+task+'<div class="speakgoal">'+tr(s.twisted?'Respond to the new situation. Try one of these phrases.|Zareaguj na zmianę sytuacji. Spróbuj użyć jednego ze zwrotów.':'Answer aloud in English. Use at least one phrase below, then reveal the twist.|Odpowiedz na głos po angielsku. Użyj co najmniej jednego zwrotu poniżej, a potem odkryj zwrot akcji.')+'</div>'+support+'<div class="row">'+b('previous','←','', 'aria-label="Previous scenario"')+b('twist',s.twisted?'Hide twist':'Plot twist','', 'aria-expanded="'+!!s.twisted+'"')+b('next',n===cards.length-1?'First card':'Next →','primary')+'</div>'
}
function end(){
 let j=jokes[s.last];
 return `<main class="spread"><aside>${img('table','The table is ready for six guests')}${b('pull',img('cracker','Red Christmas cracker')+(j?'Pull another cracker':'Pull a Christmas cracker'),'cracker')}<div id="joke" aria-live="polite">${j?`<h3>${j[0]}</h3><h2>${j[1]}</h2>${p('|'+j[2])}`:''}</div></aside><article>${tag('Christmas Eve · 6 pm')}<h1>${s.l?'Well done. You saved Christmas!':'We did it!'}</h1><section class="roleplay" id="speaker">${speaking()}</section><h2>Your Christmas Survival Kit</h2>${p("Tap a phrase for its Polish meaning and an example.|Wybierz zwrot, żeby zobaczyć jego znaczenie i przykład z tłumaczeniem.")}${kit[s.l].map(t=>{let [a,z,en,pol]=t.split('|');return `<details class="term"><summary>${a}</summary><p lang="pl">${z}</p><div>${en}<span lang="pl" class="pol">${pol}</span></div></details>`}).join('')}${b('map','House map','link')}${b('reset','Restart game','link')}</article></main>`
}
function recipeReady(){
 return s.cards.length===6&&new Set(s.cards).size===6&&s.order.length===6&&s.order.every((v,n)=>v===n)
}
function render(top=false){
 // Also handle a correct recipe restored from an earlier save, before the old Check button was pressed.
 if(!home&&!done(0)&&recipeReady()){s.done.push(0);s.feedback='';top=true}

 save();let focus=document.activeElement?.dataset.act,oldY=scrollY;
 app.innerHTML=header()+(home?start():step()?room(s.page):({map:mapView,intro:story,end})[s.page]());
 if(top){let h=app.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});scrollTo(0,0)}
 else{if(focus)app.querySelector('[data-act="'+focus+'"]')?.focus({preventScroll:true});scrollTo(0,oldY)}
 let log=app.querySelector('.messages');if(log)log.scrollTop=log.scrollHeight
}
function go(page){home=false;s.page=page;s.feedback='';render(true)}
function win(i){if(!available(i)||done(i))return;s.done.push(i);s.feedback='';render(true)}
function message(t,good=false){s.feedback=t;s.positive=good;render();app.querySelector('.response')?.scrollIntoView({block:'nearest'})}
function move(from,to){if(from<0||to<0||from>5||to>5)return;let v=s.order.splice(from,1)[0];s.order.splice(to,0,v);s.feedback='';render()}
function advance(){s.h[3]=0;s.guest++;s.feedback='';render();app.querySelector('article').scrollIntoView({block:'start'});scrollTo(0,Math.max(0,scrollY+app.querySelector('article').getBoundingClientRect().top-app.querySelector('header').offsetHeight-18))}
function answer(k){
 let t=s.turn,arr=chats[s.l][t];
 if(k===-1){
 s.chat.push(['You',fixes[t]],['Jamie',t?'Absolutely!|Jasne!':'Oh, good!|To świetnie!']);s.fix=false
 }else{
 s.chat.push(['You',arr[1][k]],['Jamie',arr[2][k]]);
 if(s.l&&k===2){s.fix=true;return render()}
 if(!s.l&&(k===2||!t&&k===1)){s.options[t]=opts();return render()}
 if(s.l&&!t&&k===1)s.chat.push(['Tip',warmer])
 }
 if(!t){s.turn=1;s.chat.push(['Jamie',chats[s.l][1][0]]);render()}else win(2)
}
function handle(raw){
 let [a,x]=raw.split(':'),k=+x,L=s.l;
 if(a==='close'){modal.close();return}
 if(a==='pl'){let expanded=[...app.querySelectorAll('details')].map(e=>e.open);pl=!pl;render();app.querySelectorAll('details').forEach((el,i)=>el.open=expanded[i]);if(modal.open)popup(overlay);return}
 if(a==='start'&&saved||a==='reset')return popup('reset');
 if(a==='new'||a==='start'){modal.close();s=fresh(level,mode);return go('intro')}
 if(['note','help','read'].includes(a))return popup(a);
 if(a==='home'){if(home)return;home=true;level=s.l;mode=s.m;return render(true)}
 if(a==='resume'&&saved){home=false;return render(true)}
 if(a==='mode')mode=k;if(a==='level')level=k;
 if(home)return render();
 if(a==='map')return go('map');
 if(a==='end'&&done(5))return go('end');
 if(a==='room'){
 if(!available(k)){blocked=k;return popup('blocked')}
 if(!s.visited.includes(k))s.visited.push(k);return go(k)
 }
 if(['previous','next','twist'].includes(a)&&s.page==='end'){
 if(a==='twist')s.twisted=!s.twisted;
 else{const len=finalQs[s.l].length;s.scenario=((s.scenario||0)+(a==='next'?1:len-1))%len;s.twisted=false}
 const box=app.querySelector('#speaker');box.innerHTML=speaking();save();box.scrollIntoView({block:'start'});box.querySelector('[data-act="'+a+'"]').focus({preventScroll:true});return
 }
 if(a==='pull'&&done(5)){
 if(!s.jokes.length){s.jokes=opts();if(s.jokes[2]===s.last)s.jokes.reverse()}
 s.last=s.jokes.pop();let opened=[...app.querySelectorAll('details')].map(e=>e.open);render();app.querySelectorAll('details').forEach((e,i)=>e.open=opened[i]);app.querySelector('#joke').scrollIntoView({block:'nearest'});return
 }
 let i=s.page;if(!step()||done(i))return;
 if(a==='hint'||a==='more'){s.h[i]=a==='more'?Math.min(3,s.h[i]+1):Math.max(1,s.h[i]);save();return popup('hint')}
 s.feedback='';
 switch(a){
 case 'find':case 'word':{
 if(i!==0||s.cards.length>=6||s.cards.includes(k)||!six.includes(k))return;
 s.textMode=!!app.querySelector('.textmode[open]');
 if(!s.choice||s.choice.type===a){
  s.choice=s.choice?.k===k?null:{type:a,k};
  s.h[0]=0;
  return render()
 }
 if(k!==s.choice.k){
  s.feedback=s.choice.type==='word'?'Try a different number.|Spróbuj wybrać inny numer.':'Try a different word.|Spróbuj wybrać inną nazwę.';
  s.positive=false;return render()
 }
 s.choice=null;s.cards.push(k);s.h[0]=0;
 if(s.cards.length===6){s.textMode=false;return render(true)}
 s.feedback='Card found! '+recipe[L][s.order[k]].split('|')[0]+'|Karta znaleziona! '+recipe[L][s.order[k]].split('|')[1];
 s.positive=true;render();
 return}
 case 'up':case 'down':return move(k,k+(a==='up'?-1:1))
 case 'bake':{
 if(i!==0||s.cards.length!==6)return;
 let pos=v=>s.order.indexOf(v);
 if(pos(4)<pos(3))return message(L?"Baking the dough before cutting out the biscuits? Congratulations. You've invented one enormous biscuit.|Pieczesz przed wycięciem ciastek? Gratulacje. Masz jedno ogromne ciastko.":"One very big biscuit? Let's cut out the biscuits first.|Jedno wielkie ciastko? Najpierw wytnijmy ciastka.")
 if(pos(5)<pos(4))return message(L?"Unless melted icing is part of your artistic vision, you might want to rethink that.|Jeśli roztopiony lukier nie jest częścią Twojej wizji artystycznej, przemyśl to jeszcze raz.":"The biscuits need to cool before you decorate them.|Przed dekorowaniem ciastka muszą ostygnąć.")
 if(!recipeReady())return message("Something isn't quite right. Think about what needs to happen first.|Coś się nie zgadza. Co musi się wydarzyć najpierw?")
 return win(0)}
 case 'give':{
 if(L){
 if(s.assign.includes(-1))return message("Attach all four tags before you check.|Przypisz wszystkie cztery imiona przed sprawdzeniem.");
 let wrong=s.assign.findIndex((v,j)=>v!==giftKey[j]);
 return wrong===-1?win(1):message(giftWhy[wrong])
 }
 let [e,ben,g,o]=s.assign;
 if(g===1)return message("Grandma might enjoy them, but she specifically mentioned reading.|Może i spodobałyby się babci, ale wspominała o czytaniu.")
 if(o===2)return message("A scarf is lovely, but it won't hold much coffee.|Szalik to miły prezent, ale nie zmieści się w nim zbyt dużo kawy.")
 if(ben===3)return message("Not quite. Ben's present isn't something to drink from.|Prezent Bena nie służy do picia.")
 if(e===0)return message("A good book can warm your heart, but Emma was talking about being physically cold.|Książka może rozgrzać serce, ale Emmie jest po prostu zimno.")
 if(s.assign.some((v,j)=>v!==giftKey[j]))return message("Check all four name tags. Let's try again.|Sprawdź wszystkie cztery zawieszki. Spróbujmy jeszcze raz.")
 return win(1)}
 case 'say':return answer(k)
 case 'mend':
 if(i!==2||!L||!s.fix)return;
 if(k===0)return answer(-1);
 return message(repairFeedback[s.turn])
 case 'repair':if(!L)return answer(-1);return
 case 'evidence':return k===2?advance():message(L?dilemma[0].why[k]:k===0?'Who wants to sit in the middle?|Kto chce siedzieć w środku?':'Check who wants to sit by the window.|Sprawdź, kto chce siedzieć przy oknie.')
 case 'dish':s.dishes=s.dishes.includes(k)?s.dishes.filter(v=>v!==k):[...s.dishes,k];break
 case 'serve':{
 let has=v=>s.dishes.includes(v);
 if(has(3))return message(L?"Just one placemat is stained. How many of the seven are still clean?|Tylko jedna podkładka jest poplamiona. Ile z siedmiu jest nadal czystych?":"Count the clean placemats again.|Policz jeszcze raz czyste podkładki.")
 if(has(0))return message(L?"Remember to count the spare knife on the tray.|Pamiętaj o zapasowym nożu na tacy.":"There’s already a knife for everyone.|Noży wystarczy dla wszystkich.")
 if(has(2))return message(L?"A pair means two. Add those to the four on the tray.|Para to dwie sztuki. Dodaj je do czterech szklanek na tacy.":"Count the glasses in both places.|Policz szklanki w obu miejscach.")
 return s.dishes.length===3?advance():message("Choose three things that are missing from the last place setting.|Wybierz trzy rzeczy, których brakuje przy ostatnim nakryciu.")}
 case 'chair':if(L)return k===1?advance():message(dilemma[2].why[k]);return k===1?advance():message(k===2?'Plenty of biscuits. No spare chair.|Mnóstwo ciastek. Ani jednego wolnego krzesła.':L?"That chair has seen better days. Unless you want Sam to spend Christmas on the floor, try another one.|To krzesło ma najlepsze lata za sobą. Jeśli Sam nie ma spędzić świąt na podłodze, poszukaj innego.":"This chair is broken. Try another one.|To krzesło jest zepsute. Poszukaj innego.")
 case 'plate':return k===2?advance():message(L?dilemma[3].why[k]:'Look next to the fridge.|Poszukaj obok lodówki.')
 case 'reply':s.reply=s.options[2][k];return s.reply===2?message(L?"Emma · Are you sure? We really don't want to be a nuisance.|Emma · Na pewno? Nie chcemy sprawiać kłopotu.":"Emma · Oh. Can Sam come?|Emma · Och. Czy Sam może przyjść?"):win(3)
 case 'search':case 'place':{
 if(i!==4||s.shelf||s.seen.includes(k)||!spots[1][k])return;
 s.studyText=!!app.querySelector('.studyhunt .textmode[open]');
 if(!s.studyChoice||s.studyChoice.type===a){
  s.h[4]=0;s.studyChoice=s.studyChoice?.k===k?null:{type:a,k};
  return render()
 }
 if(k!==s.studyChoice.k)return message(s.studyChoice.type==='place'?'Try a different number.|Wybierz inny numer.':'Try a different word.|Wybierz inną nazwę.');
 s.studyChoice=null;s.seen.push(k);s.h[4]=0;
 const name=spots[1][k][0].split('|');
 const result=(L&&k===1?'Order form saved in your notebook.|Zamówienie znajdziesz teraz w notatniku.':k===3?'You’ve found the books.|Masz już książki.':finds[L][k]).split('|');
 if(studyReady()){
 s.studyText=false;
 s.feedback=(L&&k===1?'Order form saved. ':'')+'5 / 5 · All pairs matched!|'+(L&&k===1?'Zamówienie zapisane. ':'')+'5 / 5 · Wszystkie pary gotowe!';
 s.positive=true;render();
 const next=app.querySelector('[data-act="reopen"]');next.focus({preventScroll:true});next.scrollIntoView({block:'nearest'});return
 }
 const left=5-s.seen.length;
 return message(name[0]+' · '+result[0]+' '+left+(left===1?' pair left.':' pairs left.')+'|'+name[1]+' · '+result[1]+' '+(left===1?'Została jedna para.':'Zostały '+left+' pary.'),true)
 }
 case 'backStudy':if(i!==4)return;s.h[4]=0;s.shelf=false;return render(true)
 case 'reopen':if(i!==4||!studyReady())return;s.h[4]=0;s.shelf=true;s.studyChoice=null;return render(true)
 case 'book':
 if(i!==4||!s.shelf||!studyReady())return;
 return k===1?win(4):message(L?bookWhy[k]:finds[L][k+5])
 case 'num':s.code=x==='Clear'?'':x==='Backspace'?s.code.slice(0,-1):(s.code+x).slice(0,4);break
 case 'unlock':
 if(!available(5)||i!==5)return;
 if(s.code.length<4)return message('Enter all four digits.|Wpisz cztery cyfry.')
 if(s.code===[2,0,1,3].map(n=>digits[n]).join(''))return win(5);
 s.code='';return message(["Not quite. Check the order of the symbols.|Sprawdź kolejność symboli.","The chest is proving almost as stubborn as Alex.|Skrzynia jest prawie tak uparta jak Alex.","Try placing the first and last symbols before working out the middle two.|Zacznij od pierwszego i ostatniego symbolu, potem ustal dwa środkowe."][Math.min(s.tries++,2)])
 }
 render()
}
document.addEventListener('click',e=>{let el=e.target.closest('button[data-act]');if(el)handle(el.dataset.act)});
app.addEventListener('change',e=>{
 let el=e.target;if(!el.matches('[data-gift]'))return;
 let id=+el.dataset.gift;s.assign=s.assign.map(v=>v===id?-1:v);if(+el.value>=0)s.assign[+el.value]=id;s.feedback='';render();app.querySelector('[data-gift="'+id+'"]').focus({preventScroll:true})
});
app.addEventListener('dragstart',e=>{let t=e.target.closest('.strip');if(t){drag=+t.dataset.pos;e.dataTransfer.setData('text/plain',String(drag))}});
app.addEventListener('dragover',e=>{if(drag>=0&&e.target.closest('.strip'))e.preventDefault()});
app.addEventListener('drop',e=>{let t=e.target.closest('.strip');if(t&&drag>=0){e.preventDefault();move(drag,+t.dataset.pos)}drag=-1});
app.addEventListener('dragend',()=>drag=-1);
document.addEventListener('keydown',e=>{
 if(!step()||s.page!==5||done(5)||modal.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(/^[0-9]$/.test(e.key)||['Delete','Backspace'].includes(e.key)){e.preventDefault();handle('num:'+(e.key==='Delete'?'Clear':e.key))}
 if(e.key==='Enter'&&(!e.target.closest('button')||e.target.closest('[data-act^="num:"]')&&s.code.length===4)){e.preventDefault();handle('unlock')}
});
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'){e.target.classList.add('missing');e.target.alt='Photo unavailable'}},true);
render();




