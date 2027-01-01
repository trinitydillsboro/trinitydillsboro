/* Divine Service, Setting One. Every word a reader sees about a part of the service is here.
   To add another service, make a file like this one, add its script to index.html, and list it in the chooser there.
   who: give (God speaks and gives), answer (we pray and praise), both.
   plain: the same part in everyday words.
   rest: seasons in which the part is laid aside. notes: what changes in a season.
   why: a new line (\n) starts a new paragraph.
   seasons: words that take the place of the usual ones in a season (null leaves something out).
   rite: the words of the service themselves, as lines of [who, words] (see setting-three.js). In Setting One only the words that are common property are given (the pastor, Dec 29, 2026: "Just add the free parts"): the Invocation, the Gloria Patri after the Introit (the pastor, the same evening: "add that"; Setting One has it in the newer wording, "is now, and will be forever"), the people's answer in the Kyrie, the Nicene Creed, the Words of Our Lord and the Lord's Prayer. The Creed, the Words and the Lord's Prayer read word for word as in Setting Three, whose text the hymnal calls public domain (page 990). The rest of Setting One is claimed by the hymnal, by ICET or by Lutheran Book of Worship and is not printed. */
(SERVICES => {
const GLORIA = {   // the Hymn of Praise when we sing only the Gloria
  page: 'Page 154', tip: null, ref2: null,
  now: 'We praise God for sending His Son. We sing the Gloria in Excelsis, which begins with the angels’ song at Bethlehem.',
  why: 'The angels sang when Christ was born, and we take up their song because He comes to us here in His Word and His Supper. The Gloria was a morning hymn in the East by the 300s and was part of the service in the West by the 500s.'
};
const NUNC = {   // the canticle after Communion when we sing only Simeon's song
  page: 'Page 165', ref2: null,
  now: 'We have received the Lord’s gift, and we sing Simeon’s song, the Nunc Dimittis (NUNK dih-MIH-tuss).',
  why: 'Simeon held the infant Jesus in his arms and was ready to go in peace. We have received the same Lord, and we can go in peace too. Among Lutherans, singing his song after Communion was rare until the 1840s, when the pastor Wilhelm Löhe put it in his order of service. It was already in the English hymn book of 1889, and it has been in every English hymnal of our church body.'
};
/* The three prayers after Communion. The seasons follow the LSB Companion to the Services, but Trinity uses the third for Advent, the second for Christmas, and the first for Lent.
   fits: why the prayer suits the season. ref2, verse2: a passage for the season. more: something added to its history. */
const COLLECT_1 = (fits, ref2, verse2, more = '') => ({ ref2, verse2,
  now: 'We thank God for refreshing us with this gift, and we ask Him to strengthen us through it, in faith toward Him and in love toward one another.',
  why: `The hymnal gives three prayers here, and in this season we usually pray the first. ${fits}\nLuther wrote this prayer for the German service he prepared in 1526, and Lutherans have prayed it after Communion more than any other. ${more}`
});
const COLLECT_2 = (fits, ref2, verse2) => ({ ref2, verse2,
  now: 'We thank the Father for sending His Son and for giving us pardon and peace in the Sacrament. Then we ask Him to rule our hearts and minds by His Holy Spirit.',
  why: `The hymnal gives three prayers here, and in this season we usually pray the second. ${fits}\nThe prayer comes from England in the 1200s, where the priest prayed it as he held the body of Christ. It has been in our church body’s hymnals since 1941.`
});
const COLLECT_3 = (fits, ref2, verse2) => ({ ref2, verse2,
  now: 'In this Supper God already gives us a taste of the feast in heaven. We ask Him to hold us in the faith until Christ returns and we sit down at that feast with all the saints.',
  why: `The hymnal gives three prayers here, and in this season we usually pray the third. ${fits}\nThis is the newest of the three prayers, written for a hymnal supplement our church body published in 1998.`
});
const SERVICE = SERVICES['setting-one'] = {
  name: 'Divine Service, Setting One', title: 'Walk through the Divine Service',
  credit: 'These are words that belong to all Christians, so they are free to print. Most of the other words of Setting One are under copyright. For those, the page number shows where to find them in <i>Lutheran Service Book</i>.',
  brief: 'In the Divine Service God serves us with His Word and with Christ’s body and blood, and we answer with prayer and praise. Slide the mountain with your thumb, or tap a part.',   // on a phone, so that the mountain shows on the first screen
  intro: 'In the Divine Service God serves us. He speaks to us in His Word, Christ gives us His body and blood, and we answer with prayer and praise. Tap a point on the mountain, or take it step by step.',
  welcome: 'Worship begins at 10:00 on Sunday. If you come early, you will find prayers inside the front cover of the hymnal to help you get ready. The bulletin gives the order of the service, with page numbers in the hymnal, and an asterisk (*) means we stand. Please sit whenever you need to. You are welcome to sing, to speak along, or simply to listen.',
  seasons: {
    advent: 'Blue. The Hymn of Praise is laid aside until Christmas.',
    christmas: 'White and gold. The angels’ song returns.',
    epiphany: 'Green, with white on the first and last Sundays.',
    lent: 'Violet. The Hymn of Praise and the Alleluia are laid aside until Easter.',
    easter: 'White and gold. The Alleluia returns.',
    pentecost: 'Green for most of these Sundays. The service is sung in full.'
  },
  /* The game: the parts whose passages are asked about, and a part too close to the right answer to be offered beside it. */
  quiz: ['invocation', 'confession', 'introit', 'kyrie', 'hymn-of-praise', 'collect', 'readings', 'alleluia', 'gospel', 'sermon', 'creed', 'prayer', 'offering', 'preface', 'sanctus', 'words', 'lords-prayer', 'pax', 'agnus-dei', 'distribution', 'canticle', 'benediction'],
  /* Parts that would be an unfair choice beside the right one, because the passage fits them nearly as well. */
  unfair: { collect: ['benediction'], canticle: ['pax', 'post-communion', 'offering'], 'agnus-dei': ['hymn-of-praise'], 'hymn-of-praise': ['agnus-dei', 'sanctus'], sanctus: ['hymn-of-praise'], introit: ['opening-hymn'], readings: ['gospel', 'sermon'], gospel: ['readings', 'sermon', 'creed'], sermon: ['readings', 'gospel'],
    creed: ['gospel'], prayer: ['collect', 'kyrie'], kyrie: ['prayer'], words: ['thanksgiving', 'distribution'], distribution: ['words', 'thanksgiving', 'post-communion'], offering: ['post-communion', 'canticle'] },
  sections: ['Preparation', 'The Service of the Word', 'The Service of the Sacrament'],
  peaks: { word: 'gospel', sacrament: 'words' },
  parts: [
    { id: 'opening-hymn', plain: 'We gather and sing', section: 0, name: 'Opening Hymn', page: 'Number in the bulletin', posture: 'Stand', who: 'answer',
      now: 'We come from our homes and our work, and we sing with one voice. The hymn often fits the season or asks God to be with us.',
      ref: 'Psalm 95:1', verse: 'O come, let us sing· to the LORD;\n  let us make a joyful noise· to the rock· of our salvation.',
      why: 'God’s people have sung to Him since He brought Israel through the sea (Exodus 15). At Trinity we stand for this hymn, and we stay standing as God’s name is spoken.',
      tip: 'Hymns have numbers and the services have page numbers. The services are near the front of the hymnal, and the hymns come after them.' },

    { id: 'invocation', rite: [["R", "Anyone may make the sign of the cross here, in remembrance of Baptism."], ["P", "In the name of the Father and of the ✠ Son and of the Holy Spirit."], ["C", "Amen."]],
      plain: 'In God’s name', section: 0, name: 'Invocation', page: 'Page 151', posture: 'Stand', who: 'give',
      now: 'The service begins with God’s name. The pastor speaks the name of the Father and of the Son and of the Holy Spirit, and we say “Amen.”',
      ref: 'Matthew 28:19', verse: 'Go therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Spirit.',
      why: 'These words are spoken over everyone who is baptized. There God puts His name on us and makes us His own, and so we come to Him as His children. The sign of the cross, which anyone may make here, is a reminder of Baptism. God’s name comes at the end of the service too, when it is put on us again in the Benediction.',
      tip: 'Some people make the sign of the cross here and some do not. Either is fine.',
      picture: ['baptism-of-jesus', 'John baptizes Jesus in the Jordan while the Holy Spirit comes down as a dove.'] },

    { id: 'confession', plain: 'We confess, and God forgives', section: 0, name: 'Confession and Absolution', page: 'Page 151', posture: 'Stand', who: 'both',
      now: 'We tell God the truth: we are sinners, and we cannot free ourselves. Then the pastor, by Christ’s command, forgives our sins. That forgiveness is as sure as if Christ our Lord dealt with us Himself.',
      ref: 'John 20:22–23', verse: 'Receive the Holy Spirit. If you forgive the sins of any, they are forgiven them; if you retain the sins of any, they are retained.',
      why: 'For most of the Church’s history this was not part of the service. It was a preparation for it, and that is why it comes first. The power to forgive is not the pastor’s own. Jesus gave His Church the authority to forgive sins in His name. The hymnal lets people kneel or stand here, and at Trinity we stand.',
      tip: 'There is a quiet pause before the confession, so that each of us can think of our own sins before God.',
      picture: ['paralyzed-man', 'Jesus forgives and heals a man who could not walk. His friends let him down through the roof.'] },

    { id: 'introit', rite: [["R", "The verses of the Introit are on the insert in the bulletin. After them:"], ["C", "Glory be to the Father· and to the Son\n  and to the Holy Spirit;\nas it was in the beginning,\n  is now,· and will be forever. Amen."]],
      plain: 'The entrance psalm', section: 1, name: 'Introit', say: 'in-TRO-it', page: 'Page 152', posture: 'Stand', who: 'answer',
      now: 'We enter with a psalm. Its verses change each week and tell us what the day is about.',
      ref: 'Psalm 43:4', verse: 'Then I will go· to the altar of God,· to God my exceeding joy;\n  yes, upon the harp· I will praise You,· O God my God.',
      why: 'The word comes from the Latin for “enter.” By the 400s or 500s a psalm was sung in Rome while the ministers came in, and over time it was shortened to a few verses. In the West the “Glory be to the Father” was added after it, partly to confess that the Son is true God with the Father, because some denied it.',
      tip: 'The words are on the insert in your bulletin.',
      notes: { lent: 'By an old custom, the “Glory be to the Father” after the psalm is left out in Holy Week.' } },

    { id: 'kyrie', rite: [["R", "The pastor sings four short prayers: for peace, for our salvation, for the whole world and the Church, and for this house and all who worship here. After each one we sing:"], ["C", "Lord, have mercy."], ["R", "The pastor asks the Lord once more to help and defend us, and we sing:"], ["C", "Amen."]],
      plain: 'Lord, have mercy', section: 1, name: 'Kyrie', say: 'KIH-ree-ay', page: 'Page 152', posture: 'Stand', who: 'answer',
      now: 'We call to our King for help: for peace, for the Church, for the whole world, and for everyone gathered here. After each prayer we sing, “Lord, have mercy.”',
      ref: 'Mark 10:47', verse: 'And when he heard that it was Jesus of Nazareth, he began to cry out, and say, “Jesus, Son of David, have mercy on me.”',
      why: 'The name is short for Kyrie eleison, Greek for “Lord, have mercy.” In parts of the ancient world people shouted it to their ruler as he came into a town. This is not a second confession of sins. We have just been forgiven, and now we bring the needs of the world to the One who can help. This longer form, with its list of prayers, comes from the churches of the East.',
      tip: 'The pastor sings or speaks a line and everyone answers. By the second one you will know your part.' },

    { id: 'hymn-of-praise', plain: 'Glory to God in the highest', section: 1, name: 'Hymn of Praise', page: 'Page 154 or 155', posture: 'Stand', who: 'answer', rest: ['advent', 'lent'],
      now: 'We praise God for sending His Son. We sing either the Gloria in Excelsis, which begins with the angels’ song at Bethlehem, or “This Is the Feast,” which comes from the songs of heaven in Revelation.',
      ref: 'Luke 2:14', verse: 'Glory to God in the highest, and on earth peace, good will toward men.',
      ref2: 'Revelation 5:12', verse2: 'Worthy is the Lamb that was slain to receive power, and riches, and wisdom, and strength, and honor, and glory, and blessing.',
      why: 'The Gloria was a morning hymn in the East by the 300s and was part of the service in the West by the 500s. “This Is the Feast” is much younger. John Arthur, a Lutheran pastor, wrote it about 1970. At Trinity we sing it in the Easter season, on All Saints’ Day, and on the last Sundays of the church year.',
      tip: 'The bulletin tells you which of the two we are singing.',
      notes: { advent: 'The Hymn of Praise rests in Advent, so that the angels’ song is fresh again at Christmas.', christmas: 'After resting in Advent, the angels’ song is back.', lent: 'The Hymn of Praise rests in Lent and returns at Easter.', easter: 'In these fifty days we sing “This Is the Feast,” a song to the Lamb who was slain and lives.', pentecost: 'We sing the Gloria for most of this season, and “This Is the Feast” on All Saints’ Day and the last Sundays of the church year.' },
      seasons: { christmas: GLORIA, epiphany: GLORIA,
        advent: { page: 'Resting until Christmas', tip: null, now: 'We go from the Kyrie straight on to the greeting and the prayer of the day. At Christmas we will praise God again with the Gloria in Excelsis, which begins with the angels’ song at Bethlehem.' },
        lent: { page: 'Resting until Easter', tip: null, now: 'We go from the Kyrie straight on to the greeting and the prayer of the day. At Easter we will praise God again, with “This Is the Feast,” which comes from the songs of heaven in Revelation.' },
        easter: {
        plain: 'This is the feast', page: 'Page 155', tip: null,
        now: 'We sing “This Is the Feast.” Its words come from the songs of heaven in Revelation, where the angels and all creation praise the Lamb.',
        ref: 'Revelation 5:12', verse: 'Worthy is the Lamb that was slain to receive power, and riches, and wisdom, and strength, and honor, and glory, and blessing.', ref2: null,
        why: 'Easter is the feast of Christ’s victory, and in this song we join heaven in praising Him for it. John Arthur, a Lutheran pastor, wrote it about 1970. At Trinity we also sing it on All Saints’ Day and on the last Sundays of the church year.' } } },

    { id: 'collect', plain: 'The greeting and the prayer of the day', section: 1, name: 'Salutation and Collect', say: 'KAH-lekt', page: 'Page 156', posture: 'Stand', who: 'both',
      now: 'The pastor gives us the Lord’s blessing, “The Lord be with you,” and we return it. Then he gathers everyone’s prayers into one short prayer for the day.',
      ref: 'Ruth 2:4', verse: 'And, behold, Boaz came from Bethlehem, and said to the reapers, “The LORD be with you.” And they answered him, “The LORD bless you.”',
      why: 'This greeting is as old as Boaz and his workers, and it was in the service by the early 200s. When we return the blessing, we ask the Lord to be with our pastor in the work that pastors are given to do. The prayer is called a collect because it collects the prayers of all. Many collects are more than a thousand years old. Many follow one pattern: call on God, remember what He has done, ask for one thing, say what it is for, and end in Jesus’ name.' },

    { id: 'readings', plain: 'God’s Word is read', section: 1, name: 'Old Testament and Epistle', page: 'Page 156', posture: 'Sit', who: 'give',
      now: 'God speaks to us. We hear first from the Old Testament. Then the pastor reads the Gradual, a few short verses from the Bible, and after it we hear from the letters of the apostles.',
      ref: 'Luke 4:16', verse: 'And He came to Nazareth, where He had been brought up; and, as His custom was, He went into the synagogue on the Sabbath day, and stood up to read.',
      why: 'The Scriptures were read aloud in the synagogue, where Jesus Himself was a reader, and the first Christians kept on reading them when they met. About the year 150, Justin Martyr wrote that the prophets and the writings of the apostles were read at the Sunday service. We sit to learn, as Mary sat at Jesus’ feet and heard His word (Luke 10:39).\nThe Gradual (GRAD-joo-ul) was once a whole psalm, sung between the readings. Over time it was shortened to a few verses. Its name probably comes from the Latin word for “step,” because the singer stood on a step.',
      tip: 'The readings are printed on the insert, so you do not need to bring a Bible or find the place.',
      notes: { easter: 'In the Easter season the first reading usually comes from the Acts of the Apostles.' },
      seasons: { easter: { now: 'God speaks to us. In this season we usually hear first from Acts, which tells what the risen Christ did through His apostles. Then the pastor reads the Gradual, a few short verses from the Bible, and after it we hear from the apostles’ own writings.' } },
      picture: ['boy-jesus', 'The boy Jesus sits among the teachers in the temple, hearing them and asking questions.'] },

    { id: 'alleluia', plain: 'Praise the LORD', section: 1, name: 'Alleluia and Verse', page: 'Page 156', posture: 'Stand', who: 'answer',
      now: 'We stand and sing to welcome Christ, who is about to speak to us in the Gospel.',
      ref: 'John 6:68', verse: 'Then Simon Peter answered Him, “Lord, to whom shall we go? You have the words of eternal life.”',
      why: 'Alleluia is Hebrew for “Praise the LORD.” It rings through the later Psalms and then is heard again in heaven, in Revelation 19. In Rome it was first a song for Easter, and it still has the sound of Easter in it.',
      notes: { lent: 'The Alleluia is laid aside in Lent. In its place we sing the Tract, a verse from Joel 2:13 that calls us to return to the LORD, “for He is gracious and merciful.” On Easter morning the Alleluia comes back.', easter: 'After the quiet of Lent, the Alleluia is back.' },
      seasons: { lent: { name: 'Tract', plain: 'Return to the LORD', page: 'Page 157', picture: null,
        now: 'We stand and sing to welcome Christ, who is about to speak to us in the Gospel. In Lent we sing the Tract in place of the Alleluia.',
        why: 'Alleluia is Hebrew for “Praise the LORD.” In Rome it was first a song for Easter, so in Lent the Church does without it and waits. The Tract takes its place. For hundreds of years a Tract was several verses of a psalm, sung straight through. Ours is one verse from the prophet Joel.', ref: 'Joel 2:13', verse: 'Rend your heart, and not your garments, and turn to the LORD your God: for He is gracious and merciful, slow to anger, and of great kindness.' } },
      picture: ['women-at-the-tomb', 'The angel tells the women that Jesus is risen.'] },

    { id: 'gospel', plain: 'Christ speaks to us', section: 1, name: 'Holy Gospel', page: 'Page 157', posture: 'Stand', who: 'give',
      now: 'Now we hear Jesus’ own words and what He did for us. Before and after the reading we sing to Him, not only about Him, because He is here and speaking to us.',
      ref: 'John 20:31', verse: 'But these are written, that you may believe that Jesus is the Christ, the Son of God, and that believing you may have life through His name.',
      why: 'This is the first summit of the service. Everything before it leads up to the words and works of Jesus. Christians were standing for the Gospel by the 300s. Kings are said to have taken off their crowns to hear it, and soldiers to have laid down their weapons.',
      picture: ['transfiguration', 'Jesus shines on the mountain between Moses and Elijah.'] },

    { id: 'hymn-of-the-day', plain: 'We sing God’s Word', section: 1, name: 'Hymn of the Day', page: 'Number in the bulletin', posture: 'Sit', who: 'both',
      now: 'This is the chief hymn of the service. It takes up the readings of the day, so that we sing God’s Word to one another.',
      ref: 'Colossians 3:16', verse: 'Let the word of Christ dwell in you richly in all wisdom, teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord.',
      why: 'Luther wanted the people to sing the faith in their own language. He wrote about three dozen hymns, most of them in 1523 and 1524. Before long the Lutheran churches had a hymn appointed for each Sunday. At Trinity we sit for this hymn. The hymns appointed for it are often long and full of teaching, and it is fitting to sit and learn from them. When a hymn ends with a stanza in praise of the Father, the Son, and the Holy Spirit, we stand for that stanza.',
      tip: 'The hymnal marks a stanza we stand for with a small triangle beside its number.' },

    { id: 'sermon', plain: 'God’s Word is preached', section: 1, name: 'Sermon', page: 'Page 158', posture: 'Sit', who: 'give',
      now: 'The pastor preaches God’s Word to us. The Law shows us our sin, and the Gospel gives us Christ and His forgiveness.',
      ref: 'Romans 10:17', verse: 'So then faith comes by hearing, and hearing by the word of God.',
      why: 'In the synagogue the reading was followed by teaching, and Jesus did the same at Nazareth (Luke 4:20–21). By the end of the Middle Ages there was often no sermon at all. The Reformation brought it back, and Luther taught that Christians should never gather without it.',
      picture: ['sermon-on-the-mount', 'Jesus teaches the people from the mountain.'] },

    { id: 'creed', rite: [["C", "I believe in one God,\n  the Father Almighty,\n  maker of heaven and earth\n    and of all things visible· and invisible."], ["c", "And in one Lord Jesus Christ,\n  the only-begotten· Son of God,\n  begotten of His Father· before all worlds,\n  God of God, Light of Light,\n  very God of very God,\n  begotten, not made,\n  being of one substance· with the Father,\n  by whom all things· were made;\n  who for us men· and for our salvation· came down from heaven\n  and was incarnate· by the Holy Spirit· of the virgin Mary\n  and was made man;\n  and was crucified also for us· under Pontius Pilate.\n  He suffered and was buried.\n  And the third day· He rose again· according to the Scriptures\n    and ascended into heaven\n  and sits at the right hand· of the Father.\n  And He will come again· with glory· to judge both the living· and the dead,\n  whose kingdom· will have no end."], ["c", "And I believe in the Holy Spirit,\n  the Lord and giver of life,\n  who proceeds· from the Father and the Son,\n  who with the Father· and the Son together· is worshiped and glorified,\n  who spoke by the prophets.\n  And I believe· in one holy Christian· and apostolic Church,\n  I acknowledge one Baptism· for the remission of sins,\n  and I look· for the resurrection· of the dead\n  and the life ✠ of the world· to come. Amen."], ["R", "“Us men” means all people. Where we say “Christian,” the ancient text has “catholic,” which means the whole Church as it confesses the whole Christian faith."]],
      plain: 'We say what we believe', section: 1, name: 'Nicene Creed', page: 'Page 158', posture: 'Stand', who: 'answer',
      now: 'We have heard God’s Word. Now we say together what we believe, with Christians around the world and long before us.',
      ref: 'Matthew 16:16', verse: 'And Simon Peter answered and said, “You are the Christ, the Son of the living God.”',
      why: 'The creed comes from the councils of Nicaea (325) and Constantinople (381), where the Church confessed from Scripture that the Son and the Holy Spirit are true God with the Father. Churches in the East began to say it in the service in the 500s, and Rome did so in 1014. The shorter Apostles’ Creed on the next page grew out of the creed used at baptisms in Rome.',
      tip: 'Some people bow at the words about Christ becoming man, or make the sign of the cross at the end. These are old customs, and no one has to do them.' },

    { id: 'prayer', plain: 'We pray for all people', section: 1, name: 'Prayer of the Church', page: 'Page 159', posture: 'Stand', who: 'answer',
      now: 'We pray for the Church, for our nation and those who govern it, for the sick and sorrowing, and for all people as they have need.',
      ref: '1 Timothy 2:1–2', verse: 'I exhort therefore, that, first of all, supplications, prayers, intercessions, and giving of thanks, be made for all men; for kings, and for all who are in authority; that we may lead a quiet and peaceable life in all godliness and honesty.',
      why: 'About the year 150, Justin Martyr wrote that Christians prayed together for all people. Over the centuries these prayers dropped out of the service in the West, and the Reformation brought them back. From early on, Christians have stood to pray, as a sign of the resurrection.' },

    { id: 'offering', plain: 'We bring our gifts', section: 1, name: 'Offering and Offertory', page: 'Page 159', posture: 'Sit, then stand', who: 'answer',
      now: 'We bring our gifts, and then we stand and sing words from Psalm 116.',
      ref: 'Psalm 116:12–13', verse: 'What shall I render· to the LORD\n  for all His benefits· toward me?\nI will take the cup· of salvation,\n  and call· upon the name of the LORD.',
      why: 'In the early Church people brought gifts for the needy, along with bread and wine for the Supper. Our gifts are thanks and not payment. The psalm asks what we can give the LORD, and its first answer is to take the cup that He gives.',
      picture: ['wise-men', 'The wise men bring their gifts to Jesus.'] },

    { id: 'preface', plain: 'Lift up your hearts', section: 2, name: 'Preface', page: 'Page 160', posture: 'Stand', who: 'answer',
      now: 'The pastor calls us to lift up our hearts and give thanks, and we answer. Then he gives thanks to God for what Christ has done.',
      ref: 'Lamentations 3:41', verse: 'Let us lift up our heart with our hands to God in the heavens.',
      why: 'Outside of Scripture, these are the oldest words of the Communion service that we still use. They were well established by the 200s, when Cyprian taught his people that “Lift up your hearts” means to think of nothing but the Lord. When we say them, we join Christians of every century since.',
      notes: { advent: 'Part of the pastor’s thanksgiving changes with the season. Now it tells of John the Baptist, who prepared the way for Christ, and it looks ahead to the day when Christ comes again.', epiphany: 'Part of the pastor’s thanksgiving changes with the season. Now it gives thanks that God has made His Son known to the nations.', christmas: 'Part of the pastor’s thanksgiving changes with the season. Now it gives thanks that the Son of God became man.', lent: 'Part of the pastor’s thanksgiving changes with the season. Now it tells how Christ overcame the devil and gave His life to save us.', easter: 'Part of the pastor’s thanksgiving changes with the season. Now it gives thanks that Christ is risen.' } },

    { id: 'sanctus', plain: 'Holy, holy, holy', section: 2, name: 'Sanctus', say: 'SAHNK-toose', page: 'Page 161', posture: 'Stand', who: 'answer',
      now: 'We join the angels in their song, “Holy, holy, holy.” Then we join the Palm Sunday crowd and welcome the One who comes in the name of the Lord.',
      ref: 'Isaiah 6:3', verse: 'And one cried to another, and said, “Holy, holy, holy, is the LORD of hosts; the whole earth is full of His glory.”',
      ref2: 'Matthew 21:9', verse2: 'Hosanna to the Son of David! Blessed is He who comes in the name of the Lord! Hosanna in the highest!',
      why: 'Sanctus is Latin for “holy.” It is two songs in one. The first is the song of the angels. Isaiah heard them sing that the earth is full of God’s glory, and the Church sings that heaven and earth are full of it.\nThe second is the song of the crowd on Palm Sunday. Hosanna means “save us now.” Jesus came to Jerusalem to save, and He comes now with His body and blood.',
      picture: ['entry-into-jerusalem', 'Jesus rides into Jerusalem while the people greet Him with palm branches.'] },

    { id: 'thanksgiving', plain: 'We thank God for His Son', section: 2, name: 'Prayer of Thanksgiving', page: 'Page 161', posture: 'Stand', who: 'answer',
      now: 'The pastor thanks God for having mercy on us and sending His Son, and asks Him to forgive us and strengthen us, so that we receive in faith what Christ gives.',
      ref: 'Mark 14:23', verse: 'And He took the cup, and when He had given thanks, He gave it to them; and they all drank of it.',
      why: 'Jesus gave thanks before He gave the Supper. In the old prayers of the East, the Church retold the whole story of how God saved us. In Rome this place was filled with prayers about our offering to God. Luther took those out, because the Supper is God’s gift to us and not a sacrifice we make to Him.' },

    { id: 'words', rite: [["P", "Our Lord Jesus Christ, on the night when He was betrayed, took bread, and when He had given thanks, He broke it and gave it to the disciples and said: “Take, eat; this is My ✠ body, which is given for you. This do in remembrance of Me.”"], ["p", "In the same way also He took the cup after supper, and when He had given thanks, He gave it to them, saying: “Drink of it, all of you; this cup is the new testament in My ✠ blood, which is shed for you for the forgiveness of sins. This do, as often as you drink it, in remembrance of Me.”"]],
      plain: 'This is My body, this is My blood', section: 2, name: 'The Words of Our Lord', page: 'Page 162', posture: 'Stand', who: 'give',
      now: 'The pastor speaks the words of Jesus over the bread and wine. By these words Christ gives us His true body and blood, in, with, and under the bread and wine, for the forgiveness of our sins.',
      ref: 'Mark 14:22–24', verse: 'And as they ate, Jesus took bread, and blessed, and broke it, and gave it to them, and said, “Take, eat; this is My body.” And He took the cup, and when He had given thanks, He gave it to them; and they all drank of it. And He said to them, “This is My blood of the new testament, which is shed for many.”',
      why: 'This is the highest point of the service. For centuries priests had said these words so softly that the people could not hear them. Luther had them sung aloud for everyone, because he saw in them the whole Gospel in a few words.',
      tip: 'The hymnal prints two orders side by side here. We follow the one on the left.',
      picture: ['lords-supper', 'Jesus gives the Supper to His disciples.'] },

    { id: 'lords-prayer', rite: [["R", "The pastor asks the Lord to teach us to pray, and we all pray together:"], ["C", "Our Father who art in heaven,\n  hallowed be Thy name,\n  Thy kingdom come,\n  Thy will be done on earth\n    as it is in heaven;\n  give us this day· our daily bread;\n  and forgive us· our trespasses\n    as we forgive those\n    who trespass against us;\n  and lead us not· into temptation,\n  but deliver us from evil.\nFor Thine is the kingdom\n  and the power· and the glory\n  forever and ever. Amen."]],
      plain: 'Our Father', section: 2, name: 'The Lord’s Prayer', page: 'Page 162', posture: 'Stand', who: 'answer',
      now: 'We pray as God’s children, in the words Jesus gave us.',
      ref: 'Matthew 6:9', verse: 'After this manner therefore pray: Our Father who art in heaven, hallowed be Thy name.',
      why: 'The Didache, a book of instruction from about the end of the first century, told Christians to pray this prayer three times a day. By the 300s it was being prayed at Communion. There we ask for daily bread and for forgiveness just before we come to the Lord’s table.',
      tip: 'The hymnal prints two orders side by side here. We follow the one on the left, so this prayer comes after the Words of Our Lord.',
      picture: ['gethsemane', 'Jesus prays in Gethsemane while His disciples sleep.'] },

    { id: 'pax', plain: 'Peace from the risen Christ', section: 2, name: 'The Peace of the Lord', page: 'Page 163', posture: 'Stand', who: 'give',
      now: 'The pastor gives us the peace of the risen Christ, and we answer, “Amen.”',
      ref: 'John 20:19', verse: 'Then the same day at evening, being the first day of the week, when the doors were shut where the disciples were assembled, for fear of the Jews, Jesus came and stood in the midst, and said to them, “Peace be to you.”',
      why: 'This is what Jesus said to His frightened disciples on Easter evening. It is short, but it is more than a greeting. Luther called it a public absolution, the forgiveness of sins spoken to all who are about to come to the Lord’s table.',
      picture: ['thomas', 'The risen Jesus shows Thomas His wounds.'] },

    { id: 'agnus-dei', plain: 'Lamb of God', section: 2, name: 'Agnus Dei', say: 'AHG-noose DAY-ee', page: 'Page 163', posture: 'Stand', who: 'answer',
      now: 'We sing to Jesus, the Lamb of God. We ask Him for mercy, and at the end we ask Him for peace.',
      ref: 'John 1:29', verse: 'The next day John saw Jesus coming to him, and said, “Behold the Lamb of God, who takes away the sin of the world.”',
      why: 'Agnus Dei is Latin for “Lamb of God.” John the Baptist pointed to Jesus with these words, and we sing them just before we receive His body and blood. The song comes from the East. It became part of the service at Rome just before the year 700, when many Christians from the East had fled there.',
      picture: ['behold-the-lamb', 'John the Baptist points to Jesus.'] },

    { id: 'distribution', plain: 'Given and shed for you', section: 2, name: 'Distribution', page: 'Page 164', posture: 'Come forward and stand', who: 'give',
      now: 'Christ gives His body and blood to His people to eat and to drink, for the forgiveness of sins. We sing hymns while the people come.',
      ref: '1 Corinthians 10:16', verse: 'The cup of blessing which we bless, is it not the communion of the blood of Christ? The bread which we break, is it not the communion of the body of Christ?',
      why: 'Everything since the Preface has led here. Christ’s words “given and shed for you” are meant for you, and whoever believes them has what they say, the forgiveness of sins. At Trinity we receive the Supper standing, as Christians generally did for the first thousand years. Many have knelt since then, and Lutherans do both.',
      tip: 'Trinity practices closed communion, because receiving the Supper together is also a confession of one faith. If you are not a member of a Missouri Synod congregation, please speak with the pastor before the service. Anyone who is not communing, children too, is welcome to come forward for a blessing. Cross your arms over your chest to show it.',
      picture: ['crucifixion', 'Jesus gives His life on the cross.'] },

    { id: 'canticle', plain: 'We sing our thanks', section: 2, name: 'Post-Communion Canticle', page: 'Page 164 or 165', posture: 'Stand', who: 'answer',
      now: 'We have received the Lord’s gift, and we sing. We use either Simeon’s song, the Nunc Dimittis (NUNK dih-MIH-tuss), or “Thank the Lord.”',
      ref: 'Luke 2:29–30', verse: 'Lord, now You let Your servant depart in peace, according to Your word; for my eyes have seen Your salvation.',
      ref2: 'Psalm 105:1', verse2: 'O give thanks to the LORD;· call upon His name;\n  make known His deeds· among the peoples.',
      why: 'Simeon held the infant Jesus in his arms and was ready to go in peace. We have received the same Lord, and we can go in peace too. Among Lutherans, singing his song after Communion was rare until the 1840s, when the pastor Wilhelm Löhe put it in his order of service. It was already in the English hymn book of 1889, and it has been in every English hymnal of our church body. “Thank the Lord” was written by John Arthur about 1970.',
      notes: { easter: 'In the Easter season we sing “Thank the Lord” in place of Simeon’s song.', pentecost: 'We sing Simeon’s song for most of this season, and “Thank the Lord” on the last Sundays of the church year.' },
      seasons: { advent: NUNC, christmas: NUNC, epiphany: NUNC, lent: NUNC, easter: {
        page: 'Page 164', ref: 'Psalm 105:1', verse: 'O give thanks to the LORD;· call upon His name;\n  make known His deeds· among the peoples.', ref2: null, picture: null,
        now: 'We have received Christ’s body and blood, and we sing “Thank the Lord.” Its words come mostly from Psalm 105, which calls us to make known what the LORD has done.',
        why: 'In Psalm 105 Israel thanks the LORD for keeping His promise to Abraham and leading His people out of Egypt with joy. At Easter we give thanks that God has kept His promises in Christ, who died and rose for us. John Arthur wrote this song about 1970. It ends with Alleluia, the word we laid aside in Lent.' } },
      picture: ['simeon', 'Simeon holds the infant Jesus in the temple.'] },

    { id: 'post-communion', plain: 'We pray before we go', section: 2, name: 'Post-Communion Collect', page: 'Page 166', posture: 'Stand', who: 'answer',
      now: 'We thank God for His gift and ask Him to strengthen us through it as we go home. The hymnal gives three prayers, and the pastor prays one of them.',
      ref: 'Psalm 116:17', verse: 'I will offer to You· the sacrifice of thanksgiving,\n  and will call· upon the name of the LORD.',
      why: 'The first prayer is Luther’s own, from the German service he prepared in 1526. It looks both ways, up to God in faith and out to our neighbor in love.\nThe second comes from England in the 1200s, where the priest prayed it as he held the body of Christ. It thanks the Father for sending His Son and for giving us pardon and peace in the Sacrament. Then it asks Him to rule our hearts and minds by His Holy Spirit.\nThe third is new, written for a hymnal supplement our church body published in 1998. It says that the Supper is already a taste of the feast in heaven, and it asks God to hold us in the faith until we sit down at that feast with all the saints (Revelation 19:9).',
      seasons: {
        advent: COLLECT_3('It looks ahead to the day when Christ comes again, and in Advent we wait for that day. Isaiah promised that the LORD would make a feast for all peoples and swallow up death in victory (Isaiah 25:6–8). In the Supper we already have a taste of that feast.',
          'Isaiah 25:9', 'And it shall be said in that day, “Behold, this is our God; we have waited for Him, and He will save us. This is the LORD; we have waited for Him; we will be glad and rejoice in His salvation.”'),
        christmas: COLLECT_2('It gives thanks that God sent His Son in the flesh, and that is what we celebrate at Christmas. The body that was born of Mary and laid in the manger is the body He gives us in the Supper.',
          '1 John 4:9', 'In this the love of God was manifested toward us, because God sent His only begotten Son into the world, that we might live through Him.'),
        epiphany: COLLECT_2('It gives thanks that God sent His Son in the flesh, and in Epiphany that Son is made known to the world. The wise men found Him in a house with Mary His mother (Matthew 2:11). We find Him where He has promised to be, in His Supper.',
          'John 1:14', 'And the Word was made flesh, and dwelt among us (and we beheld His glory, the glory as of the only begotten of the Father), full of grace and truth.'),
        lent: COLLECT_1('It thanks God for refreshing us with His gift, and that suits Lent, which has long been a time of fasting. When Elijah was worn out, the angel of the LORD gave him food, and he went on for forty days in the strength of it. In these forty days God feeds us with a greater gift, the body and blood of His Son.',
          '1 Kings 19:7–8', 'And the angel of the LORD came again the second time, and touched him, and said, “Arise and eat, because the journey is too great for you.” And he arose, and ate and drank, and went in the strength of that food forty days and forty nights to Horeb, the mount of God.',
          'He taught that the Supper is given for the time when the heart feels its burden growing too heavy, so “that it may here obtain new power and refreshment” (Large Catechism). The prayer asks for faith and love, and these belong to a season of repentance, which holds to Christ in faith and bears fruit in love.'),
        easter: COLLECT_3('It speaks of a feast, and that suits a season of joy. The Lamb who was slain is risen, and He feeds us at His table. The Bible calls the life to come His marriage supper, and here we already have a taste of it.',
          'Revelation 19:9', 'Blessed are those who are called to the marriage supper of the Lamb.'),
        pentecost: COLLECT_1('It looks both ways, up to God in faith and out to our neighbor in love, as we are about to go home. That suits these long green months, when the Church grows by what Christ gives her.',
          '1 John 3:23', 'And this is His commandment, that we should believe on the name of His Son Jesus Christ, and love one another, as He gave us commandment.',
          'He taught that a Christian lives in Christ through faith and in his neighbor through love.') } },

    { id: 'benediction', plain: 'God’s blessing', section: 2, name: 'Benediction', page: 'Page 166', posture: 'Stand', who: 'give',
      now: 'God has the last word, and it is a blessing. The pastor puts the LORD’s name on us, and we go home with it. Then we sit for the closing hymn, and we stand if its last stanza praises the Holy Trinity.',
      ref: 'Numbers 6:24–26', verse: 'The LORD bless you, and keep you; the LORD make His face shine upon you, and be gracious to you; the LORD lift up His countenance upon you, and give you peace.',
      why: 'God gave these words to Aaron and his sons for blessing Israel, and He said that by them His name would be put on His people (Numbers 6:27). Luther chose this blessing for the service because God Himself appointed it. We end as we began, with God’s name on us.',
      picture: ['ascension', 'Jesus blesses His disciples as He goes up to heaven.'] }
  ]
};
/* "Look closer": more about each part, for readers who want it. It stays folded until a reader opens it.
   text: a new line (\n) starts a new paragraph. quote: [words, source]; the Confessions are quoted from the Concordia Triglotta, 1921, and the hymns are public domain.
   also: more places to read in the Bible. A season's own words take the place of the usual ones (null leaves something out). */
const ANGELS = 'The Gloria follows Jesus all the way. It begins at Bethlehem with the angels, it calls Him the Lamb of God as John the Baptist did, and it calls to Him at the Father’s right hand, where He prays for us (Romans 8:34).\nWhen Jesus rode into Jerusalem, the people sang words much like the angels’ song: “Peace in heaven, and glory in the highest” (Luke 19:38). Before the Supper we will sing with that crowd too.';
const FEAST = 'A feast of victory is an old promise. Isaiah said that the LORD would make a feast for all peoples and swallow up death in victory (Isaiah 25:6–8). Jesus won that victory by His death and resurrection, and on the Last Day we will see it with our own eyes (1 Corinthians 15:54–57).\nIn Revelation the song keeps growing. First those nearest the throne sing to the Lamb, then thousands upon thousands of angels, and then every creature in heaven and on earth (Revelation 5:8–13). On Sunday we add our voices to theirs.';
SERVICE.look = {
  'opening-hymn': {
    text: 'God’s people sing when He has saved them. Moses and Israel sang when they were safe on the other side of the sea: “I will sing to the LORD, for He has triumphed gloriously” (Exodus 15:1). Jesus and His disciples sang a hymn after the Last Supper, just before they went out to the Mount of Olives (Matthew 26:30).\nJohn heard heaven singing “a new song” to the Lamb who was slain (Revelation 5:9). When we sing on Sunday morning, we take our place between those who sang before us and those who sing there now.',
    also: 'Psalm 96; Psalm 100; Ephesians 5:18–20' },
  'invocation': {
    text: 'When Solomon had built the temple, the LORD said that He had put His name there, and that His eyes and His heart would always be there (1 Kings 9:3). Where God puts His name, He is present to help His people. Jesus makes the same kind of promise to us: “Where two or three are gathered together in My name, there I am in the midst of them” (Matthew 18:20).\nSo the first words of the service tell us whose gathering this is. We did not call this meeting. The Father, the Son, and the Holy Spirit called us, and He is here.',
    quote: ['For to be baptized in the name of God is to be baptized not by men, but by God Himself. Therefore, although it is performed by human hands, it is nevertheless truly God’s own work.', 'Martin Luther, Large Catechism, on Baptism'],
    also: 'Romans 6:3–5; Galatians 3:26–27' },
  'confession': {
    text: 'We begin with words from 1 John 1:8–9. They say that we deceive ourselves if we claim to have no sin, and that God is faithful and just to forgive us when we confess. His promise comes before our confession, and it gives us the courage to tell the truth.\nWe name no single sin aloud here. The confession goes to the root. We are sinful by nature, and all our sins grow from there, in what we think, say, and do, and in what we leave undone.\nJesus once told a paralyzed man that his sins were forgiven, and then He healed him to show that He has authority on earth to forgive. The people “glorified God, who had given such power to men” (Matthew 9:8). The hymnal also has a short order for confessing privately to the pastor and hearing the forgiveness of sins spoken to you alone (page 292).',
    quote: ['Confession embraces two parts: the one is, that we confess our sins; the other, that we receive absolution, or forgiveness, from the confessor, as from God Himself, and in no wise doubt, but firmly believe, that our sins are thereby forgiven before God in heaven.', 'Martin Luther, Small Catechism, on Confession'],
    also: 'Psalm 32; Psalm 51; Luke 18:9–14' },
  'introit': {
    text: 'Listen for the verse at the beginning of the Introit. It comes back at the end, and it often gives the key to the whole day. The name for it is the antiphon.\nThe Psalms were the hymnal of Israel, and Jesus prayed them. Two of His words from the cross come from them: “My God, My God, why have You forsaken Me?” (Psalm 22:1) and “Father, into Your hands I commend My spirit” (Luke 23:46, from Psalm 31:5). When we sing a psalm, we are using the prayers that our Lord used.',
    also: 'Psalm 43; Psalm 84; Psalm 122' },
  'kyrie': {
    text: 'Many people came to Jesus with this prayer. A mother from Canaan prayed it for her daughter, a father prayed it for his son, and ten lepers called it out from far away (Matthew 15:22; Matthew 17:15; Luke 17:13). He helped every one of them.\nThis prayer does not point to anything we have done. It rests on who God is. When He told Moses His name, He called Himself “merciful and gracious, longsuffering, and abundant in goodness and truth” (Exodus 34:6). We ask for mercy because He has said that He is merciful.',
    also: 'Psalm 86; Mark 10:46–52; Hebrews 4:14–16' },
  'hymn-of-praise': {
    text: 'The Gloria follows Jesus all the way. It begins at Bethlehem with the angels, it calls Him the Lamb of God as John the Baptist did, and it calls to Him at the Father’s right hand, where He prays for us (Romans 8:34).\n“This Is the Feast” sings of a victory God promised long ago. Isaiah said that the LORD would make a feast for all peoples and swallow up death in victory (Isaiah 25:6–8). In Revelation the elders, the angels, and then every creature in heaven and on earth sing to the Lamb who was slain (Revelation 5:8–13).',
    also: 'Luke 2:8–20; Revelation 5; Revelation 19:1–9',
    christmas: { text: ANGELS, also: 'Luke 2:8–20; Hebrews 1:1–6', quote: ['Glory to God in highest heav’n,\nWho unto us His Son has giv’n!\nWhile angels sing with pious mirth\nA glad new year to all the earth.', 'Martin Luther, “From Heaven Above to Earth I Come” (hymn 358)'] },
    epiphany: { text: ANGELS, also: 'Luke 2:8–20; Hebrews 1:1–6' },
    easter: { text: FEAST, also: 'Isaiah 25:6–9; Revelation 5; Revelation 19:1–9', quote: ['It was a strange and dreadful strife\nWhen life and death contended;\nThe victory remained with life,\nThe reign of death was ended.', 'Martin Luther, “Christ Jesus Lay in Death’s Strong Bands” (hymn 458)'] } },
  'collect': {
    text: 'The Angel of the LORD greeted Gideon with words like these: “The LORD is with you” (Judges 6:12). Paul closed a letter to Timothy, a young pastor, with “The Lord Jesus Christ be with your spirit” (2 Timothy 4:22). And the risen Jesus promised, “I am with you always” (Matthew 28:20). So the greeting is more than a wish. The One we speak of has promised to be here.\nWilhelm Löhe said that in this greeting the bond of love between a pastor and his people is tied again.\nThe collect that follows can also teach us how to pray at home. It is short and it is not timid. It remembers what God has done, and because of that it asks Him plainly to give, to forgive, to guide, and to defend.',
    quote: ['Here I come, dear Father, and pray, not of my own purpose nor upon my own worthiness, but at Thy commandment and promise, which cannot fail or deceive me.', 'Martin Luther, Large Catechism, on the Lord’s Prayer'],
    also: 'Matthew 7:7–11; Philippians 4:4–7' },
  'readings': {
    text: 'God’s people have always gathered to hear His Word read. Joshua read it to all Israel, with the women, the children, and the strangers who lived among them (Joshua 8:35). When the book of the Law had been lost and was found again, King Josiah read it to everyone, small and great (2 Kings 23:2). After the exile Ezra read from morning until midday, and all the people listened closely (Nehemiah 8:1–3).\nThe apostles’ letters were written to be read this way. Paul told one church to read his letter and then pass it on to the next (Colossians 4:16). On most Sundays the Old Testament reading was chosen to go with the Gospel, so listen for what ties them together.',
    quote: ['For the Word of God is the sanctuary above all sanctuaries, yea, the only one which we Christians know and have. … At whatever hour, then, God’s Word is taught, preached, heard, read or meditated upon, there the person, day, and work are sanctified thereby.', 'Martin Luther, Large Catechism, on the Third Commandment'],
    also: 'Psalm 19:7–14; Psalm 119:105; 2 Timothy 3:14–17' },
  'alleluia': {
    text: 'The end of the word, “-ia,” is a short form of the name God told Moses at the burning bush, the name our Bibles print as LORD (Exodus 3:15). And Alleluia is something we say to one another. It means, “All of you, praise the LORD!”\nThe last words of the last psalm are an Alleluia (Psalm 150:6). Augustine told his people that Alleluia is a song for travelers. We sing it now on the way, and we will sing it forever when we are home.',
    quote: ['Alleluia, song of gladness,\nVoice of joy that cannot die;\nAlleluia is the anthem\nEver raised by choirs on high;\nIn the house of God abiding\nThus they sing eternally.', 'Latin hymn, about the 1000s, translated by John Mason Neale (hymn 417)'],
    also: 'Psalm 113; Psalm 150; Revelation 19:1–8',
    lent: { sources: null, text: 'When God’s people were captives in Babylon, they hung up their harps and asked, “How shall we sing the LORD’s song in a strange land?” (Psalm 137:4). In Lent we fast from one word of praise. It helps us feel that we are not home yet, and it makes us long for Easter.\nWhat we sing instead is called the Tract. The name comes from the old way of singing it: the choir sang it straight through, and there was no refrain for the people. Ours is a verse from Joel. It tells us to come back to God with our hearts, and it tells us why we can. He is “slow to anger, and of great kindness” (Joel 2:13).', quote: null, also: 'Joel 2:12–17; Psalm 137:1–6; Psalm 130' } },
  'gospel': {
    text: 'When Jesus was transfigured on the mountain, the Father spoke from the cloud: “This is My beloved Son, in whom I am well pleased; hear Him” (Matthew 17:5). At the Gospel we stand and listen, as the Father told us to.\nAugustine told his people to listen to the Gospel as if they were hearing the Lord Himself. The Lord is above, he said, and the Lord is also here. Luther taught that when the Gospel is preached, Christ is coming to us. In some churches the book is carried down among the people for this reading, as a picture of Christ coming to be with us.\nThe Gospel is good news, and God brings it to us in more than one way. When Luther speaks of “the power of the keys” in the words quoted below, he means the forgiveness of sins that we hear in the Absolution (Matthew 16:19).',
    quote: ['For God is superabundantly rich in His grace. First, through the spoken Word by which the forgiveness of sins is preached in the whole world. … Secondly, through Baptism. Thirdly, through the holy Sacrament of the Altar. Fourthly, through the power of the keys …', 'Martin Luther, Smalcald Articles, on the Gospel'],
    also: 'John 1:1–18; Romans 1:16–17; Hebrews 1:1–4' },
  'hymn-of-the-day': {
    text: 'This hymn is not only there to match the sermon. Like the readings and the prayer of the day, it stands on its own, and it brings the best hymns of the Church back to us again and again.\nLook at the bottom of the page in the hymnal. Under most hymns you will find the Bible passages it comes from. A hymn can be a good place to start when you read the Bible or pray at home.\nOne of Luther’s first hymns, “Dear Christians, One and All, Rejoice” (hymn 556), tells the whole story of how God saved us. In the seventh stanza Christ Himself begins to speak to the singer, and He speaks to the end of the hymn.',
    quote: ['To me He said: “Stay close to Me,\nI am your rock and castle.\nYour ransom I Myself will be;\nFor you I strive and wrestle.”', 'Martin Luther, “Dear Christians, One and All, Rejoice” (hymn 556, stanza 7)'],
    also: 'Psalm 98; Ephesians 5:18–20' },
  'sermon': {
    text: 'On the first Easter Day Jesus walked with two disciples to Emmaus. He showed them what all the Scriptures said about Him, and afterward they said that their hearts had burned within them (Luke 24:27, 32). A sermon does the same work. It opens the Scriptures and shows us Christ.\nThe pastor is not there to offer personal opinions. Luther knew that few preachers in his day could preach well, so he had sermons printed for them to read aloud. Without them, he feared, the people would hear sermons about “blue ducks” in place of the Gospel.\nAs you listen, listen for what God has done for you in Jesus.',
    quote: ['For neither you nor I could ever know anything of Christ, or believe on Him, and obtain Him for our Lord, unless it were offered to us and granted to our hearts by the Holy Ghost through the preaching of the Gospel.', 'Martin Luther, Large Catechism, on the Creed'],
    also: 'Isaiah 55:10–11; 1 Corinthians 1:18–25; 2 Timothy 4:1–5' },
  'creed': {
    text: 'There are short creeds in the Bible itself. Israel confessed, “The LORD our God is one LORD” (Deuteronomy 6:4). The first Christians confessed that Jesus is Lord (1 Corinthians 12:3), and Paul passed on what he had been given, that Christ died for our sins, was buried, and rose again (1 Corinthians 15:3–4).\nJohn Kleinig, a Lutheran teacher in Australia, says that we speak the creed in four directions at once. We praise God. We confess one faith with the whole Church. We tell the world whose we are. And we tell the devil that we want nothing to do with him.\nNotice how much of the creed is about Jesus, and that it says He did all of this for us.',
    quote: ['For here in all three articles He [God] has Himself revealed and opened the deepest abyss of His paternal heart and of His pure unutterable love.', 'Martin Luther, Large Catechism, on the Creed'],
    also: 'Romans 10:8–13; Philippians 2:5–11; 1 Timothy 3:16' },
  'prayer': {
    text: 'In the Bible God’s people pray for others. Abraham prayed for Sodom, Moses prayed for Israel after the golden calf, and Jesus prayed on the cross for the men who put Him there (Genesis 18:22–33; Exodus 32:11–14; Luke 23:34).\nPeter calls all Christians “a royal priesthood” (1 Peter 2:9), and priests pray for the people. Here the whole congregation does that work. We pray for people we love and for people we will never meet, and our “Amen” makes each prayer our own.\nAbout the year 200, Tertullian wrote that when Christians pray together it is like wrestling with God, and that God is pleased by it.',
    quote: ['Therefore, every one of us should accustom himself from his youth daily to pray for all his wants, whenever he is sensible of anything affecting his interests or that of other people among whom he may live, as for preachers, the government, neighbors, domestics …', 'Martin Luther, Large Catechism, on the Lord’s Prayer'],
    also: 'Luke 11:5–13; Ephesians 6:18–20; James 5:13–18' },
  'offering': {
    text: 'The gift that saves us is the one Christ gave. “Though He was rich, yet for your sakes He became poor, that you through His poverty might be rich” (2 Corinthians 8:9). He has made the one sacrifice for sin, and nothing we bring adds to it. Because of that we are free to give gladly, as the wise men knelt before Jesus and then opened their treasures (Matthew 2:11).\nThe New Testament speaks of other gifts that please God too: thanks and praise, doing good, and sharing with those in need (Hebrews 13:15–16). The Lutheran Confessions call these a eucharistic sacrifice, which means an offering of thanks.',
    quote: ['… the eucharistic sacrifice, which does not merit the remission of sins or reconciliation, but is rendered by those who have been reconciled, in order that we may give thanks or return gratitude for the remission of sins that has been received, or for other benefits received.', 'Philip Melanchthon, Apology of the Augsburg Confession, Article XXIV'],
    also: 'Psalm 51:15–17; Romans 12:1–8; 2 Corinthians 9:6–15' },
  'preface': {
    text: 'Augustine taught that a lifted heart is itself God’s gift. We cannot raise our own hearts, so we thank Him when they are lifted.\nThis does not mean that we must climb up to heaven to find Christ. He comes down to us, and He gives us His body and blood here. We lift our hearts by letting go of other cares and looking to the One who gives the gifts.\nThe pastor’s thanksgiving ends by naming the angels and all the company of heaven. The Letter to the Hebrews says that we have already come to that gathering, to countless angels, to the saints made perfect, and to Jesus (Hebrews 12:22–24). Those who died in Christ are praising Him too, and in the song that comes next we sing with them.',
    also: 'Psalm 25:1–5; Psalm 136; Colossians 3:1–4' },
  'sanctus': {
    text: 'When Isaiah heard this song, he was afraid. He said, “Woe is me! For I am undone; because I am a man of unclean lips.” Then one of the angels took a burning coal from the altar, touched his mouth with it, and said, “Your iniquity is taken away” (Isaiah 6:5–7).\nWe sing the same song before the same holy God. We too are about to receive something from the altar that touches our lips, and with it comes the forgiveness of our sins.\nThe “hosts” in “LORD of hosts” are the armies of heaven. The words of the Palm Sunday crowd come from Psalm 118, a psalm for going up to the temple: “Blessed is He who comes in the name of the LORD” (Psalm 118:26).',
    also: 'Isaiah 6:1–8; Psalm 118:19–29; Revelation 4' },
  'thanksgiving': {
    text: 'Jesus gave us this Supper on the night of the Passover, when Israel remembered how the LORD had brought them out of Egypt. At that old meal of rescue He gave thanks and gave His disciples something new.\nThe Greek word for giving thanks is where we get the word “Eucharist,” one of the names of the Lord’s Supper.\nThe prayer in the hymnal speaks of joy and repentance together. That is how it was in Nehemiah’s day. The people wept when they heard God’s Law, and they were told, “The joy of the LORD is your strength” (Nehemiah 8:10). We are sorry for our sins, and we are glad because Christ has taken them away.',
    quote: ['After conscience encouraged by faith has perceived from what terrors it is freed, then indeed it fervently gives thanks for the benefit and passion of Christ.', 'Philip Melanchthon, Apology of the Augsburg Confession, Article XXIV'],
    also: 'Exodus 12:1–14; Psalm 103; Psalm 116' },
  'words': {
    text: 'At Mount Sinai Moses sprinkled the people and said, “Behold the blood of the covenant” (Exodus 24:8). Centuries later Jeremiah promised a new covenant, in which God would forgive His people and remember their sin no more (Jeremiah 31:31–34). At the table Jesus takes the cup and says that the promise is kept in His own blood.\nThe word “testament” can also mean a last will. Someone leaves an inheritance, and it comes to the heirs when he dies (Hebrews 9:16–17). On the night before His death Jesus names what He leaves to us, His body and blood for the forgiveness of sins.\nThese words are more than a report of something that happened long ago. By them Christ still does what He says.',
    quote: ['Now, what is the Sacrament of the Altar? Answer: It is the true body and blood of our Lord Jesus Christ, in and under the bread and wine which we Christians are commanded by the Word of Christ to eat and to drink.', 'Martin Luther, Large Catechism, on the Sacrament of the Altar'],
    also: 'Matthew 26:26–29; Luke 22:14–20; 1 Corinthians 11:23–26' },
  'lords-prayer': {
    text: 'In a few minutes God will answer much of what we ask for here. We pray that His kingdom would come, and He comes to us with forgiveness and life. We pray, “Forgive us,” and He gives us the blood that was shed for our sins. We pray, “Deliver us from evil,” and He strengthens us against the devil.\nWe pray, “Thy will be done.” Jesus prayed those words too, in Gethsemane on the night before He died (Matthew 26:42). The Father’s will was to save us, and Jesus did it.\nAugustine told his people that praying this prayer before Communion is like washing your face before you come to the altar.',
    quote: ['God would thereby tenderly urge us to believe that He is our true Father, and that we are His true children, so that we may ask Him confidently, with all assurance, as dear children ask their dear father.', 'Martin Luther, Small Catechism, on “Our Father who art in heaven”'],
    also: 'Matthew 6:5–15; Luke 11:1–13; Galatians 4:4–7' },
  'pax': {
    text: 'On the night before He died, Jesus said, “Peace I leave with you, My peace I give to you” (John 14:27). On Easter evening He came with that peace and showed His disciples His hands and His side (John 20:20). His wounds are where our peace with God comes from. Paul says it in a few words: “He is our peace” (Ephesians 2:14).\nListen for the word “peace” through the whole service. We pray for it in the Kyrie, the pastor gives it to us here, we ask the Lamb of God for it, and it is the last word of the Benediction.',
    quote: ['For where there is forgiveness of sins, there is also life and salvation.', 'Martin Luther, Small Catechism, on the Sacrament of the Altar'],
    also: 'John 20:19–29; Romans 5:1–11; Ephesians 2:13–18' },
  'agnus-dei': {
    text: 'The lamb is a promise that runs through the whole Bible. On the way up the mountain Abraham told Isaac, “God will provide Himself a lamb” (Genesis 22:8). In Egypt the blood of a lamb marked the doors of Israel, and the LORD passed over them (Exodus 12:13). Isaiah spoke of a servant who would bear the sins of many, “brought as a lamb to the slaughter” (Isaiah 53:7).\nThen John the Baptist saw Jesus and said, “Behold the Lamb.” In Revelation the Lamb who was slain stands at the throne of heaven, and all creation praises Him (Revelation 5:6–14). That same Lamb gives us His body and His blood.',
    quote: ['Jesus Christ, our God and Lord, died for our sins, and was raised again for our justification. And He alone is the Lamb of God which taketh away the sins of the world.', 'Martin Luther, Smalcald Articles, the first and chief article'],
    also: 'Exodus 12:1–14; Isaiah 53; 1 Peter 1:18–21' },
  'distribution': {
    text: 'The Supper looks back and ahead. Paul says, “As often as you eat this bread, and drink this cup, you show the Lord’s death till He comes” (1 Corinthians 11:26). It also joins us to each other: “We being many are one bread, and one body” (1 Corinthians 10:17).\nIn the 300s Cyril, a bishop in Jerusalem, taught Christians to make a throne of their hands to receive the body of Christ. Later it was laid on the tongue. The Bible does not command one way or the other.\nPeople sometimes wonder whether they are good enough to come. The Supper is not a reward for the strong. Christ gives it to sinners who are sorry for their sins, who need His forgiveness, and who believe His words. If you have not yet been baptized or taught about the Supper, talk with the pastor. That is a good place to begin.',
    quote: ['For here in the Sacrament you are to receive from the lips of Christ forgiveness of sin, which contains and brings with it the grace of God and the Spirit with all His gifts, protection, shelter, and power against death and the devil and all misfortune.', 'Martin Luther, Large Catechism, on the Sacrament of the Altar'],
    also: 'Matthew 11:28–30; 1 Corinthians 10:16–17; 1 Corinthians 11:23–29' },
  'canticle': {
    text: 'The Holy Spirit had told Simeon that he would not see death before he had seen the Lord’s Christ (Luke 2:26). When Mary and Joseph came in, all he could see was a small child. He believed what God had told him, and he knew that he was holding his Savior. We see bread and wine. We believe what Christ has told us, and we know what we have received.\nThe Church has long sung Simeon’s song at the end of the day, before going to sleep. A Christian can say it at bedtime, and at the end of life. We can go in peace, because we have seen our Savior.',
    quote: ['He is the health and blessed light\nOf lands benighted;\nBy Him are they who dwelt in night\nFed and lighted.', 'Martin Luther, “In Peace and Joy I Now Depart,” in the English version of <i>The Hymns of Martin Luther</i>, edited by Leonard Woolsey Bacon, 1883 (a newer one is hymn 938)'],
    also: 'Luke 2:22–38; Isaiah 52:7–10',
    easter: { sources: null, text: 'Psalm 105 tells the story of Abraham, Joseph, and Moses, and in all of it God is the one at work. “He has remembered His covenant forever” (Psalm 105:8). At the end He brings His people out “with joy” (Psalm 105:43).\nThe psalm begins by telling us to make His deeds known. We are about to go home, and we have something to tell. The women who came to the tomb were sent the same way: “Go quickly, and tell His disciples that He is risen from the dead” (Matthew 28:7).', quote: null, also: 'Psalm 105; Matthew 28:1–10' } },
  'post-communion': {
    text: 'Jesus once healed ten lepers, and one of them came back, fell down at His feet, and gave Him thanks (Luke 17:15–16). In this prayer we do the same before we go home.\nEach of the three prayers in the hymnal has its own way of giving thanks. The first is Luther’s. It asks that God’s gift would strengthen us in faith toward Him and in love toward one another. The second thanks the Father for sending His Son, and it asks Him to rule our hearts and minds by His Holy Spirit. The third looks ahead to the feast that has no end, and it asks God to keep us in the faith until we are there.',
    quote: ['On this account it [the Sacrament] is indeed called a food of souls, which nourishes and strengthens the new man.', 'Martin Luther, Large Catechism, on the Sacrament of the Altar'],
    also: 'Psalm 103:1–5; Luke 17:11–19; Colossians 3:12–17' },
  'benediction': {
    text: 'The blessing says the LORD’s name three times. Christians have long heard in it the Father who keeps us, the Son who is gracious to us, and the Holy Spirit who gives us peace. In Hebrew the word for “you” is singular here. The blessing is spoken to everyone, and it is meant for each one.\nWhen Jesus went up to heaven, His hands were lifted to bless His disciples. “While He blessed them, He was parted from them, and carried up into heaven” (Luke 24:50–51). We go back to our homes and our work under the same blessing.',
    quote: ['But where the name of God is, there must be also life and salvation.', 'Martin Luther, Large Catechism, on Baptism'],
    also: 'Numbers 6:22–27; Psalm 67; Psalm 121' }
};
// Where the sayings of the writers named in a part come from (shown under “Look closer”). Taken from the Companion's own notes.
SERVICE.sources = {
  'readings': ['Justin Martyr, <i>First Apology</i>, chapter 67'],
  'alleluia': ['Augustine, Sermon 255, section 1'],
  'gospel': ['Augustine, <i>Sermons on St. John’s Gospel</i>, sermon 30, section 1', 'Martin Luther, <i>A Brief Instruction on What to Look for and Expect in the Gospels</i> (1521), <i>Luther’s Works</i> 35:121'],
  'collect': ['Wilhelm Löhe, quoted in Luther Reed, <i>The Lutheran Liturgy</i>, page 278'],
  'sermon': ['Martin Luther, <i>Concerning the Order of Public Worship</i> (1523), <i>Luther’s Works</i> 53:11, and <i>The German Mass</i> (1526), <i>Luther’s Works</i> 53:78'],
  'creed': ['John W. Kleinig, <i>Liturgics Handbook</i> (Australian Lutheran College), page 32'],
  'prayer': ['Justin Martyr, <i>First Apology</i>, chapter 67', 'Tertullian, <i>Apology</i>, chapter 39'],
  'preface': ['Cyprian, <i>On the Lord’s Prayer</i>, chapter 31', 'Augustine, <i>On the Gift of Perseverance</i>, chapter 33'],
  'thanksgiving': ['Martin Luther, <i>An Order of Mass and Communion</i> (1523), <i>Luther’s Works</i> 53:25–26'],
  'words': ['Martin Luther, <i>The Misuse of the Mass</i> (1521), <i>Luther’s Works</i> 36:183, and <i>The Adoration of the Sacrament</i> (1523), <i>Luther’s Works</i> 36:277'],
  'lords-prayer': ['<i>The Didache</i>, chapter 8', 'Augustine, Sermon 17, section 5'],
  'pax': ['Martin Luther, <i>An Order of Mass and Communion</i> (1523), <i>Luther’s Works</i> 53:28–29'],
  'distribution': ['Cyril of Jerusalem, <i>Mystagogical Catechesis</i> 5, section 21'],
  'canticle': ['Wilhelm Löhe, <i>Agende</i> (1844), his order of service'],
  'post-communion': ['Martin Luther, <i>The German Mass</i> (1526), <i>Luther’s Works</i> 53:84'],
  'benediction': ['Martin Luther, <i>An Order of Mass and Communion</i> (1523), <i>Luther’s Works</i> 53:30'],
};
})(window.SERVICES = window.SERVICES || {});
