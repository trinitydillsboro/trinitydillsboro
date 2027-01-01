/* Divine Service, Setting Three (Lutheran Service Book, page 184), as Trinity uses it.
   Much of what is said about a part is the same in every setting, so this file begins from Setting One (setting-one.js, deeper.js, whose.js, sparrow.js; it is loaded after them) and says only what is different here.
   rite: the words of the service themselves. The hymnal marks the text of Setting Three "Public domain" (page 990 of the ebook edition; the first printing of 2006 still had "© 1941 Concordia"), so they may be shown in full; the music is under copyright and is not shown. The lines break where the hymnal breaks them (the pastor, Dec 29, 2026: "I want to them have line breaks like in the hymnal"): \n begins a line, and two spaces after it set the line in by one step, four by two. What the hymnal gives only under notes is broken where the melody comes to rest. A small letter (c or p) means that the same speaker goes on, so no letter is printed. Psalm verses in ref/verse are set out the same way, half verse by half verse.
     Each line is [who, words]: P pastor, C congregation, A pastor or assistant, R a note about what happens. A new line (\n) in the words starts a new line on the page.
   Trinity's order for this setting comes from the bulletin of October 25, 2026 and the cue sheet for the pastor's microphone (the Creed follows the Gospel; the left-hand confession; everyone speaks the Lord's Prayer). */
(SERVICES => {
const ONE = SERVICES['setting-one'];
const from = (id, over = {}) => { const p = { ...ONE.parts.find(q => q.id === id), ...over }; Object.keys(p).forEach(k => p[k] === undefined && delete p[k]); return p; };
const THOU = 'The sung parts of this setting keep the “Thee” and “Thou” of the King James Bible. They are old words for “You,” and they fit the old melodies.';

const SERVICE = SERVICES['setting-three'] = {
  name: 'Divine Service, Setting Three', title: 'Walk through the Divine Service',
  brief: 'English-speaking Lutherans have used Setting Three since 1888. Its words are free for anyone to print, so each part shows them in full. Slide the mountain with your thumb, or tap a part.',
  intro: 'English-speaking Lutherans have used Setting Three since 1888, and many know it as “page 15” from the hymnal of 1941. Its words are free for anyone to print, so each part shows them here in full. Tap a point on the mountain, or take it step by step.',
  welcome: ONE.welcome,
  seasons: {
    advent: 'Blue. The Gloria in Excelsis is laid aside until Christmas.',
    christmas: 'White and gold. The angels’ song returns.',
    epiphany: 'Green, with white on the first and last Sundays.',
    lent: 'Violet. The Gloria in Excelsis and the Alleluia are laid aside until Easter.',
    easter: 'White and gold. The Gloria in Excelsis and the Alleluia return.',
    pentecost: 'Green for most of these Sundays. The service is sung in full.'
  },
  credit: 'The text of Setting Three is in the public domain (<i>Lutheran Service Book</i>, ebook edition, page 990). The music is not, so only the words are shown.',
  quiz: ['invocation', 'confession', 'introit', 'kyrie', 'hymn-of-praise', 'collect', 'readings', 'alleluia', 'gospel', 'creed', 'sermon', 'offertory', 'offering', 'prayer', 'preface', 'sanctus', 'lords-prayer', 'words', 'pax', 'agnus-dei', 'distribution', 'canticle', 'benedicamus', 'benediction'],
  unfair: { ...ONE.unfair, confession: ['offertory', 'kyrie'], offertory: ['confession', 'kyrie'], offering: ['post-communion', 'canticle', 'offertory'], canticle: ['pax', 'post-communion', 'offering', 'benediction'], distribution: ['words', 'post-communion'], words: ['distribution'], benedicamus: ['post-communion', 'hymn-of-praise', 'opening-hymn', 'alleluia'], alleluia: ['benedicamus', 'hymn-of-praise', 'sanctus'] },
  sections: ONE.sections,
  peaks: { word: 'gospel', sacrament: 'words' },
  parts: [
    from('opening-hymn', {
      why: 'God’s people have sung to Him since He brought Israel through the sea (Exodus 15). The hymnal calls this a hymn of invocation, a hymn that calls on God. At Trinity we stand for it, and we stay standing as God’s name is spoken.' }),

    from('invocation', { page: 'Page 184',
      rite: [['R', 'Anyone may make the sign of the cross here, in remembrance of Baptism.'], ['P', 'In the name of the Father and of the ✠ Son and of the Holy Spirit.'], ['C', 'Amen.']] }),

    from('confession', { page: 'Page 184',
      now: 'The pastor calls us to draw near to God and confess our sins. We tell God the truth about ourselves, each one saying “I.” Then the pastor, by Christ’s command, forgives our sins. That forgiveness is as sure as if Christ our Lord dealt with us Himself.',
      why: 'For most of the Church’s history this was not part of the service. It was a preparation for it, and that is why it comes first. The confession we speak here was used in the Lutheran churches of Saxony, in Germany, and the pastors who founded our church body brought it with them. The power to forgive is not the pastor’s own. Jesus gave His Church the authority to forgive sins in His name. The hymnal lets people kneel or stand here, and at Trinity we stand.',
      tip: 'There is a quiet pause before the confession, so that each of us can think of our own sins before God. The hymnal prints two confessions side by side. We use the one on the left.',
      ref2: 'Psalm 32:5', verse2: 'I acknowledged· my sin to You,· and my iniquity· I have not hidden.\n  I said, I will confess· my transgressions· to the LORD;· and You forgave· the iniquity of my sin.',
      rite: [['P', 'Beloved in the Lord! Let us draw near with a true heart and confess our sins unto God our Father, beseeching Him in the name of our Lord Jesus Christ to grant us forgiveness.'],
        ['P', 'Our help is in the name of the Lord,'], ['C', 'who made heaven and earth.'],
        ['P', 'I said, I will confess my transgressions unto the Lord,'], ['C', 'and You forgave the iniquity of my sin.'],
        ['R', 'Silence, for thinking on God’s Word and on our own lives.'],
        ['P', 'O almighty God, merciful Father,'],
        ['C', 'I, a poor, miserable sinner, confess unto You all my sins and iniquities with which I have ever offended You and justly deserved Your temporal and eternal punishment. But I am heartily sorry for them and sincerely repent of them, and I pray You of Your boundless mercy and for the sake of the holy, innocent, bitter sufferings and death of Your beloved Son, Jesus Christ, to be gracious and merciful to me, a poor, sinful being.'],
        ['P', 'Upon this your confession, I, by virtue of my office, as a called and ordained servant of the Word, announce the grace of God unto all of you, and in the stead and by the command of my Lord Jesus Christ I forgive you all your sins in the name of the Father and of the ✠ Son and of the Holy Spirit.'],
        ['C', 'Amen.']] }),

    from('introit', { page: 'Page 186',
      now: 'We enter with a psalm. Its verses change each week and tell us what the day is about. The pastor and the people speak them back and forth, and then we give glory to the Holy Trinity.',
      rite: [['R', 'The verses of the Introit are on the insert in the bulletin. After them:'], ['C', 'Glory be to the Father· and to the Son\n  and to the Holy Ghost;\nas it was in the beginning,\n  is now,· and ever shall be,· world without end. Amen.']] }),

    from('kyrie', { page: 'Page 186',
      now: 'We call to our Lord for help. Three times we sing for mercy: “Lord, have mercy upon us. Christ, have mercy upon us. Lord, have mercy upon us.”',
      why: 'The name is short for Kyrie eleison, Greek for “Lord, have mercy.” In parts of the ancient world people shouted it to their ruler as he came into a town. This is not a second confession of sins. We have just been forgiven, and now we bring our needs, and the needs of the world, to the One who can help. Churches once sang this prayer nine times. Luther had it sung three times in the German service he prepared in 1526, and the melody in this setting goes back to the one he used.',
      tip: 'It is short, and everyone sings all three lines together.',
      rite: [['C', 'Lord, have mercy upon us.\nChrist, have mercy upon us.\nLord, have mercy upon us.']] }),

    from('hymn-of-praise', { name: 'Gloria in Excelsis', say: 'GLOH-ree-ah in ek-SHELL-sees', page: 'Page 187', tip: undefined,
      seasons: {
        advent: { page: 'Resting until Christmas', rite: null, now: 'We go from the Kyrie straight on to the greeting and the prayer of the day. At Christmas we will sing the Gloria in Excelsis again. It begins with the angels’ song at Bethlehem.' },
        lent: { page: 'Resting until Easter', rite: null, now: 'We go from the Kyrie straight on to the greeting and the prayer of the day. At Easter we will sing the Gloria in Excelsis again. It begins with the angels’ song at Bethlehem.' } },
      ref2: undefined, verse2: undefined,
      now: 'We praise God for sending His Son. We sing the Gloria in Excelsis, which begins with the angels’ song at Bethlehem.',
      why: `The angels sang when Christ was born, and we take up their song because He comes to us here in His Word and His Supper. The Gloria was a morning hymn in the East by the 300s and was part of the service in the West by the 500s. ${THOU}`,
      notes: { advent: 'The Gloria rests in Advent, so that the angels’ song is fresh again at Christmas.', christmas: 'After resting in Advent, the angels’ song is back.', lent: 'The Gloria rests in Lent and returns at Easter.', easter: 'After resting in Lent, the Gloria is back.' },
      rite: [['P', 'Glory be to God on high:'],
        ['C', 'and on earth peace,· goodwill toward men.\nWe praise Thee,· we bless Thee,· we worship Thee,\nwe glorify Thee,· we give thanks to Thee,· for Thy great glory.\nO Lord God, heav’nly King,· God the Father Almighty.\nO Lord, the only-begotten Son,· Jesus Christ;\nO Lord God, Lamb of God,· Son of the Father,\nthat takest away· the sin of the world,· have mercy upon us.\nThou that takest away· the sin of the world,· receive our prayer.\nThou that sittest· at the right hand· of God the Father,· have mercy upon us.\nFor Thou only art holy;· Thou only art the Lord.\nThou only, O Christ,· with the Holy Ghost,\nart most high in the glory· of God the Father. Amen.']] }),

    from('collect', { page: 'Page 189',
      rite: [['P', 'The Lord be with you.'], ['C', 'And with thy spirit.'], ['P', 'Let us pray.'], ['R', 'The pastor prays the Collect of the Day.'], ['C', 'Amen.']] }),

    from('readings', { page: 'Page 190',
      rite: [['R', 'After each reading:'], ['A', 'This is the Word of the Lord.'], ['C', 'Thanks be to God.']] }),

    from('alleluia', { name: 'Alleluia', page: 'Page 190', ref: 'Revelation 19:1', verse: 'After these things I heard a great voice of many people in heaven, saying, “Alleluia! Salvation, and glory, and honor, and power, to the Lord our God.”',
      now: 'We stand and sing to welcome Christ, who is about to speak to us in the Gospel. In this setting the song is one word, sung three times.',
      notes: { lent: 'The Alleluia is laid aside in Lent. On Easter morning it comes back.', easter: 'After the quiet of Lent, the Alleluia is back.' },
      seasons: { lent: { name: 'Verse', plain: 'A verse before the Gospel', picture: null, rite: null,
        now: 'We stand to welcome Christ, who is about to speak to us in the Gospel. In Lent the Alleluia is laid aside. A verse from the Bible, chosen for the day, may be read or sung without it.',
        why: 'Alleluia is Hebrew for “Praise the LORD.” In Rome it was first a song for Easter, so in Lent the Church does without it and waits. When it comes back on Easter morning, we hear it as if for the first time.',
        ref: 'Joel 2:13', verse: 'Rend your heart, and not your garments, and turn to the LORD your God: for He is gracious and merciful, slow to anger, and of great kindness.' } },
      rite: [['C', 'Alleluia. Alleluia. Alleluia.']] }),

    from('gospel', { page: 'Page 190',
      rite: [['P', 'The Holy Gospel according to St. [Matthew, Mark, Luke, or John], the [number] chapter.'], ['C', 'Glory be to Thee, O Lord.'], ['R', 'After the reading:'], ['P', 'This is the Gospel of the Lord.'], ['C', 'Praise be to Thee, O Christ.']] }),

    from('creed', { page: 'Page 191',
      now: 'We have heard Christ speak in the Gospel. Now we say together what we believe, with Christians around the world and long before us.',
      why: 'The creed comes from the councils of Nicaea (325) and Constantinople (381), where the Church confessed from Scripture that the Son and the Holy Spirit are true God with the Father. Churches in the East began to say it in the service in the 500s, and Rome did so in 1014. In this setting it comes right after the Gospel, where it has stood in the West for a thousand years. The shorter Apostles’ Creed, which follows it in the hymnal, grew out of the creed used at baptisms in Rome.',
      rite: [['C', 'I believe in one God,\n  the Father Almighty,\n  maker of heaven and earth\n    and of all things visible· and invisible.'],
        ['c', 'And in one Lord Jesus Christ,\n  the only-begotten· Son of God,\n  begotten of His Father· before all worlds,\n  God of God, Light of Light,\n  very God of very God,\n  begotten, not made,\n  being of one substance· with the Father,\n  by whom all things· were made;\n  who for us men· and for our salvation· came down from heaven\n  and was incarnate· by the Holy Spirit· of the virgin Mary\n  and was made man;\n  and was crucified also for us· under Pontius Pilate.\n  He suffered and was buried.\n  And the third day· He rose again· according to the Scriptures\n    and ascended into heaven\n  and sits at the right hand· of the Father.\n  And He will come again· with glory· to judge both the living· and the dead,\n  whose kingdom· will have no end.'],
        ['c', 'And I believe in the Holy Spirit,\n  the Lord and giver of life,\n  who proceeds· from the Father and the Son,\n  who with the Father· and the Son together· is worshiped and glorified,\n  who spoke by the prophets.\n  And I believe· in one holy Christian· and apostolic Church,\n  I acknowledge one Baptism· for the remission of sins,\n  and I look· for the resurrection· of the dead\n  and the life ✠ of the world· to come. Amen.'],
        ['R', '“Us men” means all people. Where we say “Christian,” the ancient text has “catholic,” which means the whole Church as it confesses the whole Christian faith.']] }),

    from('hymn-of-the-day'),

    from('sermon', { page: 'Page 192',
      now: 'The pastor preaches God’s Word to us. The Law shows us our sin, and the Gospel gives us Christ and His forgiveness. The sermon ends with a blessing of peace.',
      rite: [['R', 'After the sermon:'], ['P', 'The peace of God, which passes all understanding, keep your hearts and minds in Christ Jesus.'], ['C', 'Amen.']] }),

    { id: 'offertory', plain: 'Create in me a clean heart', section: 1, name: 'Offertory', page: 'Page 192', posture: 'Stand', who: 'answer',
      now: 'We have heard God’s Word, and we answer with a prayer of King David. We ask God for a clean heart, for His Holy Spirit, and for the joy of being saved.',
      ref: 'Psalm 51:17', verse: 'The sacrifices of God· are a broken spirit:\n  a broken· and a contrite heart,· O God,· You will not despise.',
      why: `In the early Church a psalm was sung while the gifts were gathered and the altar was made ready for the Supper. Its verses changed from week to week. Luther set this part aside. In time Lutherans began to sing a few fixed verses in place of the changing ones, and from the 1600s on they often chose these from Psalm 51. In the 1800s they became a regular part of the service. They fit this place. The sermon has shown us our need, and the Lord’s Supper is still ahead. ${THOU}`,
      rite: [['C', 'Create in me· a clean heart, O God,\n  and renew a right spirit· within me.\nCast me not away· from Thy presence,\n  and take not· Thy Holy Spirit from me.\nRestore unto me the joy· of Thy salvation,\n  and uphold me· with Thy free spirit.· Amen.']] },

    from('offering', { name: 'Offering', page: 'Page 193', posture: 'Sit',
      now: 'We sit, and our gifts are gathered and brought forward.',
      ref: '2 Corinthians 9:7', verse: 'Each one, as he purposes in his heart, so let him give; not grudgingly, or of necessity: for God loves a cheerful giver.',
      why: 'In the early Church people brought gifts for the needy, along with bread and wine for the Supper. Our gifts are thanks and not payment. God does not need them, but our neighbors do, and so does the work of preaching the Gospel here and far away.',
      tip: 'Visitors are our guests. Please do not feel that you have to give.' }),

    from('prayer', { page: 'Page 193' }),

    from('preface', { page: 'Page 194',
      rite: [['P', 'The Lord be with you.'], ['C', 'And with thy spirit.'], ['P', 'Lift up your hearts.'], ['C', 'We lift them up unto the Lord.'], ['P', 'Let us give thanks unto the Lord, our God.'], ['C', 'It is meet and right so to do.'],
        ['R', 'The pastor goes on with a thanksgiving that changes with the season. It begins, “It is truly meet, right, and salutary,” and it ends, “evermore praising You and saying:” “Meet” is an old word for fitting, and “salutary” means good for us.']] }),

    from('sanctus', { page: 'Page 195',
      rite: [['C', 'Holy, holy, holy· Lord God of Sabaoth;\nheav’n and earth· are full of Thy glory.\nHosanna, hosanna,· hosanna in the highest.\nBlessed is He,· blessed is He,\n  blessed is He· that cometh· in the name of the Lord.\nHosanna, hosanna,· hosanna in the highest.'],
        ['R', 'Sabaoth (SAH-bay-oath) is Hebrew for the hosts, or armies, of heaven.']] }),

    from('lords-prayer', { page: 'Page 196',
      why: 'The Didache, a book of instruction from about the end of the first century, told Christians to pray this prayer three times a day. By the 300s it was being prayed at Communion. There we ask for daily bread and for forgiveness just before we come to the Lord’s table. In the hymnal the pastor may sing this prayer alone, and the people sing its last line. At Trinity we all speak it together.',
      tip: undefined,
      rite: [['C', 'Our Father who art in heaven,\n  hallowed be Thy name,\n  Thy kingdom come,\n  Thy will be done on earth\n    as it is in heaven;\n  give us this day· our daily bread;\n  and forgive us· our trespasses\n    as we forgive those\n    who trespass against us;\n  and lead us not· into temptation,\n  but deliver us from evil.\nFor Thine is the kingdom\n  and the power· and the glory\n  forever and ever. Amen.']] }),

    from('words', { page: 'Page 197', tip: undefined,
      rite: [['P', 'Our Lord Jesus Christ, on the night when He was betrayed, took bread, and when He had given thanks, He broke it and gave it to the disciples and said: “Take, eat; this is My ✠ body, which is given for you. This do in remembrance of Me.”'],
        ['p', 'In the same way also He took the cup after supper, and when He had given thanks, He gave it to them, saying: “Drink of it, all of you; this cup is the new testament in My ✠ blood, which is shed for you for the forgiveness of sins. This do, as often as you drink it, in remembrance of Me.”']] }),

    from('pax', { page: 'Page 197',
      rite: [['P', 'The peace of the Lord be with you always.'], ['C', 'Amen.']] }),

    from('agnus-dei', { page: 'Page 198',
      why: 'Agnus Dei is Latin for “Lamb of God.” John the Baptist pointed to Jesus with these words, and we sing them just before we receive His body and blood. The song comes from the East. It became part of the service at Rome just before the year 700, when many Christians from the East had fled there. This setting follows the German form that Lutherans have sung since the Reformation. It begins “O Christ,” so that we call on Him by name.',
      rite: [['C', 'O Christ, Thou Lamb of God,\n  that takest away· the sin of the world,\n  have mercy upon us.\nO Christ, Thou Lamb of God,\n  that takest away· the sin of the world,\n  have mercy upon us.\nO Christ, Thou Lamb of God,\n  that takest away· the sin of the world,\n  grant us Thy peace. Amen.']] }),

    from('distribution', { page: 'Page 199',
      rite: [['R', 'The pastor says to each person:'], ['P', 'Take, eat; this is the true body of our Lord and Savior Jesus Christ, given into death for your sins.'], ['P', 'Take, drink; this is the true blood of our Lord and Savior Jesus Christ, shed for the forgiveness of your sins.'],
        ['R', 'When all have received:'], ['P', 'The body and blood of our Lord Jesus Christ strengthen and preserve you in body and soul to life everlasting. Depart ✠ in peace.'], ['C', 'Amen.']] }),

    from('canticle', { name: 'Nunc Dimittis', plain: 'The song of Simeon', say: 'NUNK dih-MIH-tuss', page: 'Page 199', seasons: undefined, notes: undefined, ref2: undefined, verse2: undefined,
      now: 'We have received the Lord’s gift, and we sing the song of Simeon. Its Latin name, Nunc Dimittis, comes from its first words, “Now You let depart.”',
      why: `Simeon held the infant Jesus in his arms and was ready to go in peace. We have received the same Lord, and we can go in peace too. Among Lutherans, singing his song after Communion was rare until the 1840s, when the pastor Wilhelm Löhe put it in his order of service. It was already in the English hymn book of 1889, and it has been in every English hymnal of our church body. ${THOU}`,
      rite: [['C', 'Lord, now lettest Thou· Thy servant· depart in peace\n  according to Thy word,\nfor mine eyes· have seen Thy salvation,\n  which Thou hast prepared· before the face· of all people,\na light to lighten the Gentiles\n  and the glory· of Thy people Israel.'], ['c', 'Glory be to the Father· and to the Son\n  and to the Holy Ghost;\nas it was in the beginning,\n  is now,· and ever shall be,· world without end. Amen.']] }),

    from('post-communion', { name: 'Thanksgiving', plain: 'We give thanks before we go', page: 'Page 200', seasons: undefined, ref2: undefined, verse2: undefined,
      now: 'A verse from the Psalms calls us to give thanks, and we answer it. Then the pastor thanks God for His gift and asks Him to strengthen us through it as we go home.',
      why: 'Lutheran churches have long begun this prayer with a verse of thanks, and this verse, which opens Psalm 107, was one of the two used most often. The hymnal gives two prayers to follow it. The first is Luther’s own, from the German service he prepared in 1526. It looks both ways, up to God in faith and out to our neighbor in love.\nThe second comes from England in the 1200s, where the priest prayed it as he held the body of Christ. It thanks the Father for sending His Son and for giving us pardon and peace in the Sacrament. Then it asks Him to rule our hearts and minds by His Holy Spirit.',
      rite: [['A', 'O give thanks unto the Lord, for He is good,'], ['C', 'and His mercy endureth forever.'], ['A', 'Let us pray.'],
        ['A', 'We give thanks to You, almighty God, that You have refreshed us through this salutary gift, and we implore You that of Your mercy You would strengthen us through the same in faith toward You and in fervent love toward one another; through Jesus Christ, Your Son, our Lord, who lives and reigns with You and the Holy Spirit, one God, now and forever.'],
        ['C', 'Amen.'],
        ['R', 'The hymnal gives a second prayer that may be prayed in its place:'],
        ['A', 'O God the Father, the fountain and source of all goodness, who in loving-kindness sent Your only-begotten Son into the flesh, we thank You that for His sake You have given us pardon and peace in this Sacrament, and we ask You not to forsake Your children but always to rule our hearts and minds by Your Holy Spirit that we may be enabled constantly to serve You; through Jesus Christ, Your Son, our Lord, who lives and reigns with You and the Holy Spirit, one God, now and forever.'],
        ['C', 'Amen.']] }),

    { id: 'benedicamus', plain: 'Let us bless the Lord', section: 2, name: 'Salutation and Benedicamus', say: 'beh-neh-dih-KAH-moose', page: 'Page 201', posture: 'Stand', who: 'both',
      now: 'The pastor greets us once more with the Lord’s blessing, and we return it. Then we are called to bless the Lord, and we answer, “Thanks be to God.”',
      ref: 'Psalm 103:1', verse: 'Bless the LORD, O my soul:\n  and all that is within me,· bless His holy name.',
      why: 'Benedicamus is Latin for “Let us bless.” To bless the Lord is to speak well of Him and to thank Him for what He has done. Churches in what is now France seem to have ended the service with these words long ago, and Rome was using them by the 1000s. In 1523 Luther kept them for the end of the Lutheran service. The pastor has now said “The Lord be with you” three times: before the prayer of the day, before the great thanksgiving, and here before the blessing.',
      rite: [['P', 'The Lord be with you.'], ['C', 'And with thy spirit.'], ['A', 'Bless we the Lord.'], ['C', 'Thanks be to God.']] },

    from('benediction', { page: 'Page 202',
      now: 'God has the last word, and it is a blessing. The pastor puts the LORD’s name on us, and we answer with three Amens. Then we sit for the closing hymn, and we stand if its last stanza praises the Holy Trinity.',
      rite: [['P', 'The Lord bless you· and keep you.\nThe Lord make His face· shine upon you\n  and be gracious unto you.\nThe Lord lift up· His countenance upon you· and ✠ give you peace.'], ['C', 'Amen, amen, amen.']] }),
  ],
};

/* Look closer: as in Setting One, except where the words of this setting are different. */
const L = ONE.look, base = id => { const { advent, christmas, epiphany, lent, easter, pentecost, ...rest } = L[id]; return rest; };
SERVICE.look = Object.fromEntries(SERVICE.parts.filter(p => L[p.id]).map(p => [p.id, base(p.id)]));
Object.assign(SERVICE.look, {
  confession: { ...base('confession'),
    text: 'Before we confess, the pastor and the people say two verses from the Psalms. The first says where our help comes from (Psalm 124:8). In the second David says that he confessed, and that God forgave him (Psalm 32:5). God’s forgiveness is promised before we open our mouths, and that gives us the courage to tell the truth.\nWe name no single sin aloud here. Each of us says “I,” and each of us confesses “all my sins.” We do not point to our good days. We point to God’s boundless mercy and to the sufferings and death of His Son.\nJesus once told a paralyzed man that his sins were forgiven, and then He healed him to show that He has authority on earth to forgive. The people “glorified God, who had given such power to men” (Matthew 9:8). The hymnal also has a short order for confessing privately to the pastor and hearing the forgiveness of sins spoken to you alone (page 292).' },
  'hymn-of-praise': { ...L['hymn-of-praise'].christmas },
  alleluia: { ...base('alleluia'), lent: { sources: null, quote: null, also: 'Psalm 137:1–6; Psalm 130; Joel 2:12–17',
    text: 'When God’s people were captives in Babylon, they hung up their harps and asked, “How shall we sing the LORD’s song in a strange land?” (Psalm 137:4). In Lent we fast from one word of praise. It helps us feel that we are not home yet, and it makes us long for Easter.\nLent is still a time for coming back to God, and He gives us every reason to come. The prophet Joel says that He is “slow to anger, and of great kindness” (Joel 2:13).' } },
  sanctus: { ...base('sanctus'),
    text: L.sanctus.text.replace('The “hosts” in “LORD of hosts” are the armies of heaven.', 'Sabaoth is the Hebrew word for hosts, and the hosts are the armies of heaven.') },
  offertory: { also: 'Psalm 51; 2 Samuel 12:1–13; Ezekiel 36:25–27',
    text: 'David prayed these words after the worst days of his life. He had taken another man’s wife and had the man killed. Then the prophet Nathan told him a story about a rich man who stole a poor man’s lamb, and said, “You are the man” (2 Samuel 12:7). Psalm 51 is the prayer that followed.\nDavid does not ask God to help him do better. He asks God to create. In the Hebrew of the Old Testament that word is used only of what God does, as when He made the heavens and the earth. A clean heart is something only God can make.\nCenturies later God promised just that: “A new heart also will I give you, and a new spirit will I put within you” (Ezekiel 36:26).',
    quote: ['I believe that I cannot by my own reason or strength believe in Jesus Christ, my Lord, or come to Him; but the Holy Ghost has called me by the Gospel, enlightened me with His gifts, sanctified and kept me in the true faith.', 'Martin Luther, Small Catechism, on the Third Article of the Creed'] },
  pax: { ...base('pax'),
    text: L.pax.text.replace('We pray for it in the Kyrie, the pastor gives it to us here, we ask the Lamb of God for it, and it is the last word of the Benediction.', 'The pastor blesses us with it after the sermon, he gives it to us here, we ask the Lamb of God for it, Simeon departs in it, and it is the last word of the Benediction.') },
  'post-communion': { ...base('post-communion'),
    text: 'Jesus once healed ten lepers, and one of them came back, fell down at His feet, and gave Him thanks (Luke 17:15–16). In this prayer we do the same before we go home.\nThe verse we begin with opens Psalm 107. That psalm tells of people who were lost in the desert, locked in prison, sick, and caught in a storm at sea. Each time they cried to the LORD, and each time He saved them. After every rescue the psalm says the same thing: let them thank the LORD for His goodness.\nEach of the two prayers has its own way of giving thanks. The first is Luther’s. It asks that God’s gift would strengthen us in faith toward Him and in love toward one another. The second thanks the Father for sending His Son, and it asks Him to rule our hearts and minds by His Holy Spirit.',
    also: 'Psalm 107; Luke 17:11–19; Colossians 3:12–17' },
  benedicamus: { also: 'Psalm 103; Psalm 134; Ephesians 1:3–14',
    text: 'In the Bible blessing goes both ways. God blesses us, and that means He gives. We bless God, and that means we thank and praise Him for what He has given. Paul puts the two together in one sentence: “Blessed be the God and Father of our Lord Jesus Christ, who has blessed us with all spiritual blessings” (Ephesians 1:3).\nPsalm 103 shows how to do it. David tells his own soul to bless the LORD and not to forget His benefits. Then he lists them: God forgives, heals, redeems, and crowns us with mercy (Psalm 103:2–4).\nOur answer is one of the shortest prayers in the service, “Thanks be to God.” It is a good one to take home.' },
});
SERVICE.look.pax.text.includes('Simeon departs') && SERVICE.look.sanctus.text.includes('Sabaoth is') || console.warn('setting-three.js: a sentence of Setting One that this file rewrites has changed');

SERVICE.sources = { ...ONE.sources,
  benedicamus: ['Martin Luther, <i>An Order of Mass and Communion</i> (1523), <i>Luther’s Works</i> 53:30'] };
delete SERVICE.sources.thanksgiving;

/* The set-off blocks at the foot of "Look closer." */
const D = ONE.deep || {}, usual = id => Array.isArray(D[id]) ? D[id] : D[id].usual;
const THOU_ONLY = ['“Thou only”', 'Near its end the Gloria says to Jesus three times, “Thou only.” The angel Gabriel spoke much the same way to Mary. Her child would be holy, and He would be called the Son of God and the Son of the Highest (Luke 1:32, 35).\nMany things ask to be lord over us, such as money, fear, and other people’s opinions. When we sing “Thou only,” we are telling all of them that we already belong to someone.'];
const [PRAISE, , PEACE] = D['hymn-of-praise'].christmas, RESTED = D['hymn-of-praise'].advent[0];
SERVICE.deep = Object.fromEntries(SERVICE.parts.filter(p => D[p.id]).map(p => [p.id, usual(p.id)]));
Object.assign(SERVICE.deep, {
  confession: [
    ['“A poor, miserable sinner”', 'Today “miserable” usually means gloomy. Here it has its older meaning. It comes from the Latin word for pity, and a miserable sinner is one who needs mercy. The word is about where we stand before God. Our sorrow comes a little later in the prayer: “I am heartily sorry for them.”\n“Poor” tells where we stand too. We come with nothing in our hands to pay with. Jesus called such people blessed: “Blessed are the poor in spirit: for theirs is the kingdom of heaven” (Matthew 5:3).'],
    ['“Temporal and eternal”', 'Temporal means in time, in this life. Eternal means forever. The confession says that our sins have earned punishment both now and forever. Those are hard words, and we say them without softening them.\nWe can say them because of what comes next. We ask God to be merciful for the sake of “the holy, innocent, bitter sufferings and death” of His Son. Christ bore what we had earned, and in the pastor’s next words God forgives us.'],
    D.confession[2]],
  kyrie: [usual('kyrie')[0],
    ['How the prayer grew and shrank', 'In the churches of the East the people answered a long list of prayers with “Lord, have mercy.” Near the end of the 400s a list like that was used in Rome. About a hundred years later Pope Gregory had only the answer sung on most days, and it came to be sung nine times in all. Luther cut the nine down to three in his German service.\nSetting Three keeps Luther’s three. Setting One, which Trinity also uses, has gone back to a list of prayers with this answer.'],
    usual('kyrie')[3]],
  'hymn-of-praise': { usual: [PRAISE, THOU_ONLY, PEACE], advent: [RESTED, PEACE, THOU_ONLY], lent: [RESTED, PEACE, THOU_ONLY] },
  collect: [usual('collect')[0], usual('collect')[1],
    ['Our answer to the pastor', 'We answer the greeting, “And with thy spirit.” That is the old form. Some of the other services in our hymnal say, “And also with you.”\nAround the year 400 John Chrysostom, a famous preacher in the East, told his people what they were saying. Their answer was a reminder that none of this is done by the pastor’s own power. The Holy Spirit is at work. So these few words are a prayer for the pastor, just before he prays for you.', usual('collect')[2][2]]],
  alleluia: { usual: D.alleluia.usual, lent: [D.alleluia.lent[0], D.alleluia.lent[2]] },
  offertory: [
    ['Why this prayer comes here', 'The sermon has just shown us ourselves, and it has shown us Christ. A prayer for a clean heart is the right answer to both.\nThe Lord’s Supper is still ahead of us. David asks to be kept in God’s presence and to have the joy of salvation given back. In a few minutes Christ will come to us with His body and blood, and that prayer will be answered.'],
    ['“Thy free spirit”', 'The last line asks God to hold us up with His “free spirit.” The Hebrew word means willing or generous. Some Bibles take it as a name for God’s Spirit, who gives freely. Others take it as a willing spirit in us, one that is glad to do what God wants.\nBoth are true, and the second comes from the first. When God’s Spirit holds us up, we begin to want what He wants.'],
    ['A psalm for every day', 'Psalm 51 is one of seven psalms that Christians have long prayed when they are sorry for their sins. The others are Psalms 6, 32, 38, 102, 130, and 143.\nYou do not have to wait for Sunday. These three verses are short enough to learn by heart, and they make a good prayer at the start of any day.']],
  offering: [usual('offering')[0], usual('offering')[1]],
  'lords-prayer': [usual('lords-prayer')[0], usual('lords-prayer')[1],
    ['Before the Words or after?', 'Lutherans have prayed it in both places. In Setting Three it comes before the Words of Our Lord. The Lutherans who put this service into English in the 1880s looked at the Lutheran services of the 1500s and found that the weightier ones had it here.\nThen the prayer is like grace before a meal. We ask our Father for daily bread and for forgiveness, and then we hear His Son say what He gives us to eat and to drink.']],
  words: usual('words').slice(0, 3),   // the fourth is about “Amen. Come, Lord Jesus,” which only Setting One has here
  pax: usual('pax').map(([h, t, ...from]) => [h, t.replace('“And also with you.”', '“And with thy spirit.”'), ...from]),
  canticle: D.canticle.usual,
  benedicamus: [
    ['How services once ended', 'In the old service at Rome a deacon ended things by telling the people that they were dismissed. On some days, as in Advent and Lent, the call to bless the Lord was used in its place.\nIn 1523 Luther wrote that these words should take the place of the dismissal. That made them the ending for the whole year. So the last thing we are asked to do in church is to bless the Lord, and we answer with thanks.', 'Martin Luther, <i>An Order of Mass and Communion</i> (1523), <i>Luther’s Works</i> 53:30'],
    ['The same call in the morning and the evening', 'Matins and Vespers in the hymnal end with the same call, in slightly newer words: “Let us bless the Lord.” The answer is the same too.\nA Christian can end any prayer this way, and any day.']],
});
delete SERVICE.deep.thanksgiving;

/* Whose words are these? and How old is it? */
const W = window.WHOSE && window.WHOSE['setting-one'];
if (W) { const ids = new Set(SERVICE.parts.map(p => p.id)), keep = o => Object.fromEntries(Object.entries(o).filter(([k]) => ids.has(k)));
  window.WHOSE['setting-three'] = {
    quiz: [...W.quiz.filter(id => ids.has(id) && id !== 'offering'), 'offertory'],
    parts: { ...keep(W.parts),
      confession: ['[King David] wrote the verse about confessing and being forgiven, after he had kept silent about his sin for a long time. [Jesus] gave the authority to forgive sins on Easter evening, when He breathed on His disciples.', 'Psalm 32:3–5; John 20:21–23'],
      'hymn-of-praise': { usual: W.parts['hymn-of-praise'].usual, advent: null, lent: null },
      alleluia: { usual: ['[The singers of Israel] began and ended many psalms with this word. [The apostle John] heard a great crowd in heaven shout it.', 'Psalm 150; Revelation 19:1–6'], lent: null },
      offertory: ['[King David] prayed these words after the prophet Nathan had shown him his sin.', 'Psalm 51:10–12; 2 Samuel 12:1–13'],
      offering: null,
      canticle: W.parts.canticle.usual,
      'post-communion': ['[The singers of Israel] began several psalms with the verse we begin with here. King David had it sung on the day the ark of God came to Jerusalem.', 'Psalm 107:1; 1 Chronicles 16:34'],
      benedicamus: ['[King David] began a psalm by telling his own soul to bless the LORD. Here we say the same thing to one another.', 'Psalm 103:1–2'] },
    ages: { ...keep(W.ages),
      confession: [0, 'Words from the Psalms', 'The opening verses are from Psalms 124 and 32. The confession itself comes from the Lutheran churches of Saxony.'],
      kyrie: [1, 'Words from the Gospels', 'People cried these words to Jesus. Luther had them sung three times in his German service of 1526.'],
      'hymn-of-praise': W.ages['hymn-of-praise'].usual,
      alleluia: { usual: W.ages.alleluia.usual, lent: [0, 'Words from the Bible', 'The verse is chosen for the day. The Alleluia waits for Easter.'] },
      offertory: [0, 'Words from Psalm 51', 'David prayed these words about a thousand years before Christ. Lutherans have often sung them near this place in the service since the 1600s.'],
      offering: [1, 'Since the apostles', 'The first Christians brought gifts for the needy.'],
      canticle: W.ages.canticle.usual,
      'post-communion': [4, 'From 1526', 'The first of the two prayers is Luther’s own, from his German service of 1526.'],
      benedicamus: [3, 'From the Middle Ages', 'Rome was ending some services with these words by the 1000s. Luther kept them in 1523.'] } }; }

/* The sparrow: what is different from Setting One. */
if (typeof SPARROW !== 'undefined') {
  Object.assign(SPARROW.does, { offertory: 'sings' });
  Object.assign(SPARROW.says, {
    'setting-three-hymn-of-praise': { usual: SPARROW.says['hymn-of-praise'].usual, advent: SPARROW.says['hymn-of-praise'].advent, lent: SPARROW.says['hymn-of-praise'].lent },
    'setting-three-canticle': SPARROW.says.canticle.usual,
    'setting-three-benedicamus': ['“Bless the LORD, O my soul.”<small>Psalm 103:1</small>', 'Thank You, Lord!'],
    offertory: ['King David prayed these words first.', 'A clean heart is a gift. I am asking for one too.'] });
  Object.assign(SPARROW.hunt, {
    'setting-three-hymn-of-praise': { usual: SPARROW.hunt['hymn-of-praise'].usual, advent: SPARROW.hunt['hymn-of-praise'].advent, lent: SPARROW.hunt['hymn-of-praise'].lent },
    'setting-three-canticle': SPARROW.hunt.canticle.usual,
    'setting-three-kyrie': 'We ask for mercy three times. Whose name is in the middle?',
    'setting-three-benediction': 'How many times do we sing “Amen” at the very end? Count on your fingers.',
    offertory: 'Listen for the word “joy.” We ask God to give it back to us.' });
}
})(window.SERVICES = window.SERVICES || {});
