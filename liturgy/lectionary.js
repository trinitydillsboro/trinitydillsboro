/* The Readings: the three-year cycle, worked out for any date. The Bible references are in readings.js. */
{
const $ = id => document.getElementById(id);
const DAY = 864e5, utc = (y, m, d) => Date.UTC(y, m - 1, d) / DAY;   // days are whole numbers
const MONTHS = 'January February March April May June July August September October November December'.split(' ');
const WEEK = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');
const wd = n => (n + 4) % 7, dt = n => new Date(n * DAY);
const short = n => `${MONTHS[dt(n).getUTCMonth()]} ${dt(n).getUTCDate()}`, long = n => `${short(n)}, ${dt(n).getUTCFullYear()}`;
const NTH = 'First Second Third Fourth Fifth Sixth Seventh Eighth Ninth Tenth Eleventh Twelfth Thirteenth Fourteenth Fifteenth Sixteenth Seventeenth Eighteenth Nineteenth Twentieth'.split(' ');
const nth = n => n > 20 ? 'Twenty-' + NTH[n - 21].toLowerCase() : NTH[n - 1];

/* A link to the passage at esv.org. Verses in parentheses are taken in, and pieces that touch are joined. */
window.esv = ref => ref.split(' or ').map(r => {
  const m = r.match(/^((?:\d )?[A-Z][a-z]+) ?(.*)$/), one = /^(Jude|Philemon)$/.test(m[1]), out = []; let ch = one ? 1 : 0;
  m[2].replace(/:\(/g, ':').replace(/[()]/g, ',').replace(/[a-c]\b/g, '').split(/[;,\s]+/).filter(Boolean).forEach(s => {
    if (!one && !ch && !s.includes(':')) return out.push([s]);   // a whole chapter or psalm
    let [a, b] = s.split('–'); const cut = x => x.includes(':') ? x.split(':').map(Number) : [ch, +x];
    const [c1, v1] = cut(a); ch = c1; const [c2, v2] = b ? cut(b) : [c1, v1]; ch = c2;
    const p = out[out.length - 1];
    if (p && p[2] === c1 && (p[3] + 1 === v1 || p[3] === v1)) { p[2] = c2; p[3] = v2; } else out.push([c1, v1, c2, v2]);
  });
  const path = (out.length ? out : [['1']]).map(p => `${m[1].replace(/ /g, '+')}+${p.length === 1 ? p[0].replace('–', '-') : one ? `${p[1]}-${p[3]}` : `${p[0]}:${p[1]}${p[0] !== p[2] ? `-${p[2]}:${p[3]}` : p[3] !== p[1] ? `-${p[3]}` : ''}`}`).join(';');
  return `<a href="https://www.esv.org/${path}/" target="_blank" rel="noopener">${r}</a>`;
}).join(' <i>or</i> ');

/* ---- The calendar ---- */
const easterOf = y => {   // the sums are the ones on the front page of the church website
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return utc(y, Math.floor(n / 31), n % 31 + 1);
};
const adventOf = y => { const x = utc(y, 12, 25); return x - (wd(x) || 7) - 21; };   // the fourth Sunday before Christmas
const seriesOf = y => 'ABC'[y % 3];   // the church year that begins in Advent of year y
function churchYear(y) {
  const s = seriesOf(y), out = [], adv = adventOf(y), end = adventOf(y + 1), e = easterOf(y + 1);
  const add = (n, key, name, season, o = 0, also = false) => out.push({ n, key, name, season, o, also, series: s, r: READINGS[s][key] });   // `also`: a second service on a date that has its own day; `o` puts the services of one date in order
  for (let i = 0; i < 4; i++) add(adv + 7 * i, 'a' + (i + 1), `${NTH[i]} Sunday in Advent`, 'advent');
  add(utc(y, 12, 24), 'eve', 'Christmas Eve', 'christmas'); add(utc(y, 12, 24), 'mid', 'Christmas Midnight', 'christmas', 1, true);
  add(utc(y, 12, 25), 'dawn', 'Christmas Dawn', 'christmas', -1, true); add(utc(y, 12, 25), 'day', 'Christmas Day', 'christmas');
  for (let n = utc(y, 12, 26); n <= utc(y + 1, 1, 5); n++) {
    if (wd(n) === 0 && n < utc(y + 1, 1, 1)) add(n, 'c1', 'First Sunday after Christmas', 'christmas');
    if (n === utc(y, 12, 31)) add(n, 'nye', 'New Year’s Eve', 'christmas');
    if (n === utc(y + 1, 1, 1)) add(n, 'cir', 'The Circumcision and Name of Jesus', 'christmas');   // New Year’s Day, whatever day of the week it is
    if (wd(n) === 0 && n > utc(y + 1, 1, 1)) add(n, 'c2', 'Second Sunday after Christmas', 'christmas');
  }
  add(utc(y + 1, 1, 6), 'e', 'The Epiphany of Our Lord', 'epiphany');
  let n = utc(y + 1, 1, 7); while (wd(n)) n++;
  for (let i = 1; n < e - 49; n += 7, i++) add(n, 'e' + i, i === 1 ? 'The Baptism of Our Lord' : `${NTH[i - 1]} Sunday after the Epiphany`, 'epiphany');
  add(e - 49, 'tr', 'The Transfiguration of Our Lord', 'epiphany'); add(e - 46, 'ash', 'Ash Wednesday', 'lent');
  for (let i = 1; i < 6; i++) add(e - 49 + 7 * i, 'l' + i, `${NTH[i - 1]} Sunday in Lent`, 'lent');
  add(e - 7, 'palm', 'Palm Sunday, the Sunday of the Passion', 'lent'); ['mon', 'tue', 'wed'].forEach((k, i) => add(e - 6 + i, k, `${WEEK[i + 1]} in Holy Week`, 'lent'));
  add(e - 3, 'thu', 'Holy Thursday', 'lent'); add(e - 2, 'fri', 'Good Friday', 'lent'); add(e - 1, 'sat', 'Holy Saturday', 'lent'); add(e - 1, 'vig', 'The Vigil of Easter', 'easter', 1, true);
  add(e, 'rise', 'Easter Sunrise', 'easter', -1, true); add(e, 's1', 'Easter Day', 'easter');
  add(e + 1, 'em', 'Easter Monday', 'easter'); add(e + 2, 'et', 'Easter Tuesday', 'easter'); add(e + 3, 'ew', 'Easter Wednesday', 'easter');
  for (let i = 2; i < 8; i++) { if (i === 7) add(e + 39, 'asc', 'The Ascension of Our Lord', 'easter'); add(e + 7 * i - 7, 's' + i, `${NTH[i - 1]} Sunday of Easter`, 'easter'); }
  add(e + 48, 'peve', 'Pentecost Eve', 'easter'); add(e + 49, 'pen', 'The Day of Pentecost', 'pentecost'); add(e + 50, 'pmon', 'Pentecost Monday', 'pentecost'); add(e + 51, 'ptue', 'Pentecost Tuesday', 'pentecost');
  add(e + 56, 'tri', 'The Holy Trinity', 'pentecost');
  const thx = utc(y + 1, 11, 22) + (4 - wd(utc(y + 1, 11, 22)) + 7) % 7;
  for (let i = 2, n = e + 63; n < end; n += 7, i++) {   // these go by the date: Proper 29 is always the Sunday from November 20 to 26
    const p = 29 - Math.floor((utc(y + 1, 11, 26) - n) / 7);
    add(n, 'p' + p, p === 29 ? 'Last Sunday of the Church Year' : `${nth(i)} Sunday after Pentecost`, 'pentecost');
  }
  add(thx, 'thx', 'Thanksgiving Day', 'pentecost');
  [[utc(y + 1, 10, 31), 'ref', 'Reformation Day'], [utc(y + 1, 11, 1), 'all', 'All Saints’ Day']].forEach(([n, k, name]) => add(n, k, name, 'pentecost', 1, !wd(n)));   // on a Sunday they stand beside the Sunday’s own readings
  return out.sort((a, b) => a.n - b.n || a.o - b.o);
}
const now = new Date(), today = utc(now.getFullYear(), now.getMonth() + 1, now.getDate());
const Y = today >= adventOf(now.getFullYear()) ? now.getFullYear() : now.getFullYear() - 1, Y0 = Y - Y % 3;   // this church year, and the first of its three
const days = [Y0, Y0 + 1, Y0 + 2, Y0 + 3].flatMap(churchYear), shown = days.filter(d => d.n < adventOf(Y0 + 3));
const coming = days.findIndex(d => d.n >= today && !d.also);
const yearOf = d => [Y0, Y0 + 1, Y0 + 2, Y0 + 3].findLast(y => d.n >= adventOf(y));

/* Today's place in the church year, in words: a day of the list by its name, a day of Christmas by its number, and any other day by the Sunday or feast it follows. */
function todayIs() {
  const d = days.find(x => x.n === today && !x.also), w = WEEK[wd(today)], y = now.getFullYear(), e = easterOf(y);
  const the = s => /^(The |Christmas|Ash|Palm|Holy|Good|Easter|Pentecost|Reformation|All|Thanksgiving|New|Monday|Tuesday|Wednesday)/.test(s) ? s.replace(/^The /, 'the ') : 'the ' + s;
  const xmas = today >= utc(y, 12, 25) ? today - utc(y, 12, 25) + 1 : today <= utc(y, 1, 5) ? today - utc(y - 1, 12, 25) + 1 : 0;
  if (xmas === 1) return 'Christmas Day, the first day of Christmas';
  if (xmas) return `${d ? the(d.name) + ', ' : ''}the ${NTH[xmas - 1].toLowerCase()} day of Christmas`;
  if (d) return the(d.name);
  if (today === e - 1) return 'Holy Saturday';
  if (today > e - 7 && today < e - 3) return `${w} in Holy Week`;
  const before = days.findLast(x => x.n < today && !/^(eve|mid|dawn|day|nye|cir|mon|tue|wed|thu|fri|sat|vig|rise|em|et|ew|peve|pmon|ptue|ref|all|thx)$/.test(x.key));
  return `${w} after ${the(before.name)}`;
}
const sunday = days.find(d => d.n >= today && !wd(d.n) && !d.also);   // this Sunday, or today if it is one

/* ---- What to say about a day ---- */
const GOSPEL = { A: 'Matthew', B: 'Mark', C: 'Luke' };
const book = r => r.match(/^((?:\d )?[A-Z][a-z]+)/)[1];
const YEARLY = Object.keys(READINGS.A).filter(k => !/^p\d/.test(k) && READINGS.A[k][3] === READINGS.B[k][3] && READINGS.B[k][3] === READINGS.C[k][3]);
const SPECIAL = {
  Ba3: 'Mark is the Gospel for this year, but he tells of John the Baptist’s preaching in only a few verses. Today we hear more about him from the Gospel of John.',
  Ba4: 'Mark begins with John the Baptist and does not tell about Jesus’ birth. So we hear from Luke how the angel came to Mary.',
  Bc1: 'Mark does not tell about Jesus’ childhood. So we hear from Luke how Simeon and Anna met Him in the temple.',
  As3: 'Matthew is the Gospel for this year, but it is Luke who tells how the risen Jesus walked with two disciples to Emmaus.',
  Bs3: 'Mark is the Gospel for this year. Today Luke tells us how the risen Jesus came and stood among His disciples.',
  Bp13: 'Mark is the shortest Gospel, so there is room this year for John 6. For three Sundays Jesus teaches us that He is the Bread of Life.'
};
SPECIAL.Bp14 = SPECIAL.Bp15 = SPECIAL.Bp13;
/* What to listen for: how the first reading and the Gospel meet. Written for Series B, 2026 to 2027. A day whose readings are the same every year uses it in every year. */
const LISTEN = {
  a1: 'Isaiah prays that God would tear open the heavens and come down. In the Gospel He comes, riding into Jerusalem on a colt. If Mark 13 is read instead, Jesus promises to come again on the clouds.',
  a2: 'Isaiah hears a voice crying in the wilderness. Mark tells us that the voice is John the Baptist.',
  a3: 'Isaiah speaks of the One whom the LORD has anointed to bring good news. John the Baptist says that he himself is not the Christ, and he points to the One who comes after him.',
  a4: 'God promises David a throne that will last forever. The angel tells Mary that her Son will have the throne of David.',
  eve: 'Isaiah says that the virgin will bear a Son and call Him Immanuel. Matthew tells us that this came true when Mary gave birth to Jesus.',
  day: 'Isaiah rejoices over the messenger who brings good news of salvation. John tells us who has come to save us: the Word, who is God, became flesh.',
  c1: 'Isaiah rejoices because God has clothed him with the garments of salvation. Simeon holds the child Jesus and says that his eyes have seen God’s salvation.',
  nye: 'Through Isaiah God tells His people that they will be saved by returning to Him and resting in Him. Jesus tells us to be ready, like servants who wait for their master to come home.',
  cir: 'The priests of Israel put God’s name on the people when they bless them. On the eighth day the Child is given the name Jesus.',
  c2: 'Young Solomon asks God for an understanding heart. The boy Jesus sits among the teachers in the temple, and everyone is amazed at His understanding.',
  e: 'Isaiah says that nations and kings will come to the light, and that gold and frankincense will be brought. The wise men come to Jesus with these gifts.',
  e1: 'In the beginning the Spirit of God was over the waters, and God spoke. At the Jordan Jesus comes up out of the water, the Spirit comes down on Him, and the Father speaks.',
  e2: 'The LORD calls the boy Samuel by name. Jesus calls Philip, and He knows Nathanael before they meet.',
  e3: 'Jonah preaches in Nineveh, and the people believe God and turn from their evil ways. Jesus comes preaching, “Repent, and believe the gospel.”',
  e4: 'Moses says that God will raise up a prophet like him, and that the people must listen to Him. In the synagogue Jesus teaches with authority, and even an unclean spirit must obey Him.',
  e5: 'Isaiah says that the LORD gives strength to the weary. Jesus takes Simon’s mother-in-law by the hand and heals her, and He heals many others who are brought to the door.',
  e6: 'Naaman washes in the Jordan at the word of God’s prophet, and his leprosy is gone. Jesus touches a man with leprosy, and he is clean.',
  e7: 'God says that He blots out our sins for His own sake. Jesus forgives the sins of a man who cannot walk.',
  e8: 'God speaks of His people as a bride whom He will take to Himself forever. Jesus calls Himself the bridegroom.',
  tr: 'The first reading is about Elijah or about Moses. Both of them appear with Jesus on the mountain, and the Father tells us to listen to His Son.',
  ash: 'Through Joel God calls His people to return to Him with all their heart. Jesus warns us not to give, pray, or fast in order to be seen by others.',
  l1: 'Abraham does not hold back his only son, and God provides a ram in his place. At the Jordan the Father calls Jesus His beloved Son, and this Son goes out to face Satan for us.',
  l2: 'God promises Abraham that kings will come from him. Peter confesses that Jesus is the Christ, the promised King, and Jesus says that He must suffer, die, and rise again.',
  l3: 'God gives the Commandments and teaches His people to worship Him alone. Jesus drives the sellers out of His Father’s house, and He says that His own body is the temple.',
  l4: 'Moses lifts up a bronze serpent, and those who look at it live. Jesus says that He must be lifted up in the same way, so that all who believe in Him will have eternal life.',
  l5: 'God promises a new covenant, in which He will remember our sins no more. Jesus tells us what this will cost Him: He gives His life as a ransom for many.',
  palm: 'Zechariah tells Jerusalem that her King is coming, humble and riding on a donkey. The long Gospel then tells how this King suffers and dies for us.',
  thu: 'Moses puts the blood of the covenant on the people, and their leaders eat and drink in the presence of God. At the table Jesus gives His disciples the cup and says, “This is My blood.”',
  mon: 'In Isaiah the Servant of the LORD gives His back to those who strike Him, and He does not hide His face from shame and spitting. In the Passion according to Matthew they spit in Jesus’ face and strike Him, and Pilate has Him scourged.',
  tue: 'In Isaiah the Servant of the LORD is despised by men, and yet God makes Him a light to the nations. In the Passion according to Mark, Jesus is mocked and crucified, and a Roman centurion says, “Truly this man was the Son of God.”',
  wed: 'Isaiah sees One who comes in garments stained red. He says, “I have trodden the winepress alone,” and no one was with Him. In the Passion according to Luke, Jesus prays while His disciples sleep, and Peter says three times that he does not know Him.',
  sat: 'Daniel is thrown to the lions. A stone is laid on the mouth of the den and sealed, and in the morning he comes out alive. In the Gospel a great stone is rolled to the door of Jesus’ tomb, and it is sealed and guarded.',
  fri: 'Isaiah tells of the Servant of the LORD, who is wounded for our transgressions and is silent like a lamb. John tells how this came true when Jesus died on the cross.',
  s1: 'Isaiah says that God will swallow up death forever. The women come to the tomb and hear that Jesus has risen.',
  s2: 'The risen Jesus comes to His frightened disciples, gives them His peace, and sends them out. In Acts they tell of His resurrection with great power.',
  s3: 'Jesus says that repentance and forgiveness will be preached in His name, and that His disciples are witnesses. In Acts we hear Peter do this very thing.',
  s4: 'Jesus is the Good Shepherd, who lays down His life and takes it up again. In Acts Peter says that there is salvation in no one else.',
  s5: 'Jesus is the vine, and His people are the branches. In Acts Philip tells a man from Ethiopia about Jesus and baptizes him, and the vine has a new branch.',
  s6: 'Jesus says that He has chosen His disciples to go and bear fruit. In Acts Peter preaches Christ to people from other nations, and the Holy Spirit comes on them too.',
  asc: 'Luke wrote both the first reading and the Gospel, and both tell how Jesus was taken up into heaven. His Gospel ends there, and Acts begins there.',
  s7: 'Jesus asks the Father to keep His disciples, and He speaks of the one who was lost. In Acts Matthias is chosen to take the place of Judas.',
  pen: 'Ezekiel sees dry bones come to life when God’s breath enters them. Jesus promises to send the Holy Spirit, and in the second reading He comes.',
  tri: 'The angels whom Isaiah sees cry “Holy” three times. Jesus speaks to Nicodemus about the Spirit, who gives new birth, and about the Father, who gave His only Son.',
  p4: 'God commands His people to rest on the Sabbath day. Jesus says that the Sabbath was made for man, and that He is the Lord of the Sabbath.',
  p5: 'God says that the offspring of the woman will bruise the serpent’s head. Jesus says that He has come to tie up the strong man, Satan, and take back what he holds.',
  p6: 'God plants a small twig, and it grows into a great tree where the birds find shelter. Jesus says that the kingdom of God is like a mustard seed.',
  p7: 'God tells Job that He has set the limits of the sea. Jesus speaks to the wind and the waves, and they obey Him.',
  p8: 'Lamentations says that the LORD’s mercies are new every morning. Jesus shows this mercy to a sick woman, and to a father whose little girl has died.',
  p9: 'God sends Ezekiel to people who may refuse to hear him. Jesus is turned away in His own hometown, and then He sends out the Twelve to preach.',
  p10: 'Amos is told to go home because a priest does not like what he preaches about the king. John the Baptist is put to death because he told a king the truth.',
  p11: 'God promises to gather His scattered sheep and to give them a righteous King. Jesus sees a crowd like sheep without a shepherd, and He teaches them and feeds them.',
  p12: 'After the flood God promises that the waters will never again destroy the earth. Jesus walks on the sea to His frightened disciples, and the wind stops.',
  p13: 'God gives Israel bread from heaven in the wilderness. Jesus says that He is the true Bread from heaven.',
  p14: 'Elijah is ready to give up, and God feeds him for the journey. Jesus says that whoever eats of the living Bread will live forever.',
  p15: 'The first reading is either Wisdom’s invitation to come and eat, or Joshua’s call to serve the LORD. When many turn away from Jesus, Peter stays, because Jesus has the words of eternal life.',
  p16: 'Isaiah speaks of people who honor God with their lips while their hearts are far from Him. Jesus says that Isaiah’s words fit the Pharisees and scribes.',
  p17: 'Moses tells Israel not to add to God’s commandments or take away from them. Jesus teaches that it is not food that makes us unclean, but the sin that comes out of our own hearts.',
  p18: 'Isaiah says that when God comes, the ears of the deaf will be opened and the tongue of the mute will sing. Jesus opens a deaf man’s ears, and he speaks plainly.',
  p19: 'The Servant of the LORD trusts God while people strike Him. A father who is struggling to trust says to Jesus, “Lord, I believe; help my unbelief.”',
  p20: 'Jeremiah is like a lamb led to the slaughter, because people are planning to kill him. Jesus tells His disciples that He will be killed, and that on the third day He will rise.',
  p21: 'Joshua wants Moses to stop two men who are prophesying in the camp, and Moses says no. John has tried to stop a man who was driving out demons in Jesus’ name, and Jesus says no.',
  p22: 'God makes the woman and brings her to the man, and the two become one flesh. Jesus goes back to these words when He is asked about divorce.',
  p23: 'Amos warns those who trample on the poor, and he calls them to seek the LORD and live. A rich man asks Jesus about eternal life, and he goes away sad because he has so much.',
  p24: 'Ecclesiastes says that whoever loves money never has enough. Jesus says how hard it is for the rich to enter the kingdom of God, and that all things are possible with God.',
  p25: 'God promises to bring His people home, and the blind and the lame are among them. Jesus stops for blind Bartimaeus and gives him his sight.',
  p26: 'Moses tells Israel to love the LORD with all their heart. Jesus calls this the first commandment, and He puts love for our neighbor beside it.',
  p27: 'A poor widow feeds Elijah from the last of her flour and oil. Another poor widow puts in all that she has, and Jesus sees it.',
  p28: 'Daniel hears of a time of great trouble, when God’s people will be delivered and the dead will rise. Jesus warns of trouble too, and He says that whoever endures to the end will be saved.',
  p29: 'Isaiah says that the heavens will vanish like smoke, but God’s salvation is forever. Jesus says that heaven and earth will pass away, but His words will not. If Daniel and John are read instead, listen for Christ the King, whose kingdom is not of this world and will never pass away.',
  thx: 'Moses tells Israel to bless the LORD for the good land that He gives. Jesus heals ten lepers, and one comes back to thank Him.',
  mid: 'Isaiah says that the people who walked in darkness have seen a great light, because a Child is born to us. In the night the glory of the Lord shines around the shepherds, and an angel tells them that a Savior is born.',
  dawn: 'Isaiah tells Zion that her salvation is coming. The shepherds hurry to Bethlehem and find the Child lying in a manger, and they tell others what they were told about Him.',
  vig: 'God makes the world by His word. He saves Noah through the flood, and He saves Israel through the sea. Then the Gospel tells us that Jesus has risen, and we see where all of it was going.',
  Arise: 'Israel walks through the sea on dry ground, and when the morning comes the LORD saves them from the Egyptians. Early on the first day of the week, while it is still dark, Mary Magdalene comes to the tomb, and the risen Jesus calls her by name.',
  Brise: 'On the far shore of the Red Sea, Moses and Israel sing to the LORD, who has become their salvation. Early on the first day of the week, while it is still dark, Mary Magdalene comes to the tomb, and the risen Jesus calls her by name.',
  Crise: 'Job says that he knows his Redeemer lives, and that in his flesh he will see God. Mary Magdalene comes to the tomb while it is still dark. She sees the living Redeemer, and she tells the disciples that she has seen the Lord.',
  em: 'The first reading is the song of Moses at the Red Sea, or Daniel’s promise that many who sleep in the dust of the earth will awake. On the evening of Easter Day two disciples walk to Emmaus with a stranger, and they know Him when He breaks the bread.',
  et: 'Three men are thrown into a burning furnace, and they come out alive and unharmed. The risen Jesus stands among His disciples, shows them His hands and His feet, and eats a piece of fish in front of them.',
  ew: 'Peter tells the people that they killed the Prince of life, and that God raised Him from the dead. By the Sea of Galilee the risen Jesus fills His disciples’ net with fish and gives them breakfast.',
  peve: 'Israel comes to Mount Sinai, and God says that they will be His own treasure, a kingdom of priests and a holy nation. Jesus promises His disciples another Comforter, the Spirit of truth, who will stay with them forever.',
  pmon: 'Through Isaiah God says that He lives with the lowly, and He speaks peace to those who are far off and to those who are near. Jesus says that God so loved the world that He gave His only Son.',
  ptue: 'Isaiah looks for the day when the Spirit is poured out from on high and the wilderness becomes a fruitful field. Jesus says that He is the door of the sheep, and that He came so that they may have life, and have it more abundantly.',
  ref: 'John sees an angel flying in the middle of heaven with the everlasting gospel for every nation. Jesus says that those who continue in His word will know the truth, and the truth will make them free. If Matthew is read instead, Jesus speaks of John the Baptist, whose preaching many would not hear.',
  all: 'John sees a crowd that no one can count, from every nation, standing before the throne in white robes, and God wipes away every tear from their eyes. Jesus calls blessed those who are poor in spirit and those who mourn, and He says that the kingdom of heaven is theirs.'
};
LISTEN.p3 = LISTEN.e8;
const listen = d => { const b = READINGS.B[d.key], t = LISTEN[d.series + d.key] || (d.series === 'B' || b[0] === d.r[0] && b[3] === d.r[3]) && LISTEN[d.key]; return t ? t.replace(/LORD/g, '<span class="lord">Lord</span>') : ''; };
function epistleRun(d) {   // the Sundays on which we go through the same letter
  const pool = days.filter(x => yearOf(x) === yearOf(d) && x.key.match(/^[a-z]/)[0] === d.key[0] && /^[esp]\d+$/.test(x.key) && !/^(e1|s1)$/.test(x.key)), i = pool.indexOf(d);
  if (i < 0 || /^(Acts|Jude)$/.test(book(d.r[2]))) return null;
  let a = i, b = i; const same = x => x && book(x.r[2]) === book(d.r[2]);
  while (same(pool[a - 1])) a--; while (same(pool[b + 1])) b++;
  return b > a ? [pool[a].n, pool[b].n] : null;
}
/* More about the days that are not Sundays: why these readings stand together. The Easter Vigil is from the Companion to the Services (the Vigil of Easter, The Flow of the Service). */
const MORE = {
  mid: d => ['Christmas has four services in the hymnal’s list, and each has its own Gospel. On Christmas Eve Matthew tells how the angel spoke to Joseph. At midnight Luke tells of the birth and of the angels. At dawn the shepherds go to Bethlehem. On Christmas Day John tells us who this Child is: the Word, who became flesh.', 'The readings fit the hour. It is night in Isaiah, and it is night in the fields near Bethlehem. In the Epistle Paul says that the grace of God has appeared, and that it brings salvation.'],
  dawn: d => ['Luke’s shepherds have two Christmas services of their own. At midnight the angels sing to them. At dawn they go and see.', 'In the Epistle Paul says that the kindness and love of God our Savior appeared, and that He saved us by His mercy, not by works that we had done.'],
  cir: d => [`January 1 is the eighth day of Christmas. Luke tells us that on the eighth day the Child was circumcised and was given the name Jesus, the name that the angel had spoken (${esv('Luke 2:21')}). It is also New Year’s Day, so the year begins with His name.`, 'In the Epistle Paul says that the Law was our guardian until Christ came, and that all who have been baptized into Christ have put on Christ.'],
  vig: d => ['The hymnal’s list says only “Selected Readings” for this night. The Vigil has a long service of readings of its own, and its order is in the pastor’s Altar Book.', `There are twelve Old Testament readings to choose from, and not all of them are expected to be read. Three are always read: the Creation, the Flood, and the Red Sea. The others are ${['Genesis 22:1–18', 'Isaiah 55:1–11', 'Ezekiel 36:24–28', 'Deuteronomy 31:19–30', 'Ezekiel 37:1–14', 'Job 19:20–27', 'Jonah 3:1–10', 'Zephaniah 3:12–20'].map(esv).join('; ')}; and ${esv('Daniel 3:1–30')}.`, 'The <cite>Companion to the Services</cite> says that these readings are not a loose list. They take us through the whole of God’s work of saving sinners, from the beginning to the end.', `Later in the service ${esv('Romans 6')} is read, where Paul says that the baptized were buried with Christ and are raised to walk in a new life. Then the church says, “Alleluia! Christ is risen!” and the Gospel of the resurrection is read.`],
  rise: d => [`The Gospel fits the hour. Mary Magdalene comes to the tomb early, while it is still dark (${esv('John 20:1')}).`, 'Psalm 118 says that the stone which the builders refused has become the chief cornerstone, and that this is the day which the <span class="lord">Lord</span> has made.'],
  em: d => [`The hymnal calls this day “Easter Evening or Easter Monday.” The Gospel fits the evening of Easter Day: the two disciples ask Jesus to stay with them because evening is near (${esv('Luke 24:29')}).`, 'From Easter Monday to Easter Wednesday we hear, one after another, how the risen Jesus showed Himself to His disciples: on the road to Emmaus, in the room in Jerusalem, and by the Sea of Galilee. The <cite>Companion to the Services</cite> counts the feast of the Resurrection from the Vigil through Easter Wednesday.'],
  et: d => ['The Gospel begins where yesterday’s ended. The two from Emmaus are still telling their story when Jesus Himself stands among the disciples.', `In the second reading Paul preaches that God raised Jesus from the dead, and he points to the second psalm to show it (${esv('Acts 13:33')}). Psalm 2 is the psalm for today.`],
  ew: d => [`John counts this as the third time that Jesus showed Himself to His disciples after He rose (${esv('John 21:14')}). With this day the three days of Easter readings come to an end.`, 'In the first reading Peter does not stop with the blame. He calls the people to repent, so that their sins may be blotted out.'],
  peve: d => [`Pentecost was a feast of Israel before it was a feast of the church: the Feast of Weeks, seven weeks after the Passover (${esv('Leviticus 23:15–16')}). The reading from Exodus begins in the third month after Israel left Egypt, so it belongs to the same time of year.`, 'In the Epistle Paul says that those who are led by the Spirit of God are the children of God, and that by Him they cry, “Abba, Father.”'],
  pmon: d => ['The hymnal calls this day “Pentecost Evening or Pentecost Monday.”', 'On the Day of Pentecost the Holy Spirit came to the disciples in Jerusalem. Today we hear how He came to Cornelius, a Roman soldier, and to those gathered in his house, while Peter was still preaching. Tomorrow we hear how He came to the people of Samaria. The gift was not for Jerusalem alone.'],
  ptue: d => [`In the second reading the apostles Peter and John go to Samaria, and the believers there receive the Holy Spirit. Yesterday we heard how He came to a Roman’s house, and on Sunday how He came in Jerusalem. Jesus had said that His disciples would be His witnesses in Jerusalem, in all Judea and Samaria, and to the end of the earth (${esv('Acts 1:8')}).`],
  ref: d => ['On October 31, 1517, Martin Luther posted his Ninety-five Theses in Wittenberg. The readings say what the Reformation was about. In the Epistle Paul says that a person is justified by faith, apart from the works of the law. In the Gospel from John it is the Son who makes us free.', 'Psalm 46 is the psalm behind Luther’s hymn “A Mighty Fortress Is Our God.”', `Many congregations keep this day on the last Sunday of October.${wd(d.n) ? '' : ' This year October 31 is a Sunday.'}`],
  all: d => ['In the Bible “saints” are all who belong to Christ. On this day the church gives thanks for those who have died in the faith and are with Him.', 'In the Epistle John writes to Christians that they are God’s children now, and that when Christ appears they will be like Him, because they will see Him as He is.', 'At Trinity we sing “This Is the Feast” on this day. Its words come from Revelation, the same book as the first reading.', `Many congregations keep this day on the first Sunday of November, and remember those who have died in the past year.${wd(d.n) ? '' : ' This year November 1 is a Sunday.'}`]
};
/* Why these readings: a reasoned note for each day (the pastor: "give an informed judgment of why the readings were selected for each day beyond mere stating that they are read on that day each year"). Written for Series B, from the Second Sunday after Christmas to the Second Sunday of Easter, 2027. What the Companion to the Services says is given as its own; where a note says "seems" or "likely," the judgment is ours, from the readings themselves. A day whose readings are the same in another year uses the note there too. */
const LD = '<span class="lord">Lord</span>', CO = '<cite>Companion to the Services</cite>';
const WHY = {
  c2: [`The Gospels tell only one story from the years when Jesus was a boy, and this is it. The ${CO} notes that it is read on this Sunday in all three years. It seems to have been placed here because of where the Sunday falls: after the manger, and before the Jordan, where we meet Jesus as a grown man on the Sunday after the Epiphany.`,
    `Luke begins and ends the story with the same word. The Child was filled with wisdom, and He grew in wisdom (${esv('Luke 2:40')}; ${esv('Luke 2:52')}). The other readings seem to have been chosen for that word. Solomon asks God for wisdom. The psalm is the prayer of one who loves God’s Word and so understands more than all his teachers (${esv('Psalm 119:99')}).`,
    `The Epistle still belongs to Christmas. Paul says that God chose us to be adopted as His children through Jesus Christ. The Son of God became a child so that we could become children of God.`],
  e: [`Epiphany means “appearing.” The wise men are the first people from the nations outside Israel to worship Jesus, and all four readings say one thing: this King is for all nations.`,
    `Isaiah sees nations and kings come to the light. The psalm prays for a king before whom all kings will bow, and it speaks of gifts from far countries (${esv('Psalm 72:10–11')}). In the Epistle Paul calls it a mystery that has now been made known: the nations share in the promise together with Israel (${esv('Ephesians 3:6')}).`],
  e1: [`The Baptism of Our Lord is kept on the first Sunday after the Epiphany, and the Transfiguration on the last. The ${CO} calls the two days the bookends of the season. On both the Father’s voice says who Jesus is: His beloved Son.`,
    `Mark has no Christmas story. His Gospel begins at the Jordan, with John and with this Baptism.`,
    `Genesis seems to have been chosen because the same three are there at the beginning: the water, the Spirit of God, and God’s voice. The psalm fits for the same reason. It says that the voice of the ${LD} is over the waters (${esv('Psalm 29:3')}).`,
    `The Epistle is the same in all three years. The ${CO} says that it is there to teach us about our own Baptism: we were baptized into Christ’s death, so that we may walk in a new life. So the day is about His Baptism and ours.`],
  e2: [`On the Second Sunday after the Epiphany the Gospel comes from the first two chapters of John in all three years. This year Jesus calls Philip and Nathanael. It seems that John is heard here because of what the season is about. Epiphany shows who Jesus is, and Nathanael says it: the Son of God and the King of Israel.`,
    `The psalm seems to have been chosen for Nathanael, who is amazed that Jesus knows him already. Psalm 139 begins by saying that the ${LD} has searched us and knows us.`],
  e3: [`Now Mark goes on in order. Two Sundays ago we heard the Baptism of Jesus. Today He begins to preach, and He calls four fishermen. Mark’s two verses about the forty days in the wilderness come between, and they are kept for the First Sunday in Lent.`,
    `Jonah seems to have been chosen because both readings are about preaching and what it does. Jonah preaches, and a great city turns to God. Jesus preaches, and four men leave their nets and follow Him.`,
    `Today even the Epistle fits. Paul says that the time is short, and Jesus says that the time is fulfilled.`],
  e4: [`Mark goes straight on from last Sunday. This is the first thing he shows Jesus doing with His new disciples: He teaches in the synagogue, and He drives out an unclean spirit with a word.`,
    `Deuteronomy seems to have been chosen for the authority of Jesus. Moses says that God will put His own words in the mouth of the prophet who is to come. The people in the synagogue notice that Jesus does not teach as the scribes do. He teaches as one who has authority.`,
    `The psalm praises the works of the ${LD} and says that His name is holy. In the Gospel even the unclean spirit has to say it: Jesus is the Holy One of God.`],
  tr: [`The Epiphany season ends as it began. At the Jordan the Father said that Jesus is His beloved Son, and on the mountain He says it again. The ${CO} calls the Transfiguration a turning point, both in the Gospels and in the church year. From here the Church turns with her Lord toward His suffering.`,
    `Mark shows why. Six days earlier Jesus told His disciples for the first time that He must suffer, be killed, and rise again (${esv('Mark 8:31')}). The three disciples see His glory before they see His cross. So do we, three days before Ash Wednesday.`,
    `The Epistle is chosen for the day. Paul remembers how the face of Moses shone. Then he says that God has shone in our hearts, so that we know the glory of God in the face of Jesus Christ (${esv('2 Corinthians 4:6')}). The psalm says that God shines out of Zion.`],
  ash: [`Lent begins today. It lasts forty days, not counting the Sundays. The readings are the same every year, and they teach what repentance is.`,
    `Joel says that we are to tear our hearts and not our clothes, and to return to God, because He is gracious and merciful. Psalm 51 is David’s own confession of his sin.`,
    `The Gospel seems to have been chosen because Jesus speaks in it of giving to the poor, of praying, and of fasting. Christians have kept Lent in these three ways for a long time. Jesus does not tell us to stop. He tells us to do them before our Father, and not to be seen by others.`,
    `The Epistle gives the reason for it all. God made Christ, who knew no sin, to be sin for us (${esv('2 Corinthians 5:21')}). Paul adds that now is the day of salvation.`],
  l1: [`On the First Sunday in Lent we hear every year how Jesus was tempted in the wilderness for forty days. The forty days of Lent follow His. Mark tells it in two verses, so the reading begins earlier, at His Baptism.`,
    `That may be why Genesis 22 was chosen. At the Jordan the Father calls Jesus His beloved Son. God tells Abraham to take his son, his only son, whom he loves. The reading also begins by saying that God tested Abraham, and in the Gospel Jesus is tested.`,
    `In Lent the Epistle is chosen to fit the day. James says that the one who stands firm under temptation is blessed, and that God Himself tempts no one to do evil.`],
  l2: [`This is the middle of Mark’s Gospel, and its turning point. Peter says that Jesus is the Christ. At once Jesus begins to teach that He must suffer, be killed, and rise again. It seems to have been placed in Lent for that reason. From here on Jesus is on His way to the cross, and He calls us to take up our own.`,
    `The psalm is the last part of Psalm 22, the psalm that Jesus prayed on the cross. This part tells what comes after the suffering: all the ends of the world will turn to the ${LD}.`,
    `In the Epistle Paul says what the cross means: while we were still sinners, Christ died for us. Just before this he has written about the faith of Abraham, and the first reading gives the promise that Abraham believed.`,
    `The Old Testament readings on the Sundays in Lent this year also tell a story of their own: God’s promises to Abraham, the Commandments at Sinai, the serpent in the wilderness, and Jeremiah’s promise of a new covenant.`],
  l3: [`For two Sundays in the middle of Lent we hear John. Today Jesus drives the sellers out of the temple. It seems to have been chosen for Lent because of what He says next. If this temple is destroyed, He will raise it up in three days. John tells us that He was speaking of His body.`,
    `The Epistle fits closely. In the Gospel the people ask Jesus for a sign. Paul writes that the Jews ask for a sign and the Greeks look for wisdom, but that we preach Christ crucified (${esv('1 Corinthians 1:22–23')}).`,
    `Psalm 19 goes with the Ten Commandments. It says that the law of the ${LD} is perfect.`],
  l4: [`Today Jesus Himself joins the two readings. He says that as Moses lifted up the serpent in the wilderness, so the Son of Man must be lifted up (${esv('John 3:14')}). So there is no need to guess why Numbers 21 was chosen.`,
    `The Epistle says in plain words what the serpent on the pole shows in a picture. We were dead in our sins, and God made us alive together with Christ. We are saved by grace through faith, and not by works.`,
    `The psalm remembers Israel in the wilderness. They cried to the ${LD} in their trouble, and He delivered them.`],
  l5: [`This is the last Sunday before Holy Week, and the Gospel looks straight at it. In the longer reading Jesus says that they are going up to Jerusalem, where He will be handed over and killed, and will rise again. Then He says why He goes: to give His life as a ransom for many.`,
    `Jeremiah’s promise of a new covenant seems to have been chosen with Holy Thursday in view. At the table Jesus will give the cup and call it His blood of the new testament (${esv('Mark 14:24')}).`,
    `The Epistle calls Jesus our High Priest. It says that He prayed with loud cries and tears, and that He learned obedience by what He suffered. The psalm speaks of God’s Word hidden in the heart, as Jeremiah speaks of God’s law written on the heart.`],
  palm: [`This Sunday has two parts. It begins with palms and the King who rides into Jerusalem. Then it turns to His suffering. The ${CO} says that in the three-year lectionary the day is called the Sunday of the Passion, and that the Passion is read from Matthew, Mark, or Luke. This year it is Mark’s.`,
    `A likely reason is that many people cannot come to church on Good Friday. On this Sunday everyone hears the whole story of the cross before Easter.`,
    `The Epistle is the same every year, and it holds the two parts of the day together. Christ humbled Himself and became obedient to death, even death on a cross. Therefore God has highly exalted Him.`,
    `Psalm 118 has the words that the crowd shouted as He rode in: Blessed is He who comes in the name of the ${LD}.`],
  thu: [`On Holy Thursday we hear how Jesus gave His Supper. Each of the three years hears it from its own Gospel, and this year it is Mark.`,
    `This year the readings seem to have been gathered around the cup. At Sinai Moses sprinkles the people with the blood of the covenant. The psalm is the prayer of one whom God has saved, who says that he will take the cup of salvation. Paul says that the cup we bless is the communion of the blood of Christ (${esv('1 Corinthians 10:16')}). And Jesus gives the cup and says that it is His blood.`],
  fri: [`On Good Friday the Passion is read from John. The ${CO} shows that this is an old custom, and it gives a reason from the writer Philip Pfatteicher: John’s is the most triumphant account of the cross. In John the hour of Jesus’ death is the hour of His glory, and His last word is that it is finished.`,
    `Isaiah 53 is read because the New Testament itself reads it this way. The Servant who was wounded for our sins is Jesus (${esv('Acts 8:32–35')}).`,
    `The psalms are the ones that Jesus prayed. From the cross He cried out the first words of Psalm 22, and John says that the soldiers who divided His clothes fulfilled that psalm (${esv('John 19:24')}). In Luke His last prayer comes from Psalm 31 (${esv('Luke 23:46')}).`,
    `The Epistle tells us what this day gives us. Because we have such a High Priest, we may come boldly to the throne of grace.`],
  s1: [`In Mark’s year we hear the resurrection as Mark tells it. The women find the stone rolled away, and a young man in white tells them that Jesus is risen.`,
    `Isaiah 25 seems to have been chosen because Paul uses it. Later in the same chapter as today’s Epistle he quotes Isaiah’s promise that death will be swallowed up (${esv('1 Corinthians 15:54')}).`,
    `In the Epistle Paul hands on what he himself received: Christ died for our sins, He was buried, and He rose again on the third day. Then Paul names those who saw Him alive.`,
    `Psalm 16 is the psalm for Easter Day in all three years. Peter preached on it at Pentecost: God did not leave His Holy One in the grave (${esv('Acts 2:25–32')}).`],
  s2: [`The reason for this Gospel is in the reading itself. Jesus came to His disciples on the evening of Easter. Then, John says, after eight days He came again, and Thomas was with them (${esv('John 20:26')}). That is today, if Easter Day is counted as the first day.`,
    `Even so, today the Epistle fits Thomas well. John writes of what he and the other apostles have heard, have seen with their eyes, and have touched with their hands.`],
  s3: [`The ${CO} says that the first two or three Sundays of Easter tell how the risen Jesus appeared to His disciples, and that this Sunday has a different appearance in each of the three years. A likely reason for Luke this year is that Mark’s own account of Easter is short, and we heard it on Easter Day.`,
    `It is the evening of Easter Day. The disciples think that they are seeing a spirit. Jesus shows them His hands and His feet, and then He eats a piece of broiled fish in front of them. He is risen in His body.`,
    `Then He opens their minds to understand the Scriptures. The Christ had to suffer and rise, and repentance and forgiveness of sins are to be preached in His name to all nations. The reading from Acts shows it happening. Peter tells the crowd in the temple that they killed the Author of life and that God raised Him from the dead. Then he calls them to repent, so that their sins may be blotted out (${esv('Acts 3:19')}).`,
    `Psalm 4 seems to have been chosen for how it ends. The one who prays lies down and sleeps in peace, because the ${LD} keeps him safe. In the Gospel the first word of the risen Jesus to His disciples is peace.`,
    `Even the Epistle has a word for this day. John says that when Christ appears we shall be like Him, because we shall see Him as He is (${esv('1 John 3:2')}).`],
  s4: [`This is Good Shepherd Sunday. In all three years the Gospel for the Fourth Sunday of Easter comes from John 10, and the psalm is Psalm 23. This year we hear the middle of the chapter, where Jesus says, “I am the good shepherd.”`,
    `It belongs to Easter because of what the Good Shepherd does. He lays down His life for the sheep, and He takes it up again (${esv('John 10:17–18')}). The ${CO} points to these verses. It says that this Sunday shows the Lord’s care for His Church: the Shepherd who died and rose now gives life to His sheep through the preaching of the Gospel.`,
    `Today the Epistle fits too. John writes that we know love by this, that Christ laid down His life for us (${esv('1 John 3:16')}).`,
    `In Acts Peter and John stand before the rulers because a lame man has been healed. Peter says that the man was healed by the name of Jesus Christ, whom they crucified and whom God raised from the dead, and that there is salvation in no one else. That seems to fit the Gospel, where Jesus speaks of one flock and one Shepherd.`],
  s5: [`From today until Pentecost the Sunday Gospels come from what Jesus said to His disciples on the night before He died (John 14 to 17). The ${CO} gives the reason. In those chapters Jesus looks past His cross to the life of His Church after He has gone to the Father. After Easter those words are about us.`,
    `Today He says that He is the vine and we are the branches. A branch lives and bears fruit only while it stays in the vine. Apart from Him we can do nothing (${esv('John 15:5')}).`,
    `Acts shows one new branch. Philip finds a man from Ethiopia in his chariot, reading Isaiah 53. Philip tells him the good news about Jesus and baptizes him at the roadside. We heard that chapter of Isaiah on Good Friday. Today the man who reads it goes on his way rejoicing.`,
    `The Epistle seems to fit as well. John says that love is from God. God loved us first, and He sent His Son to be the sacrifice that takes away our sins (${esv('1 John 4:10')}). The fruit on the branches comes from there.`,
    `Psalm 150 is the last psalm, and it is all praise. It seems to have been chosen for the joy of the season more than for this Gospel.`],
  s6: [`The Gospel goes straight on from last Sunday. Jesus tells the branches what it means to stay in the vine: to abide in His love, and to love one another. Then He says what that love is. No one has greater love than to lay down his life for his friends (${esv('John 15:13')}). The next day He did it.`,
    `He also tells them that they did not choose Him. He chose them. Acts shows Him choosing. Peter is preaching to Cornelius, a Roman soldier, and to his household, and the Holy Spirit falls on them while Peter is still speaking. Peter has them baptized. God shows no partiality (${esv('Acts 10:34–35')}).`,
    `Psalm 98 seems to have been chosen to go with Acts. It sings that the ${LD} has shown His salvation in the sight of the nations, and that all the ends of the earth have seen it.`,
    `The Epistle fits closely today. John says that the love of God is to keep His commandments, and that everyone who has been born of God overcomes the world (${esv('1 John 5:3–4')}). The ${CO} notes that this letter rests the Christian life on the witness of the Spirit, the water, and the blood. We hear those words today as well.`],
  asc: [`Ascension Day is the fortieth day of Easter, so it is always a Thursday. Luke tells of it twice, at the end of his Gospel and at the beginning of Acts, and today we hear both. In Acts he says that Jesus showed Himself alive for forty days (${esv('Acts 1:3')}).`,
    `The Epistle says what the Ascension means. God raised Christ and seated Him at His right hand, far above every rule and power. He put all things under His feet, and He gave Him as head over all things to the Church (${esv('Ephesians 1:20–22')}). The ${CO} points to this Epistle and says that the Ascension is not a goodbye. The Lord now rules His Church everywhere, and He serves her by His Word and His Sacraments.`,
    `Psalm 47 is a psalm for a king who takes his throne: God has gone up with a shout, the ${LD} with the sound of a trumpet.`,
    `In Acts two men in white say that this Jesus will come in the same way as the disciples saw Him go. In the Gospel the disciples go back to Jerusalem with great joy.`],
  s7: [`This Sunday falls in the ten days between the Ascension and Pentecost. The disciples are waiting in Jerusalem, and the readings wait with them.`,
    `In all three years the Gospel is from John 17, the prayer that Jesus prayed for His disciples on the night before He died. The ${CO} calls it His High Priestly Prayer. This year we hear the middle of it. He does not ask the Father to take them out of the world. He asks Him to keep them from the evil one and to make them holy in the truth, and He says, “Your word is truth.”`,
    `Acts tells what the disciples did in those days. They prayed together, and they chose Matthias to take the place of Judas among the twelve. The ${CO} says that this shows the Lord giving His Church pastors and teachers after His ascension. With the twelve complete again, the Church is ready for Pentecost.`,
    `Here Acts and the Gospel meet. In His prayer Jesus says that none of them was lost except the son of destruction, so that the Scripture would be fulfilled (${esv('John 17:12')}). In Acts Peter says that the Scripture about Judas had to be fulfilled (${esv('Acts 1:16')}).`,
    `Psalm 1 seems to have been chosen for the same reason. It sets two ways side by side. The ${LD} knows the way of the righteous, but the way of the wicked will perish.`],
  pen: [`Pentecost is the fiftieth day of Easter, and its name means “fiftieth.” What happened on that day is told in Acts 2, which is read every year. Today it stands in the place of the Epistle, because the Old Testament reading comes back.`,
    `Ezekiel sees a valley of dry bones. God tells him to prophesy to the breath. Breath comes into the bones, and they live. Then God promises to put His Spirit in His people, so that they live (${esv('Ezekiel 37:14')}). In Hebrew one word means breath, wind, and spirit. At Pentecost there is a sound from heaven like a mighty wind.`,
    `In the Gospel Jesus promises the Helper, the Spirit of truth. The Spirit will bear witness about Jesus, and the disciples will bear witness too (${esv('John 15:26–27')}). Acts shows it happening. The Spirit comes, and Peter stands up and preaches Christ.`,
    `The psalm asks where anyone could go from God’s Spirit (${esv('Psalm 139:7')}). It seems to have been chosen for that verse.`],
  tri: [`Trinity Sunday is one week after Pentecost. The ${CO} says that this feast is unlike the others. It does not remember an event. It praises God Himself, the Father and the Son and the Holy Spirit, and the mercy He has shown us. It was made a feast for the whole Western Church in 1334.`,
    `In Isaiah the seraphim cry, “Holy, holy, holy.” Christians have long heard the three persons in that threefold cry. We sing it in every Divine Service, in the Sanctus.`,
    `In the Gospel Jesus speaks to Nicodemus of all three. No one can enter the kingdom of God unless he is born of water and the Spirit. God so loved the world that He gave His only Son. The ${CO} says that this Gospel has much to say of Baptism. There the name of the Father and of the Son and of the Holy Spirit is put on us.`,
    `Acts goes on from last Sunday with Peter’s sermon on the Day of Pentecost. Peter names all three as well. Jesus was raised and exalted at the right hand of God, He received from the Father the promise of the Holy Spirit, and He poured Him out (${esv('Acts 2:33')}).`,
    `Psalm 29 calls on the heavenly beings to give glory to the ${LD}, and in His temple all cry, “Glory!” It seems to have been chosen to go with what Isaiah saw.`],
  nye: [`New Year’s Eve has its own readings, and they are the same every year. They do not tell of something that happened on this day. They seem to have been chosen for the night itself. An old year is ending, and no one knows what the new one will bring.`,
    `Psalm 90 is the psalm of passing time. A thousand years are to God like yesterday when it is past. Moses prays that God would teach us to number our days (${esv('Psalm 90:12')}).`,
    `In the Gospel Jesus tells His servants to stay dressed and to keep their lamps burning, like men who wait for their master to come home from a wedding. Many people stay up tonight to watch for midnight. The Church watches for her Lord, who comes at an hour we do not expect.`,
    `Isaiah and Paul tell us how to wait. Isaiah says that we are saved by returning and rest, and that our strength is in quietness and trust (${esv('Isaiah 30:15')}). Paul asks who can be against us if God is for us. Then he says that nothing in the present and nothing to come can separate us from the love of God in Christ Jesus. That is a good word to carry into a new year.`],
  p3: [`In Mark’s year the Gospels of this long season go through Mark in order. Today people ask Jesus why His disciples do not fast. He answers that wedding guests cannot fast while the bridegroom is with them.`,
    `Hosea was chosen for that word. Through Hosea God promises to take His people as His bride. He will betroth them to Himself forever, in steadfast love and in mercy (${esv('Hosea 2:19–20')}). When Jesus calls Himself the bridegroom, He is saying who He is.`,
    `Psalm 103 seems to go with the first part of the Gospel, which may also be read. There Jesus eats with tax collectors and sinners. The psalm says that the ${LD} forgives all our sins and does not deal with us as our sins deserve.`,
    `The second reading is the last of the readings from Acts 2 that began at Pentecost. After today the Epistles begin again.`],
  p4: [`The Gospel is about the Sabbath. The disciples pick heads of grain as they walk, and the Pharisees say that this is not lawful on the day of rest. Jesus answers that the Sabbath was made for man, and that the Son of Man is Lord of the Sabbath too.`,
    `So the Old Testament reading is the Sabbath commandment itself. In Deuteronomy the reason for the day of rest is that Israel had been slaves in Egypt, and the ${LD} brought them out (${esv('Deuteronomy 5:15')}). The Sabbath was a gift to people who had been set free. That helps us hear what Jesus says about it.`,
    `Psalm 81 fits both readings. It calls Israel to the feast day. In it God says that He took the burden from their shoulders and brought them up out of Egypt.`],
  p5: [`The scribes say that Jesus drives out demons by the prince of demons. Jesus answers with a short parable. No one can rob a strong man’s house unless he first ties up the strong man. Jesus has come to bind Satan and to take back what Satan held.`,
    `Genesis 3 was chosen because the promise begins there. After the fall God says to the serpent that the offspring of the woman will bruise his head (${esv('Genesis 3:15')}). The Church has long called this the first Gospel. In Mark we see the offspring of the woman at work.`,
    `Psalm 130 seems to have been chosen for another word in the Gospel. Jesus says that all sins will be forgiven the children of men. The psalm cries out of the depths and says that with the ${LD} there is forgiveness.`],
  p6: [`Jesus tells two parables about seed. One seed grows by itself, night and day, and the farmer does not know how. The other is the mustard seed, the smallest of seeds, which grows until the birds can nest in its shade.`,
    `Ezekiel was chosen for the birds. God says that He will take a tender twig from the top of a cedar and plant it on a high mountain. It will become a great tree, and birds of every kind will nest in its branches (${esv('Ezekiel 17:23')}). Christians have understood the twig to be the promised King from David’s family. Jesus takes up the picture. His kingdom looks small, and it will shelter the nations.`,
    `Psalm 1 has a tree as well. The one who delights in the Word of the ${LD} is like a tree planted by streams of water.`],
  p7: [`Jesus is asleep in the boat when a great storm comes. He wakes and speaks to the wind and the sea, and there is a great calm. The disciples ask who this can be, that even the wind and the sea obey Him.`,
    `The reading from Job answers their question. God speaks to Job out of the whirlwind. He asks who shut in the sea with doors and told its proud waves where to stop (${esv('Job 38:8–11')}). Only God commands the sea. The man asleep in the boat is God.`,
    `Psalm 124 is the song of people who have come through. If the ${LD} had not been on our side, the flood would have swept us away. Its last verse says that our help is in the name of the ${LD}. We say that verse at the beginning of the Divine Service.`],
  p8: [`Two stories are woven together. Jairus begs Jesus to come, because his daughter is dying. On the way a woman who has been sick for twelve years touches His garment and is healed, and Jesus stops for her. While He is still speaking, word comes that the girl has died. Jesus tells Jairus not to fear but only to believe, and He raises her.`,
    `Lamentations seems to have been chosen for Jairus, who had to wait. It was written in the ruins of Jerusalem. It says that the mercies of the ${LD} never come to an end and are new every morning, and that it is good to wait quietly for His salvation (${esv('Lamentations 3:22–26')}).`,
    `Psalm 30 gives thanks afterward. God has brought the singer up from the grave and has turned his mourning into dancing.`],
  p9: [`Jesus comes to His hometown, and the people who watched Him grow up take offense at Him. He says that a prophet is honored everywhere except at home. Then He sends out the twelve, two by two, and tells them what to do where no one will listen.`,
    `Ezekiel was chosen because God said the same to him when He sent him. The people are stubborn. Whether they hear or refuse to hear, they will know that a prophet has been among them (${esv('Ezekiel 2:5')}). The Word is to be spoken whether it is welcomed or not.`,
    `Psalm 123 is a prayer of people who have had more than enough of contempt. Their eyes look to the ${LD} until He has mercy.`,
    `Even the Epistle fits today. Paul has learned that the power of Christ is made perfect in weakness (${esv('2 Corinthians 12:9')}).`],
  p10: [`Mark stops his story to tell how John the Baptist died. John had told King Herod that it was not lawful for him to have his brother’s wife. Herod put him in prison, and at a birthday feast he had him beheaded.`,
    `Amos was chosen because he was treated in the same way, though he lived. He preached God’s judgment at Bethel. The priest there told him to go home and never to prophesy at Bethel again, because it was the king’s sanctuary (${esv('Amos 7:12–13')}). Amos answered that he had not chosen this work. The ${LD} took him from his flock and sent him.`,
    `The death of John seems to point ahead. Mark tells it just after Jesus has been turned away in His own hometown, and it ends with John’s disciples laying his body in a tomb.`,
    `In Psalm 85 the one who prays says that he will listen to what God the ${LD} will speak. It seems to have been chosen for that. Herod heard John gladly, and still he would not obey.`],
  p11: [`The apostles come back from their journey, and Jesus takes them away to rest. A great crowd runs ahead and is waiting for them. Jesus has compassion on the people, because they are like sheep without a shepherd. He teaches them, and then He feeds five thousand with five loaves and two fish.`,
    `Jeremiah was chosen for the shepherd. God speaks against the shepherds who have scattered His flock. He promises to gather the sheep Himself and to raise up a righteous King from David’s family (${esv('Jeremiah 23:5–6')}). In the Gospel that Shepherd has come.`,
    `Psalm 23 can be heard in the Gospel. The Shepherd makes His sheep lie down in green pastures, and He prepares a table before them. Mark notes that Jesus had the people sit down on the green grass (${esv('Mark 6:39')}).`],
  p12: [`After the feeding Jesus sends the disciples ahead in the boat and goes up on the mountain to pray. In the night the wind is against them. He comes to them walking on the sea. He tells them to take heart and not to be afraid, because it is He.`,
    `Genesis 9 seems to have been chosen for the waters, though the reason is harder to see than on most Sundays. After the flood God promised Noah that the waters would never again destroy the earth, and He set His bow in the clouds as the sign. The God who made that promise is the One who walks over the deep to His disciples.`,
    `Psalm 136 thanks the ${LD}, who alone does great wonders and who spread out the earth above the waters. After each line the people answer that His steadfast love endures forever.`],
  p13: [`For three Sundays the Gospel is from John 6. It is the day after Jesus fed the five thousand. The crowd finds Him again, and He tells them that they are looking for Him because they ate their fill. He tells them to work for the food that does not perish.`,
    `The crowd itself brings up the Old Testament reading. They say that their fathers ate manna in the wilderness (${esv('John 6:31')}). So we hear Exodus 16, where Israel grumbles and God rains bread from heaven. Jesus answers that the true bread from heaven is the One whom the Father gives, and He says, “I am the bread of life.”`,
    `Psalm 145 says that the eyes of all look to the ${LD}, and that He gives them their food in due season. Many Christians pray these verses at the table.`],
  p14: [`This is the second of three Sundays in John 6. Jesus says again that He is the bread of life, and the people grumble, as their fathers did in the wilderness. He tells them that their fathers ate the manna and died. The bread that He will give for the life of the world is His flesh.`,
    `Elijah was chosen for the bread. He has fled into the wilderness and wants to die. An angel wakes him twice and gives him bread and water, because the journey is too great for him. In the strength of that food he walks forty days to the mountain of God (${esv('1 Kings 19:7–8')}). God feeds His tired people for the road.`,
    `Psalm 34 says, “O taste and see that the ${LD} is good.” Christians have sung this verse at the Lord’s Supper for a very long time.`],
  p15: [`This is the last Sunday in John 6. Jesus says that whoever eats His flesh and drinks His blood has eternal life. Many of His disciples say that this is a hard saying, and they stop following Him. He asks the twelve whether they want to go away too. Peter answers that there is no one else to go to, because Jesus has the words of eternal life. We sing Peter’s answer before the Gospel in the Divine Service.`,
    `The hymnal gives two Old Testament readings to choose from. In Proverbs, Wisdom has built her house and set her table, and she calls the simple to come and eat her bread and drink her wine. That goes with the first half of the Gospel. In Joshua, the people must choose whom they will serve, and they answer that they will not forsake the ${LD}. That goes with the second half, and with Peter.`,
    `Psalm 34 goes on from where we stopped last Sunday.`],
  p16: [`We are back in Mark. The Pharisees ask why the disciples eat without the washing that the elders handed down. Jesus answers that they put aside the commandment of God to keep the tradition of men.`,
    `The reason for Isaiah is plain, because Jesus quotes it. This people honors God with their lips, while their heart is far from Him (${esv('Isaiah 29:13')}, ${esv('Mark 7:6–7')}).`,
    `Psalm 14 says that all have turned aside and that no one does good. It seems to have been chosen because Jesus is speaking of the heart. He says more of it next Sunday.`],
  p17: [`The Gospel goes straight on from last Sunday. Jesus tells the crowd that nothing that goes into a person from outside can make him unclean. What comes out of the heart makes him unclean: evil thoughts, theft, murder, adultery, and the rest.`,
    `Deuteronomy seems to have been chosen to go with both Sundays. Moses tells Israel not to add to the Word that God commands and not to take from it (${esv('Deuteronomy 4:2')}). The Pharisees had added to it. Moses also tells Israel to take care that these things do not depart from their heart.`,
    `Psalm 119 loves the Word of God itself. The unfolding of His words gives light.`],
  p18: [`Jesus heals a man who is deaf and can hardly speak. He puts His fingers into the man’s ears, touches his tongue, looks up to heaven, and says, “Ephphatha,” which means “Be opened.”`,
    `Isaiah 35 was chosen because the crowd all but quotes it. Isaiah promised that when God comes to save, the ears of the deaf will be opened and the tongue of the mute will sing for joy (${esv('Isaiah 35:5–6')}). The people say that Jesus makes the deaf hear and the mute speak. God has come.`,
    `Psalm 146 praises the ${LD} for the same works. He opens the eyes of the blind and lifts up those who are bowed down.`],
  p19: [`Jesus comes down from the mountain of the Transfiguration. He finds a crowd, an argument, and a father whose son the disciples could not heal. The father cries out that he believes, and he asks Jesus to help his unbelief. Jesus drives out the spirit. The boy lies like one dead, and Jesus takes him by the hand and lifts him up.`,
    `The reason for Isaiah 50 is harder to see. It seems to have been chosen for its last verses. The Servant of the ${LD} sets His face like flint, because God helps Him. Then He says that the one who walks in darkness and has no light should trust in the name of the ${LD} (${esv('Isaiah 50:10')}). The father in the Gospel does that.`,
    `Psalm 116 fits the boy. It thanks the ${LD}, who has delivered the singer’s soul from death.`],
  p20: [`For the second time Jesus tells His disciples that He will be handed over and killed, and that after three days He will rise. They do not understand. On the road they argue about which of them is the greatest, and He sets a child in the middle of them.`,
    `Jeremiah was chosen for the first part. Men were plotting to kill Jeremiah, and he did not know it. He says that he was like a gentle lamb led to the slaughter (${esv('Jeremiah 11:19')}). Jesus knows what is planned for Him, and He goes on to Jerusalem.`,
    `Psalm 54 is the prayer of a man whose life is sought. He says that God is his helper.`,
    `Even the Epistle fits today. James asks where quarrels come from, and he says that God gives grace to the humble.`],
  p21: [`John tells Jesus that the disciples saw a man driving out demons in His name. They tried to stop him, because he was not one of them. Jesus tells them not to stop him.`,
    `Numbers was chosen because the same thing happened to Moses. God put His Spirit on seventy elders. Two of them, Eldad and Medad, prophesied in the camp and not at the tent, and Joshua asked Moses to stop them. Moses answered that he wished all the people of the ${LD} were prophets (${esv('Numbers 11:29')}).`,
    `Psalm 104 speaks of the same Spirit. When God sends out His Spirit, living things are made, and He renews the face of the earth.`],
  p22: [`The Pharisees test Jesus with a question about divorce. He takes them back behind the law of Moses to the beginning, and He quotes Genesis. A man leaves his father and mother and holds fast to his wife, and the two become one flesh. What God has joined together, man is not to separate. Then He takes little children in His arms and blesses them.`,
    `So the Old Testament reading is the passage that Jesus quotes, where God makes the woman and brings her to the man (${esv('Genesis 2:24')}).`,
    `Psalm 128 is a blessing on a household: a wife like a fruitful vine, and children like olive shoots around the table.`],
  p23: [`A man runs up to Jesus and asks what he must do to inherit eternal life. He has kept the commandments from his youth. Jesus looks at him and loves him. He tells him to sell what he has, give to the poor, and follow Him. The man goes away sad, because he has great possessions.`,
    `Amos seems to have been chosen for two reasons. He calls Israel to seek the ${LD} and live, and life is what the man was asking about. He also speaks against those who have grown rich by trampling on the poor.`,
    `Psalm 90 asks God to teach us to number our days and to satisfy us in the morning with His steadfast love. It seems to have been chosen as the prayer the rich man needed.`],
  p24: [`The Gospel goes straight on from last Sunday. Jesus says that it is hard for those who have riches to enter the kingdom of God. It is easier for a camel to go through the eye of a needle. The disciples ask who then can be saved. He answers that with man it is impossible, but all things are possible with God.`,
    `Ecclesiastes was chosen for what it says of riches. The one who loves money will never have enough of it. He came into the world naked, and he will take nothing with him when he goes (${esv('Ecclesiastes 5:10–15')}).`,
    `In Psalm 119 the singer has stored up God’s Word in his heart, and he delights in it as much as in all riches.`],
  p25: [`Jesus is leaving Jericho on His way up to Jerusalem. A blind beggar named Bartimaeus cries out to Him as the Son of David and will not be quiet. Jesus gives him his sight, and Bartimaeus follows Him on the way.`,
    `Jeremiah was chosen for the blind man on the road. God promises to bring His scattered people home, and among them will be the blind and the lame. He will lead them on a straight path where they will not stumble (${esv('Jeremiah 31:8–9')}).`,
    `Psalm 126 is the song of those who come home. Those who sow in tears will reap with shouts of joy.`],
  p26: [`A scribe asks Jesus which commandment is the most important. Jesus answers with the words of Deuteronomy: “Hear, O Israel,” and you shall love the ${LD} your God with all your heart. Then He adds a second: you shall love your neighbor as yourself.`,
    `So the Old Testament reading is the passage that Jesus quotes (${esv('Deuteronomy 6:4–5')}). Israel was to teach these words to their children and to speak of them at home and on the road.`,
    `Psalm 119 begins by calling those blessed who walk in the law of the ${LD} and seek Him with their whole heart.`],
  p27: [`Jesus sits in the temple and watches people give. Many rich people put in large sums. A poor widow puts in two small coins. He says that she has given more than all of them, because she gave all she had to live on.`,
    `The widow of Zarephath was chosen to stand beside her. In a famine she had a handful of flour and a little oil, enough for one last meal for herself and her son. Elijah asked her to feed him first, and she did. The flour and the oil did not run out (${esv('1 Kings 17:13–16')}).`,
    `Psalm 146 says that the ${LD} upholds the widow and the fatherless. Just before this in the Gospel, Jesus warns of scribes who devour widows’ houses.`],
  p28: [`The church year is almost over, and its last Sundays look to the end. The disciples admire the great stones of the temple, and Jesus says that not one will be left on another. He tells them of wars, earthquakes, and persecution. He promises that the one who endures to the end will be saved.`,
    `Daniel was chosen for the same day. There will be a time of trouble such as never has been, and God’s people will be delivered. Many who sleep in the dust of the earth will awake (${esv('Daniel 12:2')}).`,
    `Psalm 16 is the psalm of Easter Day. God will not abandon His Holy One to the grave. It seems to have been chosen here because the end of all things is the resurrection.`,
    `Even the Epistle fits today. It tells us not to give up meeting together, and to encourage one another all the more as we see the Day coming near (${esv('Hebrews 10:25')}).`],
  p29: [`This is the Last Sunday of the Church Year. The hymnal gives a choice for three of the readings, and the choices make two sets.`,
    `One set looks to the Last Day. In Mark Jesus says that the sun will be darkened, and that people will see the Son of Man coming in clouds with great power and glory. Heaven and earth will pass away, but His words will not pass away. Isaiah says the same. The heavens will vanish like smoke, but God’s salvation will be forever (${esv('Isaiah 51:6')}). So Jesus tells us to stay awake.`,
    `The other set shows the King. Daniel sees one like a son of man come with the clouds of heaven, and He is given a kingdom that will not pass away (${esv('Daniel 7:13–14')}). When Jesus speaks in Mark of the Son of Man coming in clouds, He is using Daniel’s words. In John He stands before Pilate and says that His kingdom is not of this world.`,
    `Psalm 93 belongs to both sets. The ${LD} reigns, and His throne is established from of old.`,
    `Next Sunday is the First Sunday in Advent, and it also looks for the Lord to come. The year ends where it begins.`],
  thx: [`Thanksgiving Day is a day of the nation and not of the church year, but the Church has good reason to keep it. The readings are about giving thanks.`,
    `In the Gospel Jesus heals ten lepers, and one comes back to thank Him. He falls at Jesus’ feet. He is a Samaritan, a foreigner. Jesus asks where the other nine are.`,
    `Deuteronomy speaks to people who are about to live well. Moses tells Israel that God led them forty years in the wilderness and fed them with manna, so that they would learn that man does not live by bread alone. When they have eaten and are full in the good land, they are to bless the ${LD} for it (${esv('Deuteronomy 8:10')}).`,
    `Psalm 67 is a harvest psalm. The earth has yielded its increase, and God has blessed us.`,
    `Either Epistle teaches us how to pray on this day. In Philippians Paul says to be anxious about nothing and to bring every request to God with thanksgiving. In 1 Timothy he asks that thanks be given for all people, and for kings and all who are in high places.`]
};
const OURS = `These notes are our own reading of the texts, with help from the ${CO}. The hymnal lists the readings and does not give its reasons.`;
const why = d => { const b = READINGS.B[d.key]; return WHY[d.key] && (d.series === 'B' || b.every((x, i) => x === d.r[i])) ? WHY[d.key] : []; };
function about(d) {
  const out = [], run = epistleRun(d), letter = book(d.r[2]), g = book(d.r[3]), k = d.key;
  const chosen = { advent: 'In Advent the readings are chosen to go together. They look for the coming of Christ: when He was born, when He comes to us now in His Word, and when He comes again.', christmas: 'At Christmas the readings are chosen to go together. They tell us that the Son of God became man for us.', lent: 'In Lent the readings are chosen to go together. They lead us to Jesus’ suffering and death for us.' }[d.season];
  if (k === 'vig') out.push('This is the night service that begins Easter. It starts in the dark, with one new candle.');
  else if (/^(nye|cir|thx|e|e1|tr|ash|palm|mon|tue|wed|thu|fri|sat|s1|asc|pen|tri|p29|mid|dawn|rise|em|et|ew|peve|pmon|ptue|ref|all)$/.test(k)) out.push('The readings are chosen for this day and go together.');
  else if (chosen) out.push(chosen);
  else if (d.season === 'easter') out.push('The first reading is from Acts, which tells what the risen Christ did through His apostles.');
  else out.push('The Old Testament reading was chosen to go with the Gospel.' + (listen(d) ? '' : ' Listen for what the two have in common.'));
  if (run) out.push(`The Epistle goes its own way. From ${short(run[0])} to ${short(run[1])} we read through parts of ${letter}, so it may not match the Gospel in a way you can see.`);
  else if (k === 'p18' && d.series === 'C') out.push('The Epistle goes its own way. Paul’s letter to Philemon is so short that we hear almost all of it in one Sunday.');
  if (/^(mon|tue|wed)$/.test(k)) out.push('On Monday, Tuesday, and Wednesday of Holy Week the hymnal gives the whole story of Jesus’ suffering and death from Matthew, Mark, and Luke in turn. John’s is read on Good Friday. So the Passion can be heard from all four Gospels in one week.', `A shorter reading from John may be used today in its place. It tells what Jesus said and did in the days before He died. The readings for this day are the same in all three years.`);
  else if (k === 'sat') out.push(`This is the day when the body of Jesus lay in the tomb. ${esv('Psalm 16')} says that God will not let His Holy One see decay, and Peter preached at Pentecost that David said this of Christ (${esv('Acts 2:25–31')}). The readings for this day are the same in all three years.`);
  else if (k === 'vig') out.push();
  else if (YEARLY.includes(k)) out.push('This Gospel is read on this day every year.');
  else if (SPECIAL[d.series + k]) out.push(SPECIAL[d.series + k]);
  else if (g === 'John') out.push(`${GOSPEL[d.series]} is the Gospel for this year, but today we hear from John. He has no year of his own, so he has a place in all three.`);
  else if (g === GOSPEL[d.series]) out.push(`The Gospel is from ${g}, the Gospel for this year.`);
  if (k === 'eve' || k === 'day') out.push(`The angels and the shepherds of ${esv('Luke 2:1–20')} have their own services, at midnight and at dawn on Christmas. Both are on the wheel beside this day.`);
  out.push(...why(d));
  if (MORE[k]) out.push(...MORE[k](d));
  if (k === 'thu') out.push(`The hymnal gives a second set of readings for this day, with the Passover and the washing of the disciples’ feet: ${['Exodus 12:1–14', '1 Corinthians 11:23–32', 'John 13:1–17, 31b–35'].map(esv).join('; ')}.`);
  if (k === 'palm') out.push(`When the service begins with a procession of palms, ${esv('John 12:12–19')} is read there first.`);
  if (/^(mon|tue|wed|sat|em|et|ew|peve|pmon|ptue)$/.test(k)) out.push('Not every congregation has a service on this day. The readings are also good to read at home.');
  if (/^(mid|dawn|vig|rise)$/.test(k)) out.push('Not every congregation has this service. The readings are also good to read at home.');
  if (k === 'thx') out.push('The service may be on the evening before.');
  const m = dt(d.n).getUTCMonth(), date = dt(d.n).getUTCDate();
  const own = (what, key) => `${what} is often kept on this Sunday. It has its own readings, and its own day on the wheel: ${READINGS.A[key].map(esv).join('; ')}.`;
  if (/^p\d/.test(k) && !wd(d.n) && m === 9 && date > 24) out.push(own('Reformation Day (October 31)', 'ref'));
  if (/^p\d/.test(k) && !wd(d.n) && m === 10 && date < 8) out.push(own('All Saints’ Day (November 1)', 'all'));
  if (why(d).length) out.push(OURS);
  return out.filter(Boolean);
}

/* ---- The view ---- */
const SEASON = { advent: 'Advent', christmas: 'Christmas', epiphany: 'Epiphany', lent: 'Lent', easter: 'Easter', pentecost: 'After Pentecost' };
/* The color of the day, where it is not the color of the season (Companion to the Services, Choice of Colors). White is gold on this page. */
const COLOR = { e: 'christmas', e1: 'christmas', tr: 'christmas', tri: 'christmas', thx: 'christmas', all: 'christmas', ref: 'red', peve: 'red', pmon: 'red', ptue: 'red', pen: 'red', palm: 'red', mon: 'red', tue: 'red', wed: 'red', thu: 'red', fri: 'black', sat: 'black' };   // Holy Week: the hymnal names scarlet or violet, and the wheel shows scarlet
const seasonName = d => /^(thx|ref|all)$/.test(d.key) ? '' : /^(peve|pen|pmon|ptue)$/.test(d.key) ? 'Pentecost' : /^(palm|mon|tue|wed|thu|fri|sat)$/.test(d.key) ? 'Holy Week' : SEASON[d.season];
const proper = d => /^p\d/.test(d.key) ? 'Proper ' + d.key.slice(1) : '';
let here = coming, series = seriesOf(Y);
const labels = d => d.key === 'vig' ? ['The Creation', 'The Flood', 'The Red Sea', 'Holy Gospel'] : [/^(Acts|Revelation)/.test(d.r[0]) ? 'First reading' : 'Old Testament', 'Psalm', /^Acts/.test(d.r[2]) ? 'Second reading' : 'Epistle', 'Holy Gospel'];
const TURN = 2 * Math.PI, turn = a => (a % TURN + TURN) % TURN;
let wy = null, A0 = 0, SPAN = 1, HW = 0, around = [];   // each year has a wheel of its own (the pastor’s wish): the church year that is shown, the day it begins, its length, and its days
const WIDE = 24;   // Holy Week has four times its room on the wheel, so that it can be seen and chosen (the pastor’s wish)
const angleOf = n => (n - A0 + WIDE * Math.min(1, Math.max(0, (n - HW) / 7))) / (SPAN + WIDE) * TURN, apart = (a, b) => turn(a - b + Math.PI) - Math.PI;   // angles run from the top, clockwise
const at = (a, r) => `${(200 + r * Math.sin(a)).toFixed(1)} ${(200 - r * Math.cos(a)).toFixed(1)}`;
let marks = null;
const MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
function drawWheel(y) {   // when the year changes; after this only the dot and the marks move
  const first = wy === null; wy = y; A0 = adventOf(y); SPAN = adventOf(y + 1) - A0; HW = easterOf(y + 1) - 7; around = days.filter(d => yearOf(d) === y);
  const pt = (n, r) => at(angleOf(n), r), b = A0 + SPAN, e = easterOf(y + 1), k = seriesOf(y);
  const band = (a, b, r1, r2) => { const big = angleOf(b) - angleOf(a) > Math.PI ? 1 : 0; return `M${pt(a, r2)}A${r2} ${r2} 0 ${big} 1 ${pt(b, r2)}L${pt(b, r1)}A${r1} ${r1} 0 ${big} 0 ${pt(a, r1)}Z`; };
  let s = '<circle class="year" cx="200" cy="200" r="147"/>';
  [[A0, utc(y, 12, 24), 'advent'], [utc(y, 12, 24), utc(y + 1, 1, 6), 'christmas'], [utc(y + 1, 1, 6), e - 46, 'epiphany'], [e - 46, e - 7, 'lent'], [e, e + 49, 'easter'], [e + 49, b, 'pentecost']].forEach(([p, q, n]) => s += `<path class="${n}" d="${band(p, q, 150, 172)}"/>`);
  s += `<path class="holy" d="${band(e - 7, e, 144, 178)}"><title>Holy Week</title></path>`;   // it stands out from the ring on both sides
  for (let i = 0; i < 12; i++) { const m = (11 + i) % 12 + 1, n = utc(i ? y + 1 : y, m, 1), [x, z] = pt(n + 14, 128).split(' '); s += `${n >= A0 ? `<path class="month-tick" d="M${pt(n, 140)}L${pt(n, 147)}"/>` : ''}<text class="month" x="${x}" y="${z}" dominant-baseline="central">${MON[m - 1]}</text>`; }
  s += around.filter(d => !wd(d.n) || /^(mon|tue|wed|thu|fri|sat)$/.test(d.key)).map(d => `<path class="${book(d.r[3]) === 'John' ? 'john' : 'tick'}" data-n="${d.n}"/>`).join('');
  s += `<text class="gospel" x="200" y="198">${GOSPEL[k]}</text><text class="series" x="200" y="222">Series ${k}</text><text class="series" x="200" y="242">${y} to ${y + 1}</text>`;
  $('wheel').innerHTML = s + '<circle id="ghost" r="7"/><g id="dot"><circle class="grab" r="32"/><circle class="mark" r="12"/></g>';
  marks = [...$('wheel').querySelectorAll('[data-n]')].map(el => ({ el, a: angleOf(+el.dataset.n), top: el.classList.contains('john') ? 190 : 182, up: -1 }));
  document.querySelectorAll('[data-wheel]').forEach(b => b.setAttribute('aria-pressed', b.dataset.wheel === k));
  if (!first && !matchMedia('(prefers-reduced-motion: reduce)').matches) $('wheel').animate([{ opacity: .3 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' });
}
/* The movement: the dot glides to its day, and the marks for the Sundays rise in a small wave beside the cursor. Nothing moves for a visitor who has asked the computer for less motion. */
const still = matchMedia('(prefers-reduced-motion: reduce)'), move = { dot: null, wave: 0, high: 0, last: 0, on: false };
let held = null, hover = null;   // the angle of the dot while it is dragged; the angle of the cursor over the wheel
function frame(t) {
  const dt = Math.min(50, t - move.last || 16), ease = ms => still.matches ? 1 : 1 - Math.exp(-dt / ms), d = days[here], goal = held ?? angleOf(d.n), near = held ?? hover;
  move.last = t;
  const left = apart(goal, move.dot ?? goal); move.dot = Math.abs(left) < .001 ? goal : move.dot + left * ease(held === null ? 110 : 25);
  if (near !== null) move.wave = move.high < .02 ? near : move.wave + apart(near, move.wave) * ease(45);
  const want = near === null || still.matches ? 0 : 1; move.high = Math.abs(want - move.high) < .01 ? want : move.high + (want - move.high) * ease(110);
  $('dot').setAttribute('transform', `translate(${at(move.dot, 161)})`);
  marks.forEach(m => { const w = apart(m.a, move.wave) / .13, up = Math.round(move.high * Math.exp(-w * w) * 50) / 50; if (up !== m.up) { m.up = up; m.el.setAttribute('d', `M${at(m.a, 176)}L${at(m.a, m.top + up * (197 - m.top))}`); m.el.style.strokeWidth = up ? (m.top === 190 ? 3 : 1.5) + up * 1.5 : ''; } });
  window.LECTIONARY?.turned?.();
  move.on = move.dot !== goal || move.high !== want || near !== null && Math.abs(apart(near, move.wave)) > .002;
  if (move.on) requestAnimationFrame(frame);
}
const stir = () => { if (!move.on) { move.on = true; move.last = 0; requestAnimationFrame(frame); } };
function wheel() {
  const first = !marks, d = days[here]; if (yearOf(d) !== wy) drawWheel(yearOf(d));
  if (first) frame(0); else stir();
}
function show() {
  const d = days[here], l = labels(d), same = d.n === today;
  document.documentElement.dataset.season = COLOR[d.key] || d.season;
  $('day-name').textContent = d.name;
  $('day-facts').innerHTML = `<li class="who">Series ${d.series}, the year of ${GOSPEL[d.series]}</li><li id="day-date">${WEEK[wd(d.n)]}, ${long(d.n)}</li>${[seasonName(d), proper(d)].filter(Boolean).map(t => `<li>${t}</li>`).join('')}${here === coming ? `<li>${same ? 'Today' : 'Coming up next'}</li>` : ''}`;
  $('day').innerHTML = `<div class="cols"><div class="bible"><h3>The readings</h3><dl class="four">${d.r.map((r, i) => `<div><dt>${l[i]}</dt><dd>${esv(r)}</dd></div>`).join('')}</dl></div>
    <div>${listen(d) ? `<h3>What to listen for</h3><p class="lead">${listen(d)}</p>` : ''}<h3>Why these readings</h3>${about(d).map(t => `<p class="why">${t}</p>`).join('')}</div></div>`;
  [['day-back', here - 1, 'The day before'], ['day-next', here + 1, 'The next day']].forEach(([id, i, w]) => { const o = days[i], b = $(id); b.style.visibility = o ? '' : 'hidden'; if (o) { b.lastElementChild.textContent = o.name; b.setAttribute('aria-label', `${w} in the list: ${o.name}`); } });
  $('return').hidden = here === coming;
  $('wheel').setAttribute('aria-valuenow', here + 1); $('wheel').setAttribute('aria-valuetext', `${d.name}, ${long(d.n)}`);
  wheel(); LECTIONARY.changed?.(); if (d.series !== series) { series = d.series; table(); }
}
function table() {
  const y = [Y0, Y0 + 1, Y0 + 2].find(y => seriesOf(y) === series);
  document.querySelectorAll('[data-series]').forEach(b => b.setAttribute('aria-pressed', b.dataset.series === series));
  $('table-title').textContent = `Series ${series}, the year of ${GOSPEL[series]}: ${long(adventOf(y))} to ${long(adventOf(y + 1) - 1)}`;
  let last = '';
  $('table').innerHTML = shown.filter(d => yearOf(d) === y).map(d => {
    const head = d.season !== last ? `<h4>${(last = d.season) === 'pentecost' ? 'Pentecost and the Sundays after it' : SEASON[last]}</h4>` : '';
    return `${head}<div class="line"><p><b>${d.name}</b><span>${wd(d.n) ? WEEK[wd(d.n)] + ', ' : ''}${short(d.n)}${proper(d) && ` (${proper(d)})`}</span></p><p>${[0, 1, 2, 3].map(i => esv(d.r[i])).join('; ')}</p></div>`;
  }).join('');
}
const go = i => { if (i >= 0 && i < days.length && i !== here) { here = i; show(); } };
$('day-back').addEventListener('click', () => go(here - 1)); $('day-next').addEventListener('click', () => go(here + 1));
$('return').addEventListener('click', () => go(coming));
$('wheel').addEventListener('keydown', e => { const to = { ArrowRight: here + 1, ArrowDown: here + 1, ArrowLeft: here - 1, ArrowUp: here - 1 }[e.key]; if (to !== undefined) { e.preventDefault(); go(to); } });
/* Tap the wheel, or drag around it. A mouse can drag from anywhere on the wheel; a finger drags the dot, so that the page still scrolls under it everywhere else. */
const spot = e => { const b = $('wheel').getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2; return { a: turn(Math.atan2(y, x) + Math.PI / 2), hub: Math.hypot(x, y) < b.width * .14 }; };
const far = (d, a) => Math.abs(apart(angleOf(d.n), a)) + (d.also ? 1e-6 : 0), nearest = a => around.reduce((x, d) => far(d, a) < far(x, a) ? d : x), pick = a => go(days.indexOf(nearest(a)));   // of two services on one date, the wheel gives the day’s own
let drag = null, dragged = false;
const over = a => { hover = a; $('ghost').classList.toggle('seen', a !== null); if (a !== null) $('ghost').setAttribute('transform', `translate(${at(angleOf(nearest(a).n), 161)})`); stir(); };
$('wheel').addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button) return;
  dragged = false; const p = spot(e), dot = !!e.target.closest('#dot');
  if (!dot && (p.hub || e.pointerType === 'touch')) return;
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, off: dot ? angleOf(days[here].n) - p.a : 0 };
});
$('wheel').addEventListener('pointermove', e => {
  const p = spot(e);
  if (!drag) { if (e.pointerType !== 'touch') over(p.hub ? null : p.a); return; }
  if (e.pointerId !== drag.id) return;
  if (!dragged) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 4) return; dragged = true; $('wheel').setPointerCapture(e.pointerId); $('wheel').classList.add('dragging'); over(null); }
  if (!p.hub) { held = turn(p.a + drag.off); pick(held); stir(); }
});
['pointerup', 'pointercancel'].forEach(t => $('wheel').addEventListener(t, e => { if (drag && e.pointerId !== drag.id) return; drag = held = null; $('wheel').classList.remove('dragging'); stir(); }));
$('wheel').addEventListener('pointerleave', () => over(null));
$('wheel').addEventListener('touchmove', e => { if (drag && e.cancelable) e.preventDefault(); }, { passive: false });
$('wheel').addEventListener('click', e => { if (dragged) { dragged = false; return; } const p = spot(e); if (!p.hub) pick(p.a); });
document.querySelectorAll('[data-series]').forEach(b => b.addEventListener('click', () => { series = b.dataset.series; table(); }));
/* Another year's wheel: it opens at the same day of that year, or at the day nearest to it. */
document.querySelectorAll('[data-wheel]').forEach(b => b.addEventListener('click', () => {
  const y = [Y0, Y0 + 1, Y0 + 2].find(y => seriesOf(y) === b.dataset.wheel), d = days[here]; if (seriesOf(yearOf(d)) === b.dataset.wheel) return;
  const pool = days.filter(x => yearOf(x) === y), off = d.n - adventOf(yearOf(d)); go(days.indexOf(pool.find(x => x.key === d.key) || pool.reduce((a, x) => Math.abs(x.n - adventOf(y) - off) < Math.abs(a.n - adventOf(y) - off) ? x : a)));
}));
document.querySelectorAll('[data-dates]').forEach(p => { const y = Y0 + 'ABC'.indexOf(p.dataset.dates); p.parentNode.classList.toggle('now', y === Y); p.textContent = `${long(adventOf(y))}, to ${long(adventOf(y + 1) - 1)}`; });
$('year-now').textContent = `We are now in Series ${seriesOf(Y)}, the year of ${GOSPEL[seriesOf(Y)]}. Series ${seriesOf(Y + 1)}, the year of ${GOSPEL[seriesOf(Y + 1)]}, begins on ${long(adventOf(Y + 1))}.`;
$('wheel').setAttribute('aria-valuemax', days.length);
table();
/* For the sparrow, which rides on the red dot: the day that is chosen, its month, where the dot is, and where the cursor is over the wheel. It hears of every change through `changed` and `turned`. */
window.LECTIONARY = { show, days, shown, about, listen, esv, tools: { Y, today, adventOf, easterOf, short, long, utc, wd, COLOR }, today: { is: todayIs(), sunday, on: sunday.n === today, date: short(sunday.n), color: COLOR[(days.find(x => x.n === today && !x.also) || {}).key] || (days.findLast(x => x.n <= today && !x.also) || days[0]).season, lent: (days.findLast(x => x.n <= today && !x.also) || days[0]).season === 'lent' }, to: d => { here = days.indexOf(d); show(); }, year: () => around, labels, now: () => ({ day: days[here], month: dt(days[here].n).getUTCMonth(), turn: move.dot ?? angleOf(days[here].n), near: held === null ? hover : null }),
  hover: e => over(e && !drag && e.pointerType !== 'touch' ? spot(e).a : null),
  grab: e => { if (drag || !e.isPrimary) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, off: angleOf(days[here].n) - spot(e).a }; dragged = true; $('wheel').setPointerCapture(e.pointerId); $('wheel').classList.add('dragging'); over(null); },
  tap: e => { const b = $('wheel').getBoundingClientRect(), near = Math.hypot(e.clientX - b.left - b.width / 2, e.clientY - b.top - b.height / 2) < b.width * .468; if (near) pick(spot(e).a); return near; } };   // a click on the marks at its feet is meant for the wheel
}
