// Knowledge Graph 3D Force-Directed Visualization
// Extracted and adapted for AnyLearn Labs

// Load data from JSON file
let DATA = null;

async function loadData() {
  if (!DATA) {
    const response = await fetch('/static/js/knowledge-graph-data.json');
    DATA = await response.json();
  }
  return DATA;
}

// Placeholder - will be replaced when data is loaded
export const DATA_PROMISE = loadData();

export const OLD_DATA = {"nodes": [{"id": "sdl", "label": "Uczenie się samokierowane", "kind": "term", "day": 1, "week": 1, "summary": "Uczący się, a nie zewnętrzny autorytet, decyduje, czego się uczyć, jak i czy to zadziałało, korzystając z ludzi i materiałów jako wsparcia.", "example": "Uczeń wyznacza ograniczony cel (24 terminy w miesiąc), wybiera codzienne lektury i koryguje plan, gdy drugi tydzień idzie słabo."}, {"id": "srl", "label": "Uczenie się samoregulowane", "kind": "term", "day": 2, "week": 1, "summary": "Cykl Zimmermana: planowanie, wykonanie i samorefleksja; refleksja zasila kolejny plan.", "example": "Uczeń odkłada telefon, gdy dekoncentruje się, a potem zauważa, że zmęczeniem tłumaczył coś, co wynikało z biernego powtarzania."}, {"id": "meta", "label": "Metapoznanie", "kind": "term", "day": 3, "week": 1, "summary": "Świadomość i kontrola własnego myślenia: wiedza metapoznawcza oraz regulacja metapoznawcza.", "example": "Uczeń zauważa, że tylko prześlizguje się po słowach, przypomina sobie, że parafrazowanie mu pomaga, i przepisuje akapit."}, {"id": "mindset", "label": "Nastawienie rozwojowe a stałe", "kind": "term", "day": 4, "week": 1, "summary": "Stałe: zdolności to niezmienna cecha. Rozwojowe: zdolności rozwijają się dzięki wysiłkowi i strategiom, co sprzyja wytrwałości.", "example": "Po nieudanej próbie wyjaśnienia efektu rozłożenia w czasie uczeń myśli "jeszcze tego nie zbudowałem" i próbuje znów jutro."}, {"id": "motiv", "label": "Motywacja wewnętrzna a zewnętrzna", "kind": "term", "day": 5, "week": 1, "summary": "Teoria autodeterminacji: motywację wewnętrzną podtrzymują autonomia, kompetencja i więź z innymi; nagrody zewnętrzne mogą ją osłabiać.", "example": "Kurs wybrany samodzielnie, widoczny postęp i rozmowy o terminach ze znajomym zaspokajają wszystkie trzy potrzeby."}, {"id": "test", "label": "Efekt testowania", "kind": "term", "day": 7, "week": 2, "summary": "Przywoływanie informacji z pamięci wzmacnia ją skuteczniej niż ponowne uczenie się, nawet bez informacji zwrotnej.", "example": "Uczeń zamyka książkę i przez pięć minut zapisuje wszystko, co pamięta o podwójnym kodowaniu."}, {"id": "space", "label": "Efekt rozłożenia w czasie", "kind": "term", "day": 8, "week": 2, "summary": "Nauka rozłożona w czasie bije naukę skumulowaną; dobrze działają rosnące odstępy.", "example": "Sześć półgodzinnych sesji rozłożonych na trzy tygodnie bije jedno trzygodzinne wkuwanie."}, {"id": "dd", "label": "Pożądane trudności", "kind": "term", "day": 9, "week": 2, "summary": "Warunki, które spowalniają ćwiczenie, ale poprawiają długotrwałe zapamiętywanie i transfer, o ile uczący się poradzi sobie z wyzwaniem.", "example": "Mieszanie nowych terminów ze starszymi sprawia, że ćwiczenie jest trudniejsze, ale pamięć jest lepsza."}, {"id": "illus", "label": "Iluzja kompetencji", "kind": "term", "day": 10, "week": 2, "summary": "Branie znajomości lub płynności za wiedzę, którą naprawdę da się przywołać.", "example": "Uczeń trzykrotnie czyta notatki o krzywej zapominania i je zakreśla, czuje się gotowy, a potem nie umie jej wyjaśnić na pustej kartce."}, {"id": "forget", "label": "Krzywa zapominania", "kind": "term", "day": 11, "week": 2, "summary": "Pamięć zanika szybko, potem wolniej, o ile nie jest wzmacniana; każda powtórka spłaszcza kolejny spadek.", "example": "Powtórka terminu we wtorek, w piątek i w kolejnym tygodniu utrzymuje go w pamięci kosztem kilku minut."}, {"id": "ei", "label": "Pytania elaboracyjne", "kind": "term", "day": 13, "week": 3, "summary": "Zadawanie sobie pytania, dlaczego fakt jest prawdziwy lub jak łączy się z tym, co wiesz; działa najlepiej przy wcześniejszej wiedzy.", "example": "Uczeń pyta, dlaczego przywoływanie pomaga bez informacji zwrotnej, i znajduje lukę we własnym rozumieniu."}, {"id": "dual", "label": "Podwójne kodowanie", "kind": "term", "day": 14, "week": 3, "summary": "Przedstawienie informacji słowami i obrazem tworzy dwa powiązane ślady pamięciowe.", "example": "Uczeń rysuje cykl Zimmermana jako pętlę z zegarem symbolizującym monitorowanie."}, {"id": "gen", "label": "Efekt generowania", "kind": "term", "day": 15, "week": 3, "summary": "Informacje, które sam wytwarzasz, zapamiętujesz lepiej niż te, które tylko czytasz.", "example": "Uczeń pisze własną definicję przeplatania, zanim porówna ją ze źródłem."}, {"id": "inter", "label": "Przeplatanie", "kind": "term", "day": 16, "week": 3, "summary": "Mieszanie tematów lub typów zadań w jednej sesji buduje umiejętność rozróżniania i trwałą pamięć.", "example": "Weekendowa sesja, w której uczeń miesza fiszki o rozłożeniu w czasie, przeplataniu i efekcie testowania."}, {"id": "clt", "label": "Teoria obciążenia poznawczego", "kind": "term", "day": 17, "week": 3, "summary": "Pamięć robocza jest mała, więc zarządzaj obciążeniem wewnętrznym, ograniczaj zewnętrzne i wspieraj istotne.", "example": "Uczeń lepiej uczy się pojęcia ze statystyki z jednego rozwiązanego przykładu, przy zamkniętych pozostałych kartach."}, {"id": "dp", "label": "Praktyka celowana", "kind": "term", "day": 19, "week": 4, "summary": "Skupiona praktyka z informacją zwrotną na granicy własnych możliwości, wymierzona w słabe punkty; nie to samo co zwykłe powtarzanie.", "example": "Uczeń ćwiczy terminy, które ciągle mu umykają, zamiast czytać ponownie te, które zna."}, {"id": "jol", "label": "Oceny nauczenia się i kalibracja", "kind": "term", "day": 20, "week": 4, "summary": "Oceny tego, jak dobrze się czegoś nauczyłeś, i zgodność tych ocen z faktycznymi wynikami; zwykle przeceniamy siebie.", "example": "Uczeń przewiduje 90% trafności, uzyskuje 65% i co tydzień śledzi tę lukę."}, {"id": "goal", "label": "Teoria wyznaczania celów", "kind": "term", "day": 21, "week": 4, "summary": "Konkretne, ambitne, zaakceptowane cele z informacją zwrotną poprawiają wyniki; cele opanowania sprawdzają się lepiej niż wynikowe.", "example": ""Umieć wyjaśnić każdy termin własnymi słowami" działa lepiej niż "zdobyć 100% w podsumowaniu"."}, {"id": "transfer", "label": "Transfer uczenia się", "kind": "term", "day": 22, "week": 4, "summary": "Zastosowanie wiedzy w nowym kontekście; transfer bliski zdarza się często, daleki rzadko.", "example": "Efekt rozłożenia w czasie pomaga uczniowi w nauce nowego słownictwa (transfer bliski), ale przebudowa przeglądów bezpieczeństwa w zespole (transfer daleki) wymaga świadomego wysiłku."}, {"id": "td", "label": "Dyskontowanie czasowe", "kind": "term", "day": 23, "week": 4, "summary": "Przeceniamy natychmiastowe nagrody, co podważa samokontrolę; plany "jeśli-to" i wcześniejsze zobowiązanie temu przeciwdziałają.", "example": "Plan "jeśli-to" po kolacji oraz blokada telefonu w godzinach 19-20."}, {"id": "forethought", "label": "Faza planowania", "kind": "concept", "day": 2, "week": 1, "summary": "Faza 1 cyklu: analiza zadania, wyznaczanie celów, wybór strategii, odwołanie do motywacji.", "example": ""}, {"id": "performance", "label": "Faza wykonania", "kind": "concept", "day": 2, "week": 1, "summary": "Faza 2: wykonanie z samokontrolą i samoobserwacją.", "example": ""}, {"id": "selfref", "label": "Samorefleksja", "kind": "concept", "day": 2, "week": 1, "summary": "Faza 3: ocena wyniku, przypisanie przyczyn, reakcja; zasila kolejną fazę planowania.", "example": ""}, {"id": "self_control", "label": "Samokontrola", "kind": "concept", "day": 23, "week": 4, "summary": "Skupianie uwagi i opieranie się rozproszeniom; wykorzystywana w fazie wykonania.", "example": ""}, {"id": "meta_know", "label": "Wiedza metapoznawcza", "kind": "concept", "day": 3, "week": 1, "summary": "To, co wiesz o sobie jako uczącym się, o zadaniach i o strategiach.", "example": ""}, {"id": "meta_reg", "label": "Regulacja metapoznawcza", "kind": "concept", "day": 3, "week": 1, "summary": "Planowanie, monitorowanie i ocenianie własnego myślenia.", "example": ""}, {"id": "persistence", "label": "Wytrwałość", "kind": "concept", "day": 4, "week": 1, "summary": "Wytrwanie mimo trudności.", "example": ""}, {"id": "autonomy", "label": "Autonomia", "kind": "concept", "day": 5, "week": 1, "summary": "Poczucie wyboru i sprawstwa nad własnymi działaniami.", "example": ""}, {"id": "competence", "label": "Kompetencja", "kind": "concept", "day": 5, "week": 1, "summary": "Poczucie skuteczności i robienia postępów.", "example": ""}, {"id": "relatedness", "label": "Więź z innymi", "kind": "concept", "day": 5, "week": 1, "summary": "Poczucie więzi z innymi ludźmi.", "example": ""}, {"id": "overjust", "label": "Efekt nadmiernego uzasadnienia", "kind": "concept", "day": 5, "week": 1, "summary": "Namacalne nagrody za przyjemne zadanie mogą później osłabić zainteresowanie.", "example": ""}, {"id": "fluency", "label": "Płynność i znajomość", "kind": "concept", "day": 10, "week": 2, "summary": "Łatwość, z jaką tekst lub idee przepływają przez umysł; łatwo pomylić ją z wiedzą.", "example": ""}, {"id": "prior_know", "label": "Wiedza wcześniejsza", "kind": "concept", "day": 13, "week": 3, "summary": "Wiedza podstawowa, do której muszą się odwoływać techniki i trudności.", "example": ""}, {"id": "encoding", "label": "Głębsze kodowanie", "kind": "concept", "day": 13, "week": 3, "summary": "Bogatsze, lepiej połączone ślady pamięciowe.", "example": ""}, {"id": "discrimination", "label": "Rozróżnianie pojęć", "kind": "concept", "day": 16, "week": 3, "summary": "Odróżnianie podobnych zadań lub pojęć i dobór właściwego podejścia.", "example": ""}, {"id": "working_mem", "label": "Pamięć robocza", "kind": "concept", "day": 17, "week": 3, "summary": "Utrzymuje i przetwarza jednocześnie tylko kilka elementów.", "example": ""}, {"id": "schema", "label": "Schematy", "kind": "concept", "day": 17, "week": 3, "summary": "Zorganizowane struktury wiedzy w pamięci długotrwałej.", "example": ""}, {"id": "intrinsic_load", "label": "Obciążenie wewnętrzne", "kind": "concept", "day": 17, "week": 3, "summary": "Wewnętrzna złożoność materiału.", "example": ""}, {"id": "extraneous_load", "label": "Obciążenie zewnętrzne", "kind": "concept", "day": 17, "week": 3, "summary": "Obciążenie wynikające ze złej prezentacji lub zbędnych zadań; należy je ograniczać.", "example": ""}, {"id": "germane_load", "label": "Obciążenie istotne", "kind": "concept", "day": 17, "week": 3, "summary": "Wysiłek poświęcony budowaniu schematów; należy go wspierać.", "example": ""}, {"id": "feedback", "label": "Natychmiastowa informacja zwrotna", "kind": "concept", "day": 19, "week": 4, "summary": "Informacja zwrotna podczas ćwiczenia, która coś mówi o postępie.", "example": ""}, {"id": "mere_rep", "label": "Zwykłe powtarzanie", "kind": "concept", "day": 19, "week": 4, "summary": "Robienie tego samego na tym samym poziomie; utrzymuje, ale nie poprawia.", "example": ""}, {"id": "dunning", "label": "Efekt Dunninga-Krugera", "kind": "concept", "day": 20, "week": 4, "summary": "Osoby o niższych wynikach są najbardziej pewne siebie.", "example": ""}, {"id": "mastery", "label": "Cele opanowania", "kind": "concept", "day": 21, "week": 4, "summary": "Cele skupione na rozwijaniu kompetencji i rozumieniu.", "example": ""}, {"id": "perfgoal", "label": "Cele wynikowe", "kind": "concept", "day": 21, "week": 4, "summary": "Cele skupione na pokazaniu zdolności lub pokonaniu innych (dążenie lub unikanie).", "example": ""}, {"id": "near", "label": "Transfer bliski", "kind": "concept", "day": 22, "week": 4, "summary": "Zastosowanie wiedzy w podobnych sytuacjach.", "example": ""}, {"id": "far", "label": "Transfer daleki", "kind": "concept", "day": 22, "week": 4, "summary": "Zastosowanie wiedzy w bardzo odmiennych sytuacjach.", "example": ""}, {"id": "hyperbolic", "label": "Dyskontowanie hiperboliczne", "kind": "concept", "day": 23, "week": 4, "summary": "Wartość nagrody spada najszybciej przy krótkich opóźnieniach, co powoduje odwrócenia preferencji.", "example": ""}, {"id": "delayed_grat", "label": "Odroczenie gratyfikacji", "kind": "concept", "day": 23, "week": 4, "summary": "Pokrewna idea z badań z piankami (marshmallow).", "example": ""}, {"id": "impl_int", "label": "Intencje implementacyjne", "kind": "concept", "day": 23, "week": 4, "summary": "Plany "jeśli-to" łączące bodziec z działaniem.", "example": ""}, {"id": "precommit", "label": "Wcześniejsze zobowiązanie", "kind": "concept", "day": 23, "week": 4, "summary": "Utrudnienie lub uniemożliwienie kuszącej opcji z wyprzedzeniem.", "example": ""}, {"id": "knowles", "label": "Malcolm Knowles", "kind": "person", "day": null, "week": 1, "summary": "Klasyczne ujęcie uczenia się samokierowanego (1975).", "example": ""}, {"id": "grow", "label": "Gerald Grow", "kind": "person", "day": null, "week": 1, "summary": "Ujął samokierowanie jako umiejętność rozwijającą się etapami.", "example": ""}, {"id": "zimmerman", "label": "Barry Zimmerman", "kind": "person", "day": null, "week": 1, "summary": "Zdefiniował uczenie się samoregulowane i jego trzyfazowy cykl.", "example": ""}, {"id": "flavell", "label": "John Flavell", "kind": "person", "day": null, "week": 1, "summary": "Wprowadził pojęcie metapoznania w latach 70.", "example": ""}, {"id": "dweck", "label": "Carol Dweck", "kind": "person", "day": null, "week": 1, "summary": "Nastawienie rozwojowe a stałe; także literatura o celach osiągnięć.", "example": ""}, {"id": "deci_ryan", "label": "Edward Deci i Richard Ryan", "kind": "person", "day": null, "week": 1, "summary": "Teoria autodeterminacji.", "example": ""}, {"id": "roediger", "label": "Henry Roediger i Jeffrey Karpicke", "kind": "person", "day": null, "week": 2, "summary": "Badanie z 2006 r. o przywoływaniu, na którym opiera się efekt testowania.", "example": ""}, {"id": "ebbinghaus", "label": "Hermann Ebbinghaus", "kind": "person", "day": null, "week": 2, "summary": "Eksperymenty z pamięcią z lat 80. XIX w.: krzywa zapominania i efekt odstępów.", "example": ""}, {"id": "cepeda", "label": "Nicholas Cepeda", "kind": "person", "day": null, "week": 2, "summary": "Przegląd z 2006 r. potwierdzający efekt rozłożenia w czasie.", "example": ""}, {"id": "bjork", "label": "Robert Bjork", "kind": "person", "day": null, "week": 2, "summary": "Autor pojęcia pożądanych trudności.", "example": ""}, {"id": "koriat", "label": "Asher Koriat", "kind": "person", "day": null, "week": 2, "summary": "Badania nad nadmierną pewnością siebie i ocenami nauczenia się.", "example": ""}, {"id": "metcalfe", "label": "Janet Metcalfe", "kind": "person", "day": null, "week": 4, "summary": "Badania nad ocenami nauczenia się.", "example": ""}, {"id": "pressley", "label": "Michael Pressley", "kind": "person", "day": null, "week": 3, "summary": "Rozwinął pytania elaboracyjne w latach 80.", "example": ""}, {"id": "dunlosky", "label": "John Dunlosky", "kind": "person", "day": null, "week": 3, "summary": "Przegląd, który uznał pytania elaboracyjne za umiarkowanie skuteczne.", "example": ""}, {"id": "paivio", "label": "Allan Paivio", "kind": "person", "day": null, "week": 3, "summary": "Zaproponował teorię podwójnego kodowania w latach 70.", "example": ""}, {"id": "mayer", "label": "Richard Mayer", "kind": "person", "day": null, "week": 3, "summary": "Badania nad uczeniem się multimedialnym.", "example": ""}, {"id": "slamecka", "label": "Norman Slamecka i Peter Graf", "kind": "person", "day": null, "week": 3, "summary": "Demonstracja efektu generowania z 1978 r.", "example": ""}, {"id": "rohrer", "label": "Doug Rohrer i Kelli Taylor", "kind": "person", "day": null, "week": 3, "summary": "Badanie ćwiczenia zadań z matematyki w blokach i w mieszanej kolejności.", "example": ""}, {"id": "sweller", "label": "John Sweller", "kind": "person", "day": null, "week": 3, "summary": "Teoria obciążenia poznawczego.", "example": ""}, {"id": "ericsson", "label": "K. Anders Ericsson", "kind": "person", "day": null, "week": 4, "summary": "Praktyka celowana u ekspertów.", "example": ""}, {"id": "locke", "label": "Edwin Locke i Gary Latham", "kind": "person", "day": null, "week": 4, "summary": "Teoria wyznaczania celów.", "example": ""}, {"id": "ames", "label": "Carol Ames", "kind": "person", "day": null, "week": 4, "summary": "Literatura o celach osiągnięć.", "example": ""}, {"id": "elliot", "label": "Andrew Elliot", "kind": "person", "day": null, "week": 4, "summary": "Literatura o celach osiągnięć.", "example": ""}, {"id": "thorndike", "label": "Edward Thorndike", "kind": "person", "day": null, "week": 4, "summary": "Transfer zależy od wspólnych elementów zadań.", "example": ""}, {"id": "ainslie", "label": "George Ainslie", "kind": "person", "day": null, "week": 4, "summary": "Dyskontowanie hiperboliczne.", "example": ""}, {"id": "mischel", "label": "Walter Mischel", "kind": "person", "day": null, "week": 4, "summary": "Badania z piankami (marshmallow) o odroczeniu gratyfikacji.", "example": ""}, {"id": "gollwitzer", "label": "Peter Gollwitzer", "kind": "person", "day": null, "week": 4, "summary": "Intencje implementacyjne.", "example": ""}], "edges": [{"source": "srl", "relation": "uzupełnia", "target": "sdl", "basis": "stated"}, {"source": "srl", "relation": "ma fazę", "target": "forethought", "basis": "stated"}, {"source": "srl", "relation": "ma fazę", "target": "performance", "basis": "stated"}, {"source": "srl", "relation": "ma fazę", "target": "selfref", "basis": "stated"}, {"source": "selfref", "relation": "zasila", "target": "forethought", "basis": "stated"}, {"source": "performance", "relation": "wykorzystuje", "target": "self_control", "basis": "stated"}, {"source": "meta", "relation": "ma składnik", "target": "meta_know", "basis": "stated"}, {"source": "meta", "relation": "ma składnik", "target": "meta_reg", "basis": "stated"}, {"source": "meta", "relation": "napędza monitorowanie w", "target": "srl", "basis": "stated"}, {"source": "mindset", "relation": "przewiduje", "target": "persistence", "basis": "stated"}, {"source": "mindset", "relation": "podtrzymuje", "target": "sdl", "basis": "inferred"}, {"source": "motiv", "relation": "podtrzymuje", "target": "sdl", "basis": "inferred"}, {"source": "motiv", "relation": "wymaga", "target": "autonomy", "basis": "stated"}, {"source": "motiv", "relation": "wymaga", "target": "competence", "basis": "stated"}, {"source": "motiv", "relation": "wymaga", "target": "relatedness", "basis": "stated"}, {"source": "overjust", "relation": "podważa", "target": "motiv", "basis": "stated"}, {"source": "test", "relation": "jest rodzajem", "target": "dd", "basis": "stated"}, {"source": "space", "relation": "jest rodzajem", "target": "dd", "basis": "stated"}, {"source": "inter", "relation": "jest rodzajem", "target": "dd", "basis": "stated"}, {"source": "gen", "relation": "jest powiązany z", "target": "dd", "basis": "stated"}, {"source": "gen", "relation": "jest powiązany z", "target": "test", "basis": "stated"}, {"source": "forget", "relation": "uzasadnia", "target": "space", "basis": "stated"}, {"source": "forget", "relation": "wyjaśnia skuteczność", "target": "test", "basis": "stated"}, {"source": "illus", "relation": "zniechęca do", "target": "test", "basis": "stated"}, {"source": "illus", "relation": "zniechęca do", "target": "space", "basis": "stated"}, {"source": "illus", "relation": "wynika z", "target": "fluency", "basis": "stated"}, {"source": "jol", "relation": "opiera się na", "target": "fluency", "basis": "stated"}, {"source": "jol", "relation": "zniekształcana przez", "target": "illus", "basis": "inferred"}, {"source": "jol", "relation": "wykazuje", "target": "dunning", "basis": "stated"}, {"source": "test", "relation": "poprawia trafność", "target": "jol", "basis": "inferred"}, {"source": "test", "relation": "koryguje", "target": "illus", "basis": "stated"}, {"source": "dd", "relation": "wymaga", "target": "prior_know", "basis": "stated"}, {"source": "ei", "relation": "wymaga", "target": "prior_know", "basis": "stated"}, {"source": "intrinsic_load", "relation": "zależy od", "target": "prior_know", "basis": "stated"}, {"source": "dd", "relation": "poprawia", "target": "transfer", "basis": "stated"}, {"source": "inter", "relation": "poprawia", "target": "transfer", "basis": "stated"}, {"source": "space", "relation": "poprawia", "target": "near", "basis": "stated"}, {"source": "test", "relation": "poprawia", "target": "near", "basis": "stated"}, {"source": "inter", "relation": "poprawia", "target": "near", "basis": "stated"}, {"source": "inter", "relation": "dodaje korzyść z", "target": "space", "basis": "stated"}, {"source": "ei", "relation": "buduje", "target": "encoding", "basis": "stated"}, {"source": "dual", "relation": "buduje", "target": "encoding", "basis": "stated"}, {"source": "gen", "relation": "buduje", "target": "encoding", "basis": "stated"}, {"source": "inter", "relation": "buduje", "target": "discrimination", "basis": "stated"}, {"source": "clt", "relation": "ma składnik", "target": "intrinsic_load", "basis": "stated"}, {"source": "clt", "relation": "ma składnik", "target": "extraneous_load", "basis": "stated"}, {"source": "clt", "relation": "ma składnik", "target": "germane_load", "basis": "stated"}, {"source": "clt", "relation": "ograniczana przez", "target": "working_mem", "basis": "stated"}, {"source": "germane_load", "relation": "buduje", "target": "schema", "basis": "stated"}, {"source": "clt", "relation": "stanowi ramę dla", "target": "ei", "basis": "stated"}, {"source": "clt", "relation": "stanowi ramę dla", "target": "dual", "basis": "stated"}, {"source": "clt", "relation": "stanowi ramę dla", "target": "gen", "basis": "stated"}, {"source": "clt", "relation": "stanowi ramę dla", "target": "inter", "basis": "stated"}, {"source": "dp", "relation": "wymaga", "target": "feedback", "basis": "stated"}, {"source": "dp", "relation": "różni się od", "target": "mere_rep", "basis": "stated"}, {"source": "dp", "relation": "zależy od", "target": "jol", "basis": "stated"}, {"source": "goal", "relation": "ma składnik", "target": "mastery", "basis": "stated"}, {"source": "goal", "relation": "ma składnik", "target": "perfgoal", "basis": "stated"}, {"source": "mastery", "relation": "kontrastuje z", "target": "perfgoal", "basis": "stated"}, {"source": "mastery", "relation": "przewiduje", "target": "persistence", "basis": "stated"}, {"source": "mastery", "relation": "przypomina", "target": "mindset", "basis": "inferred"}, {"source": "goal", "relation": "informuje", "target": "forethought", "basis": "inferred"}, {"source": "transfer", "relation": "ma składnik", "target": "near", "basis": "stated"}, {"source": "transfer", "relation": "ma składnik", "target": "far", "basis": "stated"}, {"source": "far", "relation": "wymaga", "target": "dp", "basis": "stated"}, {"source": "td", "relation": "podważa", "target": "self_control", "basis": "stated"}, {"source": "hyperbolic", "relation": "jest formą", "target": "td", "basis": "stated"}, {"source": "delayed_grat", "relation": "jest powiązany z", "target": "td", "basis": "stated"}, {"source": "impl_int", "relation": "przeciwdziała", "target": "td", "basis": "stated"}, {"source": "precommit", "relation": "przeciwdziała", "target": "td", "basis": "stated"}, {"source": "knowles", "relation": "autor", "target": "sdl", "basis": "stated"}, {"source": "grow", "relation": "autor", "target": "sdl", "basis": "stated"}, {"source": "zimmerman", "relation": "autor", "target": "srl", "basis": "stated"}, {"source": "flavell", "relation": "autor", "target": "meta", "basis": "stated"}, {"source": "dweck", "relation": "autor", "target": "mindset", "basis": "stated"}, {"source": "dweck", "relation": "współautor", "target": "goal", "basis": "stated"}, {"source": "deci_ryan", "relation": "autor", "target": "motiv", "basis": "stated"}, {"source": "roediger", "relation": "autor", "target": "test", "basis": "stated"}, {"source": "roediger", "relation": "badania nad", "target": "illus", "basis": "stated"}, {"source": "ebbinghaus", "relation": "autor", "target": "forget", "basis": "stated"}, {"source": "ebbinghaus", "relation": "udokumentowanie", "target": "space", "basis": "stated"}, {"source": "cepeda", "relation": "przegląd badań", "target": "space", "basis": "stated"}, {"source": "bjork", "relation": "autor", "target": "dd", "basis": "stated"}, {"source": "koriat", "relation": "badania nad", "target": "illus", "basis": "stated"}, {"source": "koriat", "relation": "badania nad", "target": "jol", "basis": "stated"}, {"source": "metcalfe", "relation": "badania nad", "target": "jol", "basis": "stated"}, {"source": "pressley", "relation": "autor", "target": "ei", "basis": "stated"}, {"source": "dunlosky", "relation": "przegląd badań", "target": "ei", "basis": "stated"}, {"source": "paivio", "relation": "autor", "target": "dual", "basis": "stated"}, {"source": "mayer", "relation": "rozszerzenie teorii", "target": "dual", "basis": "stated"}, {"source": "slamecka", "relation": "wykazanie efektu", "target": "gen", "basis": "stated"}, {"source": "rohrer", "relation": "badania nad", "target": "inter", "basis": "stated"}, {"source": "sweller", "relation": "autor", "target": "clt", "basis": "stated"}, {"source": "ericsson", "relation": "autor", "target": "dp", "basis": "stated"}, {"source": "locke", "relation": "autor", "target": "goal", "basis": "stated"}, {"source": "ames", "relation": "współautor", "target": "goal", "basis": "stated"}, {"source": "elliot", "relation": "współautor", "target": "goal", "basis": "stated"}, {"source": "thorndike", "relation": "autor", "target": "transfer", "basis": "stated"}, {"source": "ainslie", "relation": "autor", "target": "hyperbolic", "basis": "stated"}, {"source": "mischel", "relation": "autor", "target": "delayed_grat", "basis": "stated"}, {"source": "gollwitzer", "relation": "autor", "target": "impl_int", "basis": "stated"}]};

export function createGraph(canvas, options = {}) {
  console.log('createGraph called with options:', options);
  console.log('DATA loaded:', DATA.nodes.length, 'nodes,', DATA.edges.length, 'edges');

  const { focus = [], initial = null, onSelect = null } = options;

  const ctx = canvas.getContext('2d');
    const nodes = DATA.nodes.map(n => ({...n, x:0, y:0, z:0, vx:0, vy:0, vz:0, px:0, py:0, pz:0, ps:1, fire:0}));
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    const edges = DATA.edges.map(e => ({...e, s: byId[e.source], t: byId[e.target]}));
    const adj = {};
    nodes.forEach(n => adj[n.id] = []);
    edges.forEach(e => {
        adj[e.s.id].push({e, other:e.t, dir:'out'});
        adj[e.t.id].push({e, other:e.s, dir:'in'});
    });

    // Week colors - adapted to AnyLearn theme
    const WC = [null, '#e2b46b', '#d4876a', '#a3b07e', '#93a6bf'];
    const WN = [null, 'Fundamenty', 'Pamięć', 'Przetwarzanie', 'Praktyka'];

    // Node sizing
    const R = n => n.kind==='term' ? 13 : n.kind==='concept' ? 8 : 5;

    // Color functions
    const nodeCol = n => n.kind==='person' ? '#8a7f72' : WC[n.week];
    const hex2rgb = h => {
        h=h.replace('#','');
        if(h.length===3) h=h.split('').map(c=>c+c).join('');
        return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16));
    };

    // State
    const CAM = 1500;
    let yaw = 0.6, pitch = 0.3, autoRot = false, rot = null;
    let anim = null, fitK = 1, W = 0, H = 0, dpr = 1;
    let view = {x:0, y:0, k:1}, alpha = 1, sel = initial ? byId[initial] : null;
    let hover = null, drag = null, pan = null, mouse = null, moved = false;
    const filt = {weeks: new Set([1,2,3,4]), people: true, inferred: true};
    let vis = [], vedges = [];
    let pulses = [], nextFire = performance.now() + 700, lastT = performance.now();
    const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

    // Tetrahedral week anchors
    const TETRA = [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
    const anchor = w => TETRA[w-1].map(v => v * 250);

    // Initial node positions
    nodes.filter(n => n.kind === 'term').forEach(n => {
        const a = anchor(n.week);
        n.x = a[0] + (Math.random() - 0.5) * 120;
        n.y = a[1] + (Math.random() - 0.5) * 120;
        n.z = a[2] + (Math.random() - 0.5) * 120;
    });
    nodes.filter(n => n.kind !== 'term').forEach(n => {
        const nb = adj[n.id].map(a => a.other).find(o => o.kind === 'term') || {x:0, y:0, z:0};
        n.x = nb.x + (Math.random() - 0.5) * 100;
        n.y = nb.y + (Math.random() - 0.5) * 100;
        n.z = nb.z + (Math.random() - 0.5) * 100;
    });

    // Filter application
    function applyFilter() {
        vis = nodes.filter(n => n.kind === 'person' ? false : filt.weeks.has(n.week));
        const ids = new Set(vis.map(n => n.id));
        if (filt.people) {
            nodes.filter(n => n.kind === 'person').forEach(p => {
                if (adj[p.id].some(a => ids.has(a.other.id))) vis.push(p);
            });
        }
        const vs = new Set(vis.map(n => n.id));
        vedges = edges.filter(e => vs.has(e.s.id) && vs.has(e.t.id) && (filt.inferred || e.basis === 'stated'));
        if (sel && !vs.has(sel.id)) sel = null;
        alpha = Math.max(alpha, 0.6);
    }

    // Physics simulation
    function tick() {
        const a = alpha;
        if (a < 0.002) return;

        // Repulsion between nodes
        for (let i = 0; i < vis.length; i++) {
            const p = vis[i];
            for (let j = i + 1; j < vis.length; j++) {
                const q = vis[j];
                let dx = p.x - q.x, dy = p.y - q.y, dz = p.z - q.z;
                let d2 = dx*dx + dy*dy + dz*dz + 0.01, d = Math.sqrt(d2);
                const f = (p.kind === 'person' || q.kind === 'person' ? 1500 :
                          (p.kind === 'term' && q.kind === 'term' ? 14000 : 5200)) / d2 * a;
                dx /= d; dy /= d; dz /= d;
                p.vx += dx*f; p.vy += dy*f; p.vz += dz*f;
                q.vx -= dx*f; q.vy -= dy*f; q.vz -= dz*f;

                // Overlap prevention
                const m = R(p) + R(q) + 26;
                if (d < m) {
                    const o = (m - d) * 0.06;
                    p.vx += dx*o; p.vy += dy*o; p.vz += dz*o;
                    q.vx -= dx*o; q.vy -= dy*o; q.vz -= dz*o;
                }
            }

            // Anchor force to week position
            const [ax, ay, az] = anchor(p.week);
            const g = p.kind === 'term' ? 0.02 : 0.004;
            p.vx += (ax - p.x) * g * a;
            p.vy += (ay - p.y) * g * a;
            p.vz += (az - p.z) * g * a;

            // Centering force
            p.vx -= p.x * 0.003 * a;
            p.vy -= p.y * 0.003 * a;
            p.vz -= p.z * 0.003 * a;
        }

        // Edge spring forces
        vedges.forEach(e => {
            const dx = e.t.x - e.s.x, dy = e.t.y - e.s.y, dz = e.t.z - e.s.z;
            const d = Math.sqrt(dx*dx + dy*dy + dz*dz) || 1;
            const L = e.s.kind === 'person' ? 90 : (e.s.kind === 'term' && e.t.kind === 'term' ? 190 : 115);
            const f = (d - L) * 0.05 * a;
            const fx = dx/d*f, fy = dy/d*f, fz = dz/d*f;
            e.s.vx += fx; e.s.vy += fy; e.s.vz += fz;
            e.t.vx -= fx; e.t.vy -= fy; e.t.vz -= fz;
        });

        // Apply velocity and damping
        vis.forEach(n => {
            if (n === drag) return;
            n.vx *= 0.82; n.vy *= 0.82; n.vz *= 0.82;
            n.x += n.vx; n.y += n.vy; n.z += n.vz;
        });

        alpha *= 0.985;
    }

    // 3D projection
    function project() {
        const cy = Math.cos(yaw), sy = Math.sin(yaw);
        const cp = Math.cos(pitch), sp = Math.sin(pitch);
        vis.forEach(n => {
            const x1 = n.x*cy + n.z*sy;
            const z1 = -n.x*sy + n.z*cy;
            const y2 = n.y*cp - z1*sp;
            const z2 = n.y*sp + z1*cp;
            n.pz = z2;
            n.ps = CAM / (CAM + z2);
            n.px = x1 * n.ps;
            n.py = y2 * n.ps;
        });
    }

    // View fitting
    function fitTarget() {
        if (!vis.length || !W) return null;
        const ds = vis.map(n => Math.hypot(n.x, n.y, n.z)).sort((a,b) => a-b);
        let rm = Math.max(60, ds[Math.floor(ds.length * 0.9)] || 60);
        rm = Math.min(rm, CAM * 0.6);
        const k = Math.min(2, 1.3 * (Math.min(W * 0.85, H) / 2 - 20) / (rm * CAM / (CAM - rm)));
        return {k, x: W/2, y: H/2};
    }

    function fit() {
        const t = fitTarget();
        if (t) { view = t; fitK = t.k; }
    }

    function animateTo(t) {
        const f = {...view}, t0 = performance.now(), D = 450;
        anim = t0;
        (function step(now) {
            if (anim !== t0) return;
            const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3);
            view.k = f.k + (t.k - f.k) * e;
            view.x = f.x + (t.x - f.x) * e;
            view.y = f.y + (t.y - f.y) * e;
            if (p < 1) requestAnimationFrame(step);
        })(t0);
    }

    function focusOn(n) {
        project();
        const ids = new Set(vis.map(v => v.id));
        const pts = [n, ...adj[n.id].map(a => a.other).filter(o => ids.has(o.id))];
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        pts.forEach(o => {
            x0 = Math.min(x0, o.px); x1 = Math.max(x1, o.px);
            y0 = Math.min(y0, o.py); y1 = Math.max(y1, o.py);
        });
        let k = Math.min((W - 140) / (x1 - x0 + 1), (H - 140) / (y1 - y0 + 1));
        k = Math.min(2.6, Math.max(fitK * 1.15, k));
        animateTo({k, x: W/2 - (x0 + x1)/2 * k, y: H/2 - (y0 + y1)/2 * k});
    }

    // Screen coordinates
    const sxn = n => n.px * view.k + view.x;
    const syn = n => n.py * view.k + view.y;
    const rr = n => R(n) * Math.max(view.k, 0.6) * n.ps;

    function neighbors(n) {
        const s = new Set([n.id]);
        adj[n.id].forEach(a => s.add(a.other.id));
        return s;
    }

    // Rendering
    function draw() {
        project();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);

        const focus = sel || hover;
        const near = focus ? neighbors(focus) : null;

        let smin = 1e9, smax = -1e9;
        vis.forEach(n => {
            smin = Math.min(smin, n.ps);
            smax = Math.max(smax, n.ps);
        });
        const da = n => 0.42 + 0.58 * (n.ps - smin) / ((smax - smin) || 1);

        ctx.lineWidth = 1;
        const edgeGrey = '#4a5a69';

        // Draw edges
        vedges.forEach(e => {
            const on = focus && (e.s === focus || e.t === focus);
            const dep = (da(e.s) + da(e.t)) / 2;
            ctx.globalAlpha = (focus ? (on ? 1 : 0.08) : (e.s.kind === 'person' ? 0.45 : 0.85)) * (on ? 1 : (0.4 + 0.6 * dep));
            ctx.strokeStyle = on ? nodeCol(focus) : edgeGrey;
            ctx.lineWidth = (on ? 2 : 1) * ((e.s.ps + e.t.ps) / 2);
            ctx.setLineDash(e.basis === 'inferred' ? [5, 4] : []);

            const x1 = sxn(e.s), y1 = syn(e.s), x2 = sxn(e.t), y2 = syn(e.t);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        });

        ctx.setLineDash([]);

        // Draw pulses
        pulses.forEach(p => {
            const A = p.from, B = p.to, t = p.t;
            const e1 = t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2)/2;
            const ax = sxn(A), ay = syn(A), bx = sxn(B), by = syn(B);
            const x = ax + (bx - ax) * e1, y = ay + (by - ay) * e1;
            const sc = A.ps + (B.ps - A.ps) * e1, a = Math.min(1, t * 8, (1 - t) * 3);
            let c = hex2rgb(nodeCol(A));
            ctx.globalAlpha = a * 0.55;
            ctx.strokeStyle = `rgba(${c},0.55)`;
            ctx.lineWidth = 2 * sc;
            ctx.lineCap = 'round';
            ctx.beginPath();
            const t0 = Math.max(0, e1 - 0.2);
            const x0 = ax + (bx - ax) * t0, y0 = ay + (by - ay) * t0;
            ctx.moveTo(x0, y0);
            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.lineCap = 'butt';

            ctx.globalAlpha = a;
            const g = ctx.createRadialGradient(x, y, 0, x, y, 9*sc);
            g.addColorStop(0, `rgba(${c},0.95)`);
            g.addColorStop(0.35, `rgba(${c},0.4)`);
            g.addColorStop(1, `rgba(${c},0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, 9*sc, 0, 7);
            ctx.fill();
        });

        const LAB = [];

        // Draw nodes
        [...vis].sort((a,b) => b.pz - a.pz).forEach(n => {
            const dim = focus && !near.has(n.id);
            const f = n.fire || 0, x = sxn(n), y = syn(n), r = rr(n) * (1 + 0.16 * f);
            const c = nodeCol(n);
            ctx.globalAlpha = dim ? 0.15 : (0.76 + 0.24 * (n.ps - smin) / ((smax - smin) || 1));

            // Halo
            const [cr, cg, cb] = hex2rgb(c);
            const hr = r * (2.3 + 1.2 * f);
            const gr = ctx.createRadialGradient(x, y, r * 0.6, x, y, hr);
            const pa = (n.kind === 'person' ? 0.08 : 0.17) + 0.4 * f;
            gr.addColorStop(0, `rgba(${cr},${cg},${cb},${pa})`);
            gr.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
            ctx.fillStyle = gr;
            ctx.beginPath();
            ctx.arc(x, y, hr, 0, 7);
            ctx.fill();

            // Node circle
            ctx.beginPath();
            ctx.arc(x, y, r, 0, 7);
            if (n.kind === 'person') {
                ctx.fillStyle = '#17130f';
                ctx.fill();
                ctx.strokeStyle = c;
                ctx.lineWidth = 1.5;
                ctx.stroke();
            } else {
                ctx.fillStyle = c;
                ctx.fill();
                if (n.kind === 'concept') {
                    ctx.strokeStyle = '#17130f';
                    ctx.lineWidth = 1.5;
                    ctx.stroke();
                }
            }

            if (f > 0.01 && !dim) {
                ctx.fillStyle = `rgba(255,255,255,${0.6*f})`;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, 7);
                ctx.fill();
            }

            if (n === sel) {
                ctx.globalAlpha = 1;
                ctx.strokeStyle = '#fff3e4';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.arc(x, y, r + 4, 0, 7);
                ctx.stroke();
            }

            // Queue labels
            const inView = x > -20 && x < W + 20 && y > -20 && y < H + 20;
            let forced = false, pr = null;
            if (sel) {
                if (near.has(n.id)) forced = true;
                else if (inView) pr = n.kind === 'term' ? 0 : n.kind === 'concept' ? 1 : 2;
            } else if (hover && !rot && !pan) {
                if (near.has(n.id)) forced = true;
            }
            if (forced || pr !== null) {
                LAB.push({n, x, y, r, dim, forced, a: da(n), pr: n === sel ? -2 : forced ? -1 : pr});
            }
        });

        // Draw labels
        LAB.sort((a,b) => a.pr - b.pr || adj[b.n.id].length - adj[a.n.id].length || b.n.ps - a.n.ps);
        const placed = [];
        LAB.forEach(L => {
            const isTerm = L.n.kind === 'term';
            ctx.font = (isTerm ? (W < 500 ? '600 11px ' : '600 12.5px ') : (W < 500 ? '10px ' : '11px ')) + 'Lora, Georgia, serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            const w = ctx.measureText(L.n.label).width + 10, h = 16;
            const rx = L.x - w/2, base = L.y + L.r + 3;
            const tries = L.forced ? [base, base + 15, base + 30, L.y - L.r - 19] : [base];
            let ry = null;
            for (const t of tries) {
                if (!placed.some(p => rx < p.x + p.w && rx + w > p.x && t < p.y + p.h && t + h > p.y)) {
                    ry = t;
                    break;
                }
            }
            if (ry === null) {
                if (!L.forced) return;
                ry = base;
            }
            placed.push({x: rx, y: ry, w, h});
            ctx.globalAlpha = L.dim ? 0.2 : (0.65 + 0.35 * L.a);
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#14110d';
            ctx.strokeText(L.n.label, L.x, ry);
            ctx.fillStyle = '#fff3e4';
            ctx.fillText(L.n.label, L.x, ry);
        });

        ctx.globalAlpha = 1;
    }

    // Firing neuron animation
    function fireNode(n, gen) {
        n.fire = 1;
        if (gen >= 3) return;
        const es = vedges.filter(e => e.s === n || e.t === n).sort(() => Math.random() - 0.5);
        const k = Math.min(es.length, 1 + Math.floor(Math.random() * 3));
        for (let i = 0; i < k; i++) {
            const e = es[i];
            pulses.push({
                e,
                from: n,
                to: e.s === n ? e.t : e.s,
                t: 0,
                dur: 650 + Math.random() * 550,
                gen
            });
        }
    }

    function stepFx(now) {
        const dt = Math.min(60, now - lastT);
        lastT = now;
        if (!calm && now >= nextFire && vis.length) {
            fireNode(vis[Math.floor(Math.random() * vis.length)], 0);
            nextFire = now + 450 + Math.random() * 1200;
        }
        nodes.forEach(n => {
            if (n.fire > 0) n.fire = Math.max(0, n.fire - dt / 950);
        });
        pulses = pulses.filter(p => {
            p.t += dt / p.dur;
            if (p.t >= 1) {
                if (vis.includes(p.to) && Math.random() < 0.72 - 0.2 * p.gen) {
                    fireNode(p.to, p.gen + 1);
                }
                return false;
            }
            return vedges.includes(p.e);
        });
    }

    // Animation loop
    function loop() {
        tick();
        stepFx(performance.now());
        if (autoRot && !sel && !drag && !rot && !pan) yaw += 0.0028;
        draw();
        requestAnimationFrame(loop);
    }

    // Resize handler
    function resize() {
        const r = canvas.getBoundingClientRect();
        dpr = window.devicePixelRatio || 1;
        W = r.width;
        H = r.height;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
    }

    // Hit testing
    function hit(mx, my) {
        let best = null, bd = 1e9;
        vis.forEach(n => {
            const d = Math.hypot(sxn(n) - mx, syn(n) - my);
            const r = rr(n) + 6;
            if (d < r && n.pz < bd) {
                best = n;
                bd = n.pz;
            }
        });
        return best;
    }

    function nearModel(mx, my, th = 18) {
        for (const n of vis) {
            if (Math.hypot(sxn(n) - mx, syn(n) - my) - rr(n) <= th) return true;
        }
        return false;
    }

    function pos(ev) {
        const r = canvas.getBoundingClientRect();
        return [ev.clientX - r.left, ev.clientY - r.top];
    }

    function toWorld(n, mx, my) {
        const x1 = (mx - view.x) / view.k / n.ps;
        const y2 = (my - view.y) / view.k / n.ps;
        const z2 = n.pz;
        const cy = Math.cos(yaw), sy = Math.sin(yaw);
        const cp = Math.cos(pitch), sp = Math.sin(pitch);
        const y = y2*cp + z2*sp;
        const z1 = -y2*sp + z2*cp;
        n.x = x1*cy - z1*sy;
        n.z = x1*sy + z1*cy;
        n.y = y;
    }

    // Interaction handlers
    canvas.addEventListener('contextmenu', ev => ev.preventDefault());

    canvas.addEventListener('pointerdown', ev => {
        canvas.setPointerCapture(ev.pointerId);
        const [mx, my] = pos(ev);
        moved = false;
        anim = null;
        const n = hit(mx, my);
        if (n) {
            drag = n;
        } else if (!ev.shiftKey && ev.button !== 2 && nearModel(mx, my)) {
            rot = {x: ev.clientX, y: ev.clientY, yaw, pitch};
            canvas.style.cursor = 'grabbing';
        } else {
            pan = {x: ev.clientX, y: ev.clientY, vx: view.x, vy: view.y};
            canvas.style.cursor = 'move';
        }
    });

    canvas.addEventListener('pointermove', ev => {
        const [mx, my] = pos(ev);
        mouse = [mx, my];
        if (drag) {
            moved = true;
            toWorld(drag, mx, my);
            drag.vx = drag.vy = drag.vz = 0;
            alpha = Math.max(alpha, 0.3);
        } else if (rot) {
            if (Math.abs(ev.clientX - rot.x) + Math.abs(ev.clientY - rot.y) > 3) moved = true;
            yaw = rot.yaw + (ev.clientX - rot.x) * 0.008;
            pitch = Math.max(-1.4, Math.min(1.4, rot.pitch + (ev.clientY - rot.y) * 0.008));
        } else if (pan) {
            if (Math.abs(ev.clientX - pan.x) + Math.abs(ev.clientY - pan.y) > 3) moved = true;
            view.x = pan.vx + ev.clientX - pan.x;
            view.y = pan.vy + ev.clientY - pan.y;
        } else {
            const h = hit(mx, my);
            if (h !== hover) hover = h;
            canvas.style.cursor = h ? 'pointer' : nearModel(mx, my) ? 'grab' : 'move';
        }
    });

    canvas.addEventListener('pointerup', ev => {
        if (!moved) {
            const [mx, my] = pos(ev);
            const n = hit(mx, my);
            if (n) {
                sel = n;
                if (onSelect) onSelect(n.id);
                focusOn(n);
            }
        }
        drag = null;
        pan = null;
        rot = null;
        canvas.style.cursor = '';
        if (ev.pointerType === 'touch') mouse = null;
    });

    canvas.addEventListener('pointerleave', () => {
        mouse = null;
        hover = null;
    });

    canvas.addEventListener('wheel', ev => {
        ev.preventDefault();
        const [mx, my] = pos(ev);
        zoomAt(ev.deltaY < 0 ? 1.12 : 1/1.12, mx, my);
    }, {passive: false});

    function zoomAt(f, mx, my) {
        anim = null;
        const k = Math.min(3, Math.max(0.3, view.k * f));
        view.x = mx - (mx - view.x) * k / view.k;
        view.y = my - (my - view.y) * k / view.k;
        view.k = k;
    }

    // Window resize
    window.addEventListener('resize', resize);

    // Initialize
    resize();
    applyFilter();

    // Warmup physics
    for (let i = 0; i < 500; i++) tick();
    alpha = 0.02;
    fit();

    // Start animation
    requestAnimationFrame(loop);

    // Public API
    return {
        select: (nodeId) => {
            const n = nodeId ? byId[nodeId] : null;
            sel = n;
            if (n) focusOn(n);
            else {
                const t = fitTarget();
                if (t) animateTo(t);
            }
        },
        setArticle: (nodeIds) => {
            // Update focused nodes
            if (nodeIds && nodeIds.length > 0) {
                const firstNode = byId[nodeIds[0]];
                if (firstNode) {
                    sel = firstNode;
                    focusOn(firstNode);
                }
            }
        },
        setFilter: (filters) => {
            if (filters.weeks !== undefined) filt.weeks = filters.weeks;
            if (filters.people !== undefined) filt.people = filters.people;
            if (filters.inferred !== undefined) filt.inferred = filters.inferred;
            applyFilter();
        },
        zoom: (factor) => {
            zoomAt(factor, W/2, H/2);
        },
        destroy: () => {
            window.removeEventListener('resize', resize);
        }
    };
}
