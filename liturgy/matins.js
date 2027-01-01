/* Matins. Every word a reader sees about a part of the service is here. The shape is explained at the top of setting-one.js. */
(SERVICES => {
const RHYME = ['“Holy God, We Praise Thy Name” (hymn 940)', '“We Praise You and Acknowledge You, O God” (hymn 941)'];
const ZECHARIAH = {   // the canticle in the seasons when Zechariah's song is the usual one
  ref2: 'Luke 1:78–79', verse2: 'Through the tender mercy of our God, whereby the Dayspring from on high has visited us, to give light to those who sit in darkness and in the shadow of death, to guide our feet into the way of peace.',
  why: `Canticle means “little song.” Most canticles come straight from the Bible. In Matins the hymnal gives two. One is the Te Deum, an old hymn to the Trinity. We also sing it in rhyme, as ${RHYME.join(' or ')}. The other is the song of Zechariah, called the Benedictus. Many churches sing Zechariah’s song in Advent and Lent and the Te Deum on other Sundays.\nThe canticle comes right after the sermon. We have heard what God has done, and we answer with praise.`
};
const SERVICE = SERVICES.matins = {
  name: 'Matins', title: 'Walk through Matins',
  brief: 'Matins is the Church’s morning service. We praise God with psalms, hear His Word, and pray for the new day. Slide the hills with your thumb, and watch the sun come up.',   // on a phone
  intro: 'Matins is the Church’s morning service. We praise God with psalms, we hear His Word, and we pray for the new day. At Trinity the Lord’s Supper is offered afterward, in a short service of its own. Tap a point on the hills, or take it step by step, and watch the sun come up.',
  welcome: 'Worship begins at 10:00 on Sunday. Matins starts on page 219 of the hymnal. The bulletin gives the order of the service, with page numbers in the hymnal, and an asterisk (*) means we stand. Please sit whenever you need to. You are welcome to sing, to speak along, or simply to listen.',
  seasons: {
    advent: 'Blue. We greet Christ as the King who comes to save us.',
    christmas: 'White and gold. The true Light has come into the world.',
    epiphany: 'Green, with white on the first and last Sundays.',
    lent: 'Violet. The Alleluia is laid aside until Easter.',
    easter: 'White and gold. The Alleluia returns.',
    pentecost: 'Green for most of these Sundays.'
  },
  sections: ['Opening Praise and Psalms', 'God’s Word', 'Prayer and Blessing'],
  sunrise: true,
  quiz: ['opening-versicles', 'glory-be', 'venite', 'readings', 'responsory', 'childrens-sermon', 'office-hymn', 'sermon', 'canticle', 'offering', 'prayer', 'kyrie', 'lords-prayer', 'collects', 'benedicamus', 'benediction'],
  unfair: { kyrie: ['collects', 'prayer'], collects: ['kyrie', 'prayer'], 'lords-prayer': ['collects', 'prayer'], prayer: ['collects', 'kyrie', 'lords-prayer'], 'glory-be': ['canticle'], canticle: ['glory-be'], benedicamus: ['venite'], venite: ['benedicamus', 'office-hymn'],
    readings: ['sermon', 'responsory'], sermon: ['readings', 'responsory'], responsory: ['readings', 'sermon'], 'office-hymn': ['closing-hymn', 'psalm', 'venite'], 'childrens-sermon': ['sermon'] },
  parts: [
    { id: 'opening-versicles', plain: 'Lord, open my lips', section: 0, name: 'Opening Versicles', say: 'VER-sih-kulz', page: 'Page 219', posture: 'Stand', who: 'answer',
      now: 'The service begins with a prayer, which we speak back and forth. We ask God to open our lips so that we can praise Him. Then we ask Him to come quickly and help us.',
      ref: 'Psalm 51:15', verse: 'O Lord, open my lips,\n  and my mouth· shall show forth Your praise.',
      ref2: 'Psalm 70:1', verse2: 'Make haste, O God,· to deliver me;\n  make haste to help me,· O LORD.',
      why: 'A versicle is a short verse. One person begins it and everyone else finishes it.\nThese two verses come from the Psalms, and Christians have begun their daily prayers with them for more than a thousand years. Monks got out of bed in the dead of night to pray, and on the way to the chapel they were already saying, “Make haste, O God.” Before we say anything about God, we ask Him to give us the words.',
      tip: 'Matins does not open with a hymn, as many services do. The first words are this short prayer.',
      picture: ['zechariah-writes', 'Zechariah has not been able to speak for months. He writes that his son’s name is John.'] },

    { id: 'glory-be', plain: 'Praise to the Holy Trinity', section: 0, name: 'Glory Be to the Father', page: 'Page 219', posture: 'Stand', who: 'answer',
      now: 'We give glory to the Father, the Son, and the Holy Spirit. Then we praise Christ, and we end with an Alleluia.',
      ref: 'Revelation 5:13', verse: 'Blessing, and honor, and glory, and power, be to Him who sits upon the throne, and to the Lamb forever and ever.',
      why: 'We call this short prayer of praise the Gloria Patri (GLOR-ee-ah PAH-tree), which is Latin for “Glory be to the Father.” In the 300s a teacher named Arius and his followers said that the Son is not true God. The Church answered them each time it prayed, by giving one glory to the Father, the Son, and the Holy Spirit. By the 500s the words were settled. You will hear “Glory be to the Father” again this morning, at the end of the Venite and at the end of the psalm for the day.',
      notes: { advent: 'The words to Christ change with the season. In Advent we call Him the “King who comes to save us.”', lent: 'The Alleluia is laid aside in Lent. In its place we praise Christ as the “Lamb of our salvation.”', easter: 'After the quiet of Lent, the Alleluia is back.' },
      seasons: {
        advent: { now: 'We give glory to the Father, the Son, and the Holy Spirit. Then we praise Christ our King.' },
        lent: { now: 'We give glory to the Father, the Son, and the Holy Spirit. Then we praise Christ, the Lamb who saves us.' } } },

    { id: 'venite', plain: 'O come, let us sing', section: 0, name: 'Venite', say: 'veh-NEE-tay', page: 'Page 220', posture: 'Stand', who: 'answer',
      now: 'We sing the great morning psalm of the Church. We call one another to come to God with joy and to bow down before Him.',
      ref: 'Psalm 95:1–2', verse: 'O come, let us sing· to the LORD;\n  let us make a joyful noise· to the rock· of our salvation.\nLet us come· before His presence· with thanksgiving,\n  and make a joyful noise· to Him with psalms.',
      ref2: 'Psalm 95:6–7', verse2: 'O come, let us worship· and bow down;\n  let us kneel· before the LORD· our Maker.\nFor He is our God,\n  and we are the people· of His pasture,· and the sheep of His hand.',
      why: 'Venite is Latin for “O come.” By the early 500s Psalm 95 was the fixed psalm for the start of the day in Rome, and it still opens the singing at Matins today.\nThe psalm gives us two reasons to come. God made the hills and the sea, and He made us. And He is our Shepherd, and we are His sheep.',
      tip: 'The tune is a chant, so several words may be sung on one note. If that is new to you, listen to the first verse and join in when you are ready.' },

    { id: 'psalm', plain: 'We pray the Psalms', section: 0, name: 'Psalm', page: 'On the insert', posture: 'Stand', who: 'both',
      now: 'The psalm changes from week to week. We speak it back and forth. A short verse, called the antiphon, comes at the beginning and again at the end.',
      ref: 'Psalm 92:1–2', verse: 'It is a good thing· to give thanks to the LORD,\n  and to sing praises· to Your name,· O Most High,\nto show forth· Your lovingkindness· in the morning,\n  and Your faithfulness· every night.',
      why: 'The psalms are prayers, and they are God’s Word too. God gives us the words, and we pray them back to Him.\nIn the 500s Benedict wrote a rule for monks, and in it they prayed all 150 psalms every week. When the Reformation came, Lutheran churches that had choirs kept much of this pattern, with Psalms 1 to 109 in the morning service and Psalms 110 to 150 in the evening. We pray one psalm or part of one, and we finish it with “Glory be to the Father.”',
      tip: 'The psalm is printed on the insert in your bulletin.',
      picture: ['david-psalms', 'King David sings a psalm with his harp, and the words are written down.'] },

    { id: 'readings', plain: 'God speaks to us', section: 1, name: 'Readings', page: 'Page 221, and the insert', posture: 'Sit', who: 'give',
      now: 'God speaks to us in His Word. On Sunday there are three readings, and the last is from one of the Gospels. After each reading the reader asks the Lord for mercy, and we give Him thanks.',
      ref: 'Romans 15:4', verse: 'For whatever things were written before were written for our learning, that we through patience and comfort of the Scriptures might have hope.',
      why: 'Reading the Bible is near the heart of this service. In the Middle Ages the longest form of Matins, on Sundays, could have as many as twelve readings. They were in Latin, and some were not from the Bible at all. Luther wanted the people to hear God’s Word, and to hear it explained.\nTwo things are said after each reading. The reader says, “O Lord, have mercy on us,” because God’s Word shows us our sin. We answer, “Thanks be to God,” because it gives us our Savior.\nIn the Divine Service we stand for the Gospel. At Matins we sit for all the readings, as the hymnal directs. Here the Gospel is one of several readings, and we listen to them all in the same way.',
      tip: 'The readings are printed on the insert, so you do not need to bring a Bible or find the place.',
      notes: { easter: 'In the Easter season the first reading usually comes from the Acts of the Apostles.' },
      picture: ['josiah', 'King Josiah hears the book of the Law, which had just been found in the temple.'] },

    { id: 'responsory', plain: 'We answer God’s Word', section: 1, name: 'Responsory', say: 're-SPON-suh-ree', page: 'Page 221', posture: 'Sit', who: 'answer',
      now: 'We answer the readings with more words from the Bible. They say that God’s Word stands forever and that those who hear it are blessed. Between the verses we say that we love the house where God’s glory dwells.',
      ref: 'Luke 11:28', verse: 'Blessed are those who hear the word of God, and keep it.',
      ref2: 'Psalm 26:8', verse2: 'LORD, I have loved· the habitation· of Your house,\n  and the place· where Your glory dwells.',
      why: 'There were once nearly 850 responsories, and a different one followed each reading. The Lutheran reformers usually kept just one, after the last reading.\nIt gives us time to take in what we have heard. God’s Word is like good food, and it is better not to hurry.',
      tip: 'The leader begins with a verse, and everyone answers with the same words each time.',
      notes: { lent: 'Lent has its own responsory. It speaks of Christ, who was given up to death for our sins.', easter: 'Easter has its own responsory. It says that Christ is risen, and it ends with Alleluias.' },
      seasons: {
        lent: { page: 'Page 222',
          now: 'We answer the readings with more words from the Bible. In Lent they tell us that Jesus speaks to the Father for us, and that the one whose sin is forgiven is blessed.',
          ref: '1 John 2:1–2', verse: 'And if any man sins, we have an Advocate with the Father, Jesus Christ the righteous. And He is the propitiation for our sins, and not for ours only, but also for the sins of the whole world.',
          ref2: 'Psalm 32:1', verse2: 'Blessed is he· whose transgression· is forgiven,\n  whose sin is covered.',
          why: 'There were once nearly 850 responsories, and a different one followed each reading. The Lutheran reformers usually kept just one, after the last reading.\nThe Lenten verses use two large words. An advocate is someone who speaks for you when you are accused. A propitiation is a sacrifice that turns away God’s anger. Jesus is both.' },
        easter: { page: 'Page 222',
          now: 'We answer the readings with more words from the Bible. In this season they tell us that Christ is risen from the dead, and they call us to sing to the Lord and give Him glory.',
          ref: '1 Corinthians 15:20', verse: 'But now is Christ risen from the dead, and become the firstfruits of those who slept.',
          ref2: 'Psalm 96:2', verse2: 'Sing to the LORD,· bless His name;\n  show forth His salvation· from day to day.',
          why: 'There were once nearly 850 responsories, and a different one followed each reading. The Lutheran reformers usually kept just one, after the last reading.\nThe firstfruits are the first part of the harvest, and they promise that the rest is coming. Jesus rose first, and He will raise all who belong to Him.' } },
      picture: ['mary-and-martha', 'Mary sits at Jesus’ feet to hear His word. Martha is busy with her work.'] },

    { id: 'childrens-sermon', plain: 'Jesus welcomes the children', section: 1, name: 'Children’s Sermon', page: 'No page to find', posture: 'Sit', who: 'give',
      now: 'The children hear God’s Word in a few simple words of their own.',
      ref: 'Mark 10:14', verse: 'Let the little children come to Me, and forbid them not; for of such is the kingdom of God.',
      why: 'The hymnal says that a sermon or “catechetical instruction” may follow the readings. Catechetical is an old word for teaching the basics of the faith, and that is what the children receive here.\nIn the years of the Reformation Matins was kept up in the Lutheran schools, and the children learned to sing the psalms there. The adults may listen too. No one is too old for this.',
      tip: 'Visiting children are welcome to take part. It is also fine if they would rather stay with you.' },

    { id: 'office-hymn', plain: 'We sing God’s Word', section: 1, name: 'Office Hymn', page: 'Number in the bulletin', posture: 'Sit', who: 'both',
      now: 'We sing the main hymn of the morning, one that suits the day or the season. In it we teach God’s Word to one another.',
      ref: 'Ephesians 5:19', verse: 'Speaking to one another in psalms and hymns and spiritual songs, singing and making melody in your heart to the Lord.',
      why: 'The daily services of prayer are together called the Daily Office, and this hymn takes its name from them. Hymns have been part of the Church’s morning prayer since the 300s. Ambrose, the bishop of Milan, wrote some in simple verse so that everyone could sing the truth about Christ. Luther later put a few of the old Latin hymns into German.\nThe hymnal puts the Office Hymn before the readings. At Trinity we sing it after them. The children can then come up for their sermon as soon as the readings end, and the hymn begins while they go back to their pews. It also brings the hymn close to the sermon.',
      tip: 'The hymnal marks a stanza we stand for with a small triangle beside its number.' },

    { id: 'sermon', plain: 'God’s Word is preached', section: 1, name: 'Sermon', page: 'No page to find', posture: 'Sit', who: 'give',
      now: 'The pastor preaches God’s Word to us. The Law shows us our sin, and the Gospel gives us Christ and His forgiveness.',
      ref: 'Romans 10:14', verse: 'And how shall they believe in Him of whom they have not heard? And how shall they hear without a preacher?',
      why: 'For centuries there was usually no sermon in Matins. Luther said that the worst abuse in the Church’s worship was that God’s Word had been silenced. So when he set the daily services in order again, he asked for preaching in them.\nThe Lord’s Supper is not a part of Matins itself, but Christ is here. He comes to us in His Word, and through it He forgives our sins.',
      picture: ['paul-in-athens', 'Paul preaches in Athens about the God whom the people there did not know.'] },

    { id: 'canticle', plain: 'We praise the God who saves us', section: 1, name: 'Canticle', say: 'KAN-tih-kul', page: 'Page 223 or 226, or hymn 940 or 941', posture: 'Stand', who: 'answer',
      now: `We stand and answer the sermon with a great song of praise. At Trinity we sing the Te Deum (tay DAY‑oom). Sometimes we use the version in the service, and sometimes we sing it in rhyme, as ${RHYME.join(' or ')}. The bulletin tells you which one.`,
      ref: 'Revelation 4:8', verse: 'Holy, holy, holy, LORD God Almighty, who was, and is, and is to come.',
      ref2: 'Revelation 7:9–10', verse2: 'After this I looked, and behold, a great multitude, which no man could number, of all nations, and tribes, and peoples, and tongues, stood before the throne, and before the Lamb, clothed with white robes, and palms in their hands, and cried with a loud voice, saying, “Salvation to our God who sits upon the throne, and to the Lamb.”',
      why: `Te Deum is Latin for “You, God,” and the song begins, “We praise You, O God.” It was written in Latin, probably around the year 400, and by the early 500s it was a song for the morning. Hymn 940 is a rhymed form that was printed in German in Vienna in 1774. Hymn 941 is by Stephen Starke, a Lutheran pastor of our own time.\nThe hymnal also gives the song that Zechariah sang when John the Baptist was born. Whichever one we sing, it comes right after the sermon. We have heard what God has done, and we answer with praise.`,
      notes: { advent: 'Zechariah’s song (page 226) is about his son, John the Baptist, who prepared the way for Jesus. That is why many churches sing it in Advent.', lent: 'Many churches sing Zechariah’s song (page 226) in Lent, and come back to the Te Deum at Easter.', easter: 'The Te Deum suits the joy of Easter. It says that Christ overcame death and opened heaven to all who believe.' },
      seasons: { advent: ZECHARIAH, lent: ZECHARIAH },
      picture: ['john-sees-christ', 'John sees the risen Christ among the golden candlesticks and falls down before Him.'] },

    { id: 'offering', plain: 'We bring our gifts', section: 2, name: 'Offering', page: 'No page to find', posture: 'Sit', who: 'answer',
      now: 'We bring our gifts, in thanks for all that God has given us.',
      ref: '2 Corinthians 9:7', verse: 'Every man according as he purposes in his heart, so let him give; not grudgingly, or of necessity, for God loves a cheerful giver.',
      why: 'We do not give in order to be forgiven. We have just heard that Christ has paid for our sins, and our gifts are a way of saying thank you. They help the Church to preach the Gospel and to care for people in need.',
      tip: 'If you are a guest, please do not feel that you have to give.',
      picture: ['ointment', 'A woman pours costly ointment on Jesus’ head as He sits at the table.'] },

    { id: 'prayer', plain: 'We pray for all people', section: 2, name: 'Prayer of the Church', page: 'No page to find', posture: 'Stand', who: 'answer',
      now: 'We pray for the Church, for our nation and those who govern it, for the sick and sorrowing, and for all people as they have need.',
      ref: 'Ephesians 6:18', verse: 'Praying always with all prayer and supplication in the Spirit, and watching thereto with all perseverance and supplication for all saints.',
      ref2: 'Exodus 17:11', verse2: 'And it came to pass, when Moses held up his hand, that Israel prevailed; and when he let down his hand, Amalek prevailed.',
      why: 'In the 300s Christians in many cities met every morning and every evening. They sang psalms, and they prayed for one another and for the world. Later this daily prayer was left mostly to monks and clergy, and it was in Latin, which most people did not understand. Luther wanted the people to have services like this again, and to hear God’s Word explained in their own language.\nThe pastor speaks the prayer, and it belongs to all of us. Our “Amen” makes it our own.',
      picture: ['moses-prays', 'Moses lifts up his hands on the hill while Israel fights below, and two men hold him up.'] },

    { id: 'kyrie', plain: 'Lord, have mercy', section: 2, name: 'Kyrie', say: 'KIH-ree-ay', page: 'Page 227', posture: 'Stand', who: 'answer',
      now: 'Three times we ask for mercy, in just a few words. It is a prayer for people who know that they need help.',
      ref: 'Matthew 9:27', verse: 'And when Jesus departed from there, two blind men followed Him, crying, and saying, “Son of David, have mercy on us.”',
      why: 'The name is short for Kyrie eleison, Greek for “Lord, have mercy.” It began as the people’s answer to a list of prayers, as it still is in the Divine Service, Setting One. Between the 500s and the 800s the list was dropped in the West, and only the answer was left. That is the short form we use here.',
      picture: ['two-blind-men', 'Two blind men follow Jesus and call out to Him for mercy.'] },

    { id: 'lords-prayer', plain: 'Our Father', section: 2, name: 'The Lord’s Prayer', page: 'Page 227', posture: 'Stand', who: 'answer',
      now: 'We pray together in the words Jesus gave us.',
      ref: 'Luke 11:1–2', verse: 'One of His disciples said to Him, “Lord, teach us to pray, as John also taught his disciples.” And He said to them, “When you pray, say: Our Father who art in heaven, hallowed be Thy name.”',
      why: 'The Didache, a book of instruction from about the end of the first century, told Christians to pray this prayer three times a day. In the 500s Benedict had it said aloud every morning and evening where monks lived together. He gave a reason: “thorns of contention” are sure to spring up among people who share a house, and here they would all ask God for forgiveness and promise to forgive.\nLuther taught Christian families to pray it in the morning and at night.',
      tip: 'The words are printed on page 227 if you would like to follow along.' },

    { id: 'collects', plain: 'Prayers for the day', section: 2, name: 'Collects', say: 'KAH-lekts', page: 'Page 227', posture: 'Stand', who: 'answer',
      now: 'The pastor prays the Collect of the Day, one short prayer that fits this Sunday. The hymnal follows it with the Collect for Grace. It thanks God for bringing us safely to this morning, and it asks Him to keep us from sin and danger until night.',
      ref: 'Psalm 102:1', verse: 'Hear my prayer, O LORD,\n  and let my cry· come to You.',
      ref2: 'Lamentations 3:22–23', verse2: 'It is of the LORD’s mercies that we are not consumed, because His compassions fail not. They are new every morning; great is Your faithfulness.',
      why: 'A collect gathers the prayers of everyone into a few words. The Collect for Grace is found in prayer books from the 600s and 700s, and it may be older than that. Our English words for it come from the Book of Common Prayer.\nIt asks for two kinds of help, because a new day brings two kinds of trouble. We ask God to guard us from what could hurt us and from the wrong we might do.' },

    { id: 'benedicamus', plain: 'Let us bless the Lord', section: 2, name: 'Benedicamus', say: 'beh-neh-dih-KAH-moose', page: 'Page 228', posture: 'Stand', who: 'answer',
      now: 'The service is nearly over. We are called one more time to bless the Lord, and we answer with thanks.',
      ref: 'Psalm 103:1', verse: 'Bless the LORD, O my soul,\n  and all that is within me,· bless His holy name.',
      ref2: 'Psalm 41:13', verse2: 'Blessed be the LORD· God of Israel\n  from everlasting,· and to everlasting.· Amen, and Amen.',
      why: 'Benedicamus is Latin for “let us bless.” Since about the year 1000 the daily services of the Church have ended this way. The Psalms do something like it. They are divided into five books, and each of the first four ends by blessing the LORD.\nWhen God blesses us, He gives us something. When we bless Him, we thank Him for what He has given.' },

    { id: 'benediction', plain: 'God blesses us', section: 2, name: 'Benediction', page: 'Page 228', posture: 'Stand', who: 'give',
      now: 'The pastor speaks God’s blessing to us: the grace of Christ, the love of the Father, and the communion of the Holy Spirit.',
      ref: '2 Corinthians 13:14', verse: 'The grace of the Lord Jesus Christ, and the love of God, and the communion of the Holy Spirit, be with you all. Amen.',
      why: 'Paul ended a letter with these words. The church in Corinth had quarreled and gone wrong in many ways, and he had written to them sternly. Still he left them with God’s grace, God’s love, and a share in the Holy Spirit.\nIn the old daily services there was no blessing here. Lutherans and Anglicans added it. The Divine Service ends with a different one, the blessing that God gave to Aaron.',
      picture: ['pentecost', 'The Holy Spirit comes to the disciples at Pentecost.'] },

    { id: 'closing-hymn', plain: 'We go out singing', section: 2, name: 'Closing Hymn', page: 'Number in the bulletin', posture: 'Sit', who: 'answer',
      now: 'We sing one more hymn, and Matins is over. The Lord’s Supper is offered afterward, in a short service of its own.',
      ref: 'Psalm 113:3', verse: 'From the rising of the sun· to the going down· of the same\n  the LORD’s name· is to be praised.',
      why: 'The service ends, and the praise goes on. God gives us people to serve at home, at work, and in our town, and we can thank Him there too.\nWe sit for this hymn. When it ends with a stanza in praise of the Father, the Son, and the Holy Spirit, we stand for that stanza.',
      tip: 'Trinity practices closed communion. If you are not a member of a Missouri Synod congregation and would like to receive the Lord’s Supper after Matins, please speak with the pastor first. Everyone is welcome to stay and say hello.' }
  ]
};

/* "Look closer": more for each part. text; quote: [words, source]; also: more to read. A season can have its own. */
SERVICE.look = {
  'opening-versicles': {
    text: 'The priest Zechariah did not believe the angel who told him that he would have a son, and he could not speak until the child was born and named. When he had written the boy’s name, “his mouth was opened immediately, and his tongue loosed, and he spoke, and praised God” (Luke 1:64). We will come to his song later, among the canticles.\nThe first verse comes from Psalm 51, where David confesses a great sin. He asks to be forgiven, and then he asks God to open his lips. The order matters. Guilt can shut a mouth, and forgiveness opens it.\nThis is a prayer you can use at home, before you are out of bed.',
    quote: ['Lord, I my vows to Thee renew;\nDisperse my sins as morning dew;\nGuard my first springs of thought and will\nAnd with Thyself my spirit fill.', 'Thomas Ken, “Awake, My Soul, and with the Sun” (hymn 868)'],
    also: 'Psalm 51; Psalm 70; Luke 1:5–25, 57–66' },
  'glory-be': {
    text: 'The words say “as it was in the beginning.” There never was a time when the Son was not with the Father. On the night before He died, Jesus prayed about the glory He had with the Father “before the world was” (John 17:5).\nThe psalms were written long before Jesus was born. When we end a psalm with “Glory be to the Father and to the Son and to the Holy Spirit,” we say that the God of Israel is the Holy Trinity, and that the psalms belong to Christ.\nSome people bow their heads at the names of the Father, the Son, and the Holy Spirit. It is an old custom, and no one has to do it.',
    quote: ['And in this Trinity none is before or after other; none is greater or less than another; but the whole three Persons are coeternal together, and coequal.', 'The Athanasian Creed'],
    also: 'Matthew 28:16–20; John 17:1–5; Romans 11:33–36' },
  'venite': {
    text: 'The psalm goes on after the hymnal stops. The next words are a warning: “Today, if you will hear His voice, harden not your heart” (Psalm 95:7–8). Israel had seen God’s works in the wilderness and still did not trust Him. The letter to the Hebrews quotes these verses and says that “today” is still today (Hebrews 3:7–15).\nA short verse comes before and after this psalm. The one in the hymnal blesses the Father, the Son, and the Holy Spirit. There are others for the seasons of the year.\nThe psalm calls us to kneel, and all it asks us to bring is our thanks. A sheep does not earn its place in the flock. We come to God to be fed.',
    quote: ['… the chief worship of the Gospel is to wish to receive remission of sins, grace, and righteousness.', 'Philip Melanchthon, Apology of the Augsburg Confession, Article IV'],
    also: 'Psalm 95; Psalm 100; John 10:11–16; Hebrews 3:7–4:11' },
  'psalm': {
    text: 'Listen to the antiphon. It is there to show you what to look for, and by the end you may hear it in a new way.\nThe psalms have words for every kind of day. They give thanks, and they weep. They confess sin, and they complain to God and ask Him how long. If a psalm does not fit how you feel this morning, it fits someone else in the room, and you can pray it for that person.\nJesus prayed the psalms, and He said that they speak about Him (Luke 24:44). Luther tied them to the First Commandment, which tells us to fear, love, and trust in God above all things.',
    quote: ['And what, indeed, is the entire Psalter but thoughts and exercises upon the First Commandment?', 'Martin Luther, Large Catechism, preface'],
    also: 'Psalm 1; Psalm 63; Luke 24:44–47' },
  'readings': {
    text: 'In the days of King Josiah the book of the Law had been lost, in the temple itself. When it was found and read to him, he tore his clothes, because he saw how far the people had gone from God. Then he had it read aloud to everyone, small and great (2 Kings 22:8–13; 23:1–3).\nIsaiah says that God wakens the ear of His servant morning by morning, to hear (Isaiah 50:4). This is true most of all of Jesus, who listened to His Father, and who got up long before day to pray (Mark 1:35).\nYou can do this at home. One psalm and a few verses from a Gospel are a good way to begin a day.',
    quote: ['… I do as a child who is being taught the Catechism, and every morning, and whenever I have time, I read and say, word for word, the Ten Commandments, the Creed, the Lord’s Prayer, the Psalms, etc.', 'Martin Luther, Large Catechism, preface'],
    also: 'Deuteronomy 6:4–9; Isaiah 50:4–10; 2 Timothy 3:14–17' },
  'responsory': {
    text: 'Martha was busy serving, and she was upset that her sister Mary only sat and listened. Jesus told her kindly that one thing is needful, and that Mary had chosen it (Luke 10:38–42). Martha’s work was good. But first He had something to give her.\nLater a woman in the crowd called out a blessing on Jesus’ mother. He answered that those who hear God’s Word and keep it are blessed (Luke 11:27–28). To keep the Word is to hold on to it, as you hold on to something precious.\nA verse from the readings can go with you through the week. Say it again while you work, or when you cannot sleep.',
    quote: ['… it is an exceedingly effectual help against the devil, the world, and the flesh and all evil thoughts to be occupied with the Word of God, and to speak of it, and meditate upon it.', 'Martin Luther, Large Catechism, preface'],
    also: 'Joshua 1:8–9; Psalm 119:89–105; Luke 10:38–42' },
  'childrens-sermon': {
    text: 'The disciples thought that children were a bother to Jesus. He was much displeased with them. Then He took the children up in His arms, put His hands on them, and blessed them (Mark 10:13–16).\nIn Israel parents were told to teach God’s words to their children at home and on the road, when they lay down and when they got up (Deuteronomy 6:6–7). Luther wrote his Small Catechism so that fathers and mothers could do the same. It is in the hymnal, beginning on page 321.\nOn the way home, you might ask a child what the pastor said.',
    quote: ['Behold, thus we might train our youth in a childlike way and playfully in the fear and honor of God.', 'Martin Luther, Large Catechism, on the Second Commandment'],
    also: 'Psalm 78:1–7; Mark 10:13–16; 2 Timothy 3:14–15' },
  'office-hymn': {
    text: 'In Ambrose’s day many people were being taught that Jesus is less than God. Ambrose gave his people hymns, and they sang that He is God. A song stays with us, and what we sing we remember.\nOne of his morning hymns, “O Splendor of God’s Glory Bright” (hymn 874), is still in our hymnal. It calls Jesus the “Splendor of God’s glory,” which comes from Hebrews 1:3, and it asks Him to shine on us as the day begins.\nPaul and Silas sang hymns in prison at midnight, with their feet in the stocks, and the other prisoners listened (Acts 16:25).',
    quote: ['Come, very Sun of truth and love;\nPour down Thy radiance from above\nAnd shed the Holy Spirit’s ray\nOn all we think or do or say.', 'Ambrose of Milan, “O Splendor of God’s Glory Bright” (hymn 874)'],
    also: 'Psalm 96; Colossians 3:16; Hebrews 1:1–4' },
  'sermon': {
    text: 'In Athens Paul found an altar with the words “To the Unknown God.” He told the people who that God is: He made the world, He is not far from any of us, and He raised Jesus from the dead (Acts 17:22–31). Some laughed, some wanted to hear more, and some believed.\nThat is what preaching is for. The world around us shows that there is a God, but it cannot show us that He gave His Son for us. Someone has to tell us.\nGod’s Word does more than give us facts. Isaiah says that it is like rain, which does not go back to heaven until it has watered the earth and made things grow (Isaiah 55:10–11).',
    quote: ['For these words are not inoperative or dead, but creative, living words.', 'Martin Luther, Large Catechism, on the Third Commandment'],
    also: 'Isaiah 55:6–13; Acts 17:16–34; Romans 10:8–17' },
  'canticle': {
    text: 'The Te Deum tells a story in two parts. First, everyone praises the Trinity: the angels, the apostles, the prophets, the martyrs, and the Church in all the world. Then it turns to Christ. He became man, He died, He opened heaven, and He will come again. It sounds much like the creed, and in 1538 Luther printed it in a book with the creeds.\nThere is an old story that Ambrose and Augustine made it up together when Ambrose baptized Augustine. It is a good story, but scholars today do not believe it.\nWhen we sing it, we are not the only ones singing.\nIn the stanza below, “tributary” is an old word for someone who pays what is due. Christ died the death that was due to us.',
    quote: ['Thou art King of Glory, Christ;\nSon of God, yet born of Mary.\nFor us sinners sacrificed,\nAs to death a Tributary,\nFirst to break the bars of death,\nThou hast opened heav’n to faith.', '“Holy God, We Praise Thy Name,” Vienna, 1774, translated by Clarence Walworth (hymn 940)'],
    also: 'Isaiah 6:1–4; Revelation 4; Revelation 7:9–17',
    advent: { ...DAWN('Advent is a season of waiting for that light.'), sources: null },
    lent: { ...DAWN('In Lent we follow Jesus to the cross, where the sky went dark (Luke 23:44). He went into the shadow of death to bring us out of it.'), sources: null } },
  'offering': {
    text: 'Shortly before Jesus died, a woman broke open a jar of costly ointment and poured it on His head. People called it a waste. Jesus called it beautiful. He said that she had done what she could, and that she had made His body ready to be buried (Mark 14:3–9).\nShe did not do it to win His love. He was about to give His life for her, and her gift was a small answer to His.\nJesus noticed a small gift too. A poor widow put in two little coins, and He told His disciples about her (Mark 12:41–44).',
    quote: ['We give Thee but Thine own,\nWhate’er the gift may be;\nAll that we have is Thine alone,\nA trust, O Lord, from Thee.', 'William How (hymn 781)'],
    also: 'Mark 12:41–44; Mark 14:3–9; 2 Corinthians 8:1–9' },
  'prayer': {
    text: 'While Israel fought, Moses stood on top of the hill with the rod of God in his hand. His arms grew tired. So Aaron and Hur had him sit on a stone, and they stood on each side and held up his hands until the sun went down (Exodus 17:8–13).\nPrayer is hard work, and no one should have to do it alone. When you are too tired or too sad to pray, the people around you are praying, and you can lean on them.\nThere is One who does not get tired. Jesus lives to pray for us (Hebrews 7:25).\nIf you would like the congregation to pray for someone, tell the pastor.',
    quote: ['For to call upon the name of God is nothing else than to pray.', 'Martin Luther, Large Catechism, on the Lord’s Prayer'],
    also: 'Exodus 17:8–13; Acts 4:23–31; Romans 8:26–34' },
  'kyrie': {
    text: 'The two blind men could not see Jesus, but they had heard about Him. They called Him Son of David, the promised King, and they kept following Him until He came into the house. He asked, “Do you believe that I am able to do this?” They said, “Yes, Lord.” Then He touched their eyes (Matthew 9:27–30).\nThey did not tell Him what to do or why they deserved it. They only asked for mercy. We can pray the same way when we do not know what else to say.\nIn the hymnal the words go to the Lord, to Christ, and to the Lord again. Some Christians have heard the Father, the Son, and the Holy Spirit in them.',
    also: 'Psalm 123; Matthew 9:27–31; Luke 18:9–14' },
  'lords-prayer': {
    text: 'Jesus told His disciples to say “Our Father.” Even when you pray it alone, you are praying with others and for others: give us, forgive us, deliver us.\nThe Father is His Father, and He shares Him with us. Jesus became our brother and died for us, and all who believe in Him are God’s children (Galatians 3:26). So we may call God “Father” too.\nIt is good to have a prayer you know by heart. On a difficult morning, when you cannot think of words of your own, you have the words Jesus gave you.',
    quote: ['So will we verily, on our part, also heartily forgive and also readily do good to those who sin against us.', 'Martin Luther, Small Catechism, on “Forgive us our trespasses”'],
    also: 'Matthew 6:5–15; Luke 11:1–13; Galatians 4:4–7' },
  'collects': {
    text: 'Jeremiah wrote that God’s mercies are “new every morning” while Jerusalem lay in ruins (Lamentations 3:22–23). He did not say it because the day looked good. He said it because God is faithful.\nThe Collect for Grace is a prayer for ordinary days. It asks God to rule what we do, so that our work, our words, and our errands may be right in His sight. For Jesus’ sake God hears us, and for Jesus’ sake He forgives what we get wrong.\nLuther’s Morning Prayer in the Small Catechism is much like it. It thanks God for the night and asks Him to keep us through the day. You could learn it and pray it when you get up.',
    quote: ['I thank Thee, my Heavenly Father, through Jesus Christ, Thy dear Son, that Thou hast kept me this night from all harm and danger; and I pray Thee to keep me this day also from sin and all evil …', 'Martin Luther, Small Catechism, Morning Prayer'],
    also: 'Psalm 5; Psalm 90:12–17; Psalm 143:8–10' },
  'benedicamus': {
    text: 'Our answer is “Thanks be to God.” We say it after a reading, and we say it again here at the end. Paul says it when he thinks about Easter: “Thanks be to God, who gives us the victory through our Lord Jesus Christ” (1 Corinthians 15:57).\nPsalm 103 tells us what to thank Him for. He forgives all your sins, He heals your diseases, and He saves your life from destruction (Psalm 103:3–4). It says to forget none of it, because we do forget.\nThomas Ken, an English bishop, ended his morning hymn with a stanza that many people now know by heart.',
    quote: ['Praise God, from whom all blessings flow;\nPraise Him, all creatures here below;\nPraise Him above, ye heav’nly host:\nPraise Father, Son, and Holy Ghost.', 'Thomas Ken, “Awake, My Soul, and with the Sun” (hymn 868; also hymn 805)'],
    also: 'Psalm 72:18–19; Psalm 103; 1 Corinthians 15:51–58' },
  'benediction': {
    text: 'Paul names Christ first. It is through the grace of Jesus, who died for us, that we know the Father loves us. And it is the Holy Spirit who brings us to Jesus and joins us to one another.\nAt Pentecost the Holy Spirit came on all the disciples, and Peter told the crowd that the promise was for them, for their children, and for all who are far off (Acts 2:39). The same Spirit has been at work in this service, wherever God’s Word was read and preached and sung.\nWe began by asking God to open our lips. We end by listening, while He blesses us.',
    quote: ['… the Holy Ghost has called me by the Gospel, enlightened me with His gifts, sanctified and kept me in the true faith.', 'Martin Luther, Small Catechism, on the Creed'],
    also: 'Numbers 6:22–27; Acts 2:1–21, 36–42; Ephesians 2:13–22' },
  'closing-hymn': {
    text: 'It was very early in the morning, at the rising of the sun, when the women came to the tomb and heard that Jesus had risen (Mark 16:2–6). From the beginning Christians have met on that day of the week, and every Sunday is a little Easter.\nThe Bible ends in the morning, too. In the city of God there is no night, and no one needs the sun, because the Lord God gives them light (Revelation 22:5).\nUntil then we have work to do. Luther gave this advice for anyone who has finished the Morning Prayer.',
    quote: ['Then go to your work with joy, singing a hymn …', 'Martin Luther, Small Catechism, Morning Prayer'],
    also: 'Psalm 92; Mark 16:1–8; Revelation 22:1–5' }
};
function DAWN(more) { return {
  text: `Zechariah had been silent for months. When he could speak again, he sang (Luke 1:67–79). You might expect him to sing about his new son, but most of the song is about someone else, a Savior from the house of David. Only near the end does he turn to little John, who will go before the Lord to prepare His way.\nThen he sings of the sunrise. “Dayspring” is an old word for dawn. We did not climb up to find the light. It came down to us, “to give light to those who sit in darkness and in the shadow of death” (Luke 1:79).\n${more}`,
  quote: ['Christ, whose glory fills the skies,\nChrist, the true and only light,\nSun of righteousness, arise;\nTriumph o’er the shades of night.\nDayspring from on high, be near;\nDaystar, in my heart appear.', 'Charles Wesley (hymn 873)'],
  also: 'Isaiah 9:2–7; Malachi 4:2; Luke 1:57–80' }; }
// Where the sayings of the writers named in a part come from (shown under “Look closer”). Taken from the Companion's own notes.
SERVICE.sources = {
  'readings': ['Martin Luther, <i>Concerning the Order of Public Worship</i> (1523), <i>Luther’s Works</i> 53:11'],
  'psalm': ['<i>The Rule of St. Benedict</i>, chapter 18'],
  'sermon': ['Martin Luther, <i>Concerning the Order of Public Worship</i> (1523), <i>Luther’s Works</i> 53:11'],
  'canticle': ['Martin Luther, <i>The Three Symbols or Creeds of the Christian Faith</i> (1538), <i>Luther’s Works</i> 34:202'],
  'lords-prayer': ['<i>The Didache</i>, chapter 8', '<i>The Rule of St. Benedict</i>, chapter 13', 'Martin Luther, Small Catechism, Daily Prayers'],
};
})(window.SERVICES = window.SERVICES || {});
