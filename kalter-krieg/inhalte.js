/*
 * Inhalte des Lernspiels „Der ‚Kalte‘ Krieg?“
 *
 * Jede Runde: Lage, Quellen (mit Herkunft und Art: wörtlich übersetzt oder zusammengefasst),
 * Aussagen zum Herausarbeiten des Konflikts, je eine Entscheidung für die USA und die UdSSR,
 * historischer Verlauf, Einordnung und Argumente für die Leitfrage.
 *
 * Fieberwerte: 0 = entspannt, 100 = Atomkrieg unmittelbar möglich.
 * „fieber“ ist der historische Wert (eine Deutung, keine Messung), „f“ verschiebt die eigene Kurve.
 */
const START_FIEBER = 50; // Stand 1949, Ende des ersten Spiels

const RUNDEN = [
{
  id:"korea", achse:["1950","Korea"], jahr:"Juni 1950", ort:"Korea", titel:"Der erste heiße Krieg", bild:"img/korea-1950.webp", fieber:75,
  lage:"Korea ist seit 1945 am 38. Breitengrad geteilt: im Norden die kommunistische Regierung Kim Il-sungs, im Süden die antikommunistische Regierung Syngman Rhees. Beide wollen das ganze Land. Im Oktober 1949 haben die Kommunisten in China gesiegt, im August 1949 hat die UdSSR ihre erste Atombombe gezündet. In Washington wird gefragt: Wer hat China „verloren“? Seit Januar 1950 boykottiert die UdSSR den UN-Sicherheitsrat, weil China dort noch von der Regierung auf Taiwan vertreten wird.",
  quellen:[
    {s:"w", art:"Wörtlich, übersetzt", c:"NSC 68, Geheimes Strategiepapier des Nationalen Sicherheitsrats der USA, April 1950",
     t:"Der Angriff auf die freien Institutionen ist heute weltweit, und angesichts der gegenwärtigen Polarisierung der Macht ist eine Niederlage freier Institutionen irgendwo eine Niederlage überall."},
    {s:"o", art:"Inhalt zusammengefasst", c:"Sowjetische Aufzeichnungen über die Gespräche Stalins mit Kim Il-sung in Moskau, April 1950 (seit den 1990er Jahren zugänglich)",
     t:"Stalin stimmt einem Angriff auf den Süden zu, nachdem er ihn 1949 noch abgelehnt hatte. Die internationale Lage habe sich geändert: China sei kommunistisch, die USA würden wohl nicht eingreifen. Die UdSSR werde aber nicht selbst kämpfen. Kim solle sich die Zustimmung und Hilfe Maos sichern."},
    {s:"w", art:"Wörtlich, übersetzt", c:"Präsident Truman, Erklärung vom 27. Juni 1950",
     t:"Der Angriff auf Korea macht über jeden Zweifel hinaus deutlich, dass der Kommunismus über die Unterwanderung hinausgegangen ist, um unabhängige Nationen zu erobern, und nun bewaffnete Invasion und Krieg einsetzen wird."}
  ],
  aussagen:[
    {s:"w", t:"Gibt man in Korea nach, gelten Zusagen an Westeuropa und Japan nichts mehr."},
    {s:"w", t:"Nach dem „Verlust“ Chinas wächst der innenpolitische Druck, Stärke zu zeigen."},
    {s:"o", t:"Ein kommunistisches Gesamtkorea würde die US-Stellung in Japan schwächen, ohne eigene Soldaten zu riskieren."},
    {s:"o", t:"Ein direkter Krieg mit den USA, die mehr Atomwaffen besitzen, muss vermieden werden."}
  ],
  kern:"Für die USA ist Korea ein Test der Glaubwürdigkeit der Eindämmung, für die UdSSR eine Chance, die eigene Position in Asien ohne direkten Krieg zu stärken.",
  us:{rolle:"Präsident Harry S. Truman", frage:"Nordkoreanische Truppen haben am 25. Juni den 38. Breitengrad überschritten. Wie reagieren Sie?", o:[
    {t:"Nicht eingreifen", d:"Korea liegt außerhalb des Verteidigungsgürtels, den Außenminister Acheson im Januar 1950 beschrieben hat.", f:-8,
     deut:"Die Amerikaner sind Papiertiger. Was in Korea gelingt, kann auch anderswo gelingen.",
     warum:"Nach dem „Verlust“ Chinas und der Logik von NSC 68 innenpolitisch kaum durchsetzbar. Truman fürchtete ein „zweites München“: Wer Aggression nachgibt, ermutigt weitere."},
    {t:"Nur Waffen und Luftunterstützung", d:"Südkorea erhält Material und Unterstützung aus der Luft, aber keine Bodentruppen.", f:-3,
     deut:"Washington zögert. Der Süden wird bald fallen.",
     warum:"So begann Truman tatsächlich am 26./27. Juni, doch die südkoreanische Armee brach so schnell zusammen, dass er am 30. Juni Bodentruppen schickte."},
    {t:"Intervention mit UN-Mandat", d:"Sie holen ein Mandat des Sicherheitsrats und schicken Truppen unter UN-Flagge.", f:0, hist:true,
     deut:"Die Imperialisten missbrauchen die UNO für ihren Krieg in Asien.",
     warum:"So geschah es. Weil die UdSSR den Sicherheitsrat boykottierte, konnte sie kein Veto einlegen. Truppen aus 16 Staaten kämpften unter UN-Kommando."}
  ]},
  su:{rolle:"Josef Stalin", frage:"Kim Il-sung drängt seit Monaten auf einen Angriff. Wie entscheiden Sie im Frühjahr 1950?", o:[
    {t:"Kim bremsen", d:"Sie verbieten den Angriff, wie schon 1949.", f:-12,
     deut:"Moskau hält still. Korea bleibt ein geteiltes, aber ruhiges Land.",
     warum:"Stalin hatte 1949 abgelehnt. Nach dem Sieg Maos und der eigenen Atombombe schätzte er das Risiko geringer ein."},
    {t:"Angriff billigen, nicht selbst kämpfen", d:"Kim erhält Waffen und Berater. China soll im Notfall helfen.", f:0, hist:true,
     deut:"Hinter Kim steht Moskau. Das ist ein Angriff des Weltkommunismus.",
     warum:"So geschah es. Stalin hielt eine US-Intervention für unwahrscheinlich und irrte sich. Als die UN-Truppen im Herbst 1950 bis an die chinesische Grenze vorrückten, griff China mit Hunderttausenden Soldaten ein."},
    {t:"Eigene Truppen einsetzen", d:"Sowjetische Divisionen unterstützen den Angriff offen.", f:20,
     deut:"Die Sowjetunion führt offen Krieg. Der Dritte Weltkrieg beginnt.",
     warum:"Stalin vermied jede offene Konfrontation. Sowjetische Piloten flogen später nur verdeckt in chinesischen Uniformen."}
  ]},
  hist:"Truman greift mit UN-Mandat ein, China tritt im Oktober 1950 in den Krieg ein. Die Front erstarrt am 38. Breitengrad. Der Waffenstillstand vom 27. Juli 1953 bestätigt die Teilung. Millionen Koreanerinnen und Koreaner sterben, dazu Hunderttausende chinesische und rund 36 000 US-Soldaten.",
  check:"Der Koreakrieg macht den Kalten Krieg zum globalen Militärkonflikt. Die USA verdreifachen ihren Rüstungshaushalt, die NATO wird zu einer Militärorganisation, und die Debatte über einen westdeutschen Verteidigungsbeitrag beginnt. Trotz der Forderung General MacArthurs, China mit Atomwaffen anzugreifen, bleibt der Krieg begrenzt: Truman entlässt ihn im April 1951.",
  pro:"Der Krieg blieb begrenzt: Truman setzte keine Atomwaffen ein und entließ MacArthur.",
  contra:"Millionen Tote in Korea: Der „lange Frieden“ galt nicht für Asien."
},
{
  id:"ungarn", achse:["1956","Ungarn"], jahr:"Oktober/November 1956", ort:"Budapest", titel:"Aufstand im Ostblock", bild:"img/ungarn-1956.webp", fieber:60,
  lage:"Im Februar 1956 hat Chruschtschow Stalins Verbrechen in einer Geheimrede verurteilt. In Polen und Ungarn wächst die Hoffnung auf mehr Freiheit. Am 23. Oktober wird eine Studentendemonstration in Budapest zum Aufstand. Der Reformkommunist Imre Nagy wird Ministerpräsident. Gleichzeitig greifen Großbritannien, Frankreich und Israel Ende Oktober Ägypten an, um den Suezkanal zurückzugewinnen. Das amerikanische Radio Free Europe sendet seit Jahren Aufrufe zur „Befreiung“ Osteuropas nach Ungarn.",
  quellen:[
    {s:"o", art:"Inhalt zusammengefasst", c:"Erklärung der sowjetischen Regierung vom 30. Oktober 1956",
     t:"Die UdSSR räumt Fehler im Verhältnis zu den sozialistischen Staaten ein und bietet an, über den Abzug sowjetischer Truppen aus Ungarn zu verhandeln. Die Errungenschaften des Sozialismus in Ungarn müssten aber verteidigt werden."},
    {s:"o", art:"Wörtlich, übersetzt", c:"Chruschtschow im Präsidium der KPdSU, 31. Oktober 1956 (Mitschrift von Wladimir Malin)",
     t:"Wenn wir Ungarn verlassen, wird das den Amerikanern, Engländern und Franzosen, den Imperialisten, Auftrieb geben."},
    {s:"n", art:"Inhalt zusammengefasst", c:"Regierung Nagy, Erklärung vom 1. November 1956",
     t:"Ungarn tritt aus dem Warschauer Pakt aus und erklärt sich für neutral. Die Regierung bittet die Vereinten Nationen, die ungarische Neutralität zu schützen."},
    {s:"n", art:"Wörtlich, übersetzt", c:"Imre Nagy, Rundfunkansprache am 4. November 1956, frühmorgens",
     t:"Heute im Morgengrauen haben sowjetische Truppen unsere Hauptstadt angegriffen, mit der offensichtlichen Absicht, die rechtmäßige demokratische Regierung Ungarns zu stürzen. Unsere Truppen stehen im Kampf. Die Regierung ist auf ihrem Posten."}
  ],
  aussagen:[
    {s:"o", t:"Verlässt ein Staat den Warschauer Pakt, folgen womöglich weitere."},
    {s:"o", t:"Der Rückzug würde als Schwäche gegenüber dem Westen gedeutet."},
    {s:"w", t:"Ein Eingreifen im sowjetischen Machtbereich könnte einen Atomkrieg auslösen."},
    {s:"w", t:"Die eigene Propaganda hat Hoffnungen auf Befreiung geweckt, die nun eingelöst werden müssten."}
  ],
  kern:"Die UdSSR sieht ihr Bündnissystem bedroht, die USA müssen zwischen ihrer Befreiungsrhetorik und dem Risiko eines Krieges im fremden Einflussgebiet wählen.",
  us:{rolle:"Präsident Dwight D. Eisenhower", frage:"Die ungarische Regierung bittet die UNO um Schutz. Was tun Sie?", o:[
    {t:"Militärisch helfen", d:"Sie liefern Waffen an die Aufständischen und drohen Moskau mit Konsequenzen.", f:25,
     deut:"Der Westen greift in unseren Sicherheitsbereich ein. Das ist ein Angriff auf den Warschauer Pakt.",
     warum:"Eisenhower schloss das aus: Ungarn war ohne Krieg mit der UdSSR nicht zu erreichen, und Österreich als neutraler Staat versperrte den Landweg."},
    {t:"UNO anrufen, Flüchtlinge aufnehmen", d:"Sie verurteilen die Intervention in der UNO und helfen den Flüchtlingen, greifen aber nicht ein.", f:0, hist:true,
     deut:"Die Amerikaner reden nur. Ungarn gehört zu unserem Lager, und Washington weiß das.",
     warum:"So geschah es. Die UN-Vollversammlung verurteilte die Intervention, ohne Folgen. Die USA nahmen Zehntausende Flüchtlinge auf."},
    {t:"Stillhalten und schweigen", d:"Sie überlassen Ungarn sich selbst, um Moskau nicht zu reizen.", f:-3,
     deut:"Washington akzeptiert stillschweigend unsere Einflusssphäre.",
     warum:"Öffentliches Schweigen hätte die Glaubwürdigkeit der USA bei ihren Verbündeten und in Osteuropa schwer beschädigt."}
  ]},
  su:{rolle:"Nikita Chruschtschow", frage:"Ungarn erklärt den Austritt aus dem Warschauer Pakt. Wie entscheiden Sie?", o:[
    {t:"Nagy gewähren lassen", d:"Ungarn wird neutral wie Österreich, die Truppen ziehen ab.", f:-10,
     deut:"Der Ostblock bröckelt. Die Politik der Befreiung wirkt.",
     warum:"Für die sowjetische Führung untragbar: Sie fürchtete einen Dominoeffekt im ganzen Ostblock und eine Schwächung gegenüber dem Westen."},
    {t:"Verhandeln, aber Truppen bereithalten", d:"Sie bieten Gespräche über den Truppenabzug an und verlangen den Verbleib im Pakt.", f:-4,
     deut:"Moskau zeigt sich gesprächsbereit. Vielleicht ist Entspannung möglich.",
     warum:"So sah es die Erklärung vom 30. Oktober aus. Einen Tag später, nach dem Austrittsbeschluss in Budapest und dem Beginn der Suezkrise, entschied das Präsidium anders."},
    {t:"Militärisch niederschlagen", d:"Die Rote Armee beendet den Aufstand, eine neue Regierung unter János Kádár wird eingesetzt.", f:0, hist:true,
     deut:"Das wahre Gesicht des Kommunismus: Panzer gegen Studenten.",
     warum:"So geschah es am 4. November. Rund 2 500 Ungarinnen und Ungarn starben, etwa 200 000 flohen. Nagy wurde 1958 nach einem Geheimprozess hingerichtet."}
  ]},
  hist:"Am 4. November schlagen sowjetische Truppen den Aufstand nieder. Die USA protestieren, greifen aber nicht ein. Gleichzeitig zwingen die USA und die UdSSR in der Suezkrise Großbritannien und Frankreich zum Rückzug aus Ägypten.",
  check:"Ungarn zeigt die unausgesprochene Regel des Kalten Krieges: Jede Supermacht respektiert den Machtbereich der anderen. Die „Befreiungspolitik“ war Rhetorik. Diese Regel verhinderte einen großen Krieg, hatte aber einen Preis, den die Menschen in Osteuropa bezahlten. Sie galt wieder 1953 in der DDR und 1968 in Prag.",
  pro:"Die Supermächte respektierten ihre Einflusssphären, und so blieb ein Krieg in Europa aus.",
  contra:"Der „Frieden“ bedeutete für Ungarn Unterdrückung mit Panzern: Stabilität auf Kosten der Freiheit."
},
{
  id:"sputnik", achse:["1957","Sputnik"], jahr:"Oktober 1957", ort:"Weltraum", titel:"Der Sputnik-Schock", bild:"img/sputnik-1957.webp", fieber:55,
  lage:"Am 4. Oktober 1957 umkreist der sowjetische Satellit Sputnik die Erde. Wer einen Satelliten ins All bringen kann, kann auch eine Atombombe nach Amerika schießen. Seit 1952/53 besitzen beide Seiten Wasserstoffbomben. Die USA setzen auf „massive Vergeltung“: Jeder Angriff soll mit einem atomaren Gegenschlag beantwortet werden. Abschreckung funktioniert aber nur, wenn die andere Seite an den Gegenschlag glaubt.",
  quellen:[
    {s:"w", art:"Wörtlich, übersetzt, überliefert", c:"Senator Lyndon B. Johnson, Oktober 1957",
     t:"Bald werden sie aus dem Weltraum Bomben auf uns werfen wie Kinder, die von Autobahnbrücken Steine auf Autos fallen lassen."},
    {s:"w", art:"Inhalt zusammengefasst", c:"Gaither-Report, geheimer Bericht an Präsident Eisenhower, November 1957",
     t:"Die UdSSR könnte bald mehr Interkontinentalraketen besitzen als die USA. Die amerikanischen Bomberbasen seien verwundbar. Der Bericht fordert eine massive Aufrüstung, mehr Raketen und Schutzbunker für die Bevölkerung."},
    {s:"o", art:"Inhalt zusammengefasst", c:"Chruschtschow in öffentlichen Reden, 1957–1960",
     t:"Die Sowjetunion produziere Raketen „wie Würstchen“ und könne jedes Ziel auf der Welt treffen. Tatsächlich besaß sie um 1960 nur sehr wenige einsatzfähige Interkontinentalraketen."}
  ],
  aussagen:[
    {s:"w", t:"Wenn der Gegner überlegen scheint, verliert die eigene Abschreckung an Glaubwürdigkeit."},
    {s:"w", t:"Die eigene Bevölkerung fühlt sich zum ersten Mal direkt verwundbar."},
    {s:"o", t:"Mit Prestigeerfolgen lässt sich Stärke zeigen, die man militärisch noch nicht hat."},
    {s:"o", t:"Wenn der Westen weiter aufrüstet, gerät man selbst in den Rückstand."}
  ],
  kern:"Abschreckung beruht auf Wahrnehmung: Jede Seite rüstet nach dem, was sie beim Gegner vermutet, und so treibt das Sicherheitsdilemma das Wettrüsten an.",
  us:{rolle:"Präsident Dwight D. Eisenhower", frage:"Die Öffentlichkeit spricht von einer „Raketenlücke“. Wie reagieren Sie?", o:[
    {t:"Abrüstungsverhandlungen anbieten", d:"Sie schlagen Gespräche über einen Teststopp und Rüstungskontrolle vor.", f:-8,
     deut:"Die Amerikaner haben Angst. Unsere Stärke zahlt sich aus.",
     warum:"Eisenhower bot 1958 Gespräche über einen Teststopp an, die Tests wurden zeitweise ausgesetzt. Ein Vertrag kam erst 1963 nach der Kubakrise."},
    {t:"Massiv aufrüsten", d:"Mehr Raketen, eine Weltraumbehörde, mehr Geld für Bildung und Forschung.", f:0, hist:true,
     deut:"Washington eskaliert das Wettrüsten. Wir müssen nachziehen.",
     warum:"So geschah es: NASA 1958, das National Defense Education Act, der Aufbau der Interkontinentalraketen. Eisenhower wusste durch U-2-Aufklärungsflüge, dass die Raketenlücke nicht existierte, durfte das aber nicht öffentlich sagen."},
    {t:"Mit Präventivschlag drohen", d:"Sie erklären, einen sowjetischen Vorsprung militärisch nicht hinzunehmen.", f:18,
     deut:"Die USA bereiten einen Erstschlag vor. Wir müssen schneller sein.",
     warum:"Ein Präventivkrieg wurde in Washington diskutiert, aber verworfen. Eisenhower hielt einen Atomkrieg für nicht gewinnbar."}
  ]},
  su:{rolle:"Nikita Chruschtschow", frage:"Der Sputnik ist ein Triumph. Wie nutzen Sie ihn?", o:[
    {t:"Abrüstung anbieten", d:"Sie schlagen eine allgemeine Abrüstung unter internationaler Kontrolle vor.", f:-8,
     deut:"Propaganda oder ernst gemeint? Ohne Kontrolle vor Ort trauen wir dem nicht.",
     warum:"Chruschtschow schlug 1959 vor der UNO eine vollständige Abrüstung vor. Am Streit über Kontrollen vor Ort scheiterten solche Vorschläge immer wieder."},
    {t:"Stärke vortäuschen und aufrüsten", d:"Sie übertreiben die eigene Raketenzahl und bauen die Rüstung aus.", f:0, hist:true,
     deut:"Die Sowjets sind uns voraus. Die Raketenlücke ist real.",
     warum:"So geschah es. Der Bluff schreckte ab, trieb aber auch die amerikanische Aufrüstung an. Um 1962 waren die USA bei Interkontinentalraketen weit überlegen. Auch das führte zur Stationierung auf Kuba."},
    {t:"Den Vorsprung für Druck nutzen", d:"Sie stellen dem Westen Forderungen, etwa zu Berlin, und drohen mit Raketen.", f:10,
     deut:"Atomare Erpressung. Wir dürfen nicht nachgeben.",
     warum:"Genau das versuchte Chruschtschow ein Jahr später mit dem Berlin-Ultimatum (nächste Runde)."}
  ]},
  hist:"Beide Seiten rüsten auf. Die USA gründen 1958 die NASA und bauen ihr Raketenarsenal aus, die UdSSR verbirgt ihre Schwäche hinter Drohungen. Um 1960 besitzen die USA etwa zehnmal so viele Atomsprengköpfe wie die UdSSR.",
  check:"Die Abschreckung beruht auf dem Gleichgewicht des Schreckens: Kein Staat greift an, wenn er selbst vernichtet würde. Später heißt das „Mutual Assured Destruction“ (MAD). Ob die Abschreckung den Frieden sicherte oder ob man Glück hatte, ist bis heute umstritten. Sicher ist, dass das Wettrüsten die Gefahr von Fehlwahrnehmungen und Unfällen erhöhte.",
  pro:"Weil ein Atomkrieg beide Seiten vernichtet hätte, wagte keine den großen Krieg.",
  contra:"Das Wettrüsten beruhte auf Fehlwahrnehmungen und Bluffs: Ein Fehler hätte gereicht."
},
{
  id:"berlin", achse:["1961","Berlin"], jahr:"1958–1961", ort:"Berlin", titel:"Die Berlin-Krise", bild:"img/berlin-1961.webp", fieber:70, kurz:true,
  lage:"West-Berlin ist ein Schaufenster des Westens mitten in der DDR, und über West-Berlin fliehen jedes Jahr Hunderttausende in den Westen. Am 27. November 1958 stellt Chruschtschow ein Ultimatum: Binnen sechs Monaten sollen die Westmächte abziehen, West-Berlin soll eine entmilitarisierte „Freie Stadt“ werden. Sonst werde die UdSSR einen Separatfrieden mit der DDR schließen und ihr die Kontrolle über die Zugangswege übergeben. Diese Runde kennen Sie aus der DDR-Reihe, daher ist sie kurz.",
  quellen:[
    {s:"w", art:"Wörtlich, übersetzt", c:"Präsident Kennedy, Fernsehrede vom 25. Juli 1961",
     t:"Wir können und werden es nicht zulassen, dass die Kommunisten uns aus Berlin vertreiben, weder schrittweise noch mit Gewalt."},
    {s:"w", art:"Wörtlich, übersetzt, überliefert", c:"Kennedy zu seinem Berater Kenneth O’Donnell nach dem 13. August 1961 (nach dessen Erinnerung)",
     t:"Eine Mauer ist verdammt viel besser als ein Krieg."}
  ],
  aussagen:[
    {s:"w", t:"Der freie Zugang nach West-Berlin und die Anwesenheit der Westmächte sind nicht verhandelbar."},
    {s:"o", t:"Die Massenflucht über West-Berlin gefährdet den Bestand der DDR."}
  ],
  kern:"Die UdSSR will die Flucht aus der DDR stoppen, die USA wollen ihre Rechte in West-Berlin wahren. Was im Osten geschieht, ist für sie verhandelbar.",
  us:{rolle:"Präsident John F. Kennedy", frage:"Am 13. August 1961 wird die Grenze in Berlin abgeriegelt. Wie reagieren Sie?", o:[
    {t:"Mauer mit Gewalt beseitigen", d:"US-Truppen reißen die Absperrungen nieder.", f:25,
     deut:"Ein Angriff auf die Souveränität der DDR. Wir verteidigen unsere Verbündeten.",
     warum:"Das hätte einen Krieg mit der UdSSR riskiert, in der Stadt, in der sowjetische Truppen weit überlegen waren."},
    {t:"Protestieren, West-Berlin garantieren", d:"Sie verstärken die Garnison und schicken Vizepräsident Johnson, greifen aber nicht ein.", f:0, hist:true,
     deut:"Die Amerikaner akzeptieren die Grenze, solange West-Berlin unberührt bleibt.",
     warum:"So geschah es. Die „three essentials“ (Anwesenheit, Zugang, Lebensfähigkeit West-Berlins) blieben gewahrt. Im Oktober 1961 standen sich am Checkpoint Charlie amerikanische und sowjetische Panzer gegenüber."}
  ]},
  su:{rolle:"Nikita Chruschtschow", frage:"Ulbricht drängt auf eine Lösung. Was erlauben Sie?", o:[
    {t:"West-Berlin blockieren", d:"Die Zugangswege werden gesperrt wie 1948.", f:25,
     deut:"Ein Angriff auf West-Berlin. Das ist der Kriegsfall.",
     warum:"Nach der Luftbrücke 1948/49 wusste Moskau, dass die USA Berlin verteidigen würden."},
    {t:"Die Grenze schließen lassen", d:"Die DDR riegelt die Sektorengrenze ab, West-Berlin bleibt unangetastet.", f:0, hist:true,
     deut:"Ein Eingeständnis der Schwäche, aber kein Angriff auf uns.",
     warum:"So geschah es am 13. August 1961. Die Mauer stoppte die Flucht und stabilisierte die DDR. Das Ultimatum ließ Chruschtschow stillschweigend fallen."}
  ]},
  hist:"Die DDR riegelt am 13. August 1961 die Grenze ab. Die USA protestieren, greifen aber nicht ein. Ende Oktober 1961 stehen sich am Checkpoint Charlie amerikanische und sowjetische Panzer gegenüber, bevor beide Seiten zurückziehen.",
  check:"Die Mauer ist zugleich Symbol der Unfreiheit und eine Stabilisierung: Der Status quo in Europa wird festgeschrieben. Viele Historiker sehen in der Mauer das Ende der akuten Berlin-Krise. Die Spannung verlagerte sich wenig später nach Kuba.",
  pro:"Die Mauer beendete die Berlin-Krise ohne Krieg.",
  contra:"Der Preis war die Einmauerung einer ganzen Bevölkerung."
},
{
  id:"kuba", achse:["Okt. 1962","Kuba"], jahr:"16.–28. Oktober 1962", ort:"Washington, Moskau, Kuba", titel:"Raketen auf Kuba", bild:"img/kuba-lagezentrum.webp", fieber:90,
  lage:"Seit der Revolution 1959 regiert auf Kuba Fidel Castro. Eine von der CIA organisierte Invasion von Exilkubanern ist 1961 in der Schweinebucht gescheitert. Die USA haben Mittelstreckenraketen in Italien und in der Türkei stationiert, direkt an der sowjetischen Grenze. Am 14. Oktober 1962 fotografiert ein U-2-Flugzeug auf Kuba Abschussrampen für sowjetische Mittelstreckenraketen, die Washington in wenigen Minuten erreichen könnten.",
  quellen:[
    {s:"w", art:"Wörtlich, übersetzt", c:"Präsident Kennedy, Fernsehansprache vom 22. Oktober 1962",
     t:"Es wird die Politik dieser Nation sein, jede von Kuba aus gegen irgendeine Nation der westlichen Hemisphäre abgefeuerte Atomrakete als Angriff der Sowjetunion auf die Vereinigten Staaten zu betrachten, der einen vollen Vergeltungsschlag gegen die Sowjetunion erfordert."},
    {s:"o", art:"Wörtlich, übersetzt", c:"Chruschtschow, Brief an Kennedy vom 26. Oktober 1962",
     t:"Wir und Sie sollten jetzt nicht an den Enden des Seils ziehen, in das Sie den Knoten des Krieges geknüpft haben, denn je mehr wir beide ziehen, desto fester wird dieser Knoten."},
    {s:"o", art:"Inhalt zusammengefasst", c:"Chruschtschow, Briefe vom 26. und 27. Oktober 1962",
     t:"Am 26. Oktober bietet Chruschtschow den Abzug der Raketen an, wenn die USA versprechen, Kuba nicht anzugreifen. Am 27. Oktober verlangt er in einem zweiten, öffentlichen Brief zusätzlich den Abzug der amerikanischen Raketen aus der Türkei."}
  ],
  aussagen:[
    {s:"w", t:"Raketen vor der eigenen Küste sind ein Bruch des Status quo und dürfen nicht hingenommen werden."},
    {s:"w", t:"Ein Luftangriff könnte sowjetische Soldaten töten und einen Atomkrieg auslösen."},
    {s:"o", t:"Die Raketen schützen Kuba vor einer zweiten Invasion."},
    {s:"o", t:"Die Raketen gleichen die amerikanische Überlegenheit aus, die mit den Raketen in der Türkei vor der eigenen Haustür steht."}
  ],
  kern:"Die USA wollen die Raketen um jeden Preis entfernen, die UdSSR will Kuba schützen und die eigene Unterlegenheit ausgleichen. Beide müssen einen Ausweg finden, bei dem keine Seite das Gesicht verliert.",
  us:{rolle:"Präsident John F. Kennedy und das Krisenteam „ExComm“", frage:"Die Militärs drängen auf einen Luftangriff. Wie handeln Sie?", o:[
    {t:"Luftangriff auf die Raketenstellungen", d:"Die Stellungen werden bombardiert, bevor die Raketen einsatzbereit sind.", f:20,
     deut:"Ein Angriff auf sowjetische Soldaten. Wir müssen antworten, vielleicht in Berlin.",
     warum:"Die Vereinigten Stabschefs forderten das. Kennedy fürchtete einen Gegenschlag in Berlin. Später wurde bekannt, dass auf Kuba auch taktische Atomwaffen lagen, mit denen eine Invasion hätte abgewehrt werden können."},
    {t:"Seeblockade („Quarantäne“)", d:"Die Marine stoppt alle Schiffe mit Waffen nach Kuba. Das gibt Zeit für Verhandlungen.", f:0, hist:true,
     deut:"Eine Seeblockade ist nach Völkerrecht ein Kriegsakt. Aber sie lässt uns Zeit.",
     warum:"So geschah es ab dem 24. Oktober. Sowjetische Schiffe drehten ab. Parallel verhandelte Robert Kennedy geheim mit Botschafter Dobrynin."},
    {t:"Stille Diplomatie", d:"Sie verhandeln geheim und bieten von Anfang an den Abzug aus der Türkei an.", f:-10,
     deut:"Kennedy ist schwach. Wir können noch mehr herausholen.",
     warum:"Im Herbst 1962, kurz vor den Kongresswahlen und nach der Schweinebucht, innenpolitisch kaum möglich. Den Türkei-Abzug gestand Kennedy am Ende tatsächlich zu, aber nur geheim."}
  ]},
  su:{rolle:"Nikita Chruschtschow", frage:"Die Blockade steht, die USA mobilisieren. Wie antworten Sie?", o:[
    {t:"Blockade durchbrechen", d:"Die Schiffe fahren weiter, U-Boote geben Geleitschutz.", f:25,
     deut:"Die Sowjets suchen die Konfrontation auf See.",
     warum:"Chruschtschow ließ die meisten Schiffe am 24. Oktober abdrehen. Ein Zusammenstoß auf See hätte die Eskalation kaum noch kontrollierbar gemacht."},
    {t:"Abzug gegen Garantie und geheimen Türkei-Deal", d:"Die Raketen werden abgezogen. Die USA versprechen, Kuba nicht anzugreifen, und ziehen ihre Raketen geheim aus der Türkei ab.", f:0, hist:true,
     deut:"Chruschtschow ist eingeknickt. Die Welt sieht einen amerikanischen Sieg.",
     warum:"So geschah es am 28. Oktober. Weil der Türkei-Teil geheim blieb, galt Chruschtschow als Verlierer. Das trug zu seinem Sturz 1964 bei. Castro fühlte sich übergangen."},
    {t:"Druck in Berlin erhöhen", d:"Sie drohen, West-Berlin abzuriegeln, wenn die USA Kuba angreifen.", f:20,
     deut:"Zwei Krisen gleichzeitig. Jetzt kann jede kleine Handlung den Krieg auslösen.",
     warum:"Kennedy rechnete fest damit. Chruschtschow verzichtete darauf, wohl weil er die Kontrolle über die Lage nicht verlieren wollte."}
  ]},
  hist:"Die USA verhängen eine Seeblockade. Am 28. Oktober kündigt Chruschtschow im Radio den Abzug der Raketen an. Im Gegenzug sagen die USA zu, Kuba nicht anzugreifen, und ziehen bis April 1963 geheim ihre Jupiter-Raketen aus der Türkei ab.",
  check:"Die Kubakrise gilt als der Moment, in dem die Welt einem Atomkrieg am nächsten war. Beide Führer suchten am Ende einen Ausweg, der dem anderen das Gesicht ließ. Doch nicht alles lag in ihrer Hand, wie die nächste Runde zeigt.",
  pro:"Kennedy und Chruschtschow suchten bewusst einen Kompromiss. Die Abschreckung zwang zur Vorsicht.",
  contra:"Beide Seiten hatten die Krise selbst herbeigeführt, und die Lage war nur zum Teil kontrollierbar."
},
{
  id:"b59", achse:["27.10.62","B-59"], jahr:"Samstag, 27. Oktober 1962", ort:"Karibik, an Bord von U-Boot B-59", titel:"Der Schwarze Samstag", bild:"img/kuba-b59.webp", fieber:97,
  lage:"Der 27. Oktober ist der gefährlichste Tag der Krise. Über Kuba wird ein U-2-Flugzeug abgeschossen, der Pilot Rudolf Anderson stirbt. Vor Kuba verfolgen amerikanische Zerstörer das sowjetische U-Boot B-59 und werfen Übungswasserbomben, um es zum Auftauchen zu zwingen. Was die Amerikaner nicht wissen: B-59 trägt einen Torpedo mit Atomsprengkopf. Die Besatzung hat seit Tagen keinen Funkkontakt nach Moskau, im Boot herrschen über 45 Grad. Für den Einsatz des Atomtorpedos müssen der Kommandant Walentin Sawizki, der Politoffizier Iwan Maslennikow und der Stabschef der U-Boot-Brigade, Wassili Archipow, zustimmen.",
  quellen:[
    {s:"o", art:"Wörtlich, übersetzt", c:"Erinnerung des Funkoffiziers Wadim Orlow über Kommandant Sawizki, veröffentlicht 2002 (National Security Archive)",
     t:"Vielleicht hat der Krieg da oben schon begonnen, während wir hier Purzelbäume schlagen. Wir schießen jetzt! Wir werden sterben, aber wir versenken sie alle. Wir werden nicht die Schande der Flotte sein."},
    {s:"n", art:"Inhalt zusammengefasst", c:"Hinweis zur Quellenkritik",
     t:"Orlows Bericht entstand 40 Jahre später. Andere Besatzungsmitglieder schildern die Szene weniger dramatisch, und Archipow selbst starb 1998. Dass es an Bord einen heftigen Streit gab und B-59 schließlich auftauchte, ist jedoch gut belegt."},
    {s:"w", art:"Inhalt zusammengefasst", c:"Beratungen im ExComm am 27. Oktober 1962 (Tonbandmitschnitte)",
     t:"Nach dem Abschuss der U-2 hatte das Krisenteam zuvor beschlossen, eine Flugabwehrstellung zu bombardieren, falls ein Aufklärungsflugzeug abgeschossen würde. Kennedy zögert und will zuerst die Antwort Chruschtschows abwarten."}
  ],
  aussagen:[
    {s:"w", t:"Ein Vergeltungsschlag würde die eigene Entschlossenheit zeigen, aber den Krieg wahrscheinlicher machen."},
    {s:"o", t:"Ohne Funkkontakt weiß die Besatzung nicht, ob der Krieg schon begonnen hat."},
    {s:"w", t:"Die Militärs vor Ort halten sich an Regeln, die in Washington niemand im Blick hat."},
    {s:"o", t:"Wer zurückweicht, könnte als Feigling vor der Flotte gelten."}
  ],
  kern:"An diesem Tag entscheiden nicht nur die Regierungschefs: Einzelne Soldaten fernab jeder Kontrolle können ohne Wissen ihrer Führung einen Atomkrieg auslösen.",
  us:{rolle:"Präsident John F. Kennedy", frage:"Die U-2 wurde abgeschossen, ein amerikanischer Pilot ist tot. Was tun Sie?", o:[
    {t:"Vergeltung: Flugabwehr bombardieren", d:"Wie vorab beschlossen, wird die Stellung angegriffen, die die U-2 abgeschossen hat.", f:15,
     deut:"Die Amerikaner haben angegriffen. Der Krieg hat begonnen.",
     warum:"Kennedy verzichtete darauf. Später wurde bekannt, dass der Abschuss gar nicht von Moskau befohlen war, sondern von sowjetischen Offizieren vor Ort."},
    {t:"Nicht vergelten, ein letztes Angebot", d:"Sie antworten auf den ersten Brief Chruschtschows. Robert Kennedy bietet Dobrynin geheim den Türkei-Abzug an.", f:0, hist:true,
     deut:"Washington lässt uns einen Ausweg. Wir müssen ihn schnell nehmen, bevor die Militärs übernehmen.",
     warum:"So geschah es. In der Nacht übermittelte Robert Kennedy das Angebot, am Morgen des 28. Oktober lenkte Chruschtschow ein."}
  ]},
  su:{rolle:"Wassili Archipow an Bord von B-59", frage:"Sawizki will den Atomtorpedo abfeuern. Ihre Zustimmung ist nötig. Wie entscheiden Sie?", o:[
    {t:"Zustimmen", d:"Der Torpedo wird abgefeuert. Er würde die US-Zerstörer und B-59 selbst vernichten.", f:40,
     deut:"Ein amerikanischer Flottenverband ist durch eine Atomexplosion zerstört. Die USA müssen davon ausgehen, dass die UdSSR angegriffen hat.",
     warum:"Archipow stimmte nicht zu. Hätte er es getan, wäre ein atomarer Gegenschlag der USA wahrscheinlich gewesen, mit unabsehbaren Folgen."},
    {t:"Ablehnen und auftauchen", d:"Sie überzeugen Sawizki, aufzutauchen und auf Befehle aus Moskau zu warten.", f:0, hist:true,
     deut:"Das sowjetische U-Boot taucht auf und dreht ab. Die Lage entspannt sich.",
     warum:"So geschah es nach den verfügbaren Berichten. B-59 tauchte inmitten der US-Schiffe auf und kehrte nach Hause zurück. Archipows Entscheidung wurde erst Jahrzehnte später bekannt."}
  ]},
  hist:"Kennedy verzichtet auf Vergeltung, Archipow verweigert die Zustimmung zum Atomtorpedo, und B-59 taucht auf. Am Morgen des 28. Oktober lenkt Chruschtschow ein. 1963 werden ein „heißer Draht“ zwischen Washington und Moskau und der Vertrag über ein begrenztes Verbot von Atomtests vereinbart.",
  check:"Der Schwarze Samstag stellt die These vom „langen Frieden durch Abschreckung“ auf die Probe: War es kluge Politik oder Glück? Kennedys Verteidigungsminister Robert McNamara sagte später sinngemäß, man habe nicht durch gutes Krisenmanagement überlebt, sondern weil man Glück hatte. Gleichzeitig führte der Schock zu den ersten Vereinbarungen über Rüstungskontrolle.",
  pro:"Nach Kuba schufen beide Seiten Regeln: heißer Draht 1963, Teststoppvertrag 1963.",
  contra:"Ob ein Atomkrieg ausbrach, hing an einem einzelnen Offizier in einem U-Boot: Glück, nicht Abschreckung."
},
{
  id:"vietnam", achse:["1965","Vietnam"], jahr:"1964/65", ort:"Vietnam", titel:"Krieg in Südostasien", bild:"img/vietnam-1965.webp", fieber:65,
  lage:"Seit 1954 ist Vietnam geteilt: im Norden die kommunistische Regierung Ho Chi Minhs, im Süden ein von den USA gestützter Staat. Im Süden kämpft die Guerilla des Vietcong mit Unterstützung aus dem Norden. Die USA haben über 20 000 Militärberater im Land. Im August 1964 melden zwei US-Zerstörer im Golf von Tonkin Angriffe nordvietnamesischer Schnellboote. Der zweite Angriff hat nach heutigem Wissen nicht stattgefunden.",
  quellen:[
    {s:"w", art:"Wörtlich, übersetzt", c:"Präsident Eisenhower, Pressekonferenz vom 7. April 1954",
     t:"Sie haben eine Reihe aufgestellter Dominosteine. Sie stoßen den ersten um, und was mit dem letzten geschieht, ist die Gewissheit, dass er sehr schnell umfallen wird."},
    {s:"w", art:"Wörtlich, übersetzt", c:"Tonkin-Resolution des US-Kongresses, 7. August 1964",
     t:"Der Kongress billigt und unterstützt die Entschlossenheit des Präsidenten als Oberbefehlshaber, alle notwendigen Maßnahmen zu ergreifen, um jeden bewaffneten Angriff auf die Streitkräfte der Vereinigten Staaten abzuwehren und weitere Aggression zu verhindern."},
    {s:"w", art:"Wörtlich, übersetzt", c:"Präsident Johnson, Rede an der Johns Hopkins University, 7. April 1965",
     t:"Wir werden nicht besiegt werden. Wir werden nicht müde werden. Wir werden uns nicht zurückziehen, weder offen noch unter dem Deckmantel eines bedeutungslosen Abkommens."},
    {s:"o", art:"Inhalt zusammengefasst", c:"Besuch des sowjetischen Ministerpräsidenten Kossygin in Hanoi, Februar 1965",
     t:"Die UdSSR sagt Nordvietnam Waffen, Flugabwehrraketen und Berater zu. Sie konkurriert dabei mit China um die Führung im kommunistischen Lager und will vermeiden, dass Hanoi sich ganz Peking zuwendet."}
  ],
  aussagen:[
    {s:"w", t:"Fällt Südvietnam, könnten andere Staaten Südostasiens folgen."},
    {s:"w", t:"Ein Rückzug würde die Glaubwürdigkeit amerikanischer Zusagen weltweit beschädigen."},
    {s:"o", t:"Wer Hanoi nicht unterstützt, überlässt China die Führung der kommunistischen Welt."},
    {s:"o", t:"Die USA lassen sich in einem kostspieligen Krieg binden, ohne dass eigene Soldaten kämpfen müssen."}
  ],
  kern:"Für die USA ist Vietnam ein Dominostein, der nicht fallen darf, für die UdSSR eine Gelegenheit, die USA zu schwächen und sich gegenüber China als Schutzmacht zu zeigen. Der Krieg selbst wird von Vietnamesinnen und Vietnamesen getragen.",
  us:{rolle:"Präsident Lyndon B. Johnson", frage:"Der Süden steht vor dem Zusammenbruch. Wie entscheiden Sie im Frühjahr 1965?", o:[
    {t:"Bei Beratern bleiben", d:"Mehr Geld und Ausbildung für Südvietnam, aber keine Kampftruppen.", f:-5,
     deut:"Die Amerikaner zögern. Der Süden wird fallen.",
     warum:"Diese Linie war gescheitert: Die Regierung in Saigon war instabil, der Vietcong kontrollierte große Teile des Landes."},
    {t:"Bodentruppen und Luftkrieg", d:"Bombardierung des Nordens (Rolling Thunder), Marines landen in Da Nang.", f:0, hist:true,
     deut:"Die Imperialisten führen einen Kolonialkrieg. Wir müssen Hanoi helfen.",
     warum:"So geschah es ab März 1965. 1968 standen über 500 000 US-Soldaten in Vietnam."},
    {t:"Verhandeln und abziehen", d:"Sie suchen eine Neutralisierung Vietnams wie in Laos 1962.", f:-12,
     deut:"Washington hat verstanden, dass dieser Krieg nicht zu gewinnen ist.",
     warum:"Frankreichs Präsident de Gaulle schlug das vor. Johnson fürchtete den Vorwurf, Asien an den Kommunismus zu „verlieren“, wie Truman nach China 1949."}
  ]},
  su:{rolle:"Ministerpräsident Alexei Kossygin und Parteichef Leonid Breschnew", frage:"Hanoi bittet um Hilfe. Wie stark engagieren Sie sich?", o:[
    {t:"Zurückhaltung", d:"Nur symbolische Hilfe, um die Entspannung mit den USA nicht zu gefährden.", f:-5,
     deut:"Moskau lässt Hanoi im Stich.",
     warum:"Dann hätte China die Rolle der Schutzmacht übernommen. Für Moskau war das im sowjetisch-chinesischen Konflikt nicht hinnehmbar."},
    {t:"Waffen, Flugabwehr, Berater", d:"Nordvietnam erhält moderne Waffen, aber keine sowjetischen Kampftruppen.", f:0, hist:true,
     deut:"Hinter Hanoi steht Moskau. Der Krieg ist ein Stellvertreterkrieg.",
     warum:"So geschah es. Sowjetische Flugabwehrraketen schossen zahlreiche US-Flugzeuge ab. Moskau vermied aber jede direkte Konfrontation."},
    {t:"Eigene Truppen schicken", d:"Sowjetische Einheiten kämpfen offen an der Seite Nordvietnams.", f:20,
     deut:"Amerikanische und sowjetische Soldaten stehen sich direkt gegenüber.",
     warum:"Das wollte keine der beiden Supermächte. Auch in Vietnam galt: Stellvertreterkrieg ja, direkter Krieg nein."}
  ]},
  hist:"Die USA führen ab 1965 einen großen Krieg in Vietnam, die UdSSR und China rüsten Nordvietnam auf. Nach dem Pariser Abkommen 1973 ziehen die USA ab, 1975 erobert Nordvietnam den Süden. Schätzungen gehen von 1,5 bis über 3 Millionen Toten aus, darunter rund 58 000 US-Soldaten.",
  check:"Vietnam ist das bekannteste Beispiel für einen „heißen Krieg im Kalten Krieg“. Die Dominotheorie erwies sich als zu einfach: Nach 1975 fielen keine weiteren Staaten wie Dominosteine. Der Krieg spaltete die amerikanische Gesellschaft und war ein Grund dafür, dass die USA Anfang der 1970er Jahre die Entspannung mit der UdSSR suchten.",
  pro:"Auch in Vietnam vermieden die Supermächte die direkte Konfrontation.",
  contra:"Für Vietnam war der Kalte Krieg ein jahrzehntelanger heißer Krieg mit Millionen Toten."
},
{
  id:"helsinki", achse:["1975","Helsinki"], jahr:"1. August 1975", ort:"Helsinki", titel:"Entspannung in Europa", bild:"img/helsinki-1975.webp", fieber:30,
  lage:"Seit Ende der 1960er Jahre suchen beide Supermächte Entspannung: Die USA sind durch Vietnam geschwächt, die UdSSR will ihre Grenzen anerkannt sehen und braucht westliche Technik und Kredite. 1972 vereinbaren Nixon und Breschnew mit SALT I erstmals eine Begrenzung strategischer Waffen. Die Bundesrepublik hat mit ihrer Neuen Ostpolitik die Verträge von Moskau und Warschau (1970) und den Grundlagenvertrag mit der DDR (1972) geschlossen. Nun soll eine Konferenz über Sicherheit und Zusammenarbeit in Europa (KSZE) mit 35 Staaten eine gemeinsame Schlussakte unterzeichnen.",
  quellen:[
    {s:"n", art:"Wörtlich, übersetzt", c:"KSZE-Schlussakte, Helsinki, 1. August 1975, Prinzip III",
     t:"Die Teilnehmerstaaten betrachten gegenseitig alle ihre Grenzen sowie die Grenzen aller Staaten in Europa als unverletzlich."},
    {s:"n", art:"Wörtlich, übersetzt", c:"KSZE-Schlussakte, Prinzip VII",
     t:"Die Teilnehmerstaaten werden die Menschenrechte und Grundfreiheiten, einschließlich der Gedanken-, Gewissens-, Religions- oder Überzeugungsfreiheit, für alle ohne Unterschied der Rasse, des Geschlechts, der Sprache oder der Religion achten."},
    {s:"o", art:"Inhalt zusammengefasst", c:"Leonid Breschnew, Rede in Helsinki, 31. Juli 1975",
     t:"Breschnew feiert die Konferenz als Bestätigung der Nachkriegsgrenzen. Niemand dürfe sich in die inneren Angelegenheiten anderer Staaten einmischen."},
    {s:"w", art:"Inhalt zusammengefasst", c:"Kritik in den USA, 1975, u. a. von Ronald Reagan und vom Exilschriftsteller Alexander Solschenizyn",
     t:"Präsident Ford besiegle mit seiner Unterschrift die sowjetische Herrschaft über Osteuropa. Die Menschenrechtsbestimmungen seien Papier, das Moskau nie einhalten werde."}
  ],
  aussagen:[
    {s:"o", t:"Die Grenzen von 1945, auch die Teilung Deutschlands und die Westgrenze Polens, sollen endlich anerkannt werden."},
    {s:"o", t:"Menschenrechtszusagen könnten Oppositionellen im eigenen Land Argumente liefern."},
    {s:"w", t:"Die Unterschrift könnte als Anerkennung der sowjetischen Herrschaft über Osteuropa gelten."},
    {s:"w", t:"Freizügigkeit und Menschenrechte lassen sich als Maßstab gegen den Ostblock verwenden."}
  ],
  kern:"Die UdSSR tauscht die Anerkennung ihrer Grenzen gegen Zusagen zu Menschenrechten, die sie für folgenlos hält. Der Westen akzeptiert den Status quo und hofft auf langfristigen Wandel.",
  us:{rolle:"Präsident Gerald Ford", frage:"Die Schlussakte liegt zur Unterschrift bereit. Ihre Kritiker sprechen von einem „neuen Jalta“. Unterschreiben Sie?", o:[
    {t:"Fernbleiben", d:"Sie verweigern die Unterschrift, solange Osteuropa unfrei ist.", f:12,
     deut:"Die USA sabotieren die Entspannung. Der Kalte Krieg geht weiter.",
     warum:"Die westeuropäischen Verbündeten, besonders die Bundesrepublik, wollten die KSZE. Ein Fernbleiben hätte das Bündnis belastet."},
    {t:"Unterschreiben", d:"Sie unterzeichnen und betonen die Menschenrechte und die Möglichkeit friedlicher Grenzänderungen.", f:0, hist:true,
     deut:"Ein Erfolg: Der Westen erkennt die Nachkriegsordnung an.",
     warum:"So geschah es. Auf Drängen der Bundesrepublik enthielt die Schlussakte die Möglichkeit, Grenzen „durch friedliche Mittel und durch Vereinbarung“ zu ändern. Das hielt die deutsche Frage offen."}
  ]},
  su:{rolle:"Leonid Breschnew", frage:"Für die Grenzanerkennung verlangt der Westen Menschenrechtszusagen (Korb III). Akzeptieren Sie?", o:[
    {t:"Korb III ablehnen", d:"Keine Einmischung in innere Angelegenheiten. Ohne Grenzanerkennung keine Menschenrechte.", f:10,
     deut:"Moskau will Anerkennung, aber nichts dafür geben. Dann gibt es keine Konferenz.",
     warum:"Die Grenzanerkennung war für Breschnew das wichtigste Ziel. Dafür nahm er den Korb III in Kauf, weil er ihn für folgenlos hielt."},
    {t:"Unterschreiben", d:"Die Grenzen sind anerkannt, die Menschenrechtsklauseln halten Sie für Papier.", f:0, hist:true,
     deut:"Moskau hat sich verpflichtet, wir werden es daran messen.",
     warum:"So geschah es. Die Schlussakte wurde in Zeitungen des Ostblocks abgedruckt. Bürgerrechtler wie die Moskauer Helsinki-Gruppe (1976) oder die Charta 77 in der ČSSR beriefen sich darauf, in der DDR stützten Ausreiseanträge sich auf sie."}
  ]},
  hist:"35 Staaten unterzeichnen die KSZE-Schlussakte. Die Grenzen in Europa gelten als unverletzlich, die Staaten verpflichten sich zu Menschenrechten und Zusammenarbeit. Wenige Jahre später endet die Entspannung: Afghanistan 1979, NATO-Doppelbeschluss 1979.",
  check:"Helsinki galt zunächst als Erfolg Moskaus. Langfristig wurde Korb III zu einem Hebel für Bürgerrechtsbewegungen im Ostblock, die 1989 mit zum Ende der kommunistischen Herrschaft beitrugen. Ob die Entspannung den Frieden sicherer machte oder nur den Status quo festschrieb, ist die Frage, die Sie jetzt beantworten.",
  pro:"Mit der KSZE entstand ein Forum für Dialog und Regeln, das den Frieden in Europa stabilisierte.",
  contra:"Die Entspannung schrieb die Teilung Europas fest und hielt nur wenige Jahre."
}
];

const POSITION = {
  links:"Die Abschreckung sicherte den Frieden.",
  rechts:"Der Frieden war Glück und galt nur für Europa.",
  frage:"Sicherte der Kalte Krieg den Frieden?",
  gaddis:"Der amerikanische Historiker John Lewis Gaddis bezeichnete die Zeit des Kalten Krieges 1986 als „langen Frieden“: Zwischen den Großmächten gab es über 40 Jahre lang keinen Krieg, länger als in jeder Epoche seit dem 19. Jahrhundert. Kritiker wie Bernd Greiner verweisen auf die „heißen Kriege im Kalten Krieg“ mit Millionen Toten außerhalb Europas."
};
