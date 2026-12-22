# The building blocks of the 555 portraits (Session 116). One line = one option. Dealt evenly by gang_prompts.py.
def L(s): return [x.strip() for x in s.strip().split('\n') if x.strip()]
FACE=L('''
long narrow face, hollow cheeks, pointed chin
short round face, full cheeks, soft double chin
square face, wide jaw with a deep cleft
heavy rectangular face, long upper lip, flat jaw angles
wide diamond face, cheekbones broader than the brow
triangular face, broad forehead tapering to a small chin
pear-shaped face, narrow temples and heavy jowls
long horse-like face with a big chin
compact flat face, broad low cheekbones
gaunt oval face, sunken temples, strong skull visible
crooked face, jaw broken once and set to the left
big blocky head, short neck, thick folds at the nape
egg-shaped face, high rounded forehead, small jaw
bony hexagonal face with sharp cheekbones and a square chin
broad fleshy face, small features set close to the middle
lean face with deep vertical lines beside the mouth''')
EYES=L('''
large round heavy-lidded eyes, set wide apart
small deep-set eyes close together under a heavy brow bone
narrow almond eyes tilting upward at the outer corners
downturned tired eyes with thick bags beneath
one eyelid lower than the other, unequal gaze
bulging, unblinking eyes with a lot of white showing
long hooded eyes, almost no lid visible
small bright eyes sunk in fleshy cheeks
wide-set level eyes with very short lashes
close-set hawk eyes with crow's feet
triangular eyes under sagging outer folds
big almond eyes with long dark lashes and a hard stare
slightly crossed gaze, left eye a little inward
flat calm eyes, half closed, set deep and wide''')
EYESA=L('''
smooth monolid eyes, long and straight
round eyes with a shallow double lid
hooded single-lid eyes, heavy at the outer corner
narrow eyes tilting down, puffy lower lids
one monolid and one creased lid, visibly unequal
large eyes with a deep crease and short straight lashes
small wide-set eyes with a strong inner fold
sharp upswept eyes with a thin crease''')
BROW=L('''
thick straight brows almost meeting
thin high arched brows
bushy uneven brows, one higher
sparse brows, nearly gone at the ends
short thick brows like two strokes
long flat brows running to the temples
brows shaved to thin lines
steep angry brows
soft rounded brows, greying hairs in them
one brow with a shaved slit''')
NOSE=L('''
broad nose with a low bridge and wide nostrils
long thin nose with a sharp tip
big hooked nose with a high bump
flat boxer's nose, broken more than once
short upturned nose with round nostrils
straight nose with a heavy bulb at the tip
narrow bridge that widens suddenly at the nostrils
crooked nose bending to the right
long drooping nose over the upper lip
small neat nose, wide at the root
strong triangular nose with flared nostrils
fleshy nose with visible pores''')
MOUTH=L('''
thin wide mouth, corners pulled down
full lips, the lower one much thicker
small tight mouth
wide full mouth with a deep upper bow
uneven mouth, left corner higher
long flat lips, almost no colour
heavy lower lip that hangs a little
narrow mouth with deep corners
full even lips, dry and cracked
thin upper lip hidden under the nose shadow''')
SKIN=L('''
acne pits on both cheeks
a spread of moles along the jaw
freckles over nose and forehead
deep forehead lines and sun damage
large pores and an oily shine on the nose
a burn mark below the ear
dark circles and dry patches
razor bumps along the throat
a birthmark at the temple
fine wrinkles fanned round the eyes
uneven pigment round the mouth
a small notch missing from the ear
weathered, creased cheeks
one raised keloid at the jaw
old chickenpox marks on the brow
broken capillaries and a boxer's thickened ear''')
TONE={'deep brown':['deep ebony with a cool undertone','dark umber with a red undertone','rich mahogany','dark cocoa, a shade darker round the eyes','near-black brown with a satin sheen'],
'brown':['medium brown with a golden undertone','russet brown','caramel brown','chestnut brown with a red undertone'],
'tan':['sun-browned copper','golden tan','warm bronze','clay brown with a red undertone','light tan, paler at the collar'],
'olive':['olive with a grey undertone','warm olive','pale olive','dark olive, sun-stained on nose and brow'],
'light':['light beige with a warm undertone','light, ruddy on the cheeks','light with a yellow undertone'],
'fair':['fair, reddened by weather','fair with a cool undertone','fair with visible veins at the temple']}
BODY={'broad-shouldered':['broad shoulders, thick arms, ordinary waist','swimmer-wide shoulders over narrow hips','wide shoulders gone soft at the belly','broad and square, short arms'],
'stocky':['short thick trunk, no neck to speak of','compact and dense, forearms like clubs','barrel chest on short legs','low, wide and solid, round belly'],
'built like a door':['enormous flat chest, bodybuilder arms','a wall of a man, thick through the back','heavy muscle under a layer of fat','huge hands, huge neck, no waist'],
'lean and wiry':['skinny, all tendon and collarbone','wiry, veins on the forearms, narrow wrists','thin and quick, ribs visible','lean fighter build, small waist'],
'heavy-set':['obese, big round belly, heavy arms','overweight, thick chest and double chin','fat and strong like a wrestler','big soft body, short thick fingers'],
'towering':['a head taller than everyone, long limbs','giant frame, sloping shoulders'],
'long and lean':['tall and skinny, long neck','long, loose-jointed and thin'],
'tall and heavy-shouldered':['tall with stooping heavy shoulders','tall ex-heavyweight build'],
'x':['small, straight-backed and hard','sturdy, strong arms, squared shoulders','tall, long-limbed, held like a fighter','full-figured, planted like a post']}
EXPR=[ # (text, teeth visible)
('hostile sneer, upper lip lifted on one side',1),('cold stare, mouth shut, no feeling at all',0),('mocking half-grin without any warmth',1),('open contempt, chin level, eyelids low',0),
('teeth bared in a wild taunting grin',1),('jaw clenched so hard the temple shows',0),('furious frown straight into the camera',0),('calculating look from the corner of the eye',0),
('shouting a challenge, neck tendons out',1),('bored menace, head tipped to one side',0),('defiant glare over the shoulder',0),('tongue pushed against the teeth in a sneer',1),
('stern and still like a judge',0),('one brow raised, disbelief and threat',0),('nostrils flared, breathing through anger',0),('biting down on a toothpick, daring you',1),
('sour, disgusted look downward at the viewer',0),('unpredictable wide-eyed stare',0),('low growl, lower teeth showing',1),('patient predator look, lips slightly apart',1),
('grieving anger, wet hard eyes',0),('smug and cruel, corner of the mouth hooked',1)]
HAIR={
'black':L('''
waist-length dreadlocks, thick and loose, a few gold cuffs
short freeform locs with blond tips
long thin locs tied up in a high knot
shoulder-length locs dyed deep red
box braids to the chest with wooden beads
straight-back cornrows, tight and shiny
zig-zag patterned cornrows into a short tail
two-strand twists falling over the forehead
big round afro with a pick in it
high-top fade with sharp corners
short coiled hair with a burst fade
360 waves, razor-sharp edge-up
teal and black two-tone braids
half-shaved sides with braids on top
bald, scalp shining
receding hairline, short grey-flecked coils
bleached blond short curls
mohawk of twists with faded sides
medium afro, uneven, a parting shaved in
thick purple-tipped plaits'''),
'latin':L('''
long black hair slicked straight back to the shoulders
single thick braid down the back
buzz cut with a razor line at the temple
bald, polished
low skin fade with a hard side part
curly mop on top, shaved sides
mid-length greased hair combed back with a net line
two long plaits over the chest
bleached yellow crop with dark roots
wavy hair to the jaw, tucked behind the ears
short mullet with shaved temples
tight ponytail, sides shaved
crew cut going grey
slick pompadour with a high shine
spiky textured crop with green tips
receding widow's peak, hair combed flat
shoulder-length curls under no control
stubbled scalp with a small rat-tail
flat top, square as a brick
red-dyed fringe over one eye'''),
'asia':L('''
long straight black hair to the chest, loose
bleached platinum crop
man-bun with shaved sides
thin ponytail from a shaved crown
curtain fringe hiding one eye
spiky hair with dyed blue ends
bald with a shadow of stubble
wolf-cut mullet with copper streaks
army crop, square at the back
slick side part with a wet shine
undercut with a long top falling sideways
grey brush cut
permed curls, sides faded
short braids close to the scalp
thinning hair combed over the crown
messy red-dyed shag
top-knot and a shaved design at the temple
jaw-length centre-parted hair'''),
'euro':L('''
bald with a grey stubble ring
long greasy hair to the collar
slicked-back hair, thinning at the front
tight curly hair, dark and dense
skin fade with a sharp fringe
shoulder-length waves tied back
crew cut, square and severe
wild uncombed curls going grey
bleached crop with black brows
high quiff, sides razored
receding hair cropped to nothing
mullet, short on top, long at the nape
straight fringe cut flat across the brow
half-long hair behind the ears, a white streak
buzz cut with an old scar line through it
undercut with a small tail
silver hair combed back like a lion
dark hair with frosted tips'''),
'f':L('''
waist-length box braids, black into burgundy
long locs wrapped high in a cloth
one side shaved, long dark waves on the other
cornrows into two long braids with gold cuffs
big natural afro, uneven and proud
slick ponytail pulled so tight it lifts the brows
short bleached curls
blunt black bob with a shaved nape
thick loose curls with a green streak
long straight black hair, centre parting
silver-grey braid over the shoulder
shaved head with an inked scalp''')}
BEARD={'full':['full beard, thick and square','long unkempt beard','short dense beard with sharp shaved edges','full beard with grey at the chin','braided chin beard','patchy full beard'],
'goatee':['long narrow goatee','goatee joined to a thin moustache','heavy goatee, cheeks shaved','small soul patch and chin tuft','grey-streaked goatee'],
'moustache':['thick horseshoe moustache','pencil-thin moustache','heavy drooping moustache','bushy moustache over the lip','thin young moustache'],
'stubble':['three days of stubble','uneven dark stubble','salt-and-pepper stubble','heavy blue-black beard shadow'],
'none':['clean-shaven','clean-shaven, fresh razor nick','no beard at all']}
STYLEINK=L('''
old blurred blue-green prison lines, fresh black fill on top
black-and-grey realism with soft smoke between the pieces
solid blackwork with bare skin left as pattern
full colour over faded black, the old lines still showing
fine-line work beside thick crude lines
dense patchwork: thirty small tattoos from thirty different nights
bold outlines and three flat colours, some already sun-bleached
gothic lettering in several sizes, the oldest unreadable
large single illustrations with empty skin around them
hand-poked dots and shaky lines next to one perfect new piece''')
LAYER=L('''
a new black panel half covers an old name that still shows through
colour roses sit on top of a faded blue web
one forearm is a failed cover-up covered again
three generations of ink cross at the collarbone, each a different black
a fresh, slightly swollen piece cuts through a grey one
old crossed-out letters under newer script
scar tissue breaks the lines of the chest piece
a half-finished outline waits on the ribs''')
FACEINK=L('''
heavy lettering above one brow
a small blade under the eye
solid black band across both cheeks
script along the jawline
a broken crown at the temple
pattern climbing from throat to lower lip
number-like strokes of an invented alphabet on the cheekbone
a cracked line from brow to cheek
a flower at the outer corner of the eye
dense ornament round one eye
small cross of an invented shape between the brows
a row of dots along the cheekbone''')
PERSON=[x for l in '''his mother's portrait|a saint with a scratched-out face|a stopped pocket watch|two dates and a candle|a rose with a razor stem|a boxing glove|a name with wings
a panther tearing out of the skin|praying skeleton hands|a burning letter|a swallow with a broken wing|a dagger through a playing card|a ship in a storm|a wolf's head, one eye open
a crying clown|a chandelier|a snake eating its tail|a broken chain|a blindfolded angel|an hourglass full of teeth|a barbed-wire heart|a racehorse
a lion with a scar|a stack of dice|a lighthouse|a hand holding a wick|a moth|an old car's front grille|roses tied with rope|a koi swimming upstream
a cracked mirror|a bell|a cathedral window|a compass without north|three small stars for three lost friends|a rooster|a chess king lying down|a crown of thorns'''.split('\n') for x in l.split('|')]
WHERE=['on the chest','across the stomach','on the throat','on the back of the hand','along the left forearm','on the right shoulder','across the knuckles','behind the ear','over the collarbone','on the upper arm','down the ribs','on the side of the neck']
NICK={}
for l in '''Stacks:stacked coins|Sleepy:a half-closed eye|Silent:stitched lips|Smokey:curling smoke|Smoke:curling smoke|Big Smoke:a smoking chimney|Sombra:a long shadow figure|Shadow:a long shadow figure|Grillo:a cricket|Spider:a black widow|Bones:a ribcage|Bone:a crossed bone|Chains:snapped chain links|Snake:a striking snake|Fang:one long fang|Gato:a cat with torn ears|Deuce:a two of spades|Relic:a reliquary bone|Spook:a sheeted ghost|Spooky:a sheeted ghost|Ghost:a faceless ghost|Casper:a mocking ghost|El Fantasma:a faceless ghost|Toro:a charging bull|Bull:a charging bull|Oso:a bear's paw|Spade:an ace of spades|Ace:an ace of spades|Cash:a burning banknote|Dreamer:a sleeping face|Bandit:a masked raccoon|Bird:a crow with a key|Jinx:a black cat and broken mirror|Ice:an ice pick and frost|Tank:a tank tread|Junebug:a beetle|Peanut:a cracked shell with a skull|Pistol:an old duelling pistol|Buck:a stag skull|Puppet:cut puppet strings|Smiley:a stitched smile|Boxer:taped fists|Termite:a termite-eaten board|Night Owl:an owl|Clever:a fox|Fox:a fox|Diablo:a horned mask|Stranger:a man with no face|Cuervo:a raven|El Cuervo:a raven|Joker:a joker card|Saint:a cracked halo|il Santo:a cracked halo|Boogie:a gramophone|Duke:a ducal crown|Fat Rat:a rat with a crown|Zero the Dentist:a molar with a gold root|Tiger:a tiger's stripes|El Tigre:a tiger's stripes|Tigre:a tiger's stripes|la Tigre:a tiger's stripes|Psycho:a cracked skull|Lucky:a broken horseshoe|Bullet:a bullet with wings|Monk:a hooded monk|Trigger:a trigger guard with thorns|Trigga:a trigger guard with thorns|Mongo:a stone fist|Hog:a boar's head|Viking:a longship|Payaso:a cracked clown mask|Cartoon:a sinister cartoon mouse-free ghoul|Doc:a scalpel and serpent|the Baker:a loaf with a knife in it|El Panadero:a loaf with a knife in it|Bugs:a locust|El Licenciado:a torn law seal|El Sapo:a toad|La Sapa:a toad|El Chacal:a jackal|El Lobo:a wolf|il Lupo:a wolf|El Músico:a broken guitar|El Pirata:a skull with a patch|El Tuerto:one open eye, one crossed out|El Alacrán:a scorpion|El Mudo:a sewn mouth|il Muto:a sewn mouth|Pitbull:a pit bull's jaw|Formiga:an army of ants|El Borrego:a ram's horns|Fyah:open flames|Occhi di Ghiaccio:two ice-blue eyes|il Marinaio:an anchor and rope|il Macellaio:a cleaver|il Ragioniere:columns of figures|Mano di Pietra:a stone hand|Tempesta:a storm over the sea|Eagle:an eagle with a key|Flash:a lightning fork|Ninja:a masked face|Hollywood:a cracked film reel|Preacher:a burning pulpit|El Pollo:a fighting cock|Tubarão:a shark|the Mountain:a black mountain|Rascal:a grinning gargoyle|Scrap:torn metal plate|Hustle:three cups and a coin|T-Bone:a T-shaped bone and a knife|Big Head:a crowned skull too large for its body|Danger:a cracked warning triangle|Kilo:an old scale|Loco:a spiral eye|Lil Loco:a spiral eye|Psycho:a cracked skull|Teacha:a book with a blade as bookmark|Nugget:a gold nugget|Animal:claw marks|Kumul:a bird of paradise|Bakal:an iron bar|Bacon:a pig|Shady:a hat over no face|Cookie:a broken cookie with a razor|Juice:a crushed fruit dripping|Bam:a burst star|Kid:a slingshot|Slim:a long thin candle|Midget:a giant's shadow|Wicked:a witch's candle|Hood:an empty hood'''.split('|'):
    a,b=l.rsplit(':',1);NICK[a]=b
NICK['Cartoon']='a sinister cartoon ghoul'
STANCE=L('''
seated on the bonnet of an old car, knees wide
standing square to the viewer, weight on both feet
leaning one shoulder on a wall, body turned three-quarters
crouched low on his heels, looking up at the camera
seated backwards on a wooden chair
standing side-on, head turned to the viewer
sitting on concrete steps, elbows on the knees
leaning forward over a table toward the viewer
standing in a doorway that he fills
walking toward the camera, mid-step
perched on a stack of crates, one boot up
leaning back on a railing, both elbows wide
seated deep in an old armchair like a throne
standing with his back half turned, looking over the shoulder
kneeling on one knee, forearm on the thigh
standing on a kerb above the camera, looking down
sitting on a motorbike or scooter that is parked
half in shadow beside a parked van
bent over a railing, looking down into the lens
standing in a crew's half circle, the others blurred and faceless''')
HANDS=L('''
the free hand shows its rings close to the camera
the free hand pulls the collar aside to show the throat ink
the free hand rests on the belt buckle
the free hand adjusts the headwear or hair
the free hand holds a rolled bandana in the gang colour
the free hand counts a thin fold of banknotes
the free hand holds a lit cigar low
the free hand is a tattooed fist against the chest
the free hand hangs open, palm ink visible
the free hand scratches the jaw, knuckles to the viewer
the free hand lies on the shoulder of a dog
the free hand holds a set of keys
the free hand grips the edge of a jacket
the free hand points straight down at the ground
the free hand holds dominoes or cards
the free hand rests in the pocket''')
LIGHT=L('''
low orange sunset from the left, long shadows
cold neon from one side, dark on the other
grey overcast noon, flat hard detail
one bare bulb from above, deep eye sockets
headlights from behind, rim light and dust
blue hour, wet ground, small warm lamp
harsh midday sun, sweat and squint lines
candle or fire light from below
rain at night, reflections in puddles
dusty morning light through a broken roof
green-white strip light of a workshop
stormy yellow sky before rain
street lamp cone, breath in cold air
bright window behind, face in half shadow
red tail-lights and exhaust smoke
pale fog, everything in the distance fading
late sun through a wire fence, pattern on the face
television flicker in a dark room''')
CAM=L('''
eye level, waist up|slightly from below, waist up|three-quarter view, thighs up|slightly from above, waist up|close, chest up, hands in frame
side-lit profile turned to camera, waist up|wide, almost full figure, face still large|low angle, knees up|eye level, chest up, shoulder toward the lens'''.replace('|','\n'))
# clothes: complete outfits by dress group; {a} {b} = the gang's colours
WEAR={
'street':L('''
oversized {a} Mitchell & Ness throwback jersey over a white tee, wide black Levi's, Jordan high-tops
zip-up {b} Nike Tech hoodie worn open over a bare inked chest, matching joggers, Air Force 1s
{a} leather Pelle Pelle jacket with embroidered back, baggy denim, Timberland boots
BAPE-style camouflage hoodie in {a} tones, stacked jeans, high-top trainers
sleeveless {b} tank, a black plate carrier over it, cargo trousers, Nike Cortez
{a} velour Sean John tracksuit, top open, white tank, house slippers
Off-White denim jacket with paint marks over a {a} tee, wide cargos, Jordan 4s
no shirt at all, {a} basketball shorts over {b} track pants, white high socks and slides
puffer vest by The North Face in {a}, long-sleeve thermal, Carhartt double-knee trousers, boots
{a} FUBU rugby shirt, oversized dark jeans, New Balance trainers
black Trapstar hoodie, {a} tactical chest rig, cargo trousers, Jordan 1s
cream Fear of God overshirt, {a} tee, pleated wide trousers, plain trainers
{a} varsity jacket with leather sleeves and invented patches, grey sweats, Vans
plain unbranded grey sweatshirt with cut neck, worn work trousers, scuffed boots
Supreme football top in {a} and {b}, denim shorts to the shin, high-tops
long black Balenciaga coat over a {a} tracksuit, chunky trainers
Rocawear denim set in {b}, {a} T-shirt, laces untied
Gallery Dept. paint-splashed jeans, tight {a} thermal, chest rig strapped loosely
fur-collared {a} parka open over an inked bare chest, designer jeans
Ecko Unltd. hoodie in {b} with {a} print, Dickies shorts, tube socks'''),
'chicano':L('''
heavily starched khaki Dickies, white Pro Club tank, {a} flannel buttoned only at the neck
no shirt, chest and stomach ink on show, {b} work trousers high on the waist, black belt
oversized {a} football jersey with an invented number, black Ben Davis trousers, Nike Cortez
{a} Pendleton-style wool shirt closed to the collar, creased trousers, polished shoes
black Shaka Wear tee to the thighs, long {a} shorts, white knee socks, Cortez
{b} work jacket by Dickies with embroidered nickname, tank, silver chain wallet
black plate carrier directly over a white tank, Carhartt trousers, {a} rag from the pocket
{a} bowling shirt open over a tank, baggy Levi's, white trainers
long leather coat over a {a} tee, creased trousers, square-toed shoes
grey hoodie with the sleeves whole, {a} beanie-weight vest over it, cargo trousers, Vans
{a} satin baseball jacket, thermal undershirt, dark jeans, suede shoes
tailored brown zoot-style coat, {a} shirt, wide trousers, two-tone shoes
{a} Raiders-era vintage windbreaker without logos, tank, long denim shorts
paint-stained overalls, one strap down, bare inked shoulders
plain white T-shirt, spotless, {b} trousers, one gold ring: no labels
{a} tracksuit by Adidas, top tied round the waist, inked torso, shell toes
sheepskin-lined denim jacket, {a} hoodie, work boots
quilted {b} Carhartt vest over bare arms, work gloves in the pocket, boots'''),
'carib':L('''
{a} mesh tank over inked skin, white linen trousers, Clarks suede boots
open {a} silk Versace-print shirt, white jeans, gold-tipped loafers
{b} football shirt of an invented club, cargo shorts, Nike slides
bright {a} Puma tracksuit, half open, no shirt beneath
tactical vest over a bare chest, camo shorts in {b}, canvas trainers
cream guayabera with {a} stitching, pressed trousers, leather sandals
{a} baseball jersey, tight ripped jeans, spotless Jordans
sleeveless denim with {a} patches of invented words, mesh tank, wide jeans
glossy {b} leather jacket in the heat, gold zip, white tee
two-piece {a} linen set, open collar, wooden beads
{a} varsity jacket, basketball shorts, high socks, Air Max
washed-out work shirt with rolled bandana at the neck, oil-stained trousers, boots
{b} Moncler-style gilet over a {a} tee, slim cargos, high-tops
string vest under an open {a} blazer, cropped trousers, suede shoes
Gucci-print bowling shirt in {a}, black trousers, slides
plain faded T-shirt with holes, {b} shorts, bare feet in rubber sandals'''),
'asian':L('''
black techwear shell with straps, {a} lining, tapered cargos, split-toe trainers
{a} satin souvenir jacket embroidered with an invented creature, white tank, wide trousers
open silk shirt in {b} and {a}, bare inked chest, pleated black trousers, loafers
oversized {a} Stüssy tee over long sleeves, baggy denim, skate shoes
{b} Alpha Industries bomber, black turtleneck, slim trousers, combat boots
army-surplus vest over a bare inked torso, {a} shorts, high-tops
Adidas track top in {a} zipped to the chin, matching bottoms, white trainers
grey tailored coat over a {a} hoodie, straight trousers, clean leather trainers
leather motorcycle jacket with {a} panels, tank, slim jeans, boots
{a} basketball jersey over nothing, long shorts, rubber slippers
Palace-style sports shirt in {b}, chest rig, nylon trousers, running shoes
linen work jacket, {a} T-shirt, loose trousers, canvas shoes: no labels
puffer jacket by Moncler in {a}, black joggers, designer trainers
sleeveless hoodie in {b}, bandaged wrists, cargo trousers, boots
double-breasted {b} suit jacket over a bare chest, wide trousers, leather slides
faded singlet, {a} checked sarong or shorts, sandals, towel round the neck'''),
'biker':L('''
black leather cut with an invented club patch, bare inked arms, grease-stained Levi's, engineer boots
denim cut over a {a} thermal, leather chaps, steel-cap boots
long oilskin coat over the cut, scarf in {a}, riding boots
leather cut over no shirt, big inked belly, wide buckle, jeans
{a} flannel under the cut, Carhartt trousers, chain wallet, boots
padded road jacket in black and {a}, knee guards, gauntlets
sleeveless hoodie under the cut, cargo trousers, Caterpillar boots
clean new cut over a white shirt, dark jeans, polished boots
wool jumper, cut, fingerless gloves, work trousers, hunting boots
{b} singlet under the cut, shorts, heavy boots'''),
'euro':L('''
{a} designer tracksuit by Palm Angels, zipped halfway, bare inked chest, white trainers
black leather jacket, {a} polo to the neck, dark jeans, loafers
camel coat over a {b} knitted polo, pleated trousers, suede shoes
shirt open three buttons, {a} silk scarf, tailored trousers, no socks
quilted hunting vest over a {a} jumper, corduroy, muddy boots
tight black T-shirt by Givenchy, slim cargos, chunky trainers
{a} Moncler puffer, tracksuit bottoms, designer pouch, running shoes
three-piece suit in {b}, no tie, collar open on neck ink
Kappa-style football top in {a}, joggers, scooter gloves
white tank, gold cross, {b} suit trousers with braces, slippers
sheepskin coat, {a} roll-neck, dark jeans, boots
{b} bomber by Stone Island look without badge, hoodie, cargos, trainers
work overalls tied at the waist, {a} thermal, steel-cap boots
Burberry-check shirt under a black gilet, jeans, loafers
black funeral suit, {a} pocket square, unshaven, muddy shoes
no shirt under an open {a} Versace robe-cut shirt, linen trousers, slides
hooded waxed jacket, flat {b} jumper, plain trousers: no labels
ballistic vest over a {a} polo, leather driving gloves, jeans'''),
'narco':L('''
{a} silk shirt with baroque print, ostrich boots, huge engraved buckle, black jeans
tan plate carrier with magazine pouches over a {a} polo, camo trousers, desert boots
pressed white ranch shirt, {b} suede jacket, straw hat in hand, exotic boots
skull-print balaclava pushed up, black field uniform with {a} armband, combat boots
designer T-shirt by Dior, slim jeans, luxury trainers, cross-body bag, vest beneath
no shirt, chest rig on bare inked skin, {b} camo trousers, boots
{a} embroidered western shirt, leather waistcoat, turquoise bolo
{b} baseball jersey over a ballistic vest, jeans, cowboy boots
hooded camouflage jacket, {a} neck scarf, knee pads, dusty boots
plain checked farm shirt, worn jeans, rubber boots, machete belt
{a} tracksuit by Gucci, plate carrier on top, trainers
poncho with {a} bands over a denim shirt, work boots
black leather sports coat, {a} shirt open on gold, boots
Under Armour long-sleeve in {b}, tactical belt, cap, 5.11 trousers
velvet {a} blazer, bare chest, chains, white jeans, crocodile boots
quilted vest in {b}, plaid shirt, work gloves, muddy boots'''),
'field':L('''
{a} football shirt of an invented club, board shorts, rubber sandals, chest rig
no shirt, {b} shorts, knotted cloth at the waist, bare inked or scarred torso
faded army fatigues with an invented {a} patch, web belt, jungle boots
{a} tank, camouflage trousers, rubber boots, sun-bleached cap in the belt
woven {a} and {b} sash over a plain dark jacket, loose trousers, boots
open work shirt, {a} singlet, patched trousers, sandals
tracksuit top in {a}, long shorts, plastic slides, waist pouch
military jacket with braid, medals of an invented war, {b} trousers, polished shoes
raincoat without sleeves, {a} bandana, knee-length shorts, boots
embroidered local jacket in {b} with {a} thread, dark trousers, sandals
second-hand Nike jacket, {a} woollen cap, frayed trousers, gum boots
black tactical shirt, {a} scarf, cargo trousers, worn combat boots
basketball jersey in {a}, long shorts, slippers, towel on the shoulder
leather jacket too warm for the weather, {a} T-shirt, jeans, trainers''')}
WEARF=L('''
oversized {a} jersey with an invented number over a black long-sleeve, wide cargo trousers, Jordan high-tops
{b} leather bomber, white tank, ballistic vest hanging open, baggy Dickies, boots
{a} Adidas tracksuit zipped to the collar, tactical belt, shell toes
{a} flannel tied like a cape over a black tee, creased khakis, Cortez
long fur-collared {a} coat over a hoodie, stacked denim, Timberlands
BAPE-style hoodie in {a} tones, chest rig, camouflage trousers, trainers
{b} varsity jacket with invented patches, mesh tee over a dark tank, wide denim, Vans
{a} silk Versace-print shirt buttoned high, black trousers, heavy boots, holster belt
denim overalls, one strap down, {a} thermal, work boots
black trench over a {a} tracksuit, chunky trainers
{a} embroidered western shirt, dark jeans, exotic boots, plate carrier
faded fatigues with a woven {a} sash, jungle boots''')
LUX=L('''
a floor-length fur over the shoulders
one diamond-set watch strap over the cuff
a silk scarf knotted at the belt
crocodile gloves tucked in the belt
a second, better coat held by someone out of frame
gold-thread embroidery of the gang lettering down one sleeve
a designer cross-body bag, half open on banknotes
mirror-polished gold buckle the size of a hand
hand-painted leather panel on the back and shoulder
a white silk robe worn like a boxer's''')
HEAD={'street':L('''
{a} bandana tied low on the forehead
{a} durag, tails hanging
fitted {b} New Era cap with the gang lettering, brim flat, sideways
{b} ski mask rolled up to the brow
loose {a} beanie
{a} bandana covering nose, mouth, chin and the entire neck down into the collar, no strip of bare neck
curved-brim cap backwards, {a} bandana beneath it
hood up over a {a} cap
wide wraparound Oakley-style glasses pushed up on the head
{b} balaclava with one wide opening, eyes and brows visible'''),
'chicano':L('''
{a} paisley bandana folded wide across the brow
{a} paisley bandana over nose, mouth, chin and the entire neck down into the collar, no strip of bare neck
black Stetson-style short-brim hat
flat-brim {b} cap with the gang lettering
hairnet, folded {a} rag above it
dark Ray-Ban style glasses hanging from the shirt, eyes free
loose knitted {b} beanie rolled high
cap backwards with a {a} rag trailing from it
bandana loose under the chin'''),
'asian':L('''
{b} bucket hat pulled low
{a} headband knotted at the side
black half mask pulled down under the chin
{a} cap worn high and crooked
{b} balaclava rolled into a cap
tinted yellow square glasses
checked scarf wound to the jaw, neck fully covered into the collar
hood up, {a} lining'''),
'biker':L('''
open-face helmet under the arm, goggles on the brow
{a} skull cap
{a} scarf over mouth, chin and the entire neck down into the collar, no strip of bare neck
leather cap
aviator goggles round the neck'''),
'euro':L('''
flat cap
{a} knitted beanie
scooter helmet on the arm, sunglasses on the head
large tinted designer glasses, eyes visible through them
{b} cap with a curved brim, the gang lettering
hood up under the coat
black snood over nose, mouth, chin and the entire neck down into the collar, no strip of bare neck'''),
'narco':L('''
straw ranch hat, sweat-stained
{b} trucker cap with embroidered gang lettering
skull-patterned tube scarf over nose, mouth, chin and the entire neck down into the collar, no strip of bare neck
black felt hat with a silver band
tactical helmet, chin strap open
camouflage boonie hat
{a} bandana on the brow under the cap
gold-rimmed aviators on the hat, eyes free'''),
'field':L('''
{a} cloth tied round the head
faded cap, brim broken
woven {a} and {b} cap
wide straw hat
wool cap
{b} scarf round the head and neck, neck fully covered into the collar
beret with an invented badge
sunglasses pushed up in the hair''')}
HEAD['carib']=HEAD['street'][:6]+L('''
crocheted {a} cap
straw trilby
mirrored glasses on the brow
gold-stitched {b} cap, tag still on''')
CHAIN=L('''
thin yellow-gold box chain
exceptionally thick white-gold Cuban chain
medium silver rope chain
flat gold Figaro chain
two uneven silver curb chains
clear-diamond-paved link chain, worn tight
long gold rope with a plain metal nameplate
heavy silver chain with a small padlock
worn leather cord with one bullet-shaped bead
black rosary with a silver cross
red wooden rosary, wound twice
fine silver chain with a dog tag
gold herringbone chain lying flat
bone and wood beads
thick gold bar-link chain
white-gold tennis chain in clear diamonds
simple silver cross on a ball chain
three gold chains of three different thicknesses''')
WRIST=L('''
gold Rolex-style watch
black G-Shock
steel Cartier-style square watch
broad gold bracelet with flat links
silver cuff, scratched
studded leather strap
diamond-bezel watch worn loose
old Casio on a cracked strap
stacked thin gold bangles
heavy silver curb bracelet
knotted cord bracelets in the gang colours
vintage gold watch, a father's''')
RING=L('''
gold block rings across four fingers, one invented letter on each
a single worn signet ring
silver skull ring
two wide plain gold bands
clear-diamond pinky ring
heavy silver knuckle-wide ring with the gang motif
rings on both thumbs
black steel ring
a square gold nugget ring
three mismatched silver rings''')
EAR=L('''
diamond studs in both ears
one small gold hoop
black plugs
a nose ring
a bar through the brow
a lip ring
two hoops in one ear
a silver cross hanging from one ear
an old closed piercing hole
a gold stud in the nostril''')
GRILL=L('''
full upper yellow-gold grill
one gold canine
six lower teeth in silver
clear-diamond upper grill
two white-gold fangs
full lower gold grill, scratched
gold caps on the four front teeth
upper grill with red enamel accents
lower grill with blue stone accents
one green-stone tooth between gold ones
silver top and gold bottom grill
a single diamond set in the front tooth
purple-tinted fangs in gold''')
TEETH=L('''
natural teeth, one missing at the side
crooked natural teeth
a chipped front tooth
gap between the front teeth
ordinary even teeth
tobacco-stained teeth
one dead grey tooth''')
RISE={1:'plain and almost modest: a new name on the street, nothing wasted',2:'known on a few blocks: one good piece, one loud detail',3:'established: strong gang look, jewellery and ink that people recognise',4:'powerful: extravagant clothes, heavy jewellery, large ink, a decorated weapon',5:'at the top: the most extravagant man in the room, colour, gold, ink and pose all at full volume'}
