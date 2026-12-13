'use strict';
const names=['The Kitchen','The Living Room','Messages','The Dining Room','The Study','The Final Lock'];
const titles=['The Kitchen Catastrophe','The Present Mix-Up','The Awkward Message','The Unexpected Guest','The Missing Note','The Final Lock'];
const scenes=['kitchen','living','phone','dining','study','lock'];
const symbols=['Star','Bell','Snowflake','Christmas tree'], digits=[7,3,8,5];
const instructions="Explore the house, solve the problems and collect clues. Use your evidence notebook to keep track of important information. Find the four-digit code and save Christmas!|Przeszukuj dom, rozwiązuj problemy i zbieraj wskazówki. Ważne informacje znajdziesz w notatniku. Odkryj czterocyfrowy kod i uratuj święta!";
const opening=[
["It's Christmas Eve. Your guests are coming at six o'clock. Alex has gone to the station to meet Grandma.|Jest Wigilia. Goście przyjdą o szóstej. Alex pojechał na dworzec po babcię.",
"The kitchen is a mess. The presents have lost their name tags. There is also a problem with one of your guests.|W kuchni jest bałagan. Z prezentów zniknęły zawieszki z imionami. Jest też problem z jednym z gości.",
"Alex has put the Christmas crackers in a locked box. There are clues to the code around the house. Can you save Christmas?|Alex schował świąteczne niespodzianki w zamkniętej skrzyni. W domu są wskazówki do kodu. Uratujesz święta?"],
["It's Christmas Eve. Your guests are arriving in an hour, and you've somehow ended up in charge of everything.|Jest Wigilia. Goście przyjdą za godzinę i jakimś cudem wszystko jest na Twojej głowie.",
"Alex was supposed to help, but he's gone to pick up Grandma from the station. The kitchen is a mess, the presents have been mixed up, and someone has misunderstood your invitation.|Alex miał pomóc, ale pojechał na dworzec po babcię. W kuchni jest bałagan, prezenty się pomieszały, a ktoś źle zrozumiał Twoje zaproszenie.",
"To make matters worse, Alex has locked the Christmas crackers in a wooden chest as part of a family Christmas game. He's hidden clues to the code around the house.|Co gorsza, w ramach rodzinnej zabawy Alex zamknął świąteczne niespodzianki w drewnianej skrzyni. Wskazówki do kodu ukrył w domu.",
"Can you sort everything out before the guests arrive?|Czy uda Ci się wszystko ogarnąć przed przyjściem gości?"]];
const culture="Christmas crackers are festive paper tubes. Two people pull them apart. They usually contain a paper crown, a joke and a small gift.|Christmas crackers to papierowe tubki z niespodziankami w kształcie dużych cukierków. Dwie osoby ciągną za końce, aż tubka otworzy się z trzaskiem. W środku zwykle są papierowa korona, żart i drobny upominek.";
const intro=[
["The kitchen is a mess! There are six recipe cards, but they are in the wrong order. Can you put them in the correct order?|W kuchni jest bałagan! Sześć kart z przepisem się pomieszało. Ułożysz je we właściwej kolejności?",
"There are four presents, but the name tags are missing. Can you find the right present for each person?|Są cztery prezenty, ale brakuje zawieszek z imionami. Dopasuj prezenty do osób.",
"Your phone buzzes. It's Jamie. There's a problem with your invitation.|Telefon wibruje. To Jamie. Jest problem z Twoim zaproszeniem.",
"Emma calls. There are five places at the table, but there will be six of you. Can you make room for Sam?|Dzwoni Emma. Przy stole jest pięć nakryć, a będzie was sześcioro. Znajdziesz miejsce dla Sama?",
"Alex sends you a message.|Alex wysyła Ci wiadomość.",
"The presents are ready. The biscuits are ready. There is a place for everyone. Now you need to open the box.|Prezenty i ciastka są gotowe. Dla każdego jest miejsce. Teraz otwórz skrzynię."],
["The kitchen looks as though a bag of flour has exploded. Alex has left the biscuit recipe on six separate cards. Unfortunately, they're all mixed up.|Kuchnia wygląda, jakby wybuchła w niej torebka mąki. Alex zostawił przepis na ciastka na sześciu osobnych kartach. Niestety wszystkie się pomieszały.",
"Four presents. Four missing name tags. Alex's attempt to be helpful has backfired spectacularly. Unless you want Grandma to unwrap a pair of wireless headphones, you'd better work out which present belongs to whom.|Cztery prezenty. Cztery zaginione zawieszki. Alex chciał pomóc, a wyszło jak wyszło. Jeśli nie chcesz, żeby babcia rozpakowała bezprzewodowe słuchawki, ustal, który prezent jest dla kogo.",
"Your phone buzzes. It's Jamie. Apparently, your invitation hasn't had quite the effect you intended.|Telefon wibruje. To Jamie. Twoje zaproszenie najwyraźniej zabrzmiało inaczej, niż miało zabrzmieć.",
"Just when you think you've got everything under control, Emma calls. Five places, six people and a seating plan that’s just gone out of the window.|Gdy wydaje ci się, że masz wszystko pod kontrolą, dzwoni Emma. Pięć nakryć, sześć osób i cały plan rozmieszczenia gości właśnie wziął w łeb.",
"The house is finally beginning to look presentable. Then another message arrives from Alex.|Dom wreszcie zaczyna jakoś wyglądać. Wtedy przychodzi kolejna wiadomość od Alexa.",
"You've sorted out the presents, rescued the biscuits, cleared up a misunderstanding and made room for an unexpected guest. There's just one thing left to do. Time to crack the code.|Prezenty uporządkowane, ciastka uratowane, nieporozumienie wyjaśnione, a miejsce dla dodatkowego gościa gotowe. Zostało tylko jedno. Czas złamać kod."]];
const recipe=[
["Put the ingredients in a bowl.|Włóż składniki do miski.","Mix them to make a dough.|Wymieszaj je, żeby powstało ciasto.","Roll out the dough.|Rozwałkuj ciasto.","Cut out the biscuits.|Wytnij ciastka.","Bake the biscuits.|Upiecz ciastka.","Let them cool before you decorate them.|Zanim je udekorujesz, poczekaj, aż ostygną."],
["Put the ingredients into a large mixing bowl.|Włóż składniki do dużej miski.","Combine the ingredients until they form a smooth dough.|Połącz składniki, aż powstanie gładkie ciasto.","Roll out the dough on a lightly floured surface.|Rozwałkuj ciasto na blacie lekko oprószonym mąką.","Use Christmas-shaped cutters to cut out the biscuits.|Wytnij ciastka świątecznymi foremkami.","Bake the biscuits until they are golden.|Piecz ciastka, aż się zarumienią.","Leave them to cool completely before decorating them.|Przed dekorowaniem zostaw je do całkowitego ostygnięcia."]];
const people=['Emma','Ben','Grandma','Oliver'], gifts=['book','headphones','scarf','mug'], giftKey=[2,1,0,3];
const giftClues=[
["Emma's present is something warm to wear.|Prezent Emmy to coś ciepłego do noszenia.","Ben's present is not a book or a mug.|Prezent Bena to ani książka, ani kubek.","Grandma loves reading.|Babcia uwielbia czytać.","Oliver's present is something he can drink from.|Oliver dostanie coś, z czego może pić."],
["Emma mentioned that she was fed up with feeling cold whenever she went out.|Emma wspomniała, że ma dość tego, że marznie przy każdym wyjściu z domu.","Ben's present is neither something to read nor something to drink from.|Prezent Bena nie służy ani do czytania, ani do picia.","Grandma said she was looking forward to spending Christmas reading by the fire.|Babcia mówiła, że nie może się doczekać świąt z lekturą przy kominku.","Oliver joked that he was tired of everyone borrowing his favourite mug.|Oliver żartował, że ma już dość tego, że wszyscy pożyczają jego ulubiony kubek.","Everyone has a different present.|Każdy dostaje coś innego."]];
const evidence=[
["There is an extra chair in the study. Don't use the chair in the hallway. It's broken.|W gabinecie jest dodatkowe krzesło. Nie używaj tego z przedpokoju. Jest zepsute.",
"Grandma's book is called Winter Stories. There is another copy in the study. Look behind it later.|Książka babci nosi tytuł Winter Stories. W gabinecie jest drugi egzemplarz. Zajrzyj później za niego.",
"I’d like to sit by the window. Emma wants to sit between Sam and me.|Chcę siedzieć przy oknie. Emma chce siedzieć między Samem a mną.","Under the extra plate.|Pod dodatkowym talerzem.",
"The snowflake comes first.\nThe bell comes directly after the star.\nThe Christmas tree comes last.|Płatek śniegu jest pierwszy.\nDzwonek jest bezpośrednio po gwieździe.\nChoinka jest ostatnia."],
["If we need another seat at the table, there's a spare chair in the study. The one in the hallway is broken.|Jeśli będziemy potrzebować jeszcze jednego miejsca przy stole, w gabinecie jest zapasowe krzesło. To w przedpokoju jest zepsute.",
"By the way, the book Grandma is getting is called Winter Stories. There's another copy in the study. I've left something behind it.|A tak przy okazji, książka dla babci nosi tytuł Winter Stories. W gabinecie jest drugi egzemplarz. Coś za nim zostawiłem.",
"I’ve got my eye on the window seat. Sam only knows Emma, so he’d like to sit next to her. I promised him he wouldn’t be stuck between two people.|Mam upatrzone miejsce przy oknie. Sam zna tylko Emmę, więc chciałby siedzieć obok niej. Obiecałem mu, że nie będzie musiał siedzieć w środku.","Under the extra plate.|Pod dodatkowym talerzem.",
"Neither the star nor the bell comes first.\nThe bell comes immediately after the star.\nThe Christmas tree comes last.|Ani gwiazda, ani dzwonek nie są na pierwszym miejscu.\nDzwonek jest bezpośrednio po gwieździe.\nChoinka jest ostatnia."]];
const speech=[
["Do you ever bake Christmas biscuits? What do you need to make them?","Which of these presents would you like to get? Why?","How would you invite a friend to a Christmas party?","An English friend sees an extra place at your Christmas Eve table in Poland. How would you explain who it’s for?","Where do you usually look for things you lose?","Which clue helped you most?"],
["Have you ever had a cooking disaster? What went wrong, and how did you deal with it?","Have you ever received a present you didn't particularly like? How did you react?","Why is it so easy to misinterpret the tone of a text message? Have you ever experienced something similar?","How would you react if someone brought an unexpected guest to your Christmas dinner? Is it reasonable to expect the host to accommodate everyone?","Are you good at solving mysteries? Do you usually notice small details that other people miss?","How would you explain the solution to someone who was stuck?"]];
const hints=[
["What do you need to do before baking?|Co trzeba zrobić przed pieczeniem?","Roll out = rozwałkować · Cut out = wyciąć","First mix the ingredients in a bowl. Then roll out the dough, cut out the biscuits, bake them and let them cool.|Najpierw wymieszaj składniki w misce. Rozwałkuj ciasto, wytnij ciastka, upiecz je i zostaw do ostygnięcia."],
["Start with Oliver and Grandma.|Zacznij od Olivera i babci.","Fed up with = mieć czegoś dość · Neither … nor … = ani … ani …","Oliver gets the mug, Grandma gets the book, Emma gets the scarf and Ben gets the headphones.|Kubek dla Olivera, książka dla babci, szalik dla Emmy i słuchawki dla Bena."],
["Jamie wants to feel welcome.|Jamie chce poczuć, że jest mile widziany.","Read too much into something = nadinterpretować coś","Reassure Jamie and explain that you really want him to come.|Uspokój Jamiego i wyjaśnij, że naprawdę chcesz, żeby przyszedł."],
["Check what Jamie and Alex told you.|Sprawdź wiadomości od Jamiego i Alexa.","Spare chair = dodatkowe krzesło · Set the table = nakryć do stołu","Think about where Alex works.|Pomyśl, gdzie pracuje Alex."],
["Check the note about Grandma's present.|Sprawdź notatkę o prezencie dla babci.","A copy of a book = egzemplarz książki","Look behind Winter Stories on the bookshelf.|Zajrzyj za Winter Stories na regale."],
["Start with the symbol that comes last.|Zacznij od symbolu, który ma być ostatni.","Immediately after = bezpośrednio po","Snowflake, star, bell, Christmas tree.|Płatek śniegu, gwiazda, dzwonek, choinka."]];
const success=[
["Great! The biscuits are ready.","Well done! Everyone has the right present.","Jamie is coming!","Great! Sam has a place next to Emma.","You've found it! There is a note behind Winter Stories."],
["Crisis averted. The biscuits might actually survive Christmas.","Excellent. You've just prevented several minutes of awkward smiling and pretending to love the wrong present.","Misunderstanding cleared up. Jamie is coming!","Six places, six guests and nobody sitting on a wobbly chair. Nicely done.","There it is. A folded note tucked away behind Winter Stories."]];
const kit=[
[
"What a mess!|Ale tu bałagan!|What a mess! There’s flour on the ceiling.|Ale tu bałagan! Mąka jest nawet na suficie.",
"I’d love you to come.|Bardzo chcę, żebyś przyszedł / przyszła.|I’d love you to come. Can you be here at six?|Bardzo chcę, żebyś wpadł. Dasz radę być o szóstej?",
"No worries.|Nie ma sprawy. / Nic się nie stało.|Sorry I’m late. — No worries. We’re just getting started.|Przepraszam za spóźnienie. — Nic się nie stało. Dopiero zaczynamy.",
"There’s enough for everyone.|Wystarczy dla wszystkich.|Have another biscuit. There’s enough for everyone.|Weź jeszcze jedno ciastko. Wystarczy dla wszystkich.",
"Not at all.|Ależ skąd! / Wcale nie.|Is it a problem if Sam comes? — Not at all!|Czy to problem, jeśli Sam przyjdzie? — Ależ skąd!",
"No problem.|Nie ma problemu.|Can you bring another chair? — No problem.|Przyniesiesz jeszcze jedno krzesło? — Nie ma problemu.",
"Let’s try again.|Spróbujmy jeszcze raz.|The box is still locked. Let’s try again.|Skrzynia nadal jest zamknięta. Spróbujmy jeszcze raz.",
"We did it!|Udało nam się!|We did it! Dinner’s ready!|Udało nam się! Kolacja gotowa!"
],[
"End up in charge of something|Ostatecznie odpowiadać za coś, choć wcześniej nie było tego w planach|Somehow I ended up in charge of dinner.|Jakimś cudem przygotowanie kolacji spadło na mnie.",
"To make matters worse|Co gorsza / na domiar złego|To make matters worse, the oven stopped working.|Na domiar złego piekarnik przestał działać.",
"Mix something up|Pomylić coś z czymś / pomieszać coś|I think we’ve mixed up the name tags.|Chyba pomyliliśmy zawieszki z imionami.",
"Work something out|Rozgryźć coś / znaleźć rozwiązanie|How did you work out the code?|Jak udało ci się rozgryźć kod?",
"Be fed up with something|Mieć czegoś dość|I’m fed up with doing everything myself.|Mam dość robienia wszystkiego w pojedynkę.",
"No pressure.|Nie ma presji.|We’d love to see you, but there’s no pressure.|Bardzo chcielibyśmy cię zobaczyć, ale nie ma presji.",
"Get the feeling (that…)|Odnieść wrażenie, że…|I get the feeling you’d rather stay at home.|Mam wrażenie, że wolisz zostać w domu.",
"Read too much into something|Nadinterpretować coś / za dużo sobie dopowiadać|Maybe I’m reading too much into that message.|Może za dużo sobie dopowiadam po przeczytaniu tej wiadomości.",
"I should have made myself clearer.|Powinienem był wyrazić się jaśniej. / Powinnam była wyrazić się jaśniej.|Sorry, I should have made myself clearer. I meant this Friday.|Przepraszam, powinnam była wyrazić się jaśniej. Chodziło mi o ten piątek.",
"A heads-up|Informacja z wyprzedzeniem / ostrzeżenie|Thanks for the heads-up about Sam.|Dzięki, że wcześniej daliście mi znać o Samie.",
"A slight change of plan|Drobna zmiana planów|There’s been a slight change of plan. We’re eating at seven.|Nastąpiła drobna zmiana planów. Jemy o siódmej.",
"Make room for someone|Zrobić komuś miejsce|Could you move up a bit and make room for Sam?|Przesuniesz się trochę, żeby zrobić miejsce dla Sama?",
"Have seen better days|Mieć już najlepsze lata za sobą|That chair has seen better days.|To krzesło ma już najlepsze lata za sobą.",
"Have everything under control|Mieć wszystko pod kontrolą|I thought I had everything under control until the lights went out.|Wydawało mi się, że mam wszystko pod kontrolą, dopóki nie zgasło światło.",
"Pull something off|Dokonać czegoś trudnego / poradzić sobie mimo trudności|Dinner for twelve in an hour? I can’t believe you pulled it off!|Kolacja dla dwunastu osób w godzinę? Nie wierzę, że ci się udało!",
"Count on someone|Liczyć na kogoś|I knew I could count on you.|Wiedziałem, że mogę na ciebie liczyć."
]];
const finalQs=[[
["The last biscuit","There’s one biscuit left. You and Grandma both want it. Offer it to her politely.|Zostało jedno ciastko. I ty, i babcia macie na nie ochotę. Zaproponuj babci, żeby je wzięła.","Grandma says, “Let’s share it.” How do you answer?|Babcia mówi „Podzielmy się”. Co odpowiesz?"],
["The wrong present","You open your present and find a mug with Oliver’s name on it. Tell Oliver what happened and ask about his present.|Otwierasz prezent i znajdujesz kubek z imieniem Olivera. Powiedz Oliverowi, co się stało, i zapytaj, co dostał.","Oliver has your present. Ask him to swap.|Oliver ma twój prezent. Zaproponuj zamianę."],
["A new invitation","Invite Jamie to dinner in two sentences. Tell him when to come and what to bring.|Zaproś Jamiego na kolację w dwóch zdaniach. Powiedz, kiedy ma przyjść i co przynieść.","He says, “I can’t cook!” What can he bring instead?|Jamie mówi „Nie umiem gotować!”. Co innego może przynieść?"],
["No lights!","The lights go out during dinner. You have a guitar and a pack of cards. Suggest two activities and ask everyone to choose.|Podczas kolacji gaśnie światło. Masz gitarę i talię kart. Zaproponuj dwie zabawy i poproś wszystkich o wybór.","Grandma chooses cards. Explain who starts and what to do on your turn.|Babcia wybiera karty. Wyjaśnij, kto zaczyna i co robi gracz, gdy przypada jego kolej."],
["The family photo","Alex is taking the family photo, so he can’t be in it. Ask a neighbour to take the photo and tell everyone where to stand.|Alex robi rodzinne zdjęcie, więc nie może na nim być. Poproś kogoś z sąsiedztwa o zrobienie zdjęcia i powiedz wszystkim, gdzie mają stanąć.","Grandma says, “I can’t see Alex in the photo!” Ask two people to move and suggest taking another photo.|Babcia mówi „Nie widzę Alexa na zdjęciu!”. Poproś dwie osoby, żeby się przesunęły, i zaproponuj ponowne zrobienie zdjęcia."]],[
["The invitation","Jamie read “Come if you want” as a polite way of saying “Please don’t come.” How would you rewrite the invitation in twelve words or fewer?|Jamie odebrał „Come if you want” jako uprzejme „Lepiej nie przychodź”. Jak zmienisz zaproszenie, używając najwyżej dwunastu słów?","Jamie replies, “Only if you’re sure.” Say what you’d put in a voice message. Be warm without putting him under pressure.|Jamie odpisuje „Tylko jeśli na pewno tego chcesz”. Powiedz, co nagrasz w odpowiedzi. Okaż serdeczność bez wywierania presji."],
["An honest thank-you","Grandma gives you a scarf she spent three months knitting. You know you’ll never wear it. What could you honestly say that would still make her smile?|Babcia daje ci szalik, który robiła na drutach przez trzy miesiące. Wiesz, że nigdy go nie założysz. Jak szczerze jej podziękujesz, żeby sprawić jej radość?","She offers to knit you a matching hat. How do you turn her down without spoiling the moment?|Babcia proponuje, że dorobi czapkę do kompletu. Jak odmówisz, żeby nie zepsuć tej chwili?"],
["The last-minute guest","Emma has already invited Sam without checking with you. What would you say to make him feel welcome, and what would you say to Emma in private?|Emma zaprosiła już Sama bez uzgodnienia tego z tobą. Jak powitasz go serdecznie, a co powiesz Emmie na osobności?","You find out Sam would have spent Christmas alone. Does that change what you’d say to Emma? Why?|Dowiadujesz się, że Sam spędziłby święta samotnie. Czy to zmienia twoją rozmowę z Emmą? Dlaczego?"],
["Who gets the credit?","Alex raises a glass and says, “I’m glad you all enjoyed the dinner I put together.” You did nearly all the work. How do you respond?|Alex wznosi toast i mówi „Cieszę się, że smakowała wam kolacja, którą przygotowałem”. Prawie cała praca spadła na ciebie. Jak zareagujesz?","Now make the same point with a joke. Could anyone take it the wrong way?|Teraz powiedz to samo żartem. Czy ktoś mógłby źle to odebrać?"],
["The family group chat","You meant to text a friend, “Next year I’m booking a flight.” You sent it to the family group instead. What do you write next?|Wiadomość do znajomego „Za rok rezerwuję lot i wyjeżdżam” przez pomyłkę trafia na rodzinny czat. Co napiszesz teraz?","Grandma replies, “Count me in.” Plan your escape together. Who else gets an invitation?|Babcia odpisuje „Wchodzę w to”. Zaplanujcie wspólną ucieczkę. Kogo jeszcze zaprosicie?"],
["The year we said no","Your family agrees to drop one Christmas tradition next year. Which one would you give up? Make a case for it in thirty seconds.|Rodzina zgadza się zrezygnować za rok z jednej świątecznej tradycji. Którą wybierzesz? Masz trzydzieści sekund, żeby przekonać pozostałych.","Now defend that very tradition from the point of view of someone who loves it.|Teraz obroń tę samą tradycję z perspektywy kogoś, kto ją uwielbia."]]];
const jokes=[
["What do snowmen eat for breakfast?","Frosties!","Frosties to płatki śniadaniowe. Frost oznacza szron lub mróz."],
["What do you call a snowman in summer?","A puddle!","Puddle to kałuża, czyli to, co latem zostaje z bałwana."],
["What do elves learn at school?","The elf-abet!","Połączenie słów elf i alphabet (alfabet)."]];


const speakingHelp=[
 [
  [
   [
    "Would you like…?|Czy masz ochotę na…?",
    "You can have…|Możesz wziąć…",
    "Please, help yourself.|Proszę, częstuj się."
   ],
   [
    "That’s a good idea.|To dobry pomysł.",
    "Let’s cut it in half.|Przekrójmy je na pół."
   ]
  ],
  [
   [
    "I think I’ve got your…|Chyba mam twój…",
    "It’s got your name on it.|Jest na tym twoje imię.",
    "What did you get?|Co dostałeś?"
   ],
   [
    "Can we swap?|Możemy się zamienić?",
    "Here’s yours.|To dla ciebie."
   ]
  ],
  [
   [
    "Would you like to come over for…?|Masz ochotę wpaść na…?",
    "Come round at…|Wpadnij o…",
    "Could you bring…?|Czy możesz przynieść…?"
   ],
   [
    "Don’t worry about it.|Nie przejmuj się tym.",
    "How about bringing… instead?|Może zamiast tego przyniesiesz…?"
   ]
  ],
  [
   [
    "We could…|Moglibyśmy…",
    "How about playing…?|Może zagramy w…?",
    "Which do you prefer?|Co wolicie?"
   ],
   [
    "You go first.|Ty zaczynasz.",
    "When it’s your turn, …|Kiedy przyjdzie twoja kolej, …"
   ]
  ],
  [
   [
    "Could you take a photo of us?|Czy możesz zrobić nam zdjęcie?",
    "Stand next to…|Stań obok…",
    "Can everyone look at the camera?|Czy wszyscy mogą spojrzeć w obiektyw?"
   ],
   [
    "Could you both move a little to the left?|Czy możecie oboje przesunąć się trochę w lewo?",
    "Let’s take another one.|Zróbmy jeszcze jedno."
   ]
  ]
 ],
 [
  [
   [
    "I’d love you to…|Bardzo chcę, żebyś…",
    "It would mean a lot to me if…|Wiele by to dla mnie znaczyło, gdyby…",
    "No pressure.|Nie ma presji."
   ],
   [
    "Sorry, that came out wrong.|Przepraszam, źle to zabrzmiało.",
    "I’d be delighted to see you, but…|Bardzo się ucieszę, jeśli wpadniesz, ale…"
   ]
  ],
  [
   [
    "That was so thoughtful of you.|To bardzo miłe, że o mnie pomyślałaś.",
    "You must have spent ages on…|Na pewno mnóstwo czasu zajęło ci…",
    "What I really appreciate is…|Szczególnie doceniam…"
   ],
   [
    "That’s really kind of you, but…|To bardzo miłe z twojej strony, ale…",
    "I wouldn’t want you to go to all that trouble.|Nie chcę, żebyś zadawała sobie tyle trudu."
   ]
  ],
  [
   [
    "I’m so glad you could make it.|Bardzo się cieszę, że udało ci się przyjść.",
    "We can make room for…|Znajdziemy miejsce dla…",
    "Next time, could you check with me before…?|Czy następnym razem możesz to ze mną uzgodnić, zanim…?"
   ],
   [
    "That puts things in a different light.|To stawia sprawę w innym świetle.",
    "I see why you did it. I’d still appreciate…|Rozumiem, dlaczego to zrobiłaś. Mimo to zależałoby mi na…"
   ]
  ],
  [
   [
    "I’m glad you brought that up.|Dobrze, że o tym wspominasz.",
    "I think it’s only fair to mention…|Myślę, że wypada też wspomnieć o…",
    "I’d like to raise a glass to…|Chcę wznieść toast za…"
   ],
   [
    "So that’s who cooked all that food!|A więc to ty przygotowałeś całe to jedzenie!",
    "It might come across as…|To może zabrzmieć jak…"
   ]
  ],
  [
   [
    "That was meant for…|Ta wiadomość była do…",
    "I didn’t mean to imply that…|Nie chodziło mi o to, że…",
    "What I meant was…|Chodziło mi o to, że…"
   ],
   [
    "How about we head to…?|Może wybierzemy się do…?",
    "Let’s invite … as well because…|Zaprośmy też…, bo…"
   ]
  ],
  [
   [
    "If it were up to me, I’d…|Gdyby to ode mnie zależało, to…",
    "We’d be better off without…|Lepiej by nam było bez…",
    "We could use that time to…|Moglibyśmy wykorzystać ten czas, żeby…"
   ],
   [
    "I’d hate to lose…|Szkoda by mi było stracić…",
    "What makes this tradition special is…|O wyjątkowości tej tradycji decyduje…"
   ]
  ]
 ]
];


