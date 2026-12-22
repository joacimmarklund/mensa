/* Kursinnehåll. demo(typ, regler, frö) ritar en löst matris. quiz: [fråga, rätt svar, tre fel svar, förklaring]. */
const demo = (typ, regler, fro, text) => `<figure class="demo" data-demo='${JSON.stringify({ typ, regler, fro })}'><figcaption>${text || ""}</figcaption></figure>`;
const KURS = {
personer: [
 { ini: "FG", namn: "Alfred Binet", ar: "1857–1911", f: "Mental ålder", t: "Tog 1905 fram det första praktiska begåvningstestet tillsammans med Théodore Simon, för att hitta skolbarn som behövde stöd.", mod: "m1" },
 { ini: "CS", namn: "Charles Spearman", ar: "1863–1945", f: "g – den generella faktorn", t: "Såg att den som är bra på en sorts tankeuppgift ofta är bra på andra. Figurtest har ett starkt samband med det gemensamma, g.", mod: "m1" },
 { ini: "RC", namn: "Raymond Cattell", ar: "1905–1998", f: "Gf och Gc", t: "Skilde på flytande intelligens (lösa nya problem) och kristalliserad (det man lärt sig). Figurtest siktar på den flytande.", mod: "m1" },
 { ini: "JR", namn: "John C. Raven", ar: "1902–1970", f: "3 × 3 − 1 = ?", t: "Publicerade Progressive Matrices 1938. Matrisen med en saknad ruta är fortfarande urtypen för figurtest.", mod: "m2" },
 { ini: "ÉG", namn: "Évariste Galois", ar: "1811–1832", f: "r⁸ = 1 vid 45° vridning", t: "La grunden till gruppteorin, matematiken om symmetri. Åtta vridningar om 45° och du är tillbaka där du började.", mod: "m4" },
 { ini: "LE", namn: "Leonhard Euler", ar: "1707–1783", f: "ABC / BCA / CAB", t: "Studerade latinska kvadrater, där varje symbol finns en gång per rad och kolumn. Det är regeln ”fördelning av tre”.", mod: "m5" },
 { ini: "GB", namn: "George Boole", ar: "1815–1864", f: "x + y − 2xy", t: "Gjorde logik till algebra. Uttrycket ovan är XOR: sant när exakt en av x och y är sann.", mod: "m7" },
 { ini: "PC", namn: "Patricia Carpenter", ar: "Carnegie Mellon, 1990", f: "Fem regeltyper", t: "Visade 1990, med Marcel Just och Peter Shell, att Ravens svåra matriser byggs av några få regeltyper och att det svåra är att hålla flera i huvudet samtidigt.", mod: "m9" },
 { ini: "JF", namn: "James Flynn", ar: "1934–2020", f: "≈ +3 IQ per årtionde", t: "Visade att resultaten på intelligenstest steg under 1900-talet i många länder. Därför måste test normeras om.", mod: "m1" }
],
moduler: [
{ id: "m1", nr: 1, tid: "ca 1,5 h", titel: "Testet och vad träning kan ge", ingress: "Vad du möter på testdagen, vad resultatet betyder och vad som är rimligt att hoppas på.", lab: "skala",
 mal: ["beskriva hur Mensa Sveriges test går till", "förklara vad 98:e percentilen betyder", "läsa IQ-tal på olika skalor", "skilja på vana vid testet och själva begåvningen"],
 teori: `<h2>Så går testet till</h2><p>Mensa Sverige tar in medlemmar som hör till de två procent av befolkningen som får högst resultat på ett godkänt intelligenstest. Föreningens eget test är övervakat, skrivs på plats och består av figurer. Du behöver inte räkna, läsa eller kunna fakta.</p>
<table class="stack"><thead><tr><th>Fråga</th><th>Svar</th></tr></thead><tbody><tr><td>Uppgifter</td><td>45 logiska figuruppgifter på 20 minuter</td></tr><tr><td>Tidsåtgång</td><td>Ungefär en timme med instruktioner</td></tr><tr><td>Ålder</td><td>Minst 18 år (för yngre finns särskilda vägar)</td></tr><tr><td>Avgift</td><td>495 kronor</td></tr><tr><td>Ta med</td><td>Fotolegitimation</td></tr></tbody></table>
<p class="note">Uppgifter hämtade i december 2026. Åldern, avgiften och legitimationskravet kommer från <a href="https://mensa.se/intelligenstest/fragor-och-svar-om-intelligenstest/">Mensa Sveriges frågor och svar</a>. Antalet uppgifter och tiden är beskrivna av bland andra <a href="https://www.svt.se/nyheter/inrikes/mensa-monstrar-fler-medlemmar">SVT</a> och <a href="https://mensa.no/iq-test/">Mensa Norge</a>. Kontrollera alltid på mensa.se innan du bokar.</p>
<h2>Vad 98:e percentilen betyder</h2><p>Percentilen säger hur stor andel av befolkningen som får ett lägre resultat. 98:e percentilen betyder att ungefär 98 av 100 ligger under dig. IQ-talet är bara ett sätt att skriva det på en skala där medelvärdet är 100.</p>
<div class="box def"><h4>Samma prestation, olika siffror</h4><p>IQ = 100 + z · standardavvikelse. Gränsen ligger vid z ≈ 2,05. Med standardavvikelsen 15 blir det IQ 131, med 24 blir det IQ 149. Ange därför alltid skalan när du jämför.</p></div>
<h2>Vad träning kan ge</h2><p>Forskningen är ganska samstämmig om att man blir bättre på testet av att ha gjort liknande test.</p><ul><li>En <a href="https://ecommons.cornell.edu/server/api/core/bitstreams/4fbba765-0d9c-4940-8492-66fecaca5227/content">sammanställning av 50 studier</a> fann en genomsnittlig förbättring på 0,26 standardavvikelser vid omtest. Det motsvarar ungefär 4 IQ-poäng.</li><li>En <a href="https://www.gwern.net/doc/iq/2018-scharfen.pdf">senare och större analys</a> såg ingen ytterligare ökning efter det tredje testtillfället.</li><li>I en <a href="https://eric.ed.gov/?id=EJ927466">studie av just figurmatriser</a> gav träning mer än bara omtest, men skillnaderna mellan personer var stora.</li></ul>
<div class="box tip"><h4>En ärlig förväntan</h4><p>Kursen gör dig van vid uppgiftstypen, reglerna och tidspressen. Då får testet mäta hur du tänker och inte hur ovan du är. Den höjer troligen inte din begåvning i stort, och den lovar inget medlemskap.</p></div>`,
 ex: [["enkel", { s: "row", f: "col" }, 11], ["antal", { n: "prog" }, 5]], ova: null,
 quiz: [
 ["Vad krävs för att få bli medlem i Mensa?", "Ett resultat i de översta två procenten", "Ett resultat i de översta tio procenten", "Alla rätt på föreningens eget test", "En akademisk examen och ett godkänt test", "Gränsen är 98:e percentilen på ett godkänt test."],
 ["Vad betyder 98:e percentilen?", "Ungefär 98 % av befolkningen får lägre resultat", "Du har svarat rätt på 98 % av uppgifterna", "Ditt IQ är 98 på testets skala", "Du är säkrare än 98 % på dina egna svar", "Percentiler jämför med andra människor. De säger inget om andelen rätta svar."],
 ["Anna har IQ 149 på en skala med standardavvikelsen 24. Vad motsvarar det med standardavvikelsen 15?", "Ungefär 131", "Ungefär 149", "Ungefär 140", "Ungefär 119", "z = 49/24 ≈ 2,04 och 100 + 2,04 · 15 ≈ 131."],
 ["Hur lång tid har du i snitt per uppgift om du ska hinna 45 uppgifter på 20 minuter?", "Knappt 27 sekunder", "Precis 45 sekunder", "Drygt en minut", "Ungefär 15 sekunder", "20 · 60 / 45 ≈ 26,7 sekunder."],
 ["Vad visar forskningen om att göra liknande test flera gånger?", "Resultatet stiger något, men effekten planar ut", "Resultatet påverkas inte alls av vana", "Resultatet stiger lika mycket varje gång", "Resultatet sjunker eftersom man tröttnar", "Effekten är måttlig och planar ut efter ungefär tre tillfällen."],
 ["Vad menas med flytande intelligens?", "Förmågan att lösa nya problem utan förkunskaper", "Förmågan att minnas fakta från skolan", "Förmågan att uttrycka sig ledigt i tal och skrift", "Förmågan att lära sig nya språk som vuxen", "Cattell skilde flytande intelligens från kristalliserad, det vill säga inlärd kunskap."]] },
{ id: "m2", nr: 2, tid: "ca 2 h", titel: "Att se: attribut och grundregler", ingress: "Lär dig bryta ner en figur i egenskaper och hitta det som är lika i rad och kolumn.", lab: "regler", typer: ["enkel", "dubbel", "antal"],
 mal: ["räkna upp de egenskaper som kan ändras", "läsa matrisen både radvis och kolumnvis", "förutsäga svaret innan du tittar på alternativen"],
 teori: `<h2>Titta efter egenskaper, inte figurer</h2><p>En ovan testtagare ser ”en liten grå triangel”. En van ser tre egenskaper: form, storlek och fyllning. Varje egenskap kan följa sin egen regel. Gå igenom samma lista varje gång:</p><ol><li><b>Form</b> – vilken figur är det?</li><li><b>Antal</b> – hur många?</li><li><b>Storlek</b> – liten, mellan eller stor?</li><li><b>Fyllning</b> – vit, grå eller svart?</li><li><b>Riktning</b> – har den vridits eller speglats?</li><li><b>Plats</b> – har något flyttats?</li></ol>
<h2>Den enklaste regeln: samma</h2><p>Börja med det som inte ändras. Om formen är likadan i hela raden vet du redan svarets form. Kolla sedan kolumnen på samma sätt.</p>
${demo("enkel", { s: "row", f: "col" }, 4, "Formen är samma i raden. Fyllningen är samma i kolumnen.")}
<div class="box def"><h4>Grundmetoden i fyra steg</h4><ol><li>Läs rad 1 från vänster till höger. Vad ändras och vad är lika?</li><li>Pröva regeln på rad 2. Stämmer den inte är regeln fel.</li><li>Använd regeln på rad 3 och bestäm hur svaret ska se ut.</li><li>Leta upp det bland alternativen. Ser du inget mönster, läs kolumnerna.</li></ol></div>
<div class="box tip"><h4>Rad 2 är ditt facit</h4><p>Rad 1 ger en gissning och rad 2 avgör om den håller. Hoppar du över kontrollen fastnar du lätt för ett svar som bara nästan stämmer.</p></div>`,
 ex: [["enkel", { s: "col", z: "row" }, 21], ["dubbel", { o: "row", s: "col" }, 22], ["dubbel", { o: "row", s: "col", f: "row" }, 23]],
 quiz: [
 ["Vad är rad 2 främst till för?", "Att pröva regeln du såg i rad 1", "Att ge en ny regel som gäller rad 3", "Att visa vilka svar som är fel", "Att göra uppgiften svårare att läsa", "En regel som inte håller i rad 2 är fel regel."],
 ["Formen är samma i varje rad och fyllningen samma i varje kolumn. Varifrån hämtar du svarets fyllning?", "Från rutorna ovanför i kolumn 3", "Från rutorna till vänster i rad 3", "Från rutan i mitten av matrisen", "Från rutan högst upp till vänster", "Det som är lika i kolumnen läser du av i kolumn 3."],
 ["Varför bör du bestämma svaret innan du tittar på alternativen?", "Fel alternativ är gjorda för att nästan stämma", "Alternativen är för små för att hinna läsas", "Alternativen visas först när tiden går ut", "Rätt svar står alltid sist bland alternativen", "Vet du hur svaret ska se ut lockas du inte av det som nästan är rätt."],
 ["Vilken är en egenskap i listan att gå igenom?", "Riktning", "Upphovsman", "Svårighetsgrad", "Uppgiftens nummer", "Listan är form, antal, storlek, fyllning, riktning och plats."],
 ["Du ser inget mönster i raderna efter några sekunder. Vad gör du först?", "Läser matrisen kolumnvis", "Väljer alternativ A direkt", "Börjar om från uppgift 1", "Räknar alla linjer i hela matrisen", "Många regler syns tydligare på andra hållet."],
 ["Vad letar du bäst efter allra först?", "Det som inte ändras", "Den svåraste figuren", "Det ovanligaste alternativet", "Den största rutan", "Det som är lika låser en egenskap direkt och gör resten enklare."]] },
{ id: "m3", nr: 3, tid: "ca 2 h", titel: "Stegvis förändring", ingress: "Något ökar, minskar, växer eller mörknar med lika stora steg.", lab: "regler", typer: ["antal", "enkel"],
 mal: ["känna igen en stegvis förändring", "bestämma stegets storlek och riktning", "skilja den från andra regler med tal"],
 teori: `<h2>Lika stora steg</h2><p>I en stegvis förändring (progression) ändras en egenskap lika mycket mellan varje ruta. Antalet går 2, 3, 4. Storleken går liten, mellan, stor. Fyllningen går vit, grå, svart.</p>
${demo("antal", { n: "prog", s: "row" }, 9, "Antalet ändras med lika stora steg i varje rad. Formen är samma i raden.")}
<h2>Bestäm steget två gånger</h2><p>Räkna skillnaden mellan ruta 1 och 2, och sedan mellan ruta 2 och 3. Är de lika har du en progression. Raderna kan börja på olika tal, men steget är detsamma.</p>
<div class="box def"><h4>Formeln</h4><p>Med a i ruta 1 och b i ruta 2 blir ruta 3 lika med b + (b − a) = 2b − a.</p></div>
<h2>Vanliga förväxlingar</h2><ul><li><b>1, 2, 3</b> kan vara steg om ett, men också addition (1 + 2 = 3). Rad 2 avgör: 2, 3, 4 är steg och 2, 3, 5 är addition.</li><li><b>Minskning</b> är lika vanlig som ökning.</li><li><b>Steg i kolumnen</b> förekommer också. Ser raderna slumpmässiga ut, läs nedåt.</li></ul>`,
 ex: [["antal", { n: "prog" }, 31], ["enkel", { z: "prog", f: "row", s: "row" }, 32], ["antal", { n: "prog", f: "prog", s: "row" }, 33]],
 quiz: [
 ["En rad har 7, 5 och ? figurer. Regeln är stegvis förändring. Hur många är det i sista rutan?", "3", "2", "4", "12", "Steget är −2, så 5 − 2 = 3."],
 ["Rad 1 har 1, 2, 3 figurer och rad 2 har 2, 3, 5. Vilken regel gäller?", "Addition", "Stegvis förändring", "Fördelning av tre", "Samma i raden", "1 + 2 = 3 och 2 + 3 = 5. Steget är inte lika stort i rad 2."],
 ["Fyllningen går vit, grå och ? i varje rad. Vad är troligast?", "Svart", "Vit", "Grå", "Randig", "Fyllningen mörknar ett steg i taget."],
 ["Vad måste vara lika i alla rader vid en stegvis förändring?", "Stegets storlek", "Startvärdet", "Figurens form", "Slutvärdet", "Raderna får börja olika så länge steget är detsamma."],
 ["Ruta 1 har a figurer och ruta 2 har b. Vad har ruta 3 vid stegvis förändring?", "2b − a", "a + b", "2a − b", "b − a", "Du lägger till skillnaden b − a en gång till."],
 ["Raderna ser slumpmässiga ut men kolumn 1 går 1, 2, 3 uppifrån och ner. Vad prövar du?", "Steg i kolumnerna", "Addition i raderna", "Vridning i diagonalen", "Att räkna alla figurer", "Regeln kan gälla nedåt i stället för åt höger."]] },
{ id: "m4", nr: 4, tid: "ca 2 h", titel: "Vridning", ingress: "Följ en figur som vrids med- eller moturs, 45, 90 eller 135 grader i taget.", lab: "regler", typer: ["rot", "klocka"],
 mal: ["bestämma vridningens vinkel och riktning", "använda klockan som hjälp i huvudet", "skilja vridning från spegling"],
 teori: `<h2>Tänk klocka</h2><p>Välj en tydlig del av figuren, till exempel pilens spets, och läs av den som en visare. Går spetsen från 12 till 3 har den vridits 90° medurs. Då behöver du inte vrida hela bilden i huvudet.</p>
${demo("rot", { r: "prog" }, 3, "Samma vridning mellan varje ruta i raden.")}
<table><thead><tr><th>Från 12 till</th><th>Vinkel</th><th>Steg om 45°</th></tr></thead><tbody><tr><td>halv två</td><td>45°</td><td>1</td></tr><tr><td>3</td><td>90°</td><td>2</td></tr><tr><td>halv fem</td><td>135°</td><td>3</td></tr><tr><td>6</td><td>180°</td><td>4</td></tr></tbody></table>
<div class="box def"><h4>Två riktningar</h4><p>135° medurs är samma sak som 225° moturs. Välj alltid den kortaste vägen, så blir det lättare att räkna.</p></div>
<h2>Vridning eller spegling?</h2><p>En vriden figur går att få tillbaka genom att snurra papperet. Det går inte med en speglad. Kontrollera med en figur som är olika på båda sidor, till exempel en flagga: pekar flaggduken åt fel håll när stången står upp är den speglad.</p>
<div class="box tip"><h4>Två saker som rör sig</h4><p>Har figuren både en visare och en prick, följ dem var för sig. Bestäm visarens läge först och stryk alternativ. Ta sedan pricken.</p></div>`,
 ex: [["rot", { r: "prog", a: "row" }, 41], ["rot", { r: "prog", a: "row", f: "prog" }, 42], ["klocka", { h: "prog", g: "prog" }, 43]],
 quiz: [
 ["En pil pekar mot 12, sedan mot 3. Vart pekar den i nästa ruta om vridningen fortsätter?", "Mot 6", "Mot 9", "Mot 12", "Mot 3", "Den vrids 90° medurs per steg."],
 ["Hur många vridningar om 45° går det på ett helt varv?", "8", "4", "6", "12", "360 / 45 = 8."],
 ["135° medurs är detsamma som …", "225° moturs", "135° moturs", "45° moturs", "315° medurs", "Tillsammans blir vägarna ett varv: 135 + 225 = 360."],
 ["En flagga har hamnat med duken på andra sidan fast stången fortfarande står upp. Vad har hänt?", "Den har speglats", "Den har vridits 90°", "Den har vridits 180°", "Den har vridits 45°", "Ingen vridning flyttar duken till andra sidan med stången kvar uppåt."],
 ["En prick står på klockan 9, sedan halv elva, sedan 12. Hur stort är steget?", "45° medurs", "90° medurs", "45° moturs", "135° medurs", "Från 9 till 12 är det 90°, fördelat på två steg."],
 ["Vad är enklast när en visare och en prick rör sig olika?", "Att följa dem var för sig", "Att följa båda samtidigt", "Att bara titta på pricken", "Att räkna alla linjer", "En sak i taget låter dig stryka alternativ efter hand."]] },
{ id: "m5", nr: 5, tid: "ca 2 h", titel: "Fördelning av tre", ingress: "Samma tre finns i varje rad, bara i olika ordning. Hitta den som saknas.", lab: "regler", typer: ["enkel", "dubbel", "antal"],
 mal: ["känna igen regeln på några sekunder", "använda uteslutning för varje egenskap", "hantera två eller tre fördelningar samtidigt"],
 teori: `<h2>Vem saknas?</h2><p>Varje rad innehåller samma tre värden, till exempel cirkel, kvadrat och stjärna, men i olika ordning. I rad 3 ser du två av dem. Svaret är den tredje. Regeln kallas också latinsk kvadrat och påminner om sudoku.</p>
${demo("enkel", { s: "lat" }, 8, "Varje form finns en gång i varje rad och en gång i varje kolumn.")}
<div class="box def"><h4>Så känner du igen den</h4><p>Alla tre rutorna i raden är olika, men det finns ingen riktning i ändringen. Titta sedan i rad 2: samma tre igen. Då är det en fördelning.</p></div>
<h2>Flera fördelningar samtidigt</h2><p>Form, fyllning och antal kan ha var sin fördelning. Lös dem en i taget och stryk alternativ efter varje steg.</p>
${demo("dubbel", { o: "lat", s: "lat", f: "lat" }, 6, "Tre fördelningar på en gång: ytterform, innerform och fyllning.")}
<div class="box tip"><h4>Två rader räcker inte alltid</h4><p>Även kolumn 3 har två av tre värden. Är du osäker i raden kan du kontrollera svaret i kolumnen.</p></div>`,
 ex: [["enkel", { s: "lat", f: "lat" }, 51], ["antal", { n: "lat", s: "lat" }, 52], ["dubbel", { o: "lat", s: "lat", f: "lat" }, 53]],
 quiz: [
 ["Rad 1: cirkel, kors, stjärna. Rad 2: kors, stjärna, cirkel. Rad 3: stjärna, cirkel, ?", "Kors", "Stjärna", "Cirkel", "Kvadrat", "Kors är den enda av de tre som saknas i rad 3."],
 ["Vad skiljer fördelning av tre från stegvis förändring?", "Ordningen har ingen riktning", "Värdena är alltid större", "Regeln gäller bara former", "Den finns bara i kolumner", "I en progression ändras värdet lika mycket varje gång. I en fördelning spelar ordningen ingen roll."],
 ["Vad är en latinsk kvadrat?", "Varje symbol finns en gång per rad och kolumn", "Varje rad är en kopia av raden ovanför", "Varje ruta har fyra lika långa sidor", "Varje kolumn innehåller en enda symbol", "Det är just den egenskapen som gör att du kan utesluta."],
 ["Rad 3 har 2 och 5 figurer. Raderna ovanför har 2, 4 och 5 i olika ordning. Hur många saknas?", "4", "3", "7", "8", "Mängden är 2, 4 och 5. Fyran saknas."],
 ["Både form och fyllning har en fördelning. Hur gör du effektivast?", "Löser en och stryker alternativ, sedan den andra", "Försöker se båda i samma ögonblick", "Gissar formen och kontrollerar fyllningen", "Räknar antalet svarta figurer i matrisen", "En egenskap i taget belastar arbetsminnet mindre."],
 ["Hur kontrollerar du ett svar snabbt?", "Med de två rutorna ovanför i kolumn 3", "Genom att jämföra med mittenrutan", "Genom att räkna alternativen", "Med rutan längst upp till vänster", "I en latinsk kvadrat måste även kolumnen innehålla alla tre."]] },
{ id: "m6", nr: 6, tid: "ca 2 h", titel: "Lägga ihop och dra ifrån", ingress: "Ruta 1 och ruta 2 bygger tillsammans ruta 3, i antal eller som bilder.", lab: "regler", typer: ["antal", "linjer", "prickar"],
 mal: ["räkna med antal i en rad", "lägga bilder ovanpå varandra i huvudet", "se när något i stället har tagits bort"],
 teori: `<h2>Räkna med antal</h2><p>Antalet i ruta 1 plus antalet i ruta 2 blir ruta 3. Eller minus. Regeln avslöjar sig när ruta 3 är störst i alla rader (plus) eller när ruta 1 är störst (minus).</p>
${demo("antal", { n: "add" }, 7, "Antalet i ruta 1 plus antalet i ruta 2.")}
<h2>Lägg bilderna ovanpå varandra</h2><p>Tänk att varje ruta är ritad på genomskinlig plast. Lägg ruta 1 på ruta 2. Allt som syns hamnar i ruta 3.</p>
${demo("linjer", { m: "join" }, 5, "Linjerna i ruta 1 och ruta 2 läggs ihop.")}
<div class="box def"><h4>Fråga dig</h4><ul><li>Har ruta 3 <b>mer</b> än ruta 1? Då läggs det ihop.</li><li>Har ruta 3 <b>mindre</b> än ruta 1? Då dras det ifrån.</li><li>Har den varken eller? Gå till modul 7.</li></ul></div>
<div class="box tip"><h4>Följ en linje i taget</h4><p>Bilden är för stor för arbetsminnet, men en linje är lätt. Fråga: finns den översta linjen i svaret? Stryk alternativ. Ta nästa linje.</p></div>`,
 ex: [["antal", { n: "sub" }, 61], ["linjer", { m: "or" }, 62], ["prickar", { d: "diff" }, 63]],
 quiz: [
 ["Antalen är 3, 4, 7 i rad 1 och 2, 6, 8 i rad 2. Rad 3 börjar 4, 1. Vad blir svaret?", "5", "3", "9", "−2", "Regeln är addition: 4 + 1 = 5."],
 ["Ruta 1 är störst i alla rader. Vad prövar du först?", "Subtraktion", "Addition", "Vridning", "Fördelning av tre", "Vid minus är utgångsvärdet störst."],
 ["Ruta 3 innehåller alla linjer från både ruta 1 och 2. Vilken regel är det?", "De läggs ihop", "De tar ut varandra", "Bara det gemensamma", "De dras ifrån", "Allt som syns i någon av rutorna finns med."],
 ["Vad är smartast när en linjefigur är för rörig att se som helhet?", "Att följa en linje i taget", "Att räkna alla vinklar", "Att titta längre på hela bilden", "Att välja det rörigaste svaret", "En linje i taget räcker för att stryka alternativ."],
 ["Raderna är 5, 2, 3 och 9, 4, 5. Rad 3 börjar 8, 6. Vad saknas?", "2", "14", "4", "7", "Subtraktion: 8 − 6 = 2."],
 ["Varför räcker inte rad 1 när antalen är 1, 2, 3?", "Både addition och steg om ett stämmer", "Talen är för små för att räknas", "Ingen regel stämmer på talen", "Fördelning av tre är då omöjlig", "Rad 2 behövs för att skilja reglerna åt."]] },
{ id: "m7", nr: 7, tid: "ca 2,5 h", titel: "Logik: XOR och OCH", ingress: "Lika tar ut varandra, eller bara det gemensamma blir kvar.", lab: "bool", typer: ["linjer", "prickar"],
 mal: ["skilja mellan ELLER, OCH och XOR", "hitta den linje som avslöjar regeln", "bygga svaret linje för linje"],
 teori: `<h2>Tre sätt att kombinera</h2><p>Varje linje finns eller finns inte i ruta 1 och ruta 2. Det ger fyra fall. Reglerna skiljer sig bara när linjen finns i båda eller i en av dem.</p>
<table><thead><tr><th>Linjen finns i</th><th>ELLER</th><th>OCH</th><th>XOR</th></tr></thead><tbody><tr><td>båda</td><td>kvar</td><td>kvar</td><td>bort</td></tr><tr><td>en av dem</td><td>kvar</td><td>bort</td><td>kvar</td></tr><tr><td>ingen</td><td>–</td><td>–</td><td>–</td></tr></tbody></table>
${demo("linjer", { m: "xor" }, 4, "XOR: linjer som finns i båda försvinner. Resten blir kvar.")}
${demo("linjer", { m: "and" }, 4, "OCH: bara linjer som finns i båda blir kvar.")}
<div class="box def"><h4>Avslöja regeln med två frågor</h4><ol><li>Hitta en linje som finns i <b>båda</b> rutorna. Är den borta i ruta 3? Då är det XOR.</li><li>Är den kvar? Hitta en linje som bara finns i <b>en</b> av dem. Är den kvar är det ELLER, är den borta är det OCH.</li></ol></div>
<h2>Regeln fungerar åt båda hållen</h2><p>XOR har en fin egenskap: känner du två av rutorna i en rad kan du alltid räkna fram den tredje. Därför kan du kontrollera svaret baklänges. Svaret XOR ruta 2 ska ge ruta 1.</p>
<div class="box tip"><h4>Tecken på XOR</h4><p>Ruta 3 är varken tydligt fullare eller tydligt tommare än de andra, och något som finns i båda är plötsligt borta.</p></div>`,
 ex: [["linjer", { m: "and" }, 71], ["prickar", { d: "xor" }, 72], ["linprick", { m: "xor", g: "prog" }, 73]],
 quiz: [
 ["En linje finns i både ruta 1 och ruta 2 men saknas i ruta 3. Vilken regel tyder det på?", "XOR", "OCH", "ELLER", "Fördelning av tre", "Bara XOR tar bort det som finns i båda."],
 ["En linje finns i båda och är kvar, men en linje som bara finns i ruta 1 är borta. Vilken regel?", "OCH", "XOR", "ELLER", "Addition", "Bara det gemensamma blir kvar."],
 ["Ruta 1 har prickarna A, B, C. Ruta 2 har B, C, D. Vad ger XOR?", "A och D", "B och C", "A, B, C och D", "Bara A", "B och C finns i båda och tar ut varandra."],
 ["Ruta 1 har A, B, C och ruta 2 har B, C, D. Vad ger OCH?", "B och C", "A och D", "A, B, C och D", "Ingenting", "Det gemensamma är B och C."],
 ["Vad händer om två likadana rutor kombineras med XOR?", "Rutan blir tom", "Rutan blir likadan", "Rutan får dubbelt så mycket", "Rutan vrids ett halvt varv", "Allt finns i båda och försvinner."],
 ["Hur kontrollerar du ett XOR-svar baklänges?", "Svaret XOR ruta 2 ska ge ruta 1", "Svaret OCH ruta 2 ska ge ruta 1", "Svaret plus ruta 1 ska bli tomt", "Svaret ska likna rutan ovanför", "XOR kan alltid göras baklänges på samma sätt."]] },
{ id: "m8", nr: 8, tid: "ca 2 h", titel: "Förflyttning i rutnät", ingress: "Markörer vandrar längs kanten, åt olika håll och i olika takt.", lab: "regler", typer: ["ruta", "linprick"],
 mal: ["numrera platserna längs kanten", "bestämma steg och riktning för varje markör", "följa två markörer utan att blanda ihop dem"],
 teori: `<h2>Numrera platserna</h2><p>Ett rutnät på 3 × 3 har åtta platser längs kanten. Börja i mitten överst och räkna medurs: 1 till 8. Då blir en förflyttning bara en räkning. Efter 8 kommer 1 igen.</p>
${demo("ruta", { p: "prog" }, 5, "Den svarta rutan flyttar lika många steg varje gång. Ringen står still.")}
<h2>En markör i taget</h2><p>Bestäm den svarta rutans steg i rad 1 och kontrollera i rad 2. Räkna ut dess plats i svaret och stryk alternativ. Gör sedan samma sak med ringen.</p>
${demo("ruta", { p: "prog", q: "prog" }, 12, "Två markörer med var sin takt.")}
<div class="box def"><h4>Hörn eller kant?</h4><p>Ett udda antal steg byter mellan hörn och mittkant. Ett jämnt antal steg stannar i samma sort. Ofta räcker det för att stryka flera alternativ direkt.</p></div>
<div class="box tip"><h4>Fem steg framåt är tre steg bakåt</h4><p>Verkar steget stort? Räkna åt andra hållet i stället. Åtta minus steget ger den kortare vägen.</p></div>`,
 ex: [["ruta", { p: "prog", q: "row" }, 81], ["ruta", { p: "prog", q: "prog" }, 82], ["linprick", { m: "lat", g: "prog" }, 83]],
 quiz: [
 ["Hur många platser finns längs kanten i ett rutnät på 3 × 3?", "8", "9", "4", "12", "Alla utom mittrutan."],
 ["En markör går 3 steg medurs från plats 7. Var hamnar den?", "Plats 2", "Plats 10", "Plats 4", "Plats 1", "7 → 8 → 1 → 2."],
 ["Fem steg medurs är detsamma som …", "tre steg moturs", "fem steg moturs", "tre steg medurs", "ett steg moturs", "8 − 5 = 3 åt andra hållet."],
 ["En markör står i ett hörn och flyttar två steg. Var hamnar den?", "I ett hörn", "Mitt på en kant", "I mittrutan", "Det går inte att avgöra", "Jämna steg stannar i samma sort."],
 ["Rad 1 visar platserna 1, 4, 7. Hur stort är steget?", "3 medurs", "4 medurs", "3 moturs", "2 medurs", "1 → 4 → 7 är tre steg varje gång."],
 ["Två markörer rör sig i olika takt. Vad gör du när du vet var den ena hamnar?", "Stryker alternativ innan du tar nästa", "Väljer det första alternativet som passar", "Antar att den andra har samma takt", "Börjar om med kolumnerna", "Då har du färre alternativ kvar att jämföra."]] },
{ id: "m9", nr: 9, tid: "ca 3 h", titel: "Flera regler samtidigt", ingress: "De svåraste uppgifterna är enkla regler ovanpå varandra.", lab: "regler", typer: ["enkel", "antal", "dubbel", "rot", "linprick", "klocka"],
 mal: ["dela upp en svår uppgift i enkla delar", "stryka alternativ efter varje regel", "avlasta arbetsminnet med korta anteckningar i huvudet"],
 teori: `<h2>Svårt betyder oftast flera</h2><p>De sista uppgifterna i ett figurtest använder sällan nya regler. De kombinerar flera du redan kan. Det som tar slut är arbetsminnet, inte logiken.</p>
${demo("antal", { n: "add", s: "lat", f: "lat" }, 9, "Tre regler: addition för antalet, fördelning för form och fyllning.")}
<div class="box def"><h4>Dela upp och stryk</h4><ol><li>Välj den egenskap som är <b>lättast</b> att läsa av.</li><li>Lös den och stryk alla alternativ som inte passar.</li><li>Jämför dem som är kvar. Vad skiljer dem åt?</li><li>Lös bara den skillnaden. Resten behöver du inte.</li></ol></div>
<p>Steg 3 är det som sparar tid. Har alla kvarvarande alternativ samma form behöver du aldrig lista ut formregeln.</p>
<h2>Säg reglerna som korta ord</h2><p>”Plus, saknas, saknas” är lättare att hålla i minnet än tre bilder. Sätt ett ord på varje regel när du hittar den.</p>
<div class="box tip"><h4>Alternativen är ledtrådar</h4><p>Skiljer sig alternativen i pricken vet du att pricken spelar roll. Upptäcker du en skillnad du inte har en regel för har du missat något.</p></div>`,
 ex: [["enkel", { s: "lat", z: "prog", f: "lat" }, 91], ["antal", { n: "add", s: "lat" }, 92], ["linprick", { m: "xor", g: "prog" }, 93]],
 quiz: [
 ["Vad gör de sista uppgifterna i ett figurtest svåra?", "Flera kända regler gäller samtidigt", "Reglerna kräver högre matematik", "Figurerna är ritade mindre", "Det finns inget rätt svar på dem", "Carpenter, Just och Shell visade att det svåra är att hantera flera regler i arbetsminnet."],
 ["Vilken egenskap börjar du med?", "Den som är lättast att läsa av", "Den som är svårast att läsa av", "Alltid fyllningen", "Alltid den i mittrutan", "En snabb regel stryker alternativ billigt."],
 ["Tre alternativ är kvar och alla är svarta. Vad vet du?", "Fyllningen behöver du inte lösa", "Svaret är troligen vitt", "Du har gjort fel tidigare", "Alla tre är lika rätt", "Det som är lika i alla kvarvarande alternativ avgör inget."],
 ["Du har löst form och antal, men två alternativ skiljer sig i fyllning. Vad gör du?", "Letar efter regeln för fyllningen", "Väljer det mörkaste alternativet", "Börjar om med formen", "Hoppar alltid över uppgiften", "Skillnaden visar exakt vad som återstår."],
 ["Sex alternativ. Regel 1 stryker tre och regel 2 stryker två. Hur många är kvar?", "Ett", "Två", "Tre", "Inget", "6 − 3 − 2 = 1. Då är du klar."],
 ["Varför hjälper det att säga reglerna som korta ord?", "Ord tar mindre plats i arbetsminnet än bilder", "Provledaren kan höra hur du tänker", "Ord gör att figurerna blir större", "Det är ett krav på testet", "Säg dem tyst för dig själv. Då kan du hålla flera regler samtidigt."]] },
{ id: "m10", nr: 10, tid: "ca 3 h", titel: "Provstrategi och testdagen", ingress: "Fördela 20 minuter, veta när du ska gå vidare och komma väl förberedd.", lab: "tid",
 mal: ["planera tiden över hela testet", "ha en regel för när du går vidare", "gissa klokt genom att stryka alternativ", "förbereda dig inför dagen"],
 teori: `<h2>Tiden är en del av testet</h2><p>45 uppgifter på 20 minuter ger 27 sekunder i snitt. Men uppgifterna blir svårare, så du behöver tjäna tid i början.</p>
<table><thead><tr><th>Uppgift</th><th>Tid per uppgift</th><th>Klar efter</th></tr></thead><tbody><tr><td>1–15</td><td>ca 12 s</td><td>3 min</td></tr><tr><td>16–30</td><td>ca 25 s</td><td>9 min 15 s</td></tr><tr><td>31–45</td><td>ca 40 s</td><td>19 min 15 s</td></tr></tbody></table><p class="note">Ett förslag att utgå från. Justera efter dina egna övningsprov.</p>
<div class="box def"><h4>Regeln för att gå vidare</h4><p>Har du ingen idé efter 30 sekunder, eller inget svar efter 60, markera uppgiften och gå vidare. En lätt uppgift du inte hinner är dyrare än en svår du hoppar över.</p></div>
<h2>Gissa klokt</h2><p>Med sex alternativ är chansen 1 av 6. Stryker du fyra är den 1 av 2. Fråga provledaren om fel svar ger minuspoäng. Om de inte gör det ska inget lämnas tomt.</p>
<h2>Inför testdagen</h2><ul><li>Gör det sista hela övningsprovet två dagar innan. Vila från övning dagen före.</li><li>Sov som vanligt och ät det du brukar.</li><li>Ta med fotolegitimation och kom i god tid. Kontrollera kallelsen för resten.</li><li>Lyssna noga på instruktionen och fråga det du undrar innan tiden startar.</li><li>Ta gärna Mensas egna provtest på nätet innan. Det är gratis.</li></ul>
<div class="box tip"><h4>Om du kör fast</h4><p>Titta bort i två sekunder, andas ut och börja om med listan: form, antal, storlek, fyllning, riktning, plats. En uppgift av 45 avgör sällan.</p></div>`,
 ex: [["dubbel", { o: "lat", s: "lat", f: "prog" }, 101], ["ruta", { p: "prog", q: "lat" }, 102]], ova: null,
 quiz: [
 ["Varför ska du gå fortare fram i början?", "De svåra uppgifterna sist kräver mer tid", "De första uppgifterna ger färre poäng", "Provledaren samlar in dem först", "De första uppgifterna rättas inte", "Tid du sparar tidigt kan du använda där den behövs."],
 ["Du har ingen idé efter 30 sekunder. Vad gör du?", "Markerar uppgiften och går vidare", "Fortsätter tills du har löst den", "Börjar om från uppgift 1", "Lämnar in provet", "Det kan finnas lättare uppgifter kvar längre fram."],
 ["Du kan stryka fyra av sex alternativ. Hur stor är chansen om du gissar?", "50 %", "17 %", "25 %", "67 %", "Två alternativ är kvar."],
 ["När bör du göra det sista hela övningsprovet?", "Ungefär två dagar innan", "Samma morgon", "Tidigast en månad innan", "I väntrummet", "Då hinner du vila men har formatet färskt."],
 ["Vad bör du fråga provledaren om innan start?", "Om fel svar ger minuspoäng", "Vilka svar som är vanligast", "Hur andra har klarat sig", "Vilken uppgift som är lättast", "Det avgör om du ska gissa på det du inte hinner."],
 ["Du har 5 minuter och 10 uppgifter kvar. Hur lång tid har du i snitt?", "30 sekunder", "50 sekunder", "20 sekunder", "60 sekunder", "300 sekunder / 10 = 30."]] }
]};
KURS.personer[0].ini = "AB";

/* Fyraveckorsplan: 20 pass om 30–60 minuter. */
const PLAN = [
 ["Vecka 1: Se reglerna", [["m1", "Modul 1 och ett kort övningsprov som startvärde"], ["m2", "Modul 2: teori och träning till nivå 3"], ["m3", "Modul 3: teori och träning"], ["m4", "Modul 4: teori och träning"], ["m2", "Repetera: 15 uppgifter ur modul 2–4"]]],
 ["Vecka 2: Kombinera", [["m5", "Modul 5: teori och träning"], ["m6", "Modul 6: teori och träning"], ["m7", "Modul 7: teori och labb"], ["m7", "Modul 7: träning till nivå 3"], ["prov", "Kort övningsprov. Notera din svagaste regel"]]],
 ["Vecka 3: Flera i taget", [["m8", "Modul 8: teori och träning"], ["m9", "Modul 9: teori och träning"], ["m9", "Modul 9: 20 uppgifter på nivå 3"], ["m10", "Modul 10: tidsplan och labb"], ["prov", "Helt övningsprov. Gå igenom alla fel"]]],
 ["Vecka 4: Tempo", [["prov", "Träna din svagaste regel i 30 minuter"], ["prov", "Helt övningsprov med din tidsplan"], ["m9", "Träna det som gick fel"], ["prov", "Sista hela övningsprovet, två dagar innan"], ["m10", "Vila. Läs checklistan för testdagen"]]]
];

const PY = { ingress: "Skriv reglerna som kod. Den som kan programmera en regel har verkligen förstått den.",
 intro: `<p>Sex korta uppgifter i riktig Python, direkt i webbläsaren. De är frivilliga och behövs inte för testet. Första körningen hämtar Python och kan ta en stund.</p>`,
 uppgifter: [
 { id: "p1", mod: "m3", titel: "Stegvis förändring", text: "Skriv en funktion som räknar ut tredje rutan när steget är lika stort.",
  start: `def nasta(a, b):\n    # steget är b - a. Vad kommer efter b?\n    return 0\n\nfor a, b, facit in [(2, 3, 4), (7, 5, 3), (1, 4, 7)]:\n    print(a, b, nasta(a, b), "rätt" if nasta(a, b) == facit else "inte än")`,
  losning: `def nasta(a, b):\n    return 2 * b - a\n\nfor a, b, facit in [(2, 3, 4), (7, 5, 3), (1, 4, 7)]:\n    print(a, b, nasta(a, b), "rätt" if nasta(a, b) == facit else "inte än")` },
 { id: "p2", mod: "m4", titel: "Vridning runt klockan", text: "Åtta lägen numreras 0 till 7. Använd rest (%) så att 7 följs av 0.",
  start: `def vrid(lage, steg):\n    # efter 7 kommer 0\n    return lage + steg\n\nfor lage, steg, facit in [(0, 2, 2), (7, 1, 0), (6, 3, 1), (1, -2, 7)]:\n    print(lage, steg, vrid(lage, steg), "rätt" if vrid(lage, steg) == facit else "inte än")`,
  losning: `def vrid(lage, steg):\n    return (lage + steg) % 8\n\nfor lage, steg, facit in [(0, 2, 2), (7, 1, 0), (6, 3, 1), (1, -2, 7)]:\n    print(lage, steg, vrid(lage, steg), "rätt" if vrid(lage, steg) == facit else "inte än")` },
 { id: "p3", mod: "m5", titel: "Vem saknas?", text: "Använd mängder för att hitta den som saknas i rad 3.",
  start: `rad1 = ["cirkel", "kors", "stjärna"]\nrad3 = ["stjärna", "cirkel"]\n\n# set(rad1) gör en mängd. Vad händer om du drar ifrån set(rad3)?\nprint(set(rad1))`,
  losning: `rad1 = ["cirkel", "kors", "stjärna"]\nrad3 = ["stjärna", "cirkel"]\n\nprint(set(rad1) - set(rad3))` },
 { id: "p4", mod: "m7", titel: "XOR, OCH och ELLER", text: "Pythons mängder har tecken för alla tre: | & och ^. Räkna först ut svaren i huvudet.",
  start: `a = {"över", "vänster", "diagonal"}\nb = {"vänster", "diagonal", "under"}\n\nprint("ELLER:", sorted(a | b))\n# skriv ut OCH med & och XOR med ^`,
  losning: `a = {"över", "vänster", "diagonal"}\nb = {"vänster", "diagonal", "under"}\n\nprint("ELLER:", sorted(a | b))\nprint("OCH:  ", sorted(a & b))\nprint("XOR:  ", sorted(a ^ b))\nprint("Baklänges:", sorted((a ^ b) ^ b) == sorted(a))` },
 { id: "p5", mod: "m9", titel: "En liten regelletare", text: "Programmet prövar regler på rad 1 och 2 och använder den som håller. Lägg till subtraktion och steg.",
  start: `rader = [(5, 2, 3), (9, 4, 5), (8, 6, None)]\n\nregler = {\n    "samma": lambda a, b: a,\n    "addition": lambda a, b: a + b,\n    # lägg till "subtraktion" och "steg"\n}\n\nfor namn, f in regler.items():\n    if all(f(a, b) == c for a, b, c in rader[:2]):\n        print(namn, "ger", f(*rader[2][:2]))\nprint("klar")`,
  losning: `rader = [(5, 2, 3), (9, 4, 5), (8, 6, None)]\n\nregler = {\n    "samma": lambda a, b: a,\n    "addition": lambda a, b: a + b,\n    "subtraktion": lambda a, b: a - b,\n    "steg": lambda a, b: 2 * b - a,\n}\n\nfor namn, f in regler.items():\n    if all(f(a, b) == c for a, b, c in rader[:2]):\n        print(namn, "ger", f(*rader[2][:2]))\nprint("klar")` },
 { id: "p6", mod: "m10", titel: "Lönar det sig att gissa?", text: "Simulera 10 000 prov där du gissar på 9 uppgifter. Ändra hur många alternativ du hinner stryka.",
  start: `import random\nrandom.seed(1)\n\ngissade = 9\nstrukna = 0          # prova 2 och 4\nkvar = 6 - strukna\n\nratt = [sum(random.randrange(kvar) == 0 for _ in range(gissade)) for _ in range(10000)]\nprint("I snitt", sum(ratt) / len(ratt), "extra rätt")`,
  losning: `import random\nrandom.seed(1)\n\nfor strukna in range(0, 5):\n    kvar = 6 - strukna\n    ratt = [sum(random.randrange(kvar) == 0 for _ in range(9)) for _ in range(10000)]\n    print(strukna, "strukna:", round(sum(ratt) / len(ratt), 2), "extra rätt, i teorin", round(9 / kvar, 2))` }
 ]};
