/* Whose words are these? For each part, who first said its words, in a sentence or two, and where the Bible tells it.
   A name in [brackets] is printed in bold. A part whose words change with the season has `usual` and the seasons that differ; null means that nothing is shown.
   `quiz` lists the parts of the game "Who said it first?" The sentences say "these words" and never print the words of the service. */
window.WHOSE = (() => {
  const PRAYER = ['[Jesus] taught this prayer in the Sermon on the Mount. He gave it again when one of His disciples asked, “Lord, teach us to pray.”', 'Matthew 6:9–13; Luke 11:1–4'];
  const ANGELS = ['[Angels] sang the first line of this song at night near Bethlehem, to shepherds who were watching their sheep.', 'Luke 2:8–14'];
  const SIMEON = ['[Simeon, a man in Jerusalem,] said these words in the temple with the infant Jesus in his arms. God had promised him that he would not die before he had seen the Christ.', 'Luke 2:25–32'];
  const ZECHARIAH = ['[Zechariah, the father of John the Baptist,] sang the song on page 226 when his son was named. No one knows who wrote the Te Deum.', 'Luke 1:67–79'];
  /* How old is it? For each part: the time its words come from (a place in ERAS), a few words for the row of facts, and a line for the list by age. */
  const SING = [0, 'Singing since Moses', 'Israel sang beside the sea (Exodus 15), and God’s people have sung ever since.'];
  return {
    eras: ['Moses and the prophets', 'Jesus and the apostles', 'The early Church, to the year 600', 'The Middle Ages', 'The Reformation', 'The last two hundred years'],
    'setting-one': {
      ages: {
        'opening-hymn': SING,
        invocation: [1, 'Words from Jesus', 'Jesus gave these words when He sent His disciples to baptize.'],
        confession: [1, 'Words from the apostle John', 'The opening words are from 1 John. A confession by everyone at the start of the service came much later.'],
        introit: [0, 'Words from the Psalms', 'A psalm was sung at the entrance in Rome by the 400s or 500s.'],
        kyrie: [1, 'Words from the Gospels', 'People cried these words to Jesus. A list of prayers with this answer was used in Rome near the end of the 400s.'],
        'hymn-of-praise': { usual: [1, 'Begun by the angels', 'The first line is the angels’ song. The whole hymn was sung in the East by the 300s.'], easter: [5, 'From about 1970', '“This Is the Feast” was written about 1970 from the songs of heaven in Revelation.'] },
        collect: [0, 'A greeting from the days of Ruth', 'Boaz used the greeting. It was in the service by the early 200s, and many of the prayers are more than a thousand years old.'],
        readings: [1, 'Since the apostles', 'Paul asked that his letters be read aloud. About the year 150 Justin Martyr described the readings on Sunday.'],
        alleluia: { usual: [0, 'A word from the Psalms', 'It is Hebrew for “Praise the LORD,” and it rings through the later Psalms.'], lent: [0, 'A call from the prophet Joel', 'Joel called the people back to the LORD with these words.'] },
        gospel: [2, 'Standing since the 300s', 'Christians were standing for the Gospel by the 300s.'],
        'hymn-of-the-day': [4, 'From the Reformation', 'Luther wrote most of his hymns in 1523 and 1524, and soon each Sunday had a hymn of its own.'],
        sermon: [1, 'Since Jesus preached at Nazareth', 'Jesus taught after the reading in the synagogue. The Reformation brought the sermon back.'],
        creed: [2, 'From 325 and 381', 'It comes from the councils of Nicaea and Constantinople. Rome began to say it in the service in 1014.'],
        prayer: [1, 'Since the apostles', 'About the year 150 Justin Martyr wrote that Christians prayed together for all people.'],
        offering: [0, 'Words from Psalm 116', 'The song is from Psalm 116. The first Christians brought gifts for the needy.'],
        preface: [2, 'From before the 200s', 'Outside of Scripture, these are the oldest words of the Communion service that we still use.'],
        sanctus: [0, 'Words from Isaiah', 'Isaiah heard the angels sing about seven hundred years before Christ. The second half is from Palm Sunday.'],
        thanksgiving: [5, 'From our own time', 'Luther took out the old prayers that spoke of the Supper as our sacrifice to God. The prayer we use now comes from our hymnals of 1982 and 2006.'],
        words: [1, 'Words from Jesus', 'He spoke them on the night when He was betrayed.'],
        'lords-prayer': [1, 'Words from Jesus', 'It was prayed at Communion by the 300s.'],
        pax: [1, 'Words from Jesus', 'He said them on Easter evening.'],
        'agnus-dei': [1, 'Words from John the Baptist', 'The song became part of the service at Rome just before the year 700.'],
        distribution: [1, 'Since the Last Supper', 'Jesus said, “Take, eat,” and His Church has done so ever since.'],
        canticle: { usual: [1, 'Words from Simeon', 'Simeon’s song is in Luke 2. Among Lutherans it was rare after Communion until the 1840s.'], easter: [5, 'From about 1970', '“Thank the Lord” was written about 1970 from Psalm 105.'] },
        'post-communion': [4, 'From 1526', 'The first of the three prayers is Luther’s own, from his German service of 1526.'],
        benediction: [0, 'Words from the days of Moses', 'God gave these words to Aaron. Luther chose them for the end of the service.'],
      },
      quiz: ['invocation', 'kyrie', 'hymn-of-praise', 'collect', 'alleluia', 'creed', 'offering', 'sanctus', 'words', 'lords-prayer', 'pax', 'agnus-dei', 'canticle', 'benediction'],
      parts: {
        invocation: ['[Jesus] spoke these words to His eleven disciples on a mountain in Galilee, after He rose from the dead. He told them to baptize all nations in this name.', 'Matthew 28:16–19'],
        confession: ['[The apostle John] wrote the words we begin with, in a letter to Christians he called his little children. [Jesus] gave the authority to forgive sins on Easter evening, when He breathed on His disciples.', '1 John 1:8–9; John 20:21–23'],
        kyrie: ['[A blind beggar named Bartimaeus] shouted these words beside the road outside Jericho when he heard that Jesus was passing by. People told him to be quiet, and he shouted all the more.', 'Mark 10:46–48'],
        'hymn-of-praise': { usual: ANGELS, advent: null, lent: null,
          easter: ['[Thousands upon thousands of angels] said these words with a loud voice around the throne in heaven. The apostle John heard them.', 'Revelation 5:11–12'] },
        collect: ['[Boaz, a farmer in Bethlehem,] greeted the workers in his barley field with these words, and they blessed him in return.', 'Ruth 2:4'],
        readings: ['[The apostle Paul] wrote our answer after each reading, “Thanks be to God.” He said it when he thought of the victory God gives us through Christ.', '1 Corinthians 15:57'],
        alleluia: { usual: ['[Simon Peter] said the words that the hymnal sets with the Alleluia. Many followers had just left Jesus, and Jesus asked the twelve whether they would go away too.', 'John 6:66–69'],
          lent: ['[The prophet Joel] called the people back to God with these words, after locusts had eaten everything in the land.', 'Joel 2:12–13'] },
        creed: ['[The bishops of the Church] confessed the faith in these words at two great meetings, in the years 325 and 381. The words are not taken from one place in the Bible. They say plainly what the whole Bible teaches.', ''],
        offering: ['[Someone whom God had saved from death] first sang these words. The writer of Psalm 116 had been close to the grave, and afterward asked what could be given back to the LORD.', 'Psalm 116:3–14'],
        preface: ['[Boaz] gave the greeting, in his barley field at Bethlehem. The call to lift up our hearts is much like a line in Lamentations, which was written in the ruins of Jerusalem.', 'Ruth 2:4; Lamentations 3:41'],
        sanctus: ['[Angels with six wings] cried the first words to one another in the temple, where Isaiah saw them. [The crowd at Jerusalem] shouted the rest as Jesus rode into the city.', 'Isaiah 6:1–3; Matthew 21:9'],
        words: ['[Jesus] said these words at the table with His disciples, on the night when He was betrayed.', 'Matthew 26:26–28; 1 Corinthians 11:23–25'],
        'lords-prayer': PRAYER,
        pax: ['[The risen Jesus] said these words on Easter evening. His disciples had shut the doors because they were afraid, and He came and stood among them.', 'John 20:19–21'],
        'agnus-dei': ['[John the Baptist] said these words beside the Jordan River when he saw Jesus coming toward him.', 'John 1:29'],
        canticle: { usual: SIMEON,
          easter: ['[King David] gave a psalm with these words to the singers on the day the ark of God was brought into Jerusalem. “Thank the Lord” is made from it.', '1 Chronicles 16:7–10; Psalm 105:1–3'] },
        benediction: ['[The LORD Himself] gave these words to Moses in the wilderness, for Aaron and his sons to speak over the people of Israel.', 'Numbers 6:22–27'],
      },
    },
    matins: {
      ages: {
        'opening-versicles': [0, 'Words from the Psalms', 'Christians have begun their daily prayers with these verses for more than a thousand years.'],
        'glory-be': [2, 'From the 300s', 'It answered those who said that the Son is not true God. The words were settled by the 500s.'],
        venite: [0, 'Psalm 95', 'It was the fixed psalm for the start of the day in Rome by the early 500s.'],
        psalm: [0, 'Words from the Psalms', 'The Psalms were the prayer book of Israel, and Jesus prayed them.'],
        readings: [1, 'Since the apostles', 'Paul asked that his letters be read aloud when Christians met.'],
        responsory: [0, 'Words from the Bible', 'The verses come from the Psalms and the New Testament. There were once nearly 850 responsories.'],
        'childrens-sermon': [5, 'A custom of our own time', 'The hymnal allows teaching after the readings, and here it is for the children.'],
        'office-hymn': [2, 'Hymns since the 300s', 'Ambrose wrote hymns in simple verse for his people in Milan.'],
        sermon: [4, 'Brought back at the Reformation', 'For centuries Matins usually had no sermon. Luther asked for preaching in it.'],
        canticle: [2, 'From about the year 400', 'The Te Deum was written in Latin, probably around the year 400.'],
        offering: [1, 'Since the apostles', 'The first Christians brought gifts for the needy.'],
        prayer: [2, 'Since the 300s', 'Christians in many cities met every morning and evening to pray for one another and for the world.'],
        kyrie: [1, 'Words from the Gospels', 'Between the 500s and the 800s the list of prayers was dropped, and only this answer was left.'],
        'lords-prayer': [1, 'Words from Jesus', 'In the 500s Benedict had it prayed aloud every morning and evening.'],
        collects: [2, 'From the 600s or earlier', 'The Collect for Grace is found in prayer books from the 600s and 700s.'],
        benedicamus: [3, 'From about the year 1000', 'The daily services of the Church have ended this way since then.'],
        benediction: [1, 'Words from the apostle Paul', 'They are the last words of his second letter to Corinth.'],
        'closing-hymn': SING,
      },
      quiz: ['opening-versicles', 'responsory', 'canticle', 'kyrie', 'lords-prayer', 'benedicamus', 'benediction'],
      parts: {
        'opening-versicles': ['[King David] prayed both of these lines. The first is from the psalm he wrote after his great sin. The second is from a psalm that asks God to hurry.', 'Psalm 51:15; Psalm 70:1'],
        responsory: { usual: ['[Jesus] spoke the words about those who hear God’s Word and keep it. He said them to a woman in the crowd who had called His mother blessed.', 'Luke 11:27–28'], lent: null, easter: null },
        canticle: { usual: ['[No one knows] who wrote the Te Deum. An old story says that Ambrose and Augustine made it up together when Ambrose baptized Augustine. Luther doubted the story, and scholars today do not believe it.', ''], advent: ZECHARIAH, lent: ZECHARIAH },
        kyrie: ['[Two blind men] called out almost the same words as they followed Jesus along the road. He touched their eyes, and they could see.', 'Matthew 9:27–30'],
        'lords-prayer': PRAYER,
        benedicamus: ['[The apostle Paul] wrote our answer, “Thanks be to God.” The call to bless the LORD runs all through the Psalms.', '1 Corinthians 15:57; Psalm 103:1'],
        benediction: ['[The apostle Paul] ended his second letter to the church in Corinth with these words.', '2 Corinthians 13:14'],
      },
    },
  };
})();
