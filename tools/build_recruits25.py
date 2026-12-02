#!/usr/bin/env python3
"""Builds data/recruits25.json — the pre-made recruit supply (v25).

The owner's rule (Session 7): fresh recruits arrive every month from a LARGE PRE-MADE pool drawn from our
closest connections (CONNECTIONS / GANGS / ORGANIZED CRIME files); the game reminds the owner when it runs low.
Every person gets an 8-sentence background. Run:  python3 tools/build_recruits25.py
then replace the `const PRE25 = …;` line in GOLDEN_GLOBE.html's data block with the new json.
To add more people: raise COUNTS (new seeds give new people) or append hand-written entries to EXTRA.
Family Firewall: only adults (19+); no minors in crime; no sexual content.
"""
import json, random, os

SEED = "golden-globe-pre25-v1"
OUT = os.path.join(os.path.dirname(__file__), "..", "data", "recruits25.json")

LA = ["sla", "watts", "compton", "ela", "midc", "ktown", "dtla", "ingle", "carson", "sfv", "sunv", "holly", "gard", "hawth", "venice"]
DN = {"sla": "South Los Angeles", "watts": "Watts", "compton": "Compton", "ela": "East Los Angeles", "midc": "Mid City", "ktown": "Koreatown",
      "dtla": "Downtown", "ingle": "Inglewood", "carson": "Carson", "sfv": "the Valley", "sunv": "Sun Valley", "holly": "Hollywood",
      "gard": "Gardena", "hawth": "Hawthorne", "venice": "Venice"}

N = {
    "lat": (["Carlos", "Miguel", "Jorge", "Ramón", "Héctor", "Andrés", "Víctor", "Óscar", "Raúl", "Ernesto", "Tomás", "Julio", "Adrián", "Pablo", "Sergio", "Iván",
             "Néstor", "Rigo", "Beto", "Chuy", "Gerardo", "Alfredo", "Rafael", "Joaquín", "Ismael", "Eduardo", "Fernando", "Lalo", "Marisol", "Yesenia", "Lupe", "Graciela",
             "Arturo", "Rubén", "Silvestre", "Efraín", "Mauricio", "Gilberto", "Teodoro", "Abel", "Leonel", "Hugo", "Salvador", "Benito", "Cirilo", "Fidel", "Gustavo", "Jacinto", "Lorenzo", "Marcos", "Octavio", "Ramiro", "Saúl", "Valentín", "Wenceslao", "Ezequiel", "Isidro", "Nicolás", "Porfirio", "Rogelio", "Santiago", "Uriel"],
            ["Ortiz", "Navarro", "Castillo", "Vargas", "Salazar", "Méndez", "Ruiz", "Cruz", "Ríos", "Fuentes", "Morales", "Herrera", "Silva", "Reyes", "Campos", "Ibarra",
             "Lozano", "Robles", "Aguilar", "Bautista", "Cárdenas", "Delgado", "Esparza", "Gallegos", "Juárez", "Macías", "Ochoa", "Pacheco", "Quintero", "Sandoval",
             "Arellano", "Becerra", "Cervantes", "Domínguez", "Estrada", "Figueroa", "Guerrero", "Hidalgo", "Jiménez", "Leyva", "Maldonado", "Nava", "Orozco", "Padilla", "Rangel", "Solís", "Tapia", "Urías", "Valdez", "Zamora", "Alvarado", "Beltrán", "Carrillo", "Duarte", "Escobedo", "Galindo", "Huerta", "Lugo", "Montoya", "Peralta"],
            ["Flaco", "Chato", "Sleepy", "Lefty", "Smokey", "Puppet", "Shadow", "Gato", "Toro", "Spider", "Junior", "Payaso", "Termite", "Cricket", "Huero", "Chino", "Oso", "Pelón"]),
    "ita": (["Salvatore", "Giuseppe", "Antonio", "Vincenzo", "Domenico", "Carmine", "Pasquale", "Gennaro", "Raffaele", "Ciro", "Nicola", "Francesco", "Alfio", "Rosario",
             "Santo", "Gaetano", "Tonino", "Michele", "Enzo", "Fabio", "Stefano", "Marco", "Paola", "Teresa", "Angela", "Lucia"],
            ["Esposito", "Russo", "Greco", "De Luca", "Ferraro", "Marino", "Gallo", "Barbieri", "Lombardi", "Moretti", "Caruso", "Rinaldi", "Fontana", "Colombo", "Bruno",
             "Serra", "Leone", "Messina", "Lo Bianco", "Sorrentino", "Amato", "Cirillo", "Pagano", "Riccio"],
            ["il Muto", "Occhi", "Coltello", "il Prete", "Sorriso", "Nebbia", "Ferro", "Lupo", "Pazienza", "Martello", "Fumo", "Santino"]),
    "dom": (["Juan", "Wilson", "Yunior", "Franklin", "Elvis", "Manny", "Starlin", "Johan", "Wander", "Ronny", "Alexis", "Kelvin", "Rafy", "Danny", "Yeison", "Erick", "Mayra", "Yanelis"],
            ["Peña", "Polanco", "Rosario", "Guzmán", "Abreu", "De la Cruz", "Batista", "Tejada", "Almonte", "Paulino", "Mejía", "Santana", "Cabral", "Féliz", "Ureña", "Báez"],
            ["Flaco", "Primo", "Tiguere", "Calvo", "Moreno", "Chivo", "Gallo", "Bebo"]),
    "usa": (["James", "Mike", "Daniel", "Kevin", "Ryan", "Travis", "Derek", "Sean", "Mark", "Tyler", "Grace", "Linda", "Teresa", "Helen", "Anna", "Ruth", "Paul", "Curtis",
             "Wade", "Dale", "Brandon", "Marcus", "Andre", "Darnell", "Nora", "Claire"],
            ["Walker", "Hayes", "Brooks", "Turner", "Coleman", "Ward", "Price", "Bennett", "Foster", "Reed", "Hughes", "Gray", "Russell", "Doyle", "Novak", "Kowalski", "Mercer",
             "Holt", "Pruitt", "Lambert", "Sutton", "Fisher"],
            ["Tank", "Reaper", "Dutch", "Bones", "Hammer", "Rooster", "Sarge", "Wolf", "Doc", "Gunny", "Deacon", "Mule"]),
    "cub": (["Yoandri", "Reinaldo", "Osniel", "Yasiel", "Dayron", "Lázaro", "Maikel", "Raidel", "Yunieski", "Dariel", "Yamilé", "Odalys"],
            ["Pérez", "Hernández", "González", "Rodríguez", "Fernández", "Valdés", "Castañeda", "Borges", "Quesada", "Lorenzo", "Acosta", "Duarte"],
            ["Guajiro", "Mulo", "Niño", "Chispa", "Bárbaro"]),
}
UNDOC = [  # nationality, names key, towns
    ("Mexican", "lat", ["Zacatecas", "a village outside Morelia", "Culiacán", "Tijuana", "a ranch in Durango", "Ciudad Juárez", "Oaxaca", "Guadalajara", "Puebla", "a mountain town in Guerrero", "Chiapas", "Aguascalientes", "a fishing village in Sonora", "Veracruz", "León", "Querétaro"]),
    ("Guatemalan", "lat", ["Huehuetenango", "Quetzaltenango", "a coffee town in Alta Verapaz"]),
    ("Salvadoran", "lat", ["San Miguel", "Soyapango", "a fishing town near La Unión"]),
    ("Honduran", "lat", ["San Pedro Sula", "La Ceiba", "a banana town near Tela"]),
    ("Dominican", "dom", ["San Francisco de Macorís", "Santiago", "Baní"]),
]

SRC = {
    # id: names, count, roles, stats [min,max] x4, loyalty, ages, connection (via), pools of sentences
    "f13c": dict(nm="lat", n=26, roles=["corner", "runner", "bagger", "enforcer"], s=[(2, 3), (2, 4), (1, 3), (1, 3)], loy=(55, 82), age=(19, 31),
                 via=["Diego “Little Saint” Morales", "Mateo “El Mago” Ramos", "Arturo “Art” Velásquez", "Felix “Flick” Mendoza"]),
    "street": dict(nm="lat", n=22, roles=["corner", "runner", "bagger"], s=[(1, 3), (1, 3), (1, 3), (1, 3)], loy=(35, 62), age=(19, 29),
                   via=["Isaías “Sía” Torres", "Felix “Flick” Mendoza", "Javier “Javi” Delgado"]),
    "dom": dict(nm="dom", n=22, roles=["runner", "bagger", "guard"], s=[(2, 3), (2, 3), (3, 5), (1, 3)], loy=(60, 85), age=(21, 38),
                via=["Emilio Rivera", "Isandro “Ice” Mena", "Ruben “Rook” Hernández"]),
    "adri": dict(nm="ita", n=20, roles=["enforcer", "runner", "guard", "manager"], s=[(3, 4), (2, 4), (2, 4), (2, 3)], loy=(65, 86), age=(22, 40),
                 via=["Adriano “Adri” Romano", "Vittorio “Vic” Bellini", "Claudia Bellucci", "Donato “Doni” Mancini"]),
    "italy": dict(nm="ita", n=14, roles=["enforcer", "overseer", "guard", "manager"], s=[(3, 5), (2, 4), (2, 4), (2, 4)], loy=(85, 100), age=(24, 42),
                  via=["Dante “Bloodline” Costa", "Bruno “Ghost” Arpino", "Ennio “Red Jack” Vitale", "Nonna “Mamma Lupa” Virelli"]),
    "butch": dict(nm="ita", n=12, roles=["bagger", "guard", "enforcer"], s=[(3, 4), (1, 3), (1, 2), (1, 3)], loy=(70, 92), age=(20, 45),
                  via=["Matteo “Teo” Rinaldi", "Carmine “Carma” DeSantis", "Armando “Mando” Virelli", "Vincent Virelli"]),
    "club": dict(nm="cub", n=14, roles=["guard", "runner", "enforcer", "manager"], s=[(2, 4), (2, 3), (2, 4), (2, 4)], loy=(45, 72), age=(21, 36),
                 via=["Daniel “Dru” Cabrera", "Renzo “Ren” Alvarez", "Rosaria “Zari” Vitti"]),
    "church": dict(nm="usa", n=10, roles=["manager", "bagger"], s=[(0, 1), (1, 2), (1, 3), (3, 5)], loy=(70, 95), age=(28, 60),
                   via=["Aunt Carmela “Mel” Virelli", "Aunt Lucia Virelli", "Giulia Marino"]),
    "prison": dict(nm="lat", n=14, roles=["enforcer", "guard", "corner"], s=[(3, 5), (1, 3), (1, 3), (1, 3)], loy=(45, 75), age=(24, 44),
                   via=["Mateo “Machete” Garza", "Luca “Bricks” Nardone"]),
    "vets": dict(nm="usa", n=10, roles=["guard", "overseer", "enforcer"], s=[(4, 5), (3, 4), (2, 4), (1, 3)], loy=(60, 85), age=(26, 48),
                 via=["Alessandro Virelli", "Daniel “Dru” Cabrera"]),
    "biker": dict(nm="usa", n=10, roles=["runner", "guard", "enforcer"], s=[(3, 4), (1, 2), (4, 5), (1, 3)], loy=(50, 75), age=(24, 46),
                  via=["Ruben “Rook” Hernández", "Alessio “Lex” Taviani"]),
    "chem": dict(nm="usa", n=12, roles=["cook", "presser"], s=[(0, 1), (1, 3), (1, 2), (1, 3)], loy=(40, 72), age=(24, 58),
                 via=["Isandro “Ice” Mena", "Giulia Marino", "Rosetta “Rosie” Virelli"]),
    "undoc": dict(nm="lat", n=30, roles=["bagger", "harvester"], s=[(1, 2), (1, 3), (0, 2), (1, 2)], loy=(40, 66), age=(19, 52),
                  via=["Emilio Rivera", "Ruben “Rook” Hernández", "Diego “Little Saint” Morales", "Javier “Javi” Delgado"]),
}

# eight sentences, one from each slot; {f} first name, {N} full name, {a} age, {h} home district, {o} origin, {v} the connection
S = {
    "f13c": [
        ["{f} grew up on {h}'s side streets, three blocks from the Florencia 13 park.", "{f} was born in {h} to a family that has lived on the same street since the sixties.",
         "{f} is {a} years old and has never lived more than a mile from Florence Avenue.", "{f} grew up in a crowded house in {h} with an abuela who still prays out loud."],
        ["His older cousins wore Florencia colours, and he learned the rules of the block before he learned to drive.", "His father fixed air-conditioners and his mother cleaned offices downtown at night.",
         "He has two little sisters he walks to school and a mother who works double shifts.", "His uncle did time for the set and came home a quieter man."],
        ["He ran messages for the older homies at fourteen and never lost one.", "He was jumped in at sixteen and has kept his mouth shut ever since.",
         "He spent a summer in juvenile hall and came out with friends and a reputation.", "He dropped out of high school a semester before graduation to help pay rent."],
        ["{v} vouches for him and says he can keep a corner calm.", "{v} has known him since grade school and trusts him with small things.",
         "{v} says he is the kind of kid who shows up early and leaves last.", "{v} brought his name up because he is tired of waiting for the set to notice him."],
        ["He can spot an undercover car from the end of the block.", "He knows every alley between Slauson and Manchester.", "He counts money fast and never short.",
         "He can talk an angry customer down before it becomes a problem."],
        ["He plays handball against the church wall every Sunday morning.", "He keeps his sneakers clean and his phone off at night.", "He spends his money on his mother's rent before anything else.",
         "He listens to old oldies in a lowered Cutlass that is not quite running."],
        ["He wants steady money and a crew that pays on Fridays.", "He wants out of the small corners and into something with a future.",
         "He respects the Italians because they never brag.", "He wants to prove to the set that he can stand on his own."],
        ["Florencia 13 sees him as one of theirs, so hiring him keeps the peace with the set.", "If the set ever asks where his loyalty lies, the answer will matter.",
         "He has never been arrested as an adult, which is rarer than it sounds.", "People on the block call him by his first name, and they say it with respect."],
    ],
    "street": [
        ["{f} is a {a}-year-old from {h} who hangs around barbershops and basketball courts.", "{f} grew up in {h} in a building with no working elevator.",
         "{f} is {a} and has been hustling small jobs in {h} since middle school.", "{f} drifted to {h} after his family lost their apartment in the Valley."],
        ["He lives with an aunt who asks no questions as long as the rent is paid.", "His mother works at a laundromat and his father left years ago.",
         "He shares a room with two brothers and a pit bull named Princess.", "His grandmother raised him and still calls him by his baby name."],
        ["He sold candy outside the metro at twelve and sneakers out of a trunk at sixteen.", "He worked at a car wash until the owner stopped paying.",
         "He has been picked up twice for loitering and released both times.", "He boxed at a youth club until the club closed."],
        ["{v} says he is raw but hungry.", "{v} pointed him out as someone who listens.", "{v} knows him from the courts and says he never quits.",
         "{v} warned that he talks a little too much when he is nervous."],
        ["He runs faster than anyone on the block.", "He knows the bus lines better than the drivers do.", "He can carry a package across town without drawing a look.",
         "He remembers every face he has ever sold to."],
        ["He spends his free time at the barbershop arguing about the Lakers.", "He sends voice notes to his girlfriend all day.", "He likes video games, cheap tacos and loud cars.",
         "He keeps a small notebook of everything he owes and is owed."],
        ["He wants a regular paycheck from somebody who keeps promises.", "He needs money for a lawyer for his brother.", "He is tired of being nobody and wants a name.",
         "He wants to move his grandmother somewhere quieter."],
        ["Loyalty is untested, and the heat could make him talk.", "He is cheap, available and green.", "He could become a good soldier with the right teacher.",
         "Nobody important knows his name yet, which is both a risk and an advantage."],
    ],
    "dom": [
        ["{f} was born in {o} and came to New York at fifteen.", "{f} grew up in Washington Heights after his family left {o}.", "{f} is {a}, born in {o} and raised between the island and the Bronx.",
         "{f} moved from {o} to Los Angeles five years ago for the weather and the work."],
        ["His mother runs a small beauty salon and his brothers drive cabs.", "He has cousins in every city with a port.", "He sends money home to a grandmother who raised him.",
         "His father was a fisherman who taught him to handle a boat before he could swim."],
        ["He drove gypsy cabs in Manhattan and learned every shortcut there was.", "He worked as a mechanic in a Bronx shop that moved more than cars.",
         "He did six months on Rikers for driving a car he swore was not his.", "He loaded containers at the Port of Newark for three years."],
        ["{v} brought him west and swears by him.", "{v} says he is the best driver he has ever sat next to.", "{v} knows his family from the island and vouches for them.",
         "{v} says he never panics, not even with sirens behind him."],
        ["He can drive anything with wheels or a propeller.", "He knows how the ports work and who to tip on the docks.", "He can hide a package in a dashboard in twenty minutes.",
         "He reads a highway like a map and never takes the same route twice."],
        ["He plays dominoes for money and usually wins.", "He listens to bachata in the car and merengue at home.", "He dresses sharp and keeps his car spotless.",
         "He goes to mass with his aunt every other Sunday."],
        ["He wants a crew that respects the Dominicans.", "He wants to bring his little brother over legally.", "He wants enough money to open a garage of his own.",
         "He likes the Italians' discipline and wants to learn it."],
        ["The Dominican network will remember how he is treated.", "His people in New York can open doors on the East Coast.", "He is careful, quiet and dependable on the road.",
         "If he trusts you, his whole family trusts you."],
    ],
    "adri": [
        ["{f} grew up in the old Italian streets near the Virelli pizzeria.", "{f} is a {a}-year-old Italian-American from {h} with a grandfather from {o}.",
         "{f} came up in Adri's neighbourhood, two doors from the bakery.", "{f} was born in Los Angeles to parents from {o}."],
        ["His father ran a social club and his mother ran the father.", "His family owns a deli, a bar and more debts than either earns.",
         "He has four sisters and a mother who lights a candle for him every week.", "His uncle was a numbers runner who never named a name."],
        ["He started as a driver for Adri's crew at nineteen.", "He collected for a bookmaker before Vic brought him in.", "He did eighteen months for assault and kept quiet.",
         "He worked the door at Adri's cousin's restaurant and learned who mattered."],
        ["{v} says he is reliable, discreet and hard to scare.", "{v} has used him on small jobs and never had a complaint.", "{v} wants him placed somewhere he can grow.",
         "{v} trusts his family more than he trusts most crews."],
        ["He is good with his hands and better with a quiet word.", "He can handle a pistol and knows when not to.", "He keeps books in his head and never writes a figure down.",
         "He drives like a cab driver and fights like a docker."],
        ["He eats at his mother's table every Sunday without fail.", "He collects old Sinatra records and expensive watches.", "He bets on the horses and loses gracefully.",
         "He wears a gold cross his grandmother brought from Italy."],
        ["He wants to be made one day and says so openly.", "He wants a bigger piece than Adri can give.", "He sees a future in the young Virelli and wants to be early.",
         "He believes the old families are dying and the new ones are being born."],
        ["Adri will hear about it if he is treated badly.", "He is the kind of soldier the old Italians used to build families on.", "He respects ritual, rank and silence.",
         "His word is his bond, and he expects the same back."],
    ],
    "italy": [
        ["{f} was born in {o} and has never lived anywhere else until now.", "{f} is a {a}-year-old from {o} sent by the old families.", "{f} grew up in {o} in a stone house above the sea.",
         "{f} comes from {o}, where his family's name still opens doors."],
        ["His father and his grandfather served the same clan.", "His mother's brothers sit at tables nobody in America has seen.", "He is the youngest of five sons, all in the life.",
         "His family has been in the same village for three hundred years."],
        ["He learned the codes at a funeral at the age of twelve.", "He did his military service and came home with discipline.", "He spent two years on the docks of Gioia Tauro.",
         "He served a short sentence in Italy and said nothing at all."],
        ["{v} asked for him by name.", "{v} says the old country has sent its best.", "{v} vouches for his blood and his silence.", "{v} knows his father from the old days."],
        ["He is patient in a way Americans rarely are.", "He can handle any weapon and any negotiation.", "He reads loyalty in a man's eyes and is rarely wrong.",
         "He knows how a family should be run, from the bottom to the top."],
        ["He speaks little English and needs even less.", "He goes to mass and never takes communion.", "He drinks one espresso at dawn and one at midnight.",
         "He carries a photograph of his mother and a folding knife."],
        ["He comes because his family owes the Virellis a debt of respect.", "He comes to build something new under an old name.", "He wants to see America and serve a real family.",
         "He comes because the old families want an eye in Los Angeles."],
        ["Blood comes first with him, and blood is everything.", "He will never betray a family that keeps its word.", "If he is made, he will be made for life.",
         "The old country will judge La Cattedrale by how it treats him."],
    ],
    "butch": [
        ["{f} has worked the market stalls and cold rooms of {h} since he was a teenager.", "{f} is a {a}-year-old porter from the produce market off Alameda.",
         "{f} learned to cut meat in {o} before he crossed the ocean.", "{f} grew up behind a butcher's counter in {h}."],
        ["His father was a slaughterhouse foreman with hands like shovels.", "He supports a wife and two kids on a butcher's wage.", "His brothers all work the market, early and hard.",
         "His mother sold bread at the same market for thirty years."],
        ["He has carried crates at four in the morning for ten years.", "He apprenticed under Vincent Virelli before the accident.", "He worked a meatpacking line until the union strike.",
         "He has broken up more market fights than any security guard."],
        ["{v} says he is strong, loyal and not stupid.", "{v} has worked beside him for years.", "{v} trusts him with the keys to the cold room.", "{v} says he would never steal a single cent."],
        ["He can lift twice his weight and carry it up a staircase.", "He handles a blade with surgical calm.", "He can weigh anything by hand to the gram.",
         "He knows every truck that enters the market and every driver's name."],
        ["He listens to football on the radio and shouts at the referee.", "He keeps a small garden of tomatoes behind his apartment.", "He plays cards with the old men after closing.",
         "He bakes bread on Sundays for half the block."],
        ["He wants better money for his family without leaving the market.", "He respects Nonna and would do anything for her shop.", "He is tired of being paid late by honest bosses.",
         "He wants his children to go to college."],
        ["He is the kind of man who protects a building without being asked.", "He will keep any secret that keeps the family safe.", "Nobody suspects a market porter.",
         "He knows how to weigh, cut and bag anything — fast."],
    ],
    "club": [
        ["{f} works the door at a Hollywood club and was born in {o}.", "{f} is a {a}-year-old Cuban who came over from {o} by way of Miami.",
         "{f} grew up in {o} and has worked the clubs of two countries.", "{f} came from {o} with a cousin, a suitcase and nothing else."],
        ["His mother was a dancer in Havana and his father a sugar-mill mechanic.", "He has a brother in Miami who runs a car shop.", "He supports a daughter in Hialeah and sends money every week.",
         "His family still lives in a two-room house in Cuba."],
        ["He boxed in the Cuban amateur league before he defected.", "He drove for a Miami fence before the fence got caught.", "He did bouncing in South Beach and learned who to let in.",
         "He worked as a valet and learned every rich man's car and habit."],
        ["{v} says he can handle a room full of drunk millionaires.", "{v} has trusted him with the back door for two years.", "{v} says he is calm, sharp and never surprised.",
         "{v} brought him up because he knows how to keep a secret in a crowd."],
        ["He can read trouble in a queue before it reaches the door.", "He knows which guests carry and which ones carry cash.", "He drives fast and parks invisibly.",
         "He speaks Spanish, English and enough Russian for business."],
        ["He loves salsa, cigars and baseball.", "He trains every morning on the beach in Venice.", "He wears gold, black and a smile.", "He never drinks on the job and rarely off it."],
        ["He wants a bigger stage than a velvet rope.", "He wants to bring his family over before it is too late.", "He likes the Italians' style and their money.",
         "He wants to be somebody's right hand, not somebody's doorman."],
        ["He knows half of Hollywood's secrets and keeps most of them.", "His friends are everywhere the money is.", "His loyalty goes to whoever respects him first.",
         "He fits anywhere the cameras are, which makes him useful."],
    ],
    "church": [
        ["{f} volunteers at the parish of the Santi Sepolcri in {h}.", "{f} is {a} and has kept the books for three parish charities.", "{f} grew up in {h} and never misses a Sunday mass.",
         "{f} came to the parish after a hard divorce and found a family there."],
        ["They raised three children alone and put all of them through school.", "Their husband died young and left them a small pension and a big mortgage.",
         "They care for an elderly mother who still lives with them.", "Their late brother was a policeman, and they still visit his grave."],
        ["They worked in a hospital billing office for twenty years.", "They ran the church bingo and never lost a cent.", "They were a school secretary until the budget cuts.",
         "They nursed half the parish through flu season without asking for thanks."],
        ["{v} says they are the most honest person in the parish.", "{v} has known them for twenty years.", "{v} trusts them with the pantry's money and keys.",
         "{v} says they can be trusted with anything except violence."],
        ["They can make any set of books look clean and true.", "They speak calmly to anyone, from a bishop to a debt collector.", "They notice every missing receipt.",
         "They know who in the parish needs help and who is lying."],
        ["They sing in the choir and bake for every funeral.", "They read detective novels and guess the ending.", "They keep a rosary in every handbag they own.",
         "They walk to mass every morning, rain or shine."],
        ["They want to help the family that helped the parish.", "They need the money for their mother's care.", "They believe the Virellis are good people in a hard world.",
         "They want a quiet job with a decent wage before retirement."],
        ["Nobody would ever suspect them of anything.", "They will never touch violence, but they will never talk either.", "A clean face at a front is worth more than a gun.",
         "Their honesty is real, which is exactly why they are valuable."],
    ],
    "prison": [
        ["{f} walked out of Chino last month with a paper bag and a parole officer.", "{f} is {a} and has spent eleven of those years behind walls.",
         "{f} grew up in {h} and finished growing up in Pelican Bay.", "{f} was released from Lancaster after a sentence he never complained about."],
        ["His family visited every Sunday until his mother got sick.", "His wife divorced him in year three and he does not blame her.", "He has a teenage son he has never seen outside a visiting room.",
         "His brothers are still inside and still loyal."],
        ["He ran a tier for the Sureños and kept the peace on it.", "He did nine years for a robbery he planned and two for one he did not.", "He learned to read and to fight in the same cell.",
         "He survived a riot that killed four men by keeping his back to the wall."],
        ["{v} met him on the yard and says he is solid.", "{v} says he never said a single name to anyone.", "{v} says he is too old for the gangs and too hard for anything else.",
         "{v} wants him off the street before someone uses him badly."],
        ["He knows how to hurt a man without leaving a mark.", "He can tell a snitch from across a room.", "He stays calm when everyone else panics.", "He can handle a gun, a knife and a crowd."],
        ["He works out twice a day out of habit.", "He reads westerns and writes letters to men still inside.", "He goes to bed early and wakes before dawn.", "He still eats his food fast, with his arm around the plate."],
        ["He wants work that respects what he did inside.", "He wants enough money to never go back.", "He wants to repay the people who looked after his family.", "He wants a place where nobody asks about his record."],
        ["The yard knows him, and the yard talks.", "Parole means federal eyes on anyone who hires him.", "He will be loyal to the first person who treats him like a man.",
         "Every rival gang knows his reputation, which works both ways."],
    ],
    "vets": [
        ["{f} served two tours and came home to {h} with medals in a drawer.", "{f} is a {a}-year-old former Marine from {o}.", "{f} spent eight years in the Army and three in private security.",
         "{f} was a military policeman who left the service with a clean record."],
        ["Their family thinks they work for a security company, which is half true.", "Their marriage did not survive the second deployment.", "They support two kids and a disabled brother.",
         "Their father was a cop and their grandfather a soldier."],
        ["They guarded convoys in places they will not name.", "They trained recruits at Camp Pendleton for three years.", "They protected oil executives in the Gulf for a contractor.",
         "They worked hospital security nights after they came home."],
        ["{v} met them at the VA hall and was impressed.", "{v} says they are the most disciplined person he knows.", "{v} vouches for their nerve under pressure.",
         "{v} says they need structure more than money."],
        ["They can secure any building with three people and a plan.", "They shoot better than most police instructors.", "They see an ambush coming two streets away.",
         "They train others fast and never lose their temper."],
        ["They run ten miles every morning before sunrise.", "They keep their boots polished and their opinions to themselves.", "They do not drink and do not smoke.",
         "They volunteer at the VA on Thursdays."],
        ["They want work with rules and rank again.", "The VA cheque does not cover the rent.", "They want to protect people who matter.", "They are bored, and boredom is dangerous for them."],
        ["They will never work a corner or bag product.", "Discipline makes them the best guards money can buy.", "If they are mistreated, they leave without a word.",
         "Their skills are military, and their loyalty must be earned like rank."],
    ],
    "biker": [
        ["{f} rides with a club that sells its services up and down the 15.", "{f} is a {a}-year-old prospect from a desert town near {o}.",
         "{f} grew up around Harleys in a trailer outside Bakersfield.", "{f} has ridden with the clubs of three states."],
        ["His father rode with the same club and died on the road.", "He has an ex-wife in Barstow and a daughter he adores.", "His brothers are full patch members.",
         "He was raised by his grandmother in a garage that smelled of oil."],
        ["He escorted cargo through the desert for clubs that ask no questions.", "He spent two years in county for a bar fight.", "He worked as a long-haul trucker until his licence went.",
         "He rebuilt engines for a club chop shop."],
        ["{v} says his club will vouch for him for the right price.", "{v} has used him on runs to Nevada.", "{v} says he is the best road captain on the coast.",
         "{v} warns that the club always comes first for him."],
        ["He can ride anything and fix anything that rides.", "He knows every back road between LA and Vegas.", "He can escort a truck without anyone noticing the escort.",
         "He handles a shotgun as easily as a wrench."],
        ["He spends his weekends on desert runs.", "He drinks beer, smokes cigars and hates the city.", "He wears his colours even to church.", "He keeps a dog called Diesel and a pistol called nothing."],
        ["He wants money his club does not take a cut of.", "He wants respect from a real organisation.", "He wants to get out from under the club's debts.", "He wants a crew that rides at night."],
        ["His club will want to know who he works for.", "Bikers are loyal to the road and to the patch.", "He brings guns and a network of riders.", "He is a soldier with an engine."],
    ],
    "chem": [
        ["{f} has a chemistry degree from Cal State and a job that pays too little.", "{f} is a {a}-year-old former pharmaceutical technician from {o}.",
         "{f} taught chemistry at a high school in {h} until the layoffs.", "{f} cooked for a rival crew before the crew went down."],
        ["They have student loans larger than a house.", "Their family thinks they work in a hospital lab.", "They care for a sick father with expensive medicine.", "They are divorced and pay for two households."],
        ["They worked quality control at a drug company and saw how easy it was.", "They ran a university lab and know every supplier in the state.", "They were fired for a mistake that was not theirs.",
         "They learned the street side from a cousin who sold what they made."],
        ["{v} says they are brilliant and nervous.", "{v} knows them from a previous job and swears they are clean.", "{v} found them through a friend at a hospital.",
         "{v} says they would rather cook than talk."],
        ["They can turn any precursor into product at a professional purity.", "They can fix a lab that someone else ruined.", "They understand pill presses better than the people who sell them.",
         "They write down every recipe and lock it away."],
        ["They drink too much coffee and sleep too little.", "They listen to classical music while they work.", "They keep a cat and a spreadsheet for everything.", "They wear gloves even at home."],
        ["They want money for their debts and their dignity.", "They want to do the best work of their life, whatever it is.", "They want to be paid like the experts they are.",
         "They want out of a career that never valued them."],
        ["Under arrest they would talk fast, so they must never be arrested.", "A good chemist is rarer than a good soldier.", "They are soft in a fight and priceless in a lab.",
         "The purity of everything La Cattedrale sells depends on people like them."],
    ],
    "undoc": [
        ["{f} came north from {o} two years ago and has not seen his family since.", "{f} is a {a}-year-old from {o} with no papers and a lot of courage.",
         "{f} crossed the desert from {o} with his cousin and arrived alone.", "{f} left {o} after the factory there closed."],
        ["He sends almost everything he earns to his mother and his children.", "His wife waits in {o} with two small kids.", "His brother works the fields in the Central Valley.",
         "He shares a room with five other men in {h}."],
        ["He worked construction for cash until the foreman stopped paying.", "He picked strawberries in Oxnard and grapes in Delano.", "He washed dishes in three restaurants at once.",
         "He has done every job nobody else wanted."],
        ["{v} knows his family and found him through a cousin.", "{v} says he works hard and asks nothing.", "{v} says he will be grateful for steady work.",
         "{v} warns that he is afraid of the police and of immigration."],
        ["He can work twelve hours without stopping.", "He is careful, quiet and precise with his hands.", "He can weigh and bag faster than any machine.", "He never complains and never steals."],
        ["He goes to a small church on Sundays and prays for his family.", "He listens to rancheras on an old radio.", "He keeps a photo of his kids in his wallet.", "He is learning English from television at night."],
        ["He needs the money more than he fears the risk.", "He wants to bring his children north one day.", "He wants work that pays every week, on time.", "He has nowhere else to go."],
        ["He is cheap and loyal while he is paid.", "An immigration raid could take him in a day.", "Nobody would miss him, which is exactly why he must be protected.",
         "He will never talk to the police, because he cannot afford to meet them."],
    ],
}
ORIG = {"lat": ["Michoacán", "Jalisco", "Zacatecas", "Sinaloa", "El Salvador", "Guadalajara"], "ita": ["Calabria", "Palermo", "Naples", "Catania", "Reggio Calabria", "Bari", "Messina", "Corleone"],
        "dom": ["Santo Domingo", "Santiago", "Baní", "San Pedro de Macorís", "Puerto Plata"], "usa": ["Bakersfield", "Fresno", "Riverside", "San Diego", "Barstow", "Oxnard"],
        "cub": ["Havana", "Santiago de Cuba", "Matanzas", "Holguín", "Cienfuegos"]}


FEM = {"Marisol", "Yesenia", "Lupe", "Graciela", "Paola", "Teresa", "Angela", "Lucia", "Mayra", "Yanelis", "Grace", "Linda", "Helen", "Anna", "Ruth", "Nora", "Claire",
       "Yamilé", "Odalys"}
THEY = {"church", "vets", "chem"}   # these backgrounds are written with they/them, so they fit any name


# batch 2 (Session 8): 500 more — 200 undocumented workers (100 Mexican first: the early game needs them before any connection abroad) and 300 from the connections
BATCH2 = {"undoc": 200, "f13c": 45, "street": 45, "dom": 35, "adri": 30, "italy": 15, "butch": 25, "club": 25, "church": 15, "prison": 25, "vets": 15, "biker": 15, "chem": 10}


def build():
    out = []
    used = set(["Luis Virelli"])
    for batch, seed in ((None, SEED), (BATCH2, SEED + "|batch2")):
        out += build_batch(random.Random(seed), used, batch)
    return out


def build_batch(r, used, counts):
    out = []
    for sid, C in SRC.items():
        n = C["n"] if counts is None else counts.get(sid, 0)
        mex = 12 if counts is None else 100
        for i in range(n):
            nat = None
            if sid == "undoc":
                nat, nm, towns = UNDOC[0] if i < mex else UNDOC[1 + (i % (len(UNDOC) - 1))]
                o = r.choice(towns)
            else:
                nm = C["nm"]
                o = r.choice(ORIG[nm])
            F, L, K = N[nm]
            for _ in range(400):
                f = r.choice(F if sid in THEY else [x for x in F if x not in FEM]); l = r.choice(L)
                full = f"{f} “{r.choice(K)}” {l}" if (r.random() < .45 and sid not in ("church", "chem", "undoc")) else f"{f} {l}"
                if full not in used:
                    break
            used.add(full)
            a = r.randint(*C["age"]); h = r.choice(LA); v = r.choice(C["via"])
            st = [r.randint(*x) for x in C["s"]]
            sci = 0
            if sid == "chem":
                sci = r.choice([1, 2, 2, 3, 3, 4]) if i < 11 else 4
            roles = C["roles"][:2 + r.randint(0, max(0, len(C["roles"]) - 2))]
            sent = [r.choice(slot).format(f=f, N=full, a=a, h=DN[h], o=o, v=v) for slot in S[sid]]
            bio = " ".join(sent)
            out.append({"n": full, "src": sid, "via": v, "age": a, "from": o, "home": h, "nat": nat or "", "roles": roles, "st": st, "sci": sci,
                        "loy": r.randint(*C["loy"]), "bio": bio})
    r.shuffle(out)
    if counts is not None:   # the first 100 Mexican workers come early in the supply
        out.sort(key=lambda p: 0 if (p["src"] == "undoc" and p["nat"] == "Mexican") else 1)
    return out


if __name__ == "__main__":
    data = build()
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, separators=(",", ":"))
    print(len(data), "pre-made recruits →", OUT)
