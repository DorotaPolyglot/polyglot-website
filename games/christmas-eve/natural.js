'use strict';
// Natural English. Keys remain identical across versions.
intro[1][1]="Alex took all the name tags off to rewrite them more neatly and promptly forgot which was which. All you've got to go on is what he remembers about wrapping the presents.|Alex zdjął wszystkie zawieszki, żeby ładniej wypisać imiona, i od razu zapomniał, co jest dla kogo. Musi Ci wystarczyć to, co pamięta z pakowania.";
recipe[1]=[
"Tip the flour, butter and sugar into a large bowl and crack in an egg.|Do dużej miski wsyp mąkę i cukier, dodaj masło i wbij jajko.",
"Mix the ingredients, then bring the dough together into a smooth ball.|Wymieszaj składniki i uformuj z ciasta gładką kulę.",
"Dust the worktop with flour and roll the dough out until it’s about as thick as a pound coin.|Oprósz blat mąką i rozwałkuj ciasto na grubość monety jednofuntowej.",
"Cut stars out of the thin sheet of dough and transfer them to a baking tray.|Z cienkiego płata ciasta wytnij gwiazdki i przełóż je na blachę.",
"Slide the tray into a preheated oven and bake until the edges start to turn golden.|Wsuń blachę do nagrzanego piekarnika i piecz, aż brzegi zaczną się rumienić.",
"Once the tray is out of the oven, leave the stars on a wire rack to cool completely before icing them.|Po wyjęciu blachy z piekarnika zostaw gwiazdki na kratce do całkowitego ostygnięcia, zanim pokryjesz je lukrem."
];
giftClues[1]=[
"I put a FRAGILE sticker on just two parcels. One contains the only gift that needs charging. The other contains the one with a handle.|Naklejkę „Ostrożnie!” umieściłem tylko na dwóch paczkach. W jednej jest jedyny prezent wymagający ładowania, a w drugiej ten z uchwytem.",
"Neither Emma's parcel nor Grandma's has a sticker on it.|Ani na paczce Emmy, ani na paczce babci nie ma naklejki.",
"Emma and Ben are the only two who can wear what I've bought them.|Tylko Emma i Ben mogą założyć na siebie to, co im kupiłem.",
"There's one gift per person. All four are different.|Każda osoba dostaje jeden prezent. Wszystkie cztery są różne."
];
evidence[1][0]="I swapped the chair in the hallway with the one in the study. The one that used to be in the study has seen better days. Don't sit on it! The kitchen chairs are all in use.|Zamieniłem miejscami krzesła z przedpokoju i gabinetu. To, które wcześniej stało w gabinecie, ma już najlepsze lata za sobą. Nie siadaj na nim! Wszystkie krzesła kuchenne są zajęte.";
evidence[1][1]="I went for Winter Stories in the end. Grandma's fed up with having to reach for a magnifying glass, and she insists on reading every word exactly as the author wrote it. I found an edition that ticks both boxes.|Ostatecznie wybrałem Winter Stories. Babcia ma dość sięgania po lupę i upiera się, że chce przeczytać każde słowo dokładnie tak, jak napisał je autor. Znalazłem wydanie, które spełnia oba warunki.";
evidence[1][4]="Exactly one symbol goes between the bell and the snowflake.\nThe Christmas tree follows the bell immediately.\nThe snowflake and the Christmas tree mustn't be next to each other.|Między dzwonkiem a płatkiem śniegu jest dokładnie jeden symbol.\nChoinka znajduje się bezpośrednio po dzwonku.\nPłatek śniegu i choinka nie mogą ze sobą sąsiadować.";
const giftWhy=[
"Think about the two things you can wear. Which one would you need to plug in?|Pomyśl o dwóch rzeczach, które można założyć. Którą trzeba podłączyć do prądu?",
"Ben's parcel has a sticker. His present also has to be something he can wear.|Paczka Bena ma naklejkę. Jego prezent musi też dać się założyć.",
"Grandma's parcel has no sticker. Could she wear the gift you've chosen? Only two people can do that.|Na paczce babci nie ma naklejki. Czy może założyć wybrany prezent? Tylko dwie osoby mogą to zrobić.",
"Oliver's parcel has a sticker, but his gift isn't something he can wear.|Na paczce Olivera jest naklejka, ale jego prezentu nie da się założyć."
];
chats[1][0][1][2]="Honestly, I’m happy to leave it entirely up to you.|Naprawdę, decyzję zostawiam tobie.";
chats[1][0][2][2]="I know it's up to me. I just can't tell whether you'd actually like me there.|Wiem, że to moja decyzja. Po prostu nie wiem, czy naprawdę chcesz, żebym tam był.";
chats[1][1][1][2]="Well, at least you know what I meant now.|No cóż, przynajmniej teraz wiesz, o co mi chodziło.";
chats[1][1][2][2]="I do. I just feel a bit silly for asking now.|Tak. Tylko teraz trochę mi głupio, że zapytałem.";
const repairChoices=[
 [fixes[0],"Sorry about the confusion. Let me know what you decide.|Przepraszam za zamieszanie. Daj znać, co zdecydujesz.","No rush. I'll keep a seat free in case you change your mind.|Nie ma pośpiechu. Zostawię wolne miejsce, gdybyś zmienił zdanie."],
 [fixes[1],"I’m sorry you took it that way. Shall we say six?|Przykro mi, że tak to odebrałeś. To co, umawiamy się na szóstą?","You’ve had a long day. Let’s forget about it and enjoy tonight.|Masz za sobą długi dzień. Zapomnijmy o tym i cieszmy się wieczorem."]
];
const repairFeedback=[
 "You're still leaving the decision to Jamie. He wants to know how you feel about him coming.|Nadal zostawiasz decyzję Jamiemu. On chce wiedzieć, czy zależy Ci na jego obecności.",
 "That puts the misunderstanding down to Jamie. Try taking some responsibility for how your message sounded.|Tak przerzucasz winę za nieporozumienie na Jamiego. Spróbuj wziąć część odpowiedzialności za to, jak zabrzmiała Twoja wiadomość."
];
call[1][2][2]="We should be able to squeeze him in, provided nobody else decides to turn up.|Pewnie jakoś go wciśniemy, o ile nikt więcej nie postanowi się pojawić.";
const dilemma=[
 {ask:"Three guests will sit in a row along one side of the table. Read Jamie’s note in your notebook. Which order works, starting at the window?|Trzy osoby usiądą obok siebie po jednej stronie stołu. Przeczytaj wiadomość Jamiego w notatniku. W jakiej kolejności powinny usiąść, licząc od okna?",
 choices:seats,
 why:["Sam would be next to Emma, but what else did Jamie promise him?|Sam siedziałby obok Emmy, ale co jeszcze obiecał mu Jamie?","Sam and Emma are together. Has Jamie got the seat he wanted?|Sam i Emma siedzą obok siebie. A czy Jamie ma miejsce, które sobie upatrzył?"]},
 null,
 {ask:"Alex moved two chairs before he left. Which one can you safely bring to the dining room now? Check his kitchen note.|Alex przestawił dwa krzesła przed wyjściem. Które można teraz bezpiecznie przynieść do jadalni? Sprawdź jego notatkę z kuchni.",
 choices:["The one currently in the hallway.|To, które teraz stoi w przedpokoju.","The one currently in the study.|To, które teraz stoi w gabinecie.","One of the chairs currently in the kitchen.|Jedno z krzeseł, które teraz stoją w kuchni."],
 why:["That's where the damaged chair ended up after the swap. Pay attention to “used to be”.|Tam po zamianie trafiło uszkodzone krzesło. Zwróć uwagę na „used to be”.","","Those seats are already taken. Which of the two chairs changed rooms without needing repairs?|Te miejsca są zajęte. Które z dwóch przestawionych krzeseł nie wymaga naprawy?"]},
 {ask:"Alex left a note on the fridge. “There's a cupboard on either side of the fridge. As you face it, the glasses are on your right. The spare plates are in the other cupboard, directly beneath the serving bowls. Each cupboard has two shelves.” Which shelf should you check?|Alex zostawił notatkę na lodówce. „Po obu stronach lodówki jest po jednej szafce. Gdy stoisz przodem do lodówki, szklanki masz po prawej. Zapasowe talerze są w drugiej szafce, bezpośrednio pod miskami do serwowania. W każdej szafce są dwie półki”. Na której półce poszukasz talerzy?",
 choices:["The top shelf of the left-hand cupboard.|Górna półka w lewej szafce.","The bottom shelf of the right-hand cupboard.|Dolna półka w prawej szafce.","The bottom shelf of the left-hand cupboard.|Dolna półka w lewej szafce.","The top shelf of the right-hand cupboard.|Górna półka w prawej szafce."],
 why:["You've found the serving bowls. What does “beneath” tell you?|Masz miski do serwowania. Co oznacza „beneath”?","You've got the height right. Which cupboard did Alex rule out?|Wysokość się zgadza. Którą szafkę wykluczył Alex?","","Check both details. Which side are the glasses on, and what's above the plates?|Sprawdź obie informacje. Po której stronie są szklanki i co jest nad talerzami?"]}
];
searchMsg[1]="I hid the instructions for opening the chest behind my copy of Grandma’s present. Trouble is, I’ve got four editions. I scribbled a reminder on the order form and left it in the top drawer where I do my accounts.|Instrukcję otwarcia skrzyni schowałem za swoim egzemplarzem książki, którą dostanie babcia. Problem w tym, że mam cztery wydania. Na zamówieniu zanotowałem coś dla przypomnienia. Znajdziesz je w górnej szufladzie, tam gdzie zajmuję się rachunkami.";
const orderSlip="I’d have gone for the hardback if Grandma hadn’t asked for something lighter to take on the train. That change of plan saved me four pounds!|Wybrałbym twardą oprawę, gdyby babcia nie poprosiła o coś lżejszego do czytania w pociągu. Dzięki tej zmianie planów zaoszczędziłem cztery funty!";
const deskHints=["What furniture would you use to sit down and sort out bills?|Przy jakim meblu można usiąść i zająć się rachunkami?","Drawer = szuflada · Do your accounts = zajmować się rachunkami","Match the desk to its number, then look for the books.|Połącz biurko z jego numerem, a potem poszukaj książek."];
const shelfHints=["Where would Alex keep four copies of the same book?|Gdzie Alex mógłby trzymać cztery egzemplarze tej samej książki?","Shelf = półka · Edition = wydanie","Look for rows of books behind the chair.|Poszukaj rzędów książek za fotelem."];
const editions=[
 ["Pine Press","Large print · Paperback · Abridged for younger readers|Duży druk · Miękka oprawa · Wersja skrócona dla młodszych czytelników"],
 ["Holly Press","Large print · Paperback · Unabridged text|Duży druk · Miękka oprawa · Tekst bez skrótów"],
 ["Ivy Press","Standard print · Paperback · Complete original text|Standardowy druk · Miękka oprawa · Pełny tekst oryginału"],
 ["Cedar Press","Large print · Hardback · Complete original text|Duży druk · Twarda oprawa · Pełny tekst oryginału"]
];
const bookWhy=["The cover and print size fit. What did the editor leave out?|Oprawa i wielkość druku się zgadzają. Co pominął redaktor?","","The wording and cover fit. What might Grandma still have to reach for?|Tekst i oprawa się zgadzają. Po co babcia nadal musiałaby sięgać?","Did Alex buy that binding, or did he only consider it? Read “I’d have gone for…” again.|Czy Alex wybrał tę oprawę, czy tylko ją rozważał? Przeczytaj jeszcze raz fragment „I’d have gone for…”."]; 
const extraHints={
 1:["Sort the parcels into two groups according to their stickers.|Podziel paczki według tego, czy mają naklejkę.","Which item can be worn AND needs charging?|Który przedmiot da się założyć i trzeba go ładować?","Ben has a sticker and can wear his gift. Which other person has a sticker, and which of the two marked parcels is left?|Ben ma naklejkę i może założyć swój prezent. Kto jeszcze ma naklejkę i która z dwóch oznaczonych paczek zostaje?"],
 4:["Two clues come from Grandma. A third comes from the order form.|Babcia podaje dwie wskazówki. Trzecią znajdziesz na zamówieniu.","Abridged = skrócony · Binding = oprawa · I’d have gone for = Wybrałbym","The hardback was Alex’s first idea. He changed his mind. Now rule out small print and cuts to the text.|Alex początkowo myślał o twardej oprawie, ale zmienił zdanie. Wyklucz też drobny druk i skróty w tekście."],
 5:["Treat two symbols as a pair whose order can't change.|Potraktuj dwa symbole jako parę o ustalonej kolejności.","Immediately after means there is no gap. One symbol between means the positions differ by two.|„Immediately after” oznacza bezpośrednio po. Jeden symbol pomiędzy oznacza różnicę dwóch pozycji.","Try the bell in third place. Where must the snowflake go if there is exactly one symbol between them?|Spróbuj umieścić dzwonek na trzeciej pozycji. Gdzie wtedy musi być płatek, skoro dzieli je dokładnie jeden symbol?"]
};
const mealHints=[
 ["The first name is the person closest to the window.|Pierwsze imię oznacza osobę najbliżej okna.","Have your eye on something = upatrzyć sobie coś · Be stuck between = utknąć między","Work out which two people need the seats at either end.|Ustal, które dwie osoby potrzebują miejsc na obu końcach rzędu."],
 ["Count only the items you could use straight away.|Policz tylko rzeczy, których możesz użyć od razu.","All but one = wszystkie oprócz jednej · Half a dozen = sześć","You need six of each. Leave out anything damaged, wet or dirty.|Potrzebujesz po sześć sztuk. Pomiń rzeczy uszkodzone, mokre lub brudne."],
 ["Which chair was damaged before the swap?|Które krzesło było uszkodzone przed zamianą?","Used to be = kiedyś stało · Swap = zamienić miejscami","Follow the chair that was in the hallway before the swap. Where is it now?|Sprawdź, dokąd trafiło krzesło, które przed zamianą stało w przedpokoju."],
 ["Work out the side first, then the height.|Najpierw ustal stronę, potem wysokość.","On either side = po obu stronach · Beneath = pod","Reach down on the left.|Sięgnij nisko po lewej."],
 ["Emma is worried about causing trouble.|Emma martwi się, że sprawia kłopot.","Make room for = zrobić miejsce dla · Provided = pod warunkiem że","Two replies reassure Emma. Avoid making a dig about extra guests.|Dwie odpowiedzi uspokoją Emmę. Unikaj uszczypliwości o dodatkowych gościach."]
];
evidence[0][0]="The chair by the front door is broken. All the kitchen chairs are in use. Take the chair from the room where Alex works at his desk.|Krzesło przy drzwiach wejściowych jest zepsute. Wszystkie krzesła kuchenne są zajęte. Weź krzesło z pokoju, w którym Alex pracuje przy biurku.";
evidence[0][1]="Grandma’s book is full of short tales about the coldest season of the year. There’s another copy in the study. Look behind it later.|Książka babci to zbiór krótkich opowieści o najzimniejszej porze roku. Drugi egzemplarz jest w gabinecie. Zajrzyj później za niego.";

speech[1][1]="Which clue helped you identify Ben’s present? If Alex couldn’t remember who had the stickers, could you still solve the puzzle? Explain.";
speech[1][3]="A British friend at a Polish Christmas Eve dinner points to the extra place and whispers, “Are we still waiting for someone?” How would you explain the tradition and make them feel welcome?";
speech[1][4]="A shop assistant offers you the Cedar Press edition. How would you turn it down politely and explain what Grandma needs?";


giftClues[0][1]="Ben can listen to music with his present.|Dzięki swojemu prezentowi Ben może słuchać muzyki.";
hints[1][1]="To wear = nosić na sobie · Listen to = słuchać";
hints[4][1]="Tale = opowieść · Season = pora roku";
chats[1][1][1][0]="No worries. I should have made myself clearer.|Nie ma sprawy. To ja wyraziłem się niejasno.";
chats[1][1][1][1]="Don’t worry about it. Text messages can be tricky.|Nie przejmuj się. SMS-y łatwo źle zrozumieć.";


const simpleTableHints=[
["Read Jamie’s note in your notebook.|Przeczytaj wiadomość Jamiego w notatniku.","By the window = przy oknie · Between = między","Who wants the middle seat? Whose name comes first?|Kto chce siedzieć w środku? Czyje imię będzie pierwsze?"],
["Count the items in each group.|Policz rzeczy w każdej grupie.","One more = jeszcze jeden · A tray = taca","Choose the groups with only five items.|Wybierz grupy, w których jest tylko pięć sztuk."],
["Check Alex’s kitchen note.|Sprawdź notatkę Alexa z kuchni.","A spare chair = dodatkowe krzesło","Where does Alex work at his desk?|Gdzie Alex pracuje przy biurku?"],
["Which thing keeps milk cold?|Co chłodzi mleko?","Next to = obok","Look beside the fridge.|Sprawdź obok lodówki."],
["Emma wants to know if Sam is welcome.|Emma chce wiedzieć, czy Sam jest mile widziany.","Not at all = ależ skąd","Choose a friendly reply that offers a solution.|Wybierz życzliwą odpowiedź, która podsuwa rozwiązanie."]];

