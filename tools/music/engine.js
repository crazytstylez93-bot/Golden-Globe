// The new music engine (the songwriter of rounds 1 to 3, grown to all 100 styles, playing live). Drop-in for window.GGMusic: same calls, same song numbers.
// put_engine.py puts it into the game; lines that start with // stay out of the game file.
// A song = genre, style, level, seed. makeSong = the plan (cheap). compose = the notes (hook first). wire = the sound.
window.GGMusic=(()=>{
const data=()=>window.GG_SAMPLES||(window.GG_SAMPLES=JSON.parse((document.getElementById("ggs321c")||TAB312&&TAB312.m.document.getElementById("ggs321c")).textContent));
const rng=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
const SC={m:[0,2,3,5,7,8,10],d:[0,2,3,5,7,9,10],h:[0,2,3,5,7,8,11],p:[0,1,3,5,7,8,10],M:[0,2,4,5,7,9,11],x:[0,2,4,5,7,9,10]};
const IN={ab:"acoustic_bass",eb:"electric_bass_finger",sb:"synth_bass_1",8:"808",pn:"acoustic_grand_piano",ep:"electric_piano_1",ng:"acoustic_guitar_nylon",sg:"acoustic_guitar_steel",eg:"electric_guitar_clean",od:"overdriven_guitar",dg:"distortion_guitar",br:"brass_section",sy:"synth_brass_1",tp:"trumpet",mt:"muted_trumpet",sx:"alto_sax",st:"string_ensemble_1",mr:"marimba",ac:"accordion",ta:"tango_accordion",ch:"choir_aahs",ld:"lead_2_sawtooth",pd:"pad_2_warm",fl:"flute",or:"rock_organ",pk:"pluck",fm:"fm",sb2:"stab",wh:"whistle"};
const NICE={808:"808 sub",acoustic_bass:"Upright bass",electric_bass_finger:"Bass guitar",synth_bass_1:"Synth bass",acoustic_grand_piano:"Piano",electric_piano_1:"Electric piano",acoustic_guitar_nylon:"Nylon guitar",acoustic_guitar_steel:"Steel guitar",electric_guitar_clean:"Electric guitar",overdriven_guitar:"Rock guitar",distortion_guitar:"Distorted guitar",brass_section:"Brass",synth_brass_1:"Synth brass",trumpet:"Trumpet",muted_trumpet:"Muted trumpet",alto_sax:"Saxophone",string_ensemble_1:"Strings",marimba:"Marimba",accordion:"Accordion",tango_accordion:"Tango accordion",choir_aahs:"Choir",lead_2_sawtooth:"Synth",pad_2_warm:"Warm pad",flute:"Flute",rock_organ:"Organ",pluck:"Synth pluck",fm:"Bell piano",stab:"Synth stab",whistle:"Synth whistle"};
const MID={pn:70,ep:69,ng:67,sg:67,eg:65,mr:71,pk:69,fm:70,ac:70,ta:68,od:64,tp:69,br:66,sx:66,or:69,ld:68,st:70};
// drums: kick | snare | hats, sixteen steps (x hit, o open hat)
const DR={bb:"x......x..x.....|....x.......x...|x.x.x.x.x.x.x.x.",bb2:"x.x.......xx....|....x.......x...|x.x.x.xxx.x.x.x.",gf:"x......x.x......|....x.......x...|x.xxx.x.x.xxx.x.",cr:"x.....x.x.......|....x.......x...|x...x...x...x.o.",tr:"x......x..x.....|........x.......|xxxxxxxxxxxxxxxx",tr2:"x.........x..x..|........x.......|x.x.xxx.x.x.xxxx",dr:"x..x......x...x.|......x.......x.|x..x..x.x..x..x.",jc:"x...x...x..x..x.|....x.......x...|x.x.x.x.x.x.x.x.",rk:"x.......x.x.....|....x.......x...|x.x.x.x.x.x.x.x.",pk:"x.x.....x.x.....|....x.......x...|xxxxxxxxxxxxxxxx",pop:"x......xx.......|....x.......x...|x.x.x.x.x.x.x.x.",four:"x...x...x...x...|....x.......x...|..o...o...o...o.",tech:"x...x...x...x...|....x.......x...|xxoxxxoxxxoxxxox",dem:"x...x...x...x...|...x..x....x..x.|x.x.x.x.x.x.x.x.",dd:"x..x..x.x..x..x.|...x..x....x..xx|x.x.x.x.x.x.x.x.",sal:"......x.......x.|................|x.xxx.xxx.xxx.xx",bac:"x.......x.......|............x...|x.x.xx.xx.x.xx.x",mer:"x...x...x...x...|......xx......xx|xxxxxxxxxxxxxxxx",cum:"x.......x.......|....x.......x...|x.xxx.xxx.xxx.xx",slow:"x.........x.....|....x.......x...|x...x...x...x...",none:"................|................|................",w3a:"x...........x...........|....x...x.......x...x...|..x...x...x...x...x...x.",w3b:"x.......x...x..x....x...|....x.......x...x.x.x.xx|x...x...x...x...x...x...",pol:"x.......x.......|....x.......x...|..x...x...x...x.",afro:"x......xx.......|...x..x...x.x...|x.xx.x.xx.xx.x.x",af2:"x.....x...x.....|...x......x..x..|x.x.xxx.x.x.xxx.",pia:"x...x...x...x...|..........x....x|xxx.xxx.xxx.xxx.",dh:"x.....x...x.....|...x..x....x..x.|x.x.xx.xx.x.xx.x",fk:"x.x.......x..x..|....x..x.x..x...|xxxxxxxxxxxxxxxx",fk2:"x..x..x...x.....|....x.......x..x|x.xxx.xxx.xxx.xx",sw:"x.........x.....|....x.......x...|x...x.x.x...x.x.",nj:"x..x....x.x.....|....x..x....x..x|x.xxx.xxx.xxx.xx",ga:"x......x..x.....|....x.......x..x|..x..xx...x..xx.",db:"x.........x.....|....x.......x...|x.x.x.x.x.x.x.x.",ds:"x.....x.........|........x.......|x.x...x.x.x...xx",bf:"x..x..x...x.....|...x..x....x....|x...x...x...x...",mot:"x.....x.x.....x.|x...x...x...x...|x.x.x.x.x.x.x.x.",ho:"x..x..x.x.......|....x.......x...|x.x.x.x.x.x.x.x."};
const BS={A:"r.....r...5..o..",B:"r..r......5.....",C:"r.r.r.r.r.r.r.r.",D:"r..r..5.r..r..5.",E:"...r..5....r..5.",F:"r...5...r...5...",G:"8......8..8.....",H:"8..8......8...8.",I:"..r...r...o...5.",J:"r..o..r.5..o..r.",K:"r.....5.r..o..5.",L:".rr..rr..rr..oo.",M:"r.......5.......",W:"r...t...5...o...",N:"8.....8...8.....",P:"8..8..8...8..8..",Q:"r..r..r.o..5..r.",R:"r.o.r.o.r.o.r.o.",S:"8.........8..8..",U:"...8..8....8..8.",V:"r...r..o..r.5.r."};
const CP={a:"x.........x.....",b:"x..x..x....x....",c:"..x...x...x...x.",d:"...x..x....x..x.",e:"x..x..x.x.......",f:"x...x...x...x...",g:"x...............",h:"..x.x...x.x.x...",i:"x.....x.....x...",j:"....x.......x...",k:"x..x...x..x..x..",l:"x.xx.xx.x.xx.xx."};
// riffs: chord tones above the root, one digit a step (7 = octave, 8 = ninth, 9 = tenth)
const AR={1:"....0.4.....2.7.",2:"0...4...2...7...",3:"0..2..4.0..2..4.",4:"0.2.4.7.4.2.....",5:"0247420242472024",6:"0.42.74.20.47.2.",7:"0.......7....4..",8:"0.4.2.7.0.4.2.7.",9:"..0.4.....2.7...",a:"7.49.7.47.49.74.",b:"0..4..7..4..2...",c:"7.....7.8...4...",d:"0.0.7.0.4.0.2.0.",e:"7...4...2...4...",f:"0..7..4.7..4..2."};
// the tune: how a style sings. cells = a bar, ends = the last bars, aim = what the measured hits do in that kind of song
const MEL={
 chant:{c:[[0,2,4,6,8,10],[0,2,3,4,6,8,10],[0,3,4,6,7,8,11],[0,2,4,7,8,10,12]],a:{same:.5,leap:.06,range:7,quiet:.16}},
 flow:{c:[[0,3,6,8,11],[0,2,4,6,8,12],[0,3,4,7,8,12],[0,2,6,8,10,14]],a:{same:.24,leap:.1,range:11,quiet:.16}},
 sync:{c:[[0,3,6,8,10,14],[0,3,6,10,12],[2,3,6,8,11,14],[0,2,3,6,10]],a:{same:.33,leap:.12,range:11,quiet:.18}},
 clave:{c:[[0,3,6,10,12],[0,3,6,8,11,14],[2,4,6,10,12],[0,3,6,7,10,12]],a:{same:.36,leap:.1,range:9,quiet:.2}},
 long:{c:[[0,6],[0,4,8],[0,8,12],[0,6,12],[4,8,12]],a:{same:.14,leap:.2,range:12,quiet:.12,fit:.78}},
 trip:{c:[[0,3,6,9,12],[0,2,4,6,9,12],[0,3,6,8,11,14],[0,1,3,6,8,9,11]],a:{same:.42,leap:.1,range:9,quiet:.18}},
 chat:{c:[[0,2,3,4,6,8,10,11],[0,2,4,5,6,8,10,12],[0,1,2,4,6,7,8,10,12],[2,3,4,6,8,10,11,12]],a:{same:.5,leap:.07,range:8,quiet:.14}},
 air:{c:[[2,3,6,8],[0,3,7,10],[4,6,8,11,12],[0,2,3,10],[3,4,6,11]],a:{same:.2,leap:.16,range:12,quiet:.27}},
 drop:{c:[[0,3,6,12],[0,6,8,14],[0,3,6,8,14],[2,6,10,14],[0,3,8,11]],a:{same:.35,leap:.14,range:10,quiet:.3}},
 rock:{c:[[0,4,6,8,12],[0,2,4,8,10,12],[0,4,8,10,14],[0,4,6,10,12]],a:{same:.36,leap:.12,range:10,quiet:.14}},
 mont:{c:[[0,2,4,7,8,10,14],[2,4,6,8,11,14],[0,3,4,6,10,12],[0,4,6,7,10,12]],a:{same:.26,leap:.14,range:12,quiet:.17}},
 riff:{c:[[0,2,3,6,8,10,11,14],[0,1,3,6,8,9,11,14],[0,3,4,6,8,11,12,14]],a:{same:.3,leap:.18,range:12,quiet:.12}},
 waltz:{c:[[0,4,6,8,12,16],[2,4,6,8,12,14,16],[0,4,8,10,12,16],[4,6,8,12,16,18]],a:{same:.3,leap:.11,range:12,quiet:.16}},
 cry:{c:[[0,8,12],[0,4,12,16],[0,8,10,12,20],[4,8,12]],a:{same:.18,leap:.18,range:13,quiet:.14}}};
const ENDS=[[0,3,6,8],[0,2,4,8],[0,4,8],[0,3,8],[0,2,3,6]],END3=[[0,4,8,12],[0,2,4,8,12],[0,4,6,8],[0,8,12]];
// which bar says what: the rhythm comes back in about half the bars, never in all; loose = R&B, jazz; tight = chants
const FORMS={std:["aabcaabd","abacabad","abacabde","abcaabde"],loose:["abcdabce","abcdaecd","abacdbce","abcdefab"],tight:["aabaaabc","abababac","aaabaaac","aabbaabc"]};
// chords: a bar a word, a comma splits the bar, 1-7 = degree, a letter after it = that chord out of another scale (h harmonic, d dorian, m minor, M major)
const CH={
 m:{H:["1 6 3 7","6 7 1 1","1 4 6 5h","1 7 6 5h","6 4 1 7","1 3 7 4","4 6 1 7","1 6 4,1 5h","1,7 6 4,5h 1","6 7 1,3 7","6,7 1 6 5h","1 1,7 6 7"],V:["1 1 6 7","1 6 1 5h","1 4 1 5h","1 3 4 6","1 7 1 7","1 1 4 5h"],P:["4 6 4 5h","6 7 6 5h","4 6 7 7","4 4 5h 5h"],B:["6 3 4 7","4 1 6 5h","6 7 3 5h","4 7 3 6"]},
 sm:{H:["1 1 6 5h","1 1 1,6 5h","1 6 1 5h","1 1 7 6","1,6 1 1,4 5h","1 1 4 1","1 4 1 7"],V:["1 1 1 1","1 1 1 5h","1 1 6 1"],P:["6 6 5h 5h","4 4 6 5h"],B:["6 6 7 7","4 4 5h 5h"]},
 p:{H:["1 1 2 1","1 2 1 7","1 2 3 2","1,2 1 7 1","1 1 2 7","2 1 2 1,7"],V:["1 1 1 2","1 2 1 1"],P:["2 2 3 3","6 6 2 2"],B:["6 3 2 1","2 3 2 1"]},
 dk:{H:["1 6 1 5h","1 1 6 6","1 4 1 5h","1 6 4 5h","1,6 1 5h 1","1 5h 6 5h"],V:["1 1 6 6","1 1 5h 1"],P:["4 5h 4 5h","6 6 5h 5h"],B:["4 1 5h 1","6 4 1 5h"]},
 d:{H:["1 4 1 4","1 4 7 4","1 1,4 1 4,5","1,4 7 1 4","1 3 4 1","1 4,5 1 7,4","1 7 4 1","3 4 1 1"],V:["1 1 4 1","1 4 1 4","1 1 1 4"],P:["4 5 4 5","6m 7 6m 7"],B:["6m 7 6m 5","3 4 3 4","6m 7 1 4"]},
 jm:{H:["4 5h 1 1","6,7 1 4 5h","1 4 7 3","4 7 3 6,5h","1 4d 6 5h","4,5h 1 6,5h 1"],V:["1 4d 1 4d","1 6 4 5h","4 7 3 6"],P:["6 6 5h 5h","4 7 4 5h"],B:["4 7 3 6","6 3 4 5h"]},
 jM:{H:["2 5 1 6","1 6 2 5","4 3 2 1","4 5 3 6","2,5 1,6 2 5","4 4m 1 6","1,6 2,5 3,6 2,5"],V:["1 6 2 5","1 4 1 4","2 5 1 1"],P:["4 4 5 5","2 3 4 5"],B:["4 4m 3 6","6 2 4 5"]},
 M:{H:["1 5 6 4","6 4 1 5","1 4 6 5","4 1 5 6","1 6 4 5","4,5 6 4 1","1 3 4 5","1,5 6 4 1,5","4 5 6 1","4 5 3 6","1 5 4 4,5"],V:["1 4 1 5","1 1 4 5","1 6 4 5","6 5 4 4","1 5 4 1"],P:["4 5 4 5","2 4 5 5","6 5 4 5"],B:["6 5 4 5","2 3 4 5","4 5 3 6","6 3 4 5"]},
 G:{H:["1 6 4 5","1 3 4 5","1,3 4 1,6 2,5","4 3 2 5","1 5,6 4 5","1 4 1 5"],V:["1 1 4 4","1 6 1 6","1 4 1 5"],P:["2 3 4 5","4 4 5 5"],B:["6 3 6 5","4 1 2 5"]},
 x:{H:["1 7 4 1","1 4 7 4","1 1 7 4","7 4 1 1","1,7 4 1 7,4","4 7 1 1"],V:["1 1 4 1","1 1 7 4"],P:["4 4 7 7","2 4 2 4"],B:["4 1 7 4","7 7 4 4"]},
 C:{H:["1 4 5 1","1 5 4 1","4 1 5 1","1,4 1 5 1","6 4 1 5","1 4 1,5 1"],V:["1 4 1 5","1 1 4 1","1 1 5 1"],P:["4 4 5 5","2 5 2 5"],B:["4 1 5 5","6 4 5 5"]},
 s:{H:["1,4 5h,4 1,4 5h","1 4 5h 1","1 5h 5h 1","1,7 6,5h 1,7 6,5h","4 1 5h 1","1,4 1 5h 1"],V:["1 4 5h 1","1 1 5h 1","1 5h 1 5h"],P:["4 4 5h 5h","6 6 5h 5h"],B:["1 5h 1 5h","4 1 5h 1"]},
 S:{H:["1,4 5,4 1,4 5","1 4 5 1","1 5 5 1","1,6 2,5 1,6 2,5","4 5 1 6","4 1 5 1"],V:["1 4 5 1","1 1 5 1","1 6 2 5"],P:["4 4 5 5","2 2 5 5"],B:["1 5 1 5","2 5 1 6"]},
 L:{H:["1 6 3,7 7","6,7 1 6,7 1","1 6 7 1,7","4,6 7 4,6 1","6 7 1 3","1,3 7,6 1,3 7","4,7 1,6 4,7 1"],V:["1 1 6 7","1 1 1 1","6 7 1 1"],P:["4 4 6 7","6 6 7 7"],B:["6 7 1 1","4 6 7 7"]},
 E:{H:["4 5 6 1","1 5 6 4","4,5 6 4,5 1","6 5 4 5","1,5 6,4 1,5 4","4 6 5 5"],V:["6 4 6 5","1 1 4 4"],P:["4 4 5 5","2 4 5 5"],B:["4 5 6 6","4 6 1 5"]}};
const MODE={m:"m",sm:"m",p:"p",dk:"m",d:"d",jm:"m",jM:"M",M:"M",G:"M",x:"x",C:"M",s:"m",S:"M",L:"m",E:"M"};
// I intro, V verse, P pre-chorus, H chorus, B bridge, S solo, E last chord
const ORD={a:"IVPHVHBHE",b:"IHVHBHE",c:"IVHVPHBHE",d:"IVPHBPHE",e:"IVHSHBHE",f:"IVHVHBHE",g:"IHVPHBHE",j:"IVHBSHE",k:"IVHBHE",l:"IVPHBHE",n:"IHVBHE",o:"IVHVBHE",q:"IVPHBPHE"};
// name|bpm|drums|bass|keys|riff|pad|themes. The names and the themes are the ones the game knows.
const RAW={
"Hip-hop":`Boom bap (90s)|92|bb|abA|epa|pn7|st|Street life, Struggle, Loyalty, City
G-funk|94|gf|sbA|epc|eg9|pd|Street life, Summer, Loyalty, City
Gangsta rap|96|bb2|ebB|brg|pn2|st|Street life, Freedom, City, Hustle
Conscious|88|bb|abK|pna|ng4|ch|Struggle, Faith, Freedom, Family
Jazz rap|90|bb2|abW|epb|eg1|pd|City, Nostalgia, Ambition
Southern|104|cr|ebJ|brd|or3|or|City, Freedom, Party
Crunk|100|cr|8G|syb|ldd|ch|Party, Dance, Seduction
Pop rap|112|pop|sbJ|epc|mr3|st|Flex, Party, Freedom
Cloud rap|76|tr|8G|epg|mr7|pd|Flex, Money, Come-up
Memphis rap|80|tr2|8H|pna|mr2|st|Street life, Party, Hustle`,
"Trap and drill":`Atlanta trap|136|tr|8G|bre|pn2|st|Hustle, Money, City, Flex
Melodic trap|144|tr2|8S|epg|ng5|pd|Heartbreak, Loss, Flex
Rage|150|tr|8H|ldb|ld8|pd|Party, Flex, Freedom
Dark trap|140|tr|8G|png|pnc|ch|Street life, Money, Loyalty
Trap metal|148|tr2|8H|dge|od3|ch|Freedom, Struggle, Loss
Chicago drill|132|tr|8G|brb|mr8|st|Street life, Loyalty, City
UK drill|142|dr|8H|png|pnb|ch|Street life, Hustle, Come-up
Brooklyn drill|144|dr|8P|sta|pn6|ch|Flex, City, Loyalty
Bronx drill|146|jc|8G|syg|ldf|pd|Flex, Party, City
Sexy drill|140|jc|8N|epa|eg9|pd|Seduction, Dance, Summer`,
"Spanglish rap":`Nuyorican boom bap|94|bb|ebA|brc|pna|st|City, Flex, Seduction
Chicano rap|90|gf|ebK|ngc|ng4|pd|Family, City, Freedom
West Coast Latin|96|bb2|abB|orj|ng1|or|Street life, City, Party
Miami party rap|124|four|sbD|brd|mr8|pd|Party, Dance, Summer
Texas Mexican rap|80|tr2|8G|acc|sg4|st|Flex, Money, City
Latin trap|134|tr|8H|epg|ng3|ch|Heartbreak, Seduction, Love
Boogaloo trap|128|jc|sbJ|pnh|br9|st|Flex, Money, Come-up
R&B crossover|92|pop|ebB|epa|eg3|ch|Love, Seduction, Loyalty
Conscious Spanish rap|86|bb2|abM|ngg|pn5|st|Family, Nostalgia, Loss
Bilingual anthem|100|dem|sbD|brc|mr3|ch|City, Party, Family`,
"Reggaeton and dembow":`Old-school perreo|96|dem|sbD|syd|mr3|pd|Party, Dance, Freedom
Underground 90s|92|dd|8H|orc|pn2|st|Street life, Party, City
Romantic|90|dem|ebD|epa|ng5|st|Love, Heartbreak
Pop reggaeton|104|dem|sbD|pnd|mr8|pd|Party, Dance, Summer
Female power|98|dem|8H|bre|mr2|ch|Flex, Ambition, Freedom
Sad perreo|94|dem|sbB|epg|eg5|pd|Heartbreak, Nostalgia, Party
Neoperreo|100|dd|8H|ldc|ld8|pd|Seduction, Freedom, Dance
Dominican dembow|118|dd|8U|brd|mrd|pd|Party, Dance, Flex
Reggaeton mexa|96|dem|sbD|acc|ng3|st|Come-up, City, Party
Argentine RKT|108|dd|sbL|syc|mrf|pd|Street life, Party, Come-up`,
"Latin":`Salsa|108|sal|abE|brh|pna|st|Freedom, Dance, Faith
Bachata|124|bac|ebD|sgc|ng5|st|Seduction, Love
Merengue|156|mer|ebF|brc|pn8|ac|Dance, Party, Seduction
Cumbia|96|cum|abF|acc|ng3|br|Love, Nostalgia, Dance
Bolero|72|slow|abM|ngb|ng4|st|Love, Heartbreak, Nostalgia
Latin pop|100|dem|sbA|sgb|mr9|pd|Dance, Seduction, Summer
Son cubano|110|sal|abE|ngh|nga|st|Nostalgia, City
Vallenato|112|cum|ebF|sgc|ng8|st|City, Loyalty, Nostalgia
Tango|116|none|abF|pnf|st2|st|Heartbreak, Money, Loss
Brazilian funk|130|bf|8H|syd|mrd|ch|Party, Dance, City`,
"Corridos":`Traditional corrido|138|none|abF|sgc|ng4|ac|Hustle, Loyalty, Loss
Chalino style|122|w3a|ebF|sgc|ac3|ac|Love, Nostalgia, Loss
Tumbados|126|none|abK|sgh|ng5|br|Come-up, Love, Flex
Bélicos|152|w3b|abW|sgh|br8|br|Street life, Loyalty, Money
Alterados|140|pol|abF|sgc|ac8|br|Street life, Flex, Loyalty
Sad sierreño|92|none|ebM|sgb|ng5|st|Heartbreak, Loss
Sierreño|132|none|ebK|ngh|sg6|pd|Love, Seduction
Norteño cumbia|98|cum|ebF|sgc|ac3|st|Heartbreak, Nostalgia, Dance
Banda|120|pol|abF|brc|tpe|br|Love, Family
Ranchera|118|none|abF|ngc|tp4|st|Heartbreak, Nostalgia, Family`,
"R&B, soul and jazz":`Classic soul|96|pop|ebA|epb|eg9|st|Struggle, Faith, Family
Motown|120|mot|ebQ|pnf|eg3|st|Love, Summer
Funk|112|fk|ebJ|brb|egd|or|Party, Dance, Nostalgia
Vocal jazz|80|sw|abW|pna|ng1|st|Summer, Family, Nostalgia
Smooth jazz|96|sw|ebK|epb|eg1|pd|Love, Seduction
New jack swing|108|nj|sbJ|syb|ep8|pd|Freedom, Flex, Dance
90s R&B|92|bb2|sbA|epa|ng3|ch|Ambition, Love, Freedom
Neo soul|84|bb|ebB|epb|eg9|pd|Love, Seduction
Alternative R&B|70|slow|8N|epg|eg7|pd|Heartbreak, Nostalgia
Trap soul|130|tr|8S|epg|pn7|ch|Seduction, Heartbreak, Flex`,
"Afrobeats and dancehall":`Afropop|104|afro|sbA|egb|mr3|pd|Seduction, Summer, Love
Afrofusion|108|af2|sbB|epc|ng9|ch|Heartbreak, Struggle
Afrorave|107|afro|sbD|egd|mr8|pd|Seduction, Dance, Love
Popiano|113|pia|8P|epb|mr9|pd|Dance, Seduction, Summer
Street pop|116|pia|8U|pnd|mr8|ch|Come-up, Faith, Hustle
Afrobeat|110|fk2|ebJ|brd|egd|or|Freedom, Struggle, City
Highlife pop|118|afro|ebK|egh|eg5|br|Love, Family, Party
Afroswing|102|af2|8N|epd|mr3|pd|Flex, City, Money
Classic dancehall|92|dh|sbA|orc|pn3|or|City, Dance
Dancehall pop|102|dh|8H|sye|mr2|pd|Party, Summer, Seduction`,
"House and electronic":`Deep house|122|four|sbI|epb|eg7|pd|Freedom, Faith, Dance
French house|123|four|ebJ|egc|epf|st|Party, Dance, Freedom
Tech house|126|tech|sbL|ldg|mr7|pd|Party, Dance
Afro house|121|af2|sbI|mrc|ng9|ch|Freedom, Summer, Dance
UK garage|132|ga|sbB|epd|eg1|pd|Love, Seduction, City
Techno|132|tech|sbL|ldc|ldd|pd|City, Dance, Freedom
Trance|138|four|sbI|stf|ld5|st|Faith, Loss, Ambition
Big room|128|four|sbV|ldb|ldb|st|Party, Ambition
Drum and bass|172|db|sbM|epa|mr2|pd|City, Freedom, Party
Dubstep|140|ds|8H|dgg|ldf|ch|Freedom, Struggle, Party`,
"Pop, rock and country":`Dance pop|104|four|ebJ|egc|mr8|st|Dance, Love, Summer
Synth pop|170|rk|sbC|syg|ld4|pd|Love, City, Nostalgia
Teen pop|96|pop|sbA|pne|sg3|ch|Love, Heartbreak
Arena rock|92|cr|ebB|dge|od2|ch|Ambition, Freedom, Loyalty
Grunge|116|rk|ebC|dge|od3|or|Freedom, Struggle
Pop punk|168|pk|ebC|dgf|od8|or|Struggle, Freedom, Come-up
Indie rock|86|rk|ebF|odb|eg4|or|Seduction, Heartbreak, City
Classic country|104|pol|abF|sgc|ng1|st|Love, Faith, Struggle
Country pop|120|rk|ebF|sgh|eg3|ac|Freedom, Party, Flex
Country trap|136|tr|8G|sgb|ng4|st|Come-up, Flex, Freedom`};
// how each style is itself: chords | ways to sing | instruments in front | shadow of the hook | who answers | openings | song orders | marks
// shadow: t = a third under it, else an instrument with + (octave up) or - (octave down). openings: c the whole band, b drums and bass, t the tune, s chord hits, r one riff
// marks: sw swing, sh shaker, co conga, cl clave, gu guiro, cb cowbell, ti timbales, hy shout, ro hat rolls, no crackle, up last chorus higher, si the verse sings, 7 sevenths, pe five notes, cp clap, sn3 other snare, oh open hats, rm rim shot, br brushes, w3 waltz, wk bass walks, dp chords breathe with the kick, k/s kit tuning
const ID={
"Hip-hop":`m|sync|eg pn|fm+|fm|r b t|f a c|sw.1 no 7 k.94 s.95
d|flow sync|pk eg|wh+|eg|c b|b g|sw.1 cp cb
m|chant sync|pn eg|fm+|sy|s b r|f b|k.9 no
m|flow air|ng pn|t|pn|r t|a c|sw.14 7 no si
jm|air sync|ep eg|mt|mt|r b|f e|sw.22 7 wk no br
x|chant sync|eg pn|br|or|s c|b f|pe cb si
sm|chant|pk fm|ld|sb2|b s|b f|hy cp k.85 up
m|sync rock|mr pn|ld|eg|c t s|a g|cp sh up si
m|air long|fm mr|pk|ep|t r|a c|ro 7 k.9
dk|chant trip|pn mr|fm+|mr|r b|f b|cb no k.85 pe`,
"Trap and drill":`dk|trip chant|pn br|pk|br|s r b|f a|ro k.9
m|trip flow|ng fm|pk|fm|r t|a c|ro si
d|riff drop|pk ld|ld|fm|c t|b g|ro k.85 sn3 pe
p|trip long|pn mr|ch|mr|r b|f a|ro k.85
p|chant rock|od eg|dg|od|s c|b f|ro k.8 pe
dk|chant trip|mr pn|br|pn|r c|f b|ro cp
p|trip long|pn ng|st|ng|r b|a c|dg k.88 rm
dk|trip clave|pk pn|st|st|b r|f b|dg k.86 up
m|chant drop|fm pk|pk|mr|c t|b g|cp up oh
d|air chat|ep eg|fm+|eg|t c|b a|cp 7 oh`,
"Spanglish rap":`s|chant sync|pn eg|tp|br|r c|b f|sw.1 co no
s|flow sync|ng eg|t|fm|r c|a c|sw.08 si sh
p|chant clave|ng pn|t|or|r b|f e|co no k.9
sm|chant riff|pn pk|mr|pn|b s c|g b|cp cb co hy oh
C|trip rock|sg ng|t|ac|r t|f a|ro si
dk|trip air|ng fm|pk|pk|r t|a c|ro si
d|mont chant|pn br|br|tp|c b|b g|co ti cl cb
m|flow air|ep eg|eg|ng|t c|a g|cp 7 si sh
jm|air long|sg ng|t|fl|t r|c e|no si rm
m|sync chant|ng mr|fm|ng|b t|a g|cp co sh up si`,
"Reggaeton and dembow":`dk|chat chant|pk pn|mr|sy|b c|b f|cp k.92
p|chat chant|pn fm|or|br|r b|b f|no k.9
M|flow air|ng ep|t|pn|r t|a c|si sh 7
m|chat clave|mr ng|pk|ng|t c|a g|cp sh si up
s|chant chat|pk fm|fm|br|s c|g b|cp hy
m|air flow|eg fm|fm|pk|t r|a c|si 7
p|drop chat|fm pk|ld|ch|b s|b d|cp k.85
sm|chat chant|mr pk|pk|tp|b c|b f|cp hy gu cb
s|chat mont|ng ac|pk|ac|r b|f b|gu si
m|chat drop|pk mr|mr|ac|c b|b g|cp cb gu`,
"Latin":`S|mont clave|pn br|tp|br|r c|e j|co cl cb ti 7 si
M|flow mont|eg ng|t|ng|r c|e a|gu co si
S|mont riff|pn ac|ac|sx|c b|e b|gu co si ti
C|clave flow|ac ng|t|mr|r c|e f|gu co si
s|long air|ng pn|t|pn|r t|e j|co 7 si br
m|clave chat|ng pk|pk|tp|r t|a g|cp co sh si up
s|mont clave|ng tp|t|tp|r c|e j|co cl si
C|mont flow|ac ng|t|ng|c r|e f|gu co si
s|long rock|ta pn|st+|pn|s r|e j|si
sm|chat riff|pk mr|mr|fl|b s|b f|hy cp cb k.9`,
"Corridos":`C|waltz|ng ac|t|ac|c r|e j|w3 si
x|waltz cry|sg ac|t|ac|r c|c j|w3 si rm
m|waltz|ng sg|t|br|r t|e f|w3 si
s|waltz|sg br|br|tp|c r|b e|w3 up
s|mont riff|ac br|t|br|c b|e b|si ti
m|air long|sg ng|t|ng|r t|e a|si
M|waltz cry|ng pn|t|sg|r t|a c|w3 si
s|clave flow|ac sg|t|ng|c r|e f|gu si
C|mont flow|tp br|t|sx|c b|e b|si ti up
S|cry waltz|pn tp|tp|st|r c|e j|w3 si up`,
"R&B, soul and jazz":`G|flow air|pn eg|sx|br|c t|a c|7 si up
G|sync rock|pn eg|st|br|b c|a g|cp si up
x|riff sync|eg ep|br|tp|b s|b e|7 cb
jM|air long|pn eg|mt|ng|r t|e j|sw.3 7 wk br si
jM|flow air|eg ep|sx|ep|t r|e j|sw.16 7 br
m|sync chant|fm pn|sy|ep|s b|a g|sw.2 cp 7 up
m|flow air|ng fm|fm|ep|t r|a c|cp 7 si up
jm|air flow|ep eg|eg|mt|r t|c e|sw.22 7 rm
m|air long|eg fm|pk|ep|t r|a c|7 si k.88
m|trip air|pn fm|fm+|sx|r t|a c|ro 7 si`,
"Afrobeats and dancehall":`M|clave flow|mr ng|eg|sx|b t|f g|sh co si
m|clave air|ng ep|mr|fl|r t|c a|sh co si 7
m|clave chant|pk mr|mr|fm|c b|b g|sh co cp
jm|air clave|pn fm|fm+|mr|b r|e d|sh co 7 lg
d|chant clave|mr pn|pk|sx|b c|b f|sh lg hy
d|riff clave|eg or|sx|br|b r|e b|sh co cb 7
S|flow clave|eg ng|t|tp|r c|e f|sh co si
m|clave trip|ng mr|fm|fl|t b|f g|sh rm si
x|chant clave|pn or|or|br|s b|b f|rm sh
m|chat clave|pk mr|mr|sy|c b|g b|cp sh up`,
"House and electronic":`L|air drop|ep fm|pk|eg|b t|d e|sh 7 dp
jM|drop riff|eg ep|sy|ep|b c|d b|cp 7 dp
sm|drop chant|pk mr|mr|sb2|b s|d b|cp sh dp
m|clave drop|mr ng|ng|fl|b r|d e|sh co dp
jm|air sync|fm ep|pk|ep|t b|d g|sw.16 cp 7 dp
p|drop riff|pk fm|ld|fm|b s|d b|oh dp k.9
E|long flow|pk pn|ld|pn|t c|d a|dp up oh
dk|chant drop|fm pn|ld|sy|c s|d g|cp dp up
L|long air|pn pk|pk|fm|t r|d a|sh 7
dk|drop riff|fm pk|ld|pk|r t|d g|k.85 dp sn3`,
"Pop, rock and country":`M|sync flow|eg mr|mr|eg|b t|a g|cp sh up si dp
E|flow long|pk fm|ld|fm|c t|a c|up si
M|flow chant|pn sg|pk|sg|t s|a c|cp up si sh
x|rock long|od eg|t|or|s c|a g|pe si up k.92
m|rock sync|eg od|od|dg|r c|a f|pe si
M|rock chant|od eg|t|eg|c s|a g|si up
E|air flow|eg pn|od|or|r t|a c|si
C|flow rock|sg pn|t|eg|r c|e f|si
M|rock sync|sg eg|eg|pn|r c|a g|pe si up sh
C|trip rock|sg ng|pk|ng|r t|f a|ro pe si`};
// seven styles were written by hand and heard; their own grooves and chords
const HAND={
"Hip-hop0":{bpm:91,L:{H:["1 6 4,1 5h","1 4 6,7 1,5h","1 6,7 1 4,5h"],V:["1 1 4 5h","1 6 1 5h"],B:["4 1 6 5h"]},d:{k:["9.....7.8.7.....","9.....7.8.7..5.."],s:["....9..2....9..3","....9..2.2..9..."],h:["7.4.6.4.7.4.6.45"]},b:[[0,0,3],[3,0,2],[6,4,2],[8,7,2],[10,0,4]],keys:["ep",[[0,5],[6,1],[10,4]]],riff:["pn",[[0,7],[3,9],[6,8],[8,7],[11,4],[14,6]]],c:[[0,3,6,8,10],[0,2,3,6,10],[2,3,6,8,11],[0,3,4,7,10,12]]},
"Hip-hop1":{bpm:95,L:{H:["1 1,4 1 4,5","1 4 1,7 4"],V:["1 1 4 1"],P:["4 5 4 5,7"],B:["6m 7 6m 5"]},d:{k:["9.....5.8.8.....","9..6....8.8...6."],s:["....9.......9...","....9.......9..4"],h:["6.4.6.4.6.4.6.4."],oh:"..............5.",bell:"6...4.4...4.4..."},b:[[0,0,3],[3,7,1],[4,0,1],[6,6,2],[8,4,2],[11,6,1],[12,7,2],[14,4,2]],keys:["ep",[[2,2],[7,1],[10,3]]],riff:["eg",[[2,7],[3,7],[6,9],[10,7],[11,7],[14,11]]],c:[[0,4,6,8,12],[0,3,4,8,10,12],[0,2,6,8,12],[0,4,7,8,11]]},
"Hip-hop7":{bpm:112,L:{H:["6 7 1,3 7","1 6 3,7 7","4,1 7 6 1,7"],V:["1 6 3 7","1 1 6 7"],P:["4 6 4 5h"],B:["6 3 4 7"]},d:{k:["9.....8...8.....","9.....8...8..7.."],s:["....9.......9...","....9.......9.3."],h:["5.8.5.8.5.8.5.84"]},b:[[0,0,2],[3,0,1],[6,0,2],[8,7,1],[10,4,2],[14,6,2]],keys:["sy",[[0,2],[3,2],[6,3]]],riff:["eg",[[0,7],[2,9],[4,11],[6,9],[8,7],[10,11],[12,9],[14,8]]],c:[[0,2,4,7,8,10],[0,3,6,8,10,12],[2,4,6,8,10,14],[0,2,3,6,8,10]]},
"Spanglish rap1":{bpm:90,L:{H:["1 4 1,5h 1","4 1 5h 1","1,7 6 4,5h 1"],V:["1 4 5h 1","1 1 4 5h"],P:["6 7 6 5h"],B:["4 1 6 5h"]},d:{k:["9..6..7.8.......","9..6..7.8.6...5."],s:["....9.......9...","....9..3....9.33"],h:["6.4.6.446.4.6.4."]},b:[[0,0,3],[3,4,2],[6,7,2],[8,0,3],[11,4,1],[12,6,2]],keys:["ng",[[0,3],[3,2],[6,2],[10,2],[12,3]]],riff:["ng",[[0,7],[2,9],[3,11],[5,9],[6,8],[8,9],[10,11],[11,9],[14,8]]],c:[[0,3,6,8,11],[0,2,3,6,8,12],[0,3,4,6,10,12],[2,3,6,8,10,12]]},
"Spanglish rap3":{bpm:122,L:{H:["1,7 6 1,7 5h","1 7 6,7 1","6 7 1 1,5h"],V:["1 1 7 7","1 1 6 5h"],P:["4 4 5h 5h"],B:["6 7 6 5h"]},d:{k:["9...9...9...9..."],s:["....7.......7...","....7.......7.46"],h:["3.6.3.6.3.6.3.64"],oh:"..7...7...7...7.",bell:"8...6.7.8...6.76",cong:"..5...78..5...78"},b:[[0,0,3],[3,4,2],[6,7,3],[11,4,1],[12,7,3]],keys:["sb2",[[0,1.5],[3,1.5],[6,2]]],riff:["pn",[[0,7],[2,9],[3,11],[5,7],[6,9],[8,11],[10,7],[11,9],[13,11],[14,9]]],c:[[0,3,6,8,10],[0,2,3,6,8,11],[0,3,6,7,10,12],[2,3,6,8,11,14]]},
"Spanglish rap9":{bpm:98,L:{H:["1 6 3,7 7","6 7 1 1,7","6,7 1 6 7"],V:["1 6 3 7","1 3 6 7"],P:["4 6 7 5h"],B:["6 1 3 7"]},d:{k:["9...8...9...8..."],s:["...8..7....8..7.","...8..7....8..77"],h:["5.4.5.4.5.4.5.4."],cong:"......4.......46"},b:[[0,0,3],[3,0,3],[6,0,2],[8,4,3],[11,0,3]],keys:["ng",[[0,2],[3,2],[6,3],[11,2],[14,2]]],riff:["ng",[[0,7],[3,11],[6,9],[8,7],[11,9],[14,8]]],c:[[0,3,6,8,11],[0,3,4,6,8,11],[0,3,6,8,10,14],[0,2,3,6,11]]},
"Corridos0":{bpm:138,L:{H:["4 1 5 1","1 4,5 1,6 5,1","6 4 1 5,1"],V:["1 5 5 1","1 1,4 5 1"],B:["4 1 5 5"]}}};
// the sway: one bar is two bars of three (24 steps); bass, guitar and requinto figures
const W3={b:[[[0,0,5],[8,2,3],[12,4,5],[18,2,2],[20,0,3]],[[0,0,8],[12,4,8]],[[0,0,4],[4,2,3],[8,4,3],[12,0,4],[16,4,3],[20,2,3]],[[0,0,7],[8,4,3],[12,7,6],[20,4,3]]],
 keys:[[[4,2],[8,2],[16,2],[20,2]],[[4,2],[6,1],[8,2],[16,2],[18,1],[20,2]],[[0,3],[4,2],[8,2],[12,3],[16,2],[20,2]],[[4,3],[10,2],[16,3],[22,1]]],
 riff:[[[0,7],[2,9],[4,11],[6,14],[8,11],[10,9],[12,11],[14,9],[16,8],[18,9],[20,7]],[[0,11],[4,9],[6,8],[8,7],[12,9],[16,11],[18,9],[20,8]],[[0,7],[1,9],[2,11],[4,14],[8,11],[12,7],[13,9],[14,11],[16,14],[20,11]],[[4,7],[6,9],[8,11],[16,9],[18,11],[20,14]]]};
const KEYS={hip:"Hip-hop",trap:"Trap and drill",span:"Spanglish rap",reg:"Reggaeton and dembow",lat:"Latin",cor:"Corridos",rnb:"R&B, soul and jazz",afro:"Afrobeats and dancehall",house:"House and electronic",pop:"Pop, rock and country"};
const steps=(s,x)=>[...s].map((c,p)=>c==="x"?[p,x]:0).filter(Boolean),gap=(s,p)=>{let g=1;while(p+g<s.length&&s[p+g]===".")g++;return g};
const vel=(s,f)=>[...s].map((c,p)=>c==="x"?f(p):".").join("");
const G={};let nr=0;
for(const[g,txt]of Object.entries(RAW)){const id=ID[g].split("\n");G[g]=txt.split("\n").map((l,i)=>{const[name,bpm,dr,bs,kp,rf,pad,themes]=l.split("|"),[ch,mel,lead,dbl,ans,open,ord,marks]=id[i].split("|"),X={};
 for(const w of marks.split(" ")){const m=/^([a-z]+?)(\.\d+)$/.exec(w);X[m?m[1]:w]=m?+m[2]:1}
 const h=HAND[g+i]||{},[k,s,hh]=DR[dr].split("|"),dead=dr==="none",B=BS[bs.slice(-1)],o={name,bpm:h.bpm||+bpm,themes:themes.split(", "),g,id:nr++,ch,CH:h.L?{...CH[ch],...h.L}:CH[ch],sc:MODE[ch],mel:mel.split(" "),leads:lead.split(" "),dbl,ans:IN[ans],open:open.split(" "),ord:ord.split(" "),X,n:X.w3?24:16,cells:h.c};
 o.d=dead?null:h.d||{k:[vel(k,p=>p?p%4?7:8:9)],s:[vel(s,p=>p%8===4||p===8?9:7)],h:[vel(hh,p=>p%4?p%2?3:4:6)],oh:hh.includes("o")?vel(hh.replace(/x/g,".").replace(/o/g,"x"),()=>6):"",own:1};
 const iv={r:0,5:4,o:7,8:0,t:2};
 o.bass=[IN[bs.slice(0,-1)],h.b||[...B].map((c,p)=>c==="."?0:[p,iv[c],Math.min(6,gap(B,p))]).filter(Boolean)];
 o.keys=h.keys?[IN[h.keys[0]],h.keys[1]]:[IN[kp.slice(0,2)],steps(CP[kp[2]],0).map(([p])=>[p,Math.min(kp[2]==="g"?14:4,gap(CP[kp[2]],p))])];
 const A=AR[rf[2]];o.riff=h.riff?[IN[h.riff[0]],h.riff[1]]:[IN[rf.slice(0,2)],[...A].map((c,p)=>c==="."?0:[p,+c+7]).filter(Boolean)];o.hand=!!h.keys;
 o.pad=IN[pad];return o})}
const FRONT={"Hip-hop":["pn","eg","ep","ng","mr"],"Trap and drill":["pn","ng","fm","mr","eg"],"Spanglish rap":["ng","pn","sg","mr"],"Reggaeton and dembow":["mr","ng","pn","eg","fm"],Latin:["pn","ng","sg","mr"],Corridos:["ng","sg","ac"],"R&B, soul and jazz":["ep","pn","eg","ng"],"Afrobeats and dancehall":["mr","eg","ng","ep"],"House and electronic":["pk","pn","ep","mr","fm"],"Pop, rock and country":["pn","eg","sg","pk"]};
const LEVELS=["Rookie","Rising","Star","Legend"],ODDS=[[.15,.15,.7],[.25,.6,.15],[.8,.2,0],[1,0,0]];
const SOFT=["accordion","tango_accordion","string_ensemble_1","choir_aahs","brass_section","synth_brass_1","rock_organ","distortion_guitar","overdriven_guitar","lead_2_sawtooth","stab"];
// the plan of a song: the style sets the frame, the seed decides inside it
const PLAN=new Map();
function makeSong(genre,sub,level,seed){genre=KEYS[genre]||genre;const key=[genre,sub,level,seed].join();if(PLAN.has(key))return PLAN.get(key);
 const t=G[genre][sub],r=rng(seed*31+t.id*7919+5),pick=a=>a[Math.floor(r()*a.length)],X=t.X,w3=t.n===24;
 const S={name:t.name,id:t.id,genre,sub,level,seed,n:t.n,X,g:t.g,sc:SC[t.sc],scn:t.sc,bpm:Math.max(66,t.bpm+Math.floor(r()*9)-4),key:45+(t.id*5+Math.floor(r()*5))%9,sw:X.sw||0};
 const z0=r(),lc=z0<.56?t.leads[0]:z0<.86?t.leads[1]||t.leads[0]:pick(FRONT[genre]);S.lead=IN[lc];S.mid=(MID[lc]||68)+Math.floor(r()*3)-1;S.mel=pick(t.mel);S.cells=t.cells&&r()<.7?t.cells:MEL[S.mel].c;
 const LP={};for(const k in t.CH)LP[k]=pick(t.CH[k]);S.loops=LP;S.prog=LP.H;S.ord=pick(t.ord);S.open=pick(t.open);
 // drums: the beat of the style, one kick moved, another hat or a ghost note by the seed
 S.k=S.s="";if(t.d){const D={...t.d},k0=D.k[0].split(""),four=[0,4,8,12].every(p=>k0[p]!==".");let k1=[...k0];if(!four&&!["dem","dd"].some(x=>t.d.s[0].startsWith("...7..7"))){const L=[3,5,7,10,11,13,14].filter(p=>k0[p]==="."&&D.s[0][p]===".");k1[pick(L)]="6";if(r()<.4){const o=[...k0.keys()].filter(p=>p&&k0[p]!==".");if(o.length>1)k1[pick(o)]="."}}
  D.k=D.own?[k0.join(""),k1.join("")]:D.k;const s1=D.s[0].split("");for(const p of[7,9,15,2])if(s1[p]==="."&&r()<.3)s1[p]="2";if(D.own)D.s=[D.s[0],s1.join("")];
  if(D.own&&!w3&&!X.ro&&!D.oh&&r()<.5)D.h=[pick(["6.4.6.4.6.4.6.4.","6.436.4.6.436.4.","6..46.4.6..46.4.","4.6.4.6.4.6.4.63","6...6...6...6.44",D.h[0]])];
  if(X.oh&&!D.oh)D.oh=pick(["..6...6...6...6.","......6.........","..............6."]);
  if(X.cb&&!D.bell)D.bell=pick(["8...6...8...6...","8..6..8...6.8...","8.6..6.8.6..6.6.","6...4.4...4.4..."]);
  if(X.co&&!D.cong)D.cong=pick(["....5.78....5.78","..5...78..5...78","5..5..8.5..5..88","......78......8."]);
  if(X.cl)D.clave=pick(["8..8..8...8.8...","..8.8...8..8..8."]);
  D.shk=X.sh;D.gui=X.gu&&pick(["8.448.448.448.44","8...4.448...4.44"]);D.clap=X.cp;D.roll=X.ro;D.rim=X.rm;D.brush=X.br;D.tim=X.ti;D.kt=(X.k||1)*(.97+r()*.06);D.st=(X.s||1)*(.94+r()*.14);D.sn=X.sn3?"snare3":"snare";S.d=D;S.k=D.k[1];S.s=D.s[0]}
 // bass, chords and riff: the figure of the style or a cousin of it
 const near2=w=>w.map(([p,x,l],i)=>i&&r()<.22?[p,pick([0,4,7,x]),l]:[p,x,l]);
 S.bass=[t.bass[0],w3?pick(W3.b):near2(t.bass[1])];S.walk=X.wk?"wk":["lat","cor"].some(k=>KEYS[k]===genre)||X.co?"tumb":t.bass[0]==="808"?"drop":"walk";
 const own=r()<.62,cp=()=>{const s=CP[pick(genre===KEYS.house?["b","d","c","e"]:genre===KEYS.lat?["h","b","c","k"]:genre===KEYS.reg?["d","e","b","g"]:["a","b","c","e","i","j","g"])];return steps(s,0).map(([p])=>[p,Math.min(6,gap(s,p))])};
 S.keys=[t.keys[0],w3?pick(W3.keys):own?t.keys[1]:cp()];if(!t.hand&&r()<.22){const alt={"Hip-hop":["ep","pn","or"],"Trap and drill":["ep","pn","st"],"Spanglish rap":["pn","ep","ng"],"Reggaeton and dembow":["ep","pn","sb2"],Latin:["pn","ng"],Corridos:["sg","ng"],"R&B, soul and jazz":["ep","pn","or"],"Afrobeats and dancehall":["ep","eg","pn"],"House and electronic":["ep","sb2","pn"],"Pop, rock and country":["pn","sg","eg"]}[genre];S.keys[0]=IN[pick(alt)]}
 const dig=c=>[...c].map((x,p)=>x==="."?0:[p,+x+7]).filter(Boolean);
 S.riff=[t.riff[0],w3?pick(W3.riff):r()<.55?t.riff[1]:dig(AR[pick(genre===KEYS.lat?["a","6","5","8"]:genre===KEYS.house?["5","d","f","8"]:["3","4","6","8","b","c","e","f","1"])])];
 if(S.riff[0]===S.lead&&r()<.6)S.riff[0]=IN[t.leads.find(x=>IN[x]!==S.lead)||"ep"];
 S.pad=r()<.7?t.pad:IN[pick(["st","pd","ch"])];
 const db=t.dbl;S.dbl=db==="t"?["third",0]:[IN[db.replace(/[+-]$/,"")],/\+$/.test(db)?12:/-$/.test(db)?-12:0];if(S.dbl[0]===S.lead)S.dbl=["third",0];S.ans=t.ans===S.lead?S.riff[0]:t.ans;
 // the level: how much of the band is there
 const roll=r(),o=ODDS[level];let drop=roll<o[0]?0:roll<o[0]+o[1]?1:2;S.dropped=[];const opt=["pad","riff","keys"];if(level===0)S.dbl=null,S.ans=null;
 while(drop--){const p=opt.splice(Math.floor(r()*opt.length),1)[0];S.dropped.push(NICE[Array.isArray(S[p])?S[p][0]:S[p]]);S[p]=null;const o2=opt.indexOf(p==="riff"?"keys":p==="keys"?"riff":"");if(o2>=0)opt.splice(o2,1)}
 if(!S.riff&&S.open==="r")S.open=S.d?"b":"t";if(!S.keys&&"ts".includes(S.open))S.open=S.riff?"r":"b";if(!S.d&&S.open==="b")S.open="c";if(!S.d&&S.open==="s")S.open="c";
 Object.defineProperty(S,"hook",{get:()=>compose(S,60).hook,enumerable:false});
 if(PLAN.size>400)PLAN.clear();PLAN.set(key,S);return S}
// the parts of a song for the time there is: of all sizes that fit, the one that fills it best
function layout(S,len){const bar=S.n*15/S.bpm,T=Math.floor((len-1.7)/bar),SZ={I:[1,2,4],V:[4,8],P:[2,4],H:[4,8],B:[2,4],S:[4],E:[1]},r=rng(S.seed+S.id*97+31),keys=[S.ord,..."klnoq",..."acbfe"];let best=null,bs=-1e9;
 keys.forEach((k,ki)=>{const F=[...ORD[k]];(function go(i,sum,L){if(sum>T)return;if(i===F.length){const h=L.map((n,j)=>F[j]==="H"?n:0).filter(Boolean),i0=L[0]*bar;let s=-(T-sum)*3-(!ki?0:ki<6?2.5+r()*2:5+r()*2)-Math.max(0,i0-9)*1.2-Math.max(0,4-i0)*.8+(h.at(-1)===8?1.5:0)+(h[0]===8&&h.length>2?.5:0)+r()*1.4;if(s>bs){bs=s;best=F.map((x,j)=>[x,L[j]])}return}for(const n of SZ[F[i]])go(i+1,sum+n,[...L,n])})(0,0,[])});
 return best||[["I",1],["V",4],["H",4],["B",2],["H",4],["E",1]]}
const DONE=new Map(),mod=x=>((x%12)+12)%12;
const near=(m,L)=>L.reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a,L[0]);
const span=(lo,hi,f)=>{const o=[];for(let m=lo;m<=hi;m++)if(f(m))o.push(m);return o};
const lowB=m=>{while(m<33)m+=12;while(m>=45)m-=12;return m};
const inK=i=>/^(kick|snare|snare3|hat|crash|shaker|conga|bell|clave|guiro|timb|rim|brush|tom|riser|crackle|sub)/.test(i)?"drum":i;
const T4=[0,1,2,7];
function compose(S,len,bars2){const id=[S.genre,S.sub,S.level,S.seed,len,bars2||0].join();if(DONE.has(id))return DONE.get(id);
 const r=rng(S.seed*17+S.id*6151+3),pick=a=>a[Math.floor(r()*a.length)],n=S.n,half=n/2,q=60/S.bpm,st=q/4,X=S.X,nod=!S.d,D=S.d,M=MEL[S.mel];
 const LP={};for(const k in S.loops)LP[k]=S.loops[k].split(" ").map(b=>b.split(",").map(w=>[w[0]-1,SC[w[1]]||S.sc]));LP.S=LP.H;LP.I=S.open==="c"||S.open==="t"?LP.H:LP.V;
 const at=(k,b,p)=>{const B=LP[k][b%LP[k].length];return B[Math.min(B.length-1,Math.floor(p/(n/B.length)))]};
 const deg=(d,sc)=>S.key+12*Math.floor(d/7)+sc[((d%7)+7)%7];
 const tri=c=>[0,2,4].map(x=>mod(deg(c[0]+x,c[1]))),inCh=(m,c)=>tri(c).includes(mod(m)),scOf=c=>new Set(c[1].map(x=>mod(x+S.key)));
 const heavy=(p,l)=>p%half===0||l>=4,five=X.pe?new Set((/[Mx]/.test(S.scn)?[0,1,2,4,5]:[0,2,3,4,6]).map(i=>mod(S.key+S.sc[i]))):null;
 // a melody of its own: motifs live in the key, a chord only corrects what would be sour; the best of many tries against the hits
 const tune=o=>{const lo=o.mid-8,hi=o.mid+8,home=span(lo,hi,m=>five?five.has(mod(m)):scOf([0,S.sc]).has(mod(m))),goal={fit:.7,...M.a,...o.aim},jump=goal.leap*1.1;
  const walk=(k,from)=>{let j=home.indexOf(near(from,home)),l=0;return Array.from({length:k},(_,i)=>{if(i){const x=r();l=Math.abs(l)>2?-Math.sign(l):x<goal.same?0:x<.84-jump?(r()<.5?1:-1):x<1-jump?(r()<.5?2:-2):(r()<.6?1:-1)*(3+Math.floor(r()*3));j=Math.max(0,Math.min(home.length-1,j+l))}return home[j]})};
  const fitTo=(cell,ms,b,cap)=>cell.map((p,i)=>{const l=Math.min((cell[i+1]??n)-p,cap),c=at(o.k,b,p),s=scOf(c);let m=ms[i];if(!s.has(mod(m)))m=near(m,span(m-3,m+3,x=>s.has(mod(x))));
   if(heavy(p,l)&&!inCh(m,c)&&tri(c).some(x=>[1,11].includes(mod(m-x))))m=near(m,span(m-4,m+4,x=>inCh(x,c)));return[p,m,l]});
  const E=n===24?END3:ENDS;
  const make=()=>{const f=pick(o.forms),A=pick(o.cells),A2=pick(o.cells),rest=[...E].sort(()=>r()-.5),N={};let last=o.mid+Math.floor(r()*7)-3;
   for(const x of new Set(f)){const cell=x==="a"?A:x==="b"?(r()<.5?A2:rest[0]):x==="c"?rest[1]:x==="d"?rest[2]:pick(E);N[x]=[cell,walk(cell.length,x==="a"?last:o.mid+Math.floor(r()*9)-4)]}
   const bars=[...f].map((x,b)=>fitTo(...N[x],b,S.mel==="long"||S.mel==="cry"?12:x==="a"?6:4+(half>8?4:0)));
   if(o.home){const b=bars.length-1,e=bars[b].at(-1),c=at(o.k,b,e[0]),L=span(lo,hi,m=>inCh(S.key,c)?mod(m-S.key)===0:inCh(m,c));if(L.length)e[1]=near(e[1]-1,L);e[2]=Math.min(6,n-e[0])}
   if(o.climb)bars.forEach((L,b)=>L.forEach(e=>{const c=at(o.k,b,e[0]),s=scOf(c),W=span(lo-4,hi+4,m=>heavy(e[0],e[2])?inCh(m,c):s.has(mod(m)));e[1]=near(e[1]+2*b-3,W)}));
   return{f,A,bars}};
  const stat=h=>{const N=h.bars.flatMap((b,i)=>b.map(([p,m,l])=>[i*n+p,m,l,i])),iv=N.slice(1).map((x,i)=>x[1]-N[i][1]),ms=N.map(x=>x[1]),H=N.filter(x=>heavy(x[0]%n,x[2])),off=H.filter(x=>!inCh(x[1],at(o.k,x[3],x[0]%n)));
   return{N,iv,ms,same:iv.filter(d=>!d).length/iv.length,leap:iv.filter(d=>Math.abs(d)>4).length/iv.length,huge:iv.filter(d=>Math.abs(d)>9).length,range:Math.max(...ms)-Math.min(...ms),quiet:1-N.reduce((a,x)=>a+x[2],0)/(h.bars.length*n),fit:1-off.length/Math.max(1,H.length),loose:off.filter(x=>{const y=N[N.indexOf(x)+1];return!y||Math.abs(y[1]-x[1])>2}).length}};
  const score=h=>{const a=stat(h),K=goal;let s=0;s-=Math.abs(a.same-K.same)*16+Math.abs(a.leap-K.leap)*22+Math.abs(a.range-K.range)*.7+Math.abs(a.quiet-K.quiet)*20+Math.abs(a.fit-K.fit)*12+a.huge*3+a.loose*1.6;
   const top=Math.max(...a.ms);s-=Math.abs(a.ms.filter(m=>m===top).length/a.ms.length-.08)*10;
   for(let i=1;i<a.iv.length;i++)if(Math.abs(a.iv[i-1])>4&&a.iv[i]*a.iv[i-1]>0)s-=1.5;
   let run=0;for(const d of a.iv){run=d?0:run+1;if(run>(K.same>.4?4:3))s-=1.5}
   s-=Math.abs(a.ms.reduce((x,y)=>x+y,0)/a.ms.length-o.mid)*.3;s+=new Set(h.bars[0].map(x=>x[1])).size>=3?1.5:h.bars[0].length<4?0:-3;if(o.unlike&&o.unlike.join()===h.A.join())s-=4;return s};
  let best,sb=-1e9;for(let i=0;i<o.tries;i++){const h=make(),s=score(h);if(s>sb){sb=s;best=h}}return{...best,stat:stat(best)}};
 const fk=S.genre===KEYS.rnb||["air","long"].includes(S.mel)?"loose":["chant","chat","drop","riff"].includes(S.mel)?"tight":"std";
 const hook=tune({k:"H",mid:S.mid,forms:FORMS[fk],cells:S.cells,home:1,tries:420});
 const full=!bars2&&len>20,F=full?layout(S,len):[["H",bars2||Math.ceil((len-.2)/(n*st))]],has=k=>F.some(x=>x[0]===k);
 const calm=n===24?MEL.waltz.c:MEL[["chant","chat","trip"].includes(S.mel)?"trip":["air","long"].includes(S.mel)?"flow":"sync"].c;
 const verse=has("V")&&tune({k:"V",mid:S.mid-5,forms:["abacabad","abacabde","aabcaabd"],cells:calm,aim:{range:7,leap:.05,same:.4,quiet:.24,fit:.75},unlike:hook.A,tries:150});
 const pre=has("P")&&tune({k:"P",mid:S.mid-3,forms:["aaaa","abab"],cells:S.cells,climb:1,aim:{fit:1,quiet:.2,range:9},unlike:hook.A,tries:80});
 const ev=[],secs=[],hum=()=>(r()-.5)*.012,T=(bar,p)=>(bar*n+p)*st+(Math.floor(p)%2?st*S.sw*2:0);
 const add=(g,i,m,bar,p,l,v,pan=0,x)=>ev.push({g,i,m,t:Math.max(0,T(bar,p)+(g==="drums"?hum()*.4:hum())),d:l*st*.94,v:v*(1+(r()-.5)*.12),p:pan,...x});
 const NAME={I:"Intro",V:"Verse",P:"Pre-chorus",H:"Chorus",B:"Bridge",S:"Solo",E:"Outro"},hooks=F.filter(x=>x[0]==="H").length;let bar=0,hk=0,liftAt=1e9;
 const turn=[pick([[0,2,4],[4,2,0],[2,4,7],[7,4,2],[4,7,4]]),pick([[0,1,2],[0,2,3],[0,2,4]])],soft=i=>SOFT.includes(i),KL=S.keys&&soft(S.keys[0])?.8:1,klo=S.keys&&/bass|dist|over/.test(S.keys[0])?48:55,ks=S.keys&&S.keys[0]||S.riff&&S.riff[0]||S.lead,sing=X.si||!S.keys;
 const V9=c=>c==="."||c===undefined?0:+c/9;
 F.forEach(([k,N],fi)=>{const next=F[fi+1]?.[0];if(full)secs.push([+T(bar,0).toFixed(2),NAME[k]]);if(k==="H"){hk++;if(full&&hk===hooks&&X.up)liftAt=T(bar,0)-.03}
  const tb=b=>N===4?T4[b]:b%8;
  for(let b=0;b<N;b++,bar++){const c0=k==="E"?[0,S.sc]:at(k,b,0),last=b===N-1,C=k==="E"?[c0]:LP[k][b%LP[k].length],cut2=C.length>1,big=k==="H"&&hk===hooks,I=k==="I"?S.open:"",like=I==="c"?"H":k,late=b>=N/2;
   const tone=(x,o,p)=>{const c=at(k,b,p);return deg(c[0]+x,c[1])+o},toward=full&&next==="H",drop=last&&toward&&N>1;
   if(k==="E"){[0,2,4,7].forEach((x,i)=>add("back",ks,near(60+i*3,[0,12,24,36].map(o=>deg(x,S.sc)-12+o)),bar,i*.15,14,.8));
    add("bass",S.bass[0],lowB(deg(0,S.sc)),bar,0,10,1);if(D){add("drums","kick",0,bar,0,1,1);add("drums","crash",0,bar,0,1,.35)}add("lead",S.lead,near(S.mid,[0,12,24,36,48].map(o=>deg(0,S.sc)-12+o)),bar,0,10,.9);continue}
   // drums: the verse dry, the pre-chorus builds, the bridge almost none, everything stops for half a bar before a chorus
   if(D&&(I!=="r"||b>=2))for(let p=0;p<n;p++){const cut=drop&&p>=half,quiet=k==="B",build=k==="P",thin=k==="V"&&fi<3;
    let kk=V9(D.k[b%2%D.k.length][p]),ss=V9(D.s[(b%4===3?1:0)%D.s.length][p]),hh=V9(D.h[0][p]);
    if(quiet){kk=p===0?.8:0;ss=0;hh=p%4===0?.4:0}
    if(I==="t"){kk=0;ss=0;hh=late?hh:0}if(I==="s"){kk=p===0||p===6?.9:0;ss=0;hh=late&&p%2===0?.4:0}
    if(build){kk=p%4===0?.9:0;ss=late&&(p%(last?2:4)===(last?0:2))?.3+.05*p/2:p===12?.7:0}
    if(kk&&!cut)add("drums","kick",0,bar,p,1,kk);
    if(ss&&!cut){if(D.rim&&ss<.9||D.rim&&k==="V")add("drums","rim",0,bar,p,1,ss*.5,.05);else add("drums",D.sn,0,bar,p,1,ss*(D.clap?.45:.75));if(D.clap&&ss>.6)add("drums","snare3",0,bar,p,1,ss*.5,.05)}
    if(hh&&!cut&&!(thin&&p%4===2&&!D.roll)){if(D.brush)add("drums","brush",0,bar,p,1,hh*.3,.2);else add("drums","hatClosed",0,bar,p,1,hh*.42,.25);
     if(D.roll&&!quiet&&b%2&&[6,14,10].includes(p)&&r()<.6){const z=r()<.5?[1/3,2/3]:[.5];z.forEach(x=>add("drums","hatClosed",0,bar,p+x,.5,hh*.34,.25))}}
    if(like==="H"&&!cut){if(D.oh&&V9(D.oh[p]))add("drums","hatOpen",0,bar,p,1,V9(D.oh[p])*.28,.25);if(!D.oh&&big&&p%4===2&&!D.roll)add("drums","hatOpen",0,bar,p,1,.16,.25);if(D.bell&&V9(D.bell[p]))add("drums","bell",0,bar,p,1,V9(D.bell[p])*.13,-.4)}
    if(D.oh&&k==="V"&&V9(D.oh[p])&&D.k[0][4]!==".")add("drums","hatOpen",0,bar,p,1,V9(D.oh[p])*.2,.25);
    if(!cut&&!quiet&&I!=="t"&&!build){if(D.shk&&(k!=="V"||late||fi>3))add("drums","shaker",0,bar,p,1,(p%4===2?.11:p%2?.035:.06),-.35);
     if(D.gui&&V9(D.gui[p]))add("drums","guiro",V9(D.gui[p])>.8?1:0,bar,p,1,V9(D.gui[p])*.16,-.35);if(D.clave&&V9(D.clave[p]))add("drums","clave",0,bar,p,1,.2,.35);
     if(D.cong&&V9(D.cong[p]))add("drums","conga",V9(D.cong[p])>.8?1:0,bar,p,1,V9(D.cong[p])*.4,-.3)}
    if(D.tim&&last&&p>=10&&!drop&&(p%2===0||p===13))add("drums","timb",p<13?1:0,bar,p,1,.3+.03*(p-10),.3);
    if(X.lg&&!quiet&&!cut&&!build&&I!=="t"&&[3,6,10,13,14].includes(p)&&(p+b)%3)add("bass","log",lowB(tone(p%4===2?4:0,0,p)),bar,p,1.6,.75);
    if(X.hy&&k==="H"&&b%4===3&&[4,12,14].includes(p))add("back","choir_aahs",S.key+12,bar,p,1.2,1.1);
    if(drop&&p>=n-3)add("drums",D.sn,0,bar,p,1,.25+.12*(p-n+4))}
   if(D&&b===0&&(k==="H"||k==="B"||I==="c"||I==="s"))add("drums","crash",0,bar,0,1,k!=="B"?.38:.25,-.2);
   if(D&&full&&last&&(k==="P"||k==="B"||drop))add("fx","riser",0,bar,0,n,.5);
   if(X.no)add("fx","crackle",0,bar,0,17,.5);
   // bass: the figure of the style, long notes in the pre-chorus and the bridge, a way into the next round every fourth bar
   if((k!=="I"||I!=="r"&&I!=="t")&&!(drop&&k==="V")){const root=p=>lowB(tone(0,0,p)),add0=(m,p,l,v)=>add("bass",S.bass[0],m,bar,p,l,v);
    if(k==="P"||k==="B"||I==="s"){C.forEach((c,i)=>{const p=i*n/C.length,l=n/C.length;if(k==="P"&&!drop)for(let x=0;x<l;x+=4)add0(root(p),p+x,3,x?.95:1.1);else add0(root(p),p,drop?Math.min(l,half):l*.95,.9)})}
    else if(S.walk==="wk"){const nx=at(k,b+1,0),to=lowB(deg(nx[0],nx[1]));[0,4,8,12].forEach((p,i)=>{const x=i===3?to+(b%2?1:-1):root(p)+(i?deg(at(k,b,p)[0]+[0,2,4][i],at(k,b,p)[1])-deg(at(k,b,p)[0],at(k,b,p)[1]):0);add0(x,p,3.6,i%2?.88:1)})}
    else{const run=b%4===3&&!cut2,B=S.bass[1].filter(([p])=>!(run&&p>=half)&&!(cut2&&p>=half-1&&p<=half+1)&&!(drop&&p>=half));if(cut2&&!drop)B.push([half,0,3]);
     for(const[p,x,l]of B){const c=at(k,b,p);add0(root(p)+deg(c[0]+x,c[1])-deg(c[0],c[1]),p,p<half&&cut2?Math.min(l,half-p):l,p%half===0?1:.86)}
     if(run&&!drop){const nx=at(k,b+1,0),to=lowB(deg(nx[0],nx[1])),sc=scOf(c0),up=S.walk==="walk"&&b%8===7,L=[];let m=to;while(L.length<4){m+=up?-1:1;if(sc.has(mod(m)))L.push(m)}L.reverse();
      const R=n===24?[12,16,18,20]:S.bass[0]==="808"?[8,14]:S.walk==="tumb"?[8,10,11,14]:[8,10,12,14];R.forEach((p,i)=>add0(S.bass[0]==="808"?root(p):L[i],p,(R[i+1]??n)-p,.92))}}}
   // chords
   const K7=X[7]&&(S.keys&&!soft(S.keys[0])),vo=p=>[0,2,4,K7?6:7].map(x=>{let m=tone(x,0,p);while(m<klo)m+=12;while(m>=klo+12)m-=12;return m}).filter((m,i,L)=>L.indexOf(m)===i);
   if(S.keys){if(k==="B")C.forEach((c,i)=>vo(i*n/C.length).forEach((m,j)=>add("back",S.keys[0],m,bar,i*n/C.length+j*.12,/brass|stab/.test(S.keys[0])?3:n/C.length,.68*KL,-.25)));
    else if(like==="H"||k==="P"||k==="S"||I==="t"||I==="s"||I==="b"&&late||(nod||n===24)&&k!=="I"||k==="V"&&(late||!S.riff)&&!drop){const P=S.keys[1].filter(([p])=>!(drop&&p>=half));if(cut2&&!P.some(([p])=>p>=half&&p<half+4)&&!drop)P.push([half,2]);for(const[p,l]of P)vo(p).forEach((m,i)=>add("back",S.keys[0],m,bar,p+i*(n===24?.12:.04),cut2&&p<half?Math.min(l,half-p):l,.75*KL*(p?.8:1)*(k==="P"?.9+.1*b:k==="V"?.75:1),-.25))}}
   // the riff is the voice of the style: it opens the song, carries the verse and comes back under the last choruses
   if(S.riff&&(I==="r"||I==="b"&&late||I==="c"&&n!==24||k==="S"||k==="P"||k==="V"&&(!sing||!S.keys||b%4===3)||k==="H"&&(hk>1||!full||!S.keys)&&n!==24))for(const[p,x]of S.riff[1]){if(drop&&p>=half)continue;let m=tone(x-7,12,p);while(m<57)m+=12;while(m>76)m-=12;add("back",S.riff[0],m,bar,p,soft(S.riff[0])?2:3,.5*(soft(S.riff[0])?.8:1)*(k==="H"?.6:k==="V"?1.3:k==="S"?1.1:k==="P"?1.1+.1*b:I==="r"?2:I==="c"?.7:1.4)*(p%4?.85:1),.3)}
   if(S.pad&&("HBPS".includes(k)||I==="c"||I==="t")&&!(k==="P"&&!late&&N>2))C.forEach((c,i)=>[0,2,4].forEach(x=>{let m=tone(x,0,i*n/C.length);while(m<60)m+=12;while(m>=72)m-=12;add("pad",S.pad,m,bar,i*n/C.length,(drop?half:n)/C.length-.5,.5*(k==="B"?1.3:1))}));
   // the tune
   const say=(L,v,two,inst=S.lead,up=0)=>L.forEach(([p,m,l],i)=>{if(drop&&p>=half+2)return;m+=up;add("lead",inst,m,bar,p,Math.min(l,inst==="marimba"?4:l),v*(p%4?.9:1),.05,{lg:i?L[i-1][1]+up:0,tn:1});
    if(two&&S.dbl){const c=at(k,b,p),Y=span(m-12,m,x=>scOf(c).has(mod(x)));if(S.dbl[0]==="third")add("lead",inst,Y.at(-3)??m,bar,p,l,v*.7,-.25);else add("lead",S.dbl[0],m+S.dbl[1],bar,p,l,v*(soft(S.dbl[0])||S.dbl[0]==="whistle"?.4:.55),-.15);
     if(big&&S.dbl[0]!=="third"&&heavy(p,l))add("lead",inst,Y.at(-3)??m,bar,p,l,v*.38,.3)}});
   if(k==="H")say(hook.bars[tb(b)],1,hk>1||late||!full);
   if(k==="V"){const L=verse.bars[tb(b)];if(sing)say(L,.62);else if(b%2&&!drop)say(L.filter(x=>x[0]>=6),.5)}
   if(k==="P")say(pre.bars[N===2?b+2:b%4],.72+.09*b);
   if(k==="S")say(hook.bars[tb(b)].filter((x,i)=>i%4!==1),.85,0,S.ans&&!soft(S.ans)?S.ans:S.riff?S.riff[0]:S.lead,b%4>1&&S.mid<66?12:0);
   if(k==="B"){const L=hook.bars[b%8];C.forEach((c,i)=>{const p=i*n/C.length;if(drop&&i)return;const m=near(L[0][1]-2+b,span(S.mid-9,S.mid+9,x=>inCh(x,c)));add("lead",S.ans||S.lead,m,bar,p,Math.min(12,n/C.length-1),.75,.05,{tn:1})})}
   if(I==="r"&&b>=2&&!drop)say(hook.bars[b%8],.5);
   if(I==="c"||I==="t")say(hook.bars[b%8],I==="c"?.95:.8,I==="c");
   // where the singer breathes, another instrument answers
   const L=k==="H"?hook.bars[tb(b)]:k==="V"&&sing?verse.bars[tb(b)]:null;
   if(L&&S.ans&&!drop){const e=L.at(-1),g=Math.ceil(e[0]+e[2]);if(n-g>=3){const P=n===24?Array.from({length:Math.min(6,Math.floor((n-g)/2))},(_,i)=>g+i*2):turn[1].map(x=>n-1-turn[1][2]+x).filter(p=>p>=g);
    P.forEach((p,i)=>{const c=at(k,b,p);let m;if(n===24){const sc=span(62,86,x=>scOf(c).has(mod(x))),e0=sc.indexOf(near(turn[0][0]>2?79:69,span(62,86,x=>inCh(x,c)))),j=e0+(P.length-1-i)*(turn[0][0]>2?-1:1);m=sc[Math.max(0,Math.min(sc.length-1,j))]}else{m=tone(turn[0][i%3],12,p);while(m<62)m+=12;while(m>81)m-=12}
     add("back",S.ans,m,bar,p,2.5,(soft(S.ans)?.55:.7)*(k==="H"?1.4:1.1),.4)})}}
  }});
 if(liftAt<1e8)for(const e of ev)if(e.t>=liftAt&&e.g!=="drums"&&e.g!=="fx"){e.m+=2;if(e.lg)e.lg+=2}
 // the arranger: what rubs a semitone against a held note of the tune is left out
 const LD=ev.filter(e=>e.tn&&e.d>1.7*st);
 for(let i=ev.length;i--;){const b=ev[i],w=b.g==="back"?.8:b.g==="pad"?2.5:b.g==="lead"&&!b.tn?.8:b.g==="bass"&&b.d<=5*st&&Math.round(b.t/st)%half?.8:0;if(!w)continue;if(LD.some(e=>e!==b&&[1,11].includes(mod(b.m-e.m))&&Math.min(b.t+b.d,e.t+e.d)-Math.max(b.t,e.t)>w*st))ev.splice(i,1)}
 ev.sort((a,b)=>a.t-b.t);const end=full?T(bar,0)+1:bars2?bars2*n*st:len,out={ev:full?ev:ev.filter(e=>e.t<end-.1),secs,len:end,hook:hook.bars,stat:hook.stat,F,LP,at};
 if(DONE.size>30)DONE.clear();DONE.set(id,out);return out}
// the instruments of a song, as the player shows them
const need=S=>[S.d&&"drum",S.bass[0],S.keys&&S.keys[0],S.riff&&S.riff[0],S.lead,S.dbl&&S.dbl[0]!=="third"&&S.dbl[0],S.ans,S.pad,S.X.hy&&"choir_aahs"].filter((n,i,L)=>n&&L.indexOf(n)===i);
const parts=S=>need(S).map(k=>k==="drum"?"Drums":NICE[k]);
const BUF={},LD={};
const get=n=>LD[n]||(data()[n]?LD[n]=Promise.all(Object.entries(data()[n]).map(([k,v])=>{const s=atob(v),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new OfflineAudioContext(2,2,44100).decodeAudioData(a.buffer).then(b=>{const d=b.getChannelData(0),sr=b.sampleRate;let pk=0,j=0;for(let i=0;i<sr*.3&&i<d.length;i+=4)pk=Math.max(pk,Math.abs(d[i]));while(j<d.length-1&&Math.abs(d[j])<pk*.25)j++;
 let e=0,x0=0,y=0,c=0;for(let i=j;i<Math.min(d.length,j+sr*.45);i++){y=.95*(y+d[i]-x0);x0=d[i];e+=(y*.8+d[i]*.35)**2;c++}(BUF[n]=BUF[n]||{})[k]={b,off:Math.max(0,j/sr-.012),e:Math.sqrt(e/Math.max(1,c))}})})).then(()=>{const L=Object.values(BUF[n]),m=L.reduce((a,x)=>a+x.e,0)/L.length;if(n!=="drum")L.forEach(x=>{x.g=.1*(SY[n]||1)/(m*.25+x.e*.75)});else L.forEach(x=>{x.g=1})}):Promise.resolve());
const load=x=>Promise.all(need(makeSong(x.genre,x.sub,x.level,x.seed)).map(get));
// loudness: every instrument is brought to one level when it is read; the parts of the mix (dB) and what each voice made by the machine needs
const MIX={kick:3,drums:6.5,bass:-5.5,back:-5.5,pad:-11.5,lead:0,fx:0};
const SY={pluck:1.9,stab:1.45,whistle:.5,808:.78,log:.9,acoustic_bass:1.2,choir_aahs:1.5,string_ensemble_1:1.25,marimba:.75,electric_piano_1:.85,brass_section:1.15,acoustic_grand_piano:1.1};
const db=x=>10**(x/20);
function wire(ac,S,all,out){const sr=ac.sampleRate,rnd=rng(S.seed+9),ch={},bus={},nb=ac.createBuffer(1,sr*2,sr);{const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=rnd()*2-1}
 const rv=ac.createConvolver(),ir=ac.createBuffer(2,Math.floor(sr*1.6),sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(rnd()*2-1)*Math.pow(1-i/d.length,3.5)}rv.buffer=ir;rv.connect(out);
 const G1=v=>{const g=ac.createGain();g.gain.value=v;return g},duck=[];
 for(const g in MIX){const a=G1(db(MIX[g]+(S.X.dp&&g==="kick"?2.5:S.X.ro&&g==="bass"?2:S.X.co&&g==="drums"?1:0))),d=G1(1);a.connect(d);d.connect(out);bus[g]=a;const w={drums:.07,back:.14,pad:.25,lead:.16,fx:.1}[g];if(w){const s=G1(w);d.connect(s);s.connect(rv)}if(["bass","back","pad"].includes(g))duck.push([d.gain,S.X.dp?(g==="bass"?.3:.35):g==="bass"?.45:g==="pad"?.5:.7])}
 {const dl=ac.createDelay(2),fb=G1(.3),w=G1(.2),lp=ac.createBiquadFilter();dl.delayTime.value=Math.min(1.9,60/S.bpm*.75);lp.type="lowpass";lp.frequency.value=2600;bus.lead.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(w);w.connect(out)}
 const mutes={},to=(g,i,p)=>{const k=g+"|"+i+"|"+p;if(ch[k])return ch[k];const s=inK(i==="log"?"808":i),n=G1(mutes[s]?0:1),a=ac.createStereoPanner();a.pan.value=p;n.connect(a);a.connect(bus[i==="kick"?"kick":g]);n.key=s;return ch[k]=n};
 const beat=S.X.dp?.22:.15;
 const one=(e,t)=>{const o=ac.createGain(),f=440*2**((e.m-69)/12),dst=to(e.g,e.i,e.p);o.connect(dst);const D=S.d||{};
  const osc=(type,fr,v,x)=>{const s=ac.createOscillator(),h=G1(v);s.type=type;s.frequency.setValueAtTime(fr,t);s.connect(h);h.connect(x||o);return s};
  const env=(a,d,v)=>{o.gain.setValueAtTime(.0001,t);o.gain.linearRampToValueAtTime(v,t+a);o.gain.exponentialRampToValueAtTime(.0008,t+a+d)};
  const noise=(type,fr,Q)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=nb;s.loop=true;b.type=type;b.frequency.value=fr;b.Q.value=Q;s.connect(b);b.connect(o);return[s,b]};
  const v=e.v*(BUF[e.i]?1:SY[e.i]||1);
  switch(e.i){
  case"808":{const s=osc("sine",f*1.9,1),h=osc("triangle",f*1.9,.22);for(const x of[s,h]){x.frequency.exponentialRampToValueAtTime(f,t+.05);x.start(t);x.stop(t+e.d+.12)}o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(v,t+.006);o.gain.setValueAtTime(v,t+e.d*.75);o.gain.linearRampToValueAtTime(0,t+e.d+.08);return}
  case"log":{env(.004,.32,v);const s=osc("sine",f*2.6,1),h=osc("triangle",f*2,.35);s.frequency.exponentialRampToValueAtTime(f*2,t+.04);for(const x of[s,h]){x.start(t);x.stop(t+.36)}return}
  case"whistle":{const g0=e.lg?440*2**((e.lg-69)/12):f,lp=ac.createBiquadFilter(),vb=ac.createOscillator(),vg=ac.createGain();lp.type="lowpass";lp.frequency.value=2800;lp.connect(o);vb.frequency.value=5.4;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*.009,t+.3);vb.connect(vg);vb.start(t);vb.stop(t+e.d+.2);
   for(const[ty,k,q]of[["sawtooth",1,.3],["sine",2,.3]]){const s=osc(ty,g0*k,q,lp);s.frequency.exponentialRampToValueAtTime(f*k,t+.07);vg.connect(s.frequency);s.start(t);s.stop(t+e.d+.2)}
   o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(v,t+.02);o.gain.setValueAtTime(v,t+e.d);o.gain.linearRampToValueAtTime(0,t+e.d+.09);return}
  case"pluck":{const lp=ac.createBiquadFilter(),L=Math.min(.9,.28+e.d*.7);lp.type="lowpass";lp.Q.value=2;lp.frequency.setValueAtTime(Math.min(9000,f*11),t);lp.frequency.exponentialRampToValueAtTime(Math.max(500,f*1.8),t+.22);lp.connect(o);env(.003,L,v*.5);
   for(const[ty,k,q]of[["sawtooth",.996,.3],["sawtooth",1.004,.3],["square",1,.18],["sine",.5,.25]]){const s=osc(ty,f*k,q,lp);s.start(t);s.stop(t+L+.05)}return}
  case"fm":{const L=.5+Math.min(1.1,e.d*1.2),c=ac.createOscillator();env(.003,L,v*.5);c.frequency.value=f;c.connect(o);for(const[k,x,q]of[[1,1.6,.5],[3,1.1,.12]]){const m=ac.createOscillator(),g1=ac.createGain();m.frequency.value=f*k;g1.gain.setValueAtTime(f*x,t);g1.gain.exponentialRampToValueAtTime(f*.02,t+q);m.connect(g1);g1.connect(c.frequency);m.start(t);m.stop(t+L+.05)}c.start(t);c.stop(t+L+.05);return}
  case"stab":{const lp=ac.createBiquadFilter(),L=.12+e.d;lp.type="lowpass";lp.frequency.setValueAtTime(5200,t);lp.frequency.exponentialRampToValueAtTime(1400,t+L);lp.connect(o);o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(v*.4,t+.006);o.gain.setValueAtTime(v*.4,t+e.d*.7);o.gain.exponentialRampToValueAtTime(.001,t+L);
   for(const k of[.992,1,1.008]){const s=osc("sawtooth",f*k,.33,lp);s.start(t);s.stop(t+L+.02)}return}
  case"bell":{env(.001,.09,v);for(const k of[562,845]){const s=osc("square",k,.5);s.start(t);s.stop(t+.12)}return}
  case"clave":{env(.001,.06,v);const s=osc("sine",2480,1);s.start(t);s.stop(t+.08);return}
  case"rim":{env(.001,.045,v);const s=osc("triangle",1750,.7),h=osc("square",480,.25);for(const x of[s,h]){x.start(t);x.stop(t+.07)}return}
  case"conga":{const b=e.m?330:215;env(.002,.2,v);const s=osc("sine",b*1.25,1);s.frequency.exponentialRampToValueAtTime(b,t+.03);s.start(t);s.stop(t+.25);return}
  case"timb":{const b=e.m?620:470;env(.001,.16,v);const s=osc("triangle",b*1.1,.8),h=osc("sine",b*1.6,.3);s.frequency.exponentialRampToValueAtTime(b,t+.03);for(const x of[s,h]){x.start(t);x.stop(t+.2)}return}
  case"shaker":{env(.012,.05,v);const[s]=noise("highpass",6500,.7);s.start(t,(t*7)%1);s.stop(t+.09);return}
  case"brush":{env(.02,.11,v);const[s]=noise("bandpass",5200,.6);s.start(t,(t*5)%1);s.stop(t+.16);return}
  case"guiro":{const L=e.m?.13:.045;env(.01,L,v);const[s]=noise("bandpass",4300,2.5);s.start(t,(t*3)%1);s.stop(t+L+.03);return}
  case"crackle":{o.gain.value=e.v*.012;const[s]=noise("bandpass",1800,.4);s.start(t,0);s.stop(t+e.d);return}
  case"riser":{o.gain.setValueAtTime(.0005,t);o.gain.exponentialRampToValueAtTime(e.v*.2,t+e.d);o.gain.linearRampToValueAtTime(0,t+e.d+.04);const[s,b]=noise("bandpass",500,1.2);b.frequency.setValueAtTime(500,t);b.frequency.exponentialRampToValueAtTime(7000,t+e.d);s.start(t);s.stop(t+e.d+.06);return}}
  const src=ac.createBufferSource();src.connect(o);
  if(e.g==="drums"){const w=BUF.drum[e.i];if(!w)return;src.buffer=w.b;src.playbackRate.value=e.i==="kick"?D.kt||1:/snare/.test(e.i)?D.st||1:1;o.gain.value=e.v;src.start(t);if(e.i==="kick"){const h=ac.createGain(),s=ac.createOscillator();s.frequency.setValueAtTime(120,t);s.frequency.exponentialRampToValueAtTime(48*(D.kt||1),t+.07);h.gain.setValueAtTime(e.v*.5,t);h.gain.exponentialRampToValueAtTime(.001,t+.2);s.connect(h);h.connect(dst);s.start(t);s.stop(t+.21)}return}
  const set=BUF[e.i];if(!set)return;let k;for(const x in set)if(k===undefined||Math.abs(x-e.m)<Math.abs(k-e.m))k=+x;const w=set[k],e2=t+Math.min(e.d,2.8),a=v*w.g;src.buffer=w.b;src.playbackRate.value=2**((e.m-k)/12);
  o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(a,t+(e.g==="pad"?.03:.006));o.gain.setValueAtTime(a,e2);o.gain.exponentialRampToValueAtTime(.0005,e2+(e.g==="bass"?.05:.14));src.start(t,e.g==="pad"?Math.max(0,w.off-.03):w.off);src.stop(e2+.16)};
 let at=0;
 return{push(t0,until){for(;at<all.length&&all[at].t<until;at++){const e=all[at],t=t0+e.t;if(t<ac.currentTime-.02&&ac.currentTime)continue;if(e.i==="kick"&&e.v>.6)for(const[g,a]of duck){g.setValueAtTime(1,Math.max(0,t-.004));g.linearRampToValueAtTime(a,t+.008);g.linearRampToValueAtTime(1,t+beat)}one(e,t)}return at<all.length},
  mute(n,x){mutes[n]=x;for(const k in ch)if(ch[k].key===n)ch[k].gain.value=x?0:1}}}
// one glue compressor, a little air, a ceiling
function master(ac,to){const i=ac.createGain(),hp=ac.createBiquadFilter(),air=ac.createBiquadFilter(),c=ac.createDynamicsCompressor(),mk=ac.createGain(),l=ac.createDynamicsCompressor();hp.type="highpass";hp.frequency.value=30;air.type="highshelf";air.frequency.value=3500;air.gain.value=3;c.threshold.value=-16;c.ratio.value=2.2;c.attack.value=.02;c.release.value=.18;c.knee.value=8;mk.gain.value=1;l.threshold.value=-4;l.ratio.value=20;l.attack.value=.002;l.release.value=.09;l.knee.value=0;i.connect(hp);hp.connect(air);air.connect(c);c.connect(mk);mk.connect(l);const q=ac.createGain();q.gain.value=.66;l.connect(q);q.connect(to);return i}
let ac,run=0,tick=0;
function stop(){run++;clearInterval(tick);if(ac){try{ac.close()}catch(e){}ac=null}}
function start(song,o){stop();const id=run,S=makeSong(song.genre,song.sub,song.level,song.seed),me=ac=new(window.AudioContext||window.webkitAudioContext)();me.resume();
 return load(song).then(()=>{if(id!==run)return null;const C=compose(S,o.len||60,o.bars),vol=me.createGain(),an=me.createAnalyser(),inp=master(me,vol);an.fftSize=64;vol.connect(an);an.connect(me.destination);vol.gain.value=o.vol;
  const W=wire(me,S,C.ev,inp),t0=me.currentTime+.12;(o.off||[]).forEach(n=>W.mute(n,1));W.push(t0,2.5);tick=setInterval(()=>{if(id===run&&W.push(t0,me.currentTime-t0+2.5))return;if(id===run)clearInterval(tick)},300);
  if(!C.secs.length){vol.gain.setValueAtTime(o.vol,t0+C.len-.7);vol.gain.linearRampToValueAtTime(0,t0+C.len)}
  const ev=C.ev.filter(e=>e.g!=="fx").map(e=>[e.t,inK(e.i==="log"?"808":e.i),e.i==="kick"?1:0]);ev.sections=C.secs;
  return{S,ev,an,len:C.len,mute:W.mute,now:()=>me.currentTime-t0,live:()=>id===run,stop:()=>{if(id===run)stop()}}})}
// a song as sound data, faster than real time (for the checks; only = one part of the mix)
async function render(song,len,only){const S=makeSong(song.genre,song.sub,song.level,song.seed);await load(song);const C=compose(S,len),o=new OfflineAudioContext(2,Math.ceil((C.len+1)*44100),44100),K=C.ev.filter(e=>!only||(e.i==="kick"?"kick":e.g)===only),W=wire(o,S,K,only?o.destination:master(o,o.destination));W.push(0,3);for(let t=1;t<C.len;t++)o.suspend(t).then(()=>{W.push(0,t+3);o.resume()});return{S,C,b:await o.startRendering()}}
// two bars of the chorus: the short beat behind a song's name; answers how long it lasts
const beat=(song,vol)=>{const S=makeSong(song.genre,song.sub,song.level,song.seed);start(song,{bars:S.bpm>125&&S.n===16?4:2,vol}).catch(e=>console.error("music "+e.message));return(S.bpm>125&&S.n===16?4:2)*S.n*15/S.bpm};
return{start,stop,load,need,beat,makeSong,parts,compose,render,names:NICE,styles:G,genreKeys:KEYS,MIX,SY}})();
