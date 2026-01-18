const vocabulary = [
    {
        word: "Serendipity",
        meaning: "The occurrence of events by chance in a happy or beneficial way.",
        sentences: [
            "Meeting my best friend at the coffee shop was pure serendipity.",
            "It was serendipity that we both chose the same vacation spot.",
            "A moment of serendipity led to the discovery of the cure."
        ],
        situation: "Use this when something good happens unexpectedly or by happy accident."
    },
    {
        word: "Mellifluous",
        meaning: "(of a voice or words) sweet or musical; pleasant to hear.",
        sentences: [
            "She had a rich, mellifluous voice that captivated the audience.",
            "The mellifluous tones of the cello filled the room.",
            "His speech was mellifluous and soothing."
        ],
        situation: "Perfect for describing a beautiful voice, sound, or piece of music."
    },
    {
        word: "Ineffable",
        meaning: "Too great or extreme to be expressed or described in words.",
        sentences: [
            "The beauty of the sunset was simply ineffable.",
            "He felt an ineffable joy when he held his daughter for the first time.",
            "The ineffable sadness of the movie left everyone in tears."
        ],
        situation: "Use when words fall short of describing a powerful emotion or experience."
    },
    {
        word: "Ephemeral",
        meaning: "Lasting for a very short time.",
        sentences: [
            "Fashions are ephemeral, changing with every season.",
            "The beauty of the cherry blossom is ephemeral but breathtaking.",
            "Social media fame can be quite ephemeral."
        ],
        situation: "Describe things that are temporary, fleeting, or short-lived."
    },
    {
        word: "Limerence",
        meaning: "The state of being infatuated or obsessed with another person.",
        sentences: [
            "His limerence for her made it hard to concentrate on work.",
            "Teenage crushes are often characterized by intense limerence.",
            "She mistook her limerence for true love."
        ],
        situation: "Use to describe that intense, initial stage of romantic infatuation."
    },
    {
        word: "Sonder",
        meaning: "The realization that each random passerby is living a life as vivid and complex as your own.",
        sentences: [
            "Sitting on the train, I was struck by a moment of sonder.",
            "Sonder makes you realize you are just a background character in someone else's story.",
            "The feeling of sonder can be both overwhelming and comforting."
        ],
        situation: "Great for deep conversations about life, people, and perspective."
    },
    {
        word: "Petrichor",
        meaning: "A pleasant smell that frequently accompanies the first rain after a long period of warm, dry weather.",
        sentences: [
            "I love the smell of petrichor after a summer storm.",
            "The air was filled with the earthy scent of petrichor.",
            "Petrichor reminds me of my childhood summers."
        ],
        situation: "Specifically for that distinct, earthy smell of rain on dry ground."
    },
    {
        word: "Solitude",
        meaning: "The state or situation of being alone, often emphasized as pleasant.",
        sentences: [
            "She enjoyed the quiet solitude of the cabin.",
            "He sought solitude to finish his novel.",
            "Solitude allows for deep reflection and peace."
        ],
        situation: "Use to distinguish being happily alone (solitude) from being lonely."
    },
    {
        word: "Aurora",
        meaning: "A natural electrical phenomenon characterized by the appearance of streamers of reddish or greenish light in the sky.",
        sentences: [
            "We traveled north to see the aurora borealis.",
            "The aurora painted the night sky with vibrant colors.",
            "Seeing an aurora is on my bucket list."
        ],
        situation: "referring to dawn or the northern/southern lights."
    },
    {
        word: "Ethereal",
        meaning: "Extremely delicate and light in a way that seems too perfect for this world.",
        sentences: [
            "The dancer had an ethereal presence on stage.",
            "The morning mist gave the forest an ethereal quality.",
            "Her singing voice was pure and ethereal."
        ],
        situation: "Describe something incredibly delicate, spiritual, or unearthly."
    },
    {
        word: "Vellichor",
        meaning: "The strange wistfulness of used bookstores.",
        sentences: [
            "Walking into the old library, I was overcome by vellichor.",
            "Vellichor is that feeling of thousands of old books surrounding you.",
            "He loved the vellichor of the antique shop."
        ],
        situation: "A very specific word for book lovers and the atmosphere of old book places."
    },
    {
        word: "Apricity",
        meaning: "The warmth of the sun in winter.",
        sentences: [
            "She basked in the apricity of the January afternoon.",
            "There is nothing quite like the comfort of apricity on a cold day.",
            "We enjoyed the apricity while drinking hot cocoa outside."
        ],
        situation: "perfect for describing that cozy feeling of sun on a cold day."
    },
    {
        word: "Dalliance",
        meaning: "A casual romantic or sexual relationship; a brief or casual involvement with something.",
        sentences: [
            "It was just a summer dalliance, nothing serious.",
            "His dalliance with painting didn't last long.",
            "She regretted her brief dalliance with politics."
        ],
        situation: "Use for fleeting romances or short-lived hobbies/interests."
    },
    {
        word: "Elixir",
        meaning: "A magical or medicinal potion.",
        sentences: [
            "Sleep is the best elixir for a tired mind.",
            "Laughter is often called the elixir of life.",
            "The bartender mixed a special elixir for the celebration."
        ],
        situation: "Metaphorically used to describe something that cures or revitalizes."
    },
    {
        word: "Incandescent",
        meaning: "Emitting light as a result of being heated; full of strong emotion; passionate.",
        sentences: [
            "She was incandescent with happiness.",
            "The incandescent bulb flickered and died.",
            "His incandescent rage was frightening to behold."
        ],
        situation: "Describe something glowing with light or someone glowing with intense emotion (joy or rage)."
    },
    {
        word: "Labyrinthine",
        meaning: "Like a labyrinth; irregular and twisting.",
        sentences: [
            "The old city was a labyrinthine maze of narrow streets.",
            "The bureaucracy was labyrinthine and confusing.",
            "We got lost in the labyrinthine corridors of the castle."
        ],
        situation: "Use for complex physical structures or complicated systems/processes."
    },
    {
        word: "Nemesis",
        meaning: "The inescapable agent of someone's or something's downfall.",
        sentences: [
            "Procrastination is my greatest nemesis.",
            "He finally defeated his arch-nemesis in the chess tournament.",
            "The icy roads proved to be the driver's nemesis."
        ],
        situation: "Refers to a long-standing rival or an unavoidable source of failure."
    },
    {
        word: "Opulent",
        meaning: "Ostentatiously rich and luxurious or lavish.",
        sentences: [
            "The palace was decorated in an opulent style.",
            "They lived an opulent lifestyle with yachts and private jets.",
            "The fabric felt rich and opulent."
        ],
        situation: "Describe extreme luxury, wealth, and grandeur."
    },
    {
        word: "Panacea",
        meaning: "A solution or remedy for all difficulties or diseases.",
        sentences: [
            "Education is often seen as a panacea for poverty.",
            "There is no single panacea for the world's problems.",
            "This new law is not a panacea, but it's a start."
        ],
        situation: "Use when discussing 'cure-alls' or universal solutions (often to say they don't exist)."
    },
    {
        word: "Quixotic",
        meaning: "Exceedingly idealistic; unrealistic and impractical.",
        sentences: [
            "His quixotic plan to save the world was admirable but doomed.",
            "It was a quixotic quest for a lost city.",
            "She had a quixotic nature, always dreaming of the impossible."
        ],
        situation: "Describe noble but impractical dreams or people."
    },
    {
        word: "Resilience",
        meaning: "The capacity to recover quickly from difficulties; toughness.",
        sentences: [
            "Her resilience in the face of tragedy was inspiring.",
            "The community showed amazing resilience after the storm.",
            "Building resilience is key to mental health."
        ],
        situation: "Use for bouncing back from hard times or strength of character."
    },
    {
        word: "Surreptitious",
        meaning: "Kept secret, especially because it would not be approved of.",
        sentences: [
            "He cast a surreptitious glance at his watch.",
            "They had a surreptitious meeting in the park.",
            "She took a surreptitious bite of the cake."
        ],
        situation: "Describe secretive, sneaky, or stealthy actions."
    },
    {
        word: "Tranquility",
        meaning: "The quality or state of being tranquil; calm.",
        sentences: [
            "The garden offered a sense of peace and tranquility.",
            "He sought tranquility away from the city noise.",
            "Meditation brings a feeling of deep tranquility."
        ],
        situation: "Perfect for calm, peaceful, and quiet states."
    },
    {
        word: "Ubiquitous",
        meaning: "Present, appearing, or found everywhere.",
        sentences: [
            "Smartphones have become ubiquitous in modern society.",
            "Coffee shops are ubiquitous in this neighborhood.",
            "The ubiquitous logo was on every billboard."
        ],
        situation: "Use when something is seemingly everywhere you look."
    },
    {
        word: "Voracious",
        meaning: "Wanting or devouring great quantities of food; having a very eager approach to an activity.",
        sentences: [
            "He had a voracious appetite after the hike.",
            "She is a voracious reader of sci-fi novels.",
            "The team had a voracious desire to win."
        ],
        situation: "Describe intense hunger or intense enthusiasm for an activity (like reading)."
    },
    {
        word: "Wanderlust",
        meaning: "A strong desire to travel.",
        sentences: [
            "Her wanderlust took her to every continent.",
            "He felt a sudden pang of wanderlust looking at the map.",
            "Wanderlust is in my DNA."
        ],
        situation: "Use for the strong urge to travel and explore the world."
    },
    {
        word: "Xenial",
        meaning: "Friendly or hospitable to strangers or guests.",
        sentences: [
            "The host was incredibly xenial to us.",
            "We were greeted with a xenial smile.",
            "The culture is known for its xenial traditions."
        ],
        situation: "A rare but great word for hospitality and friendliness to strangers."
    },
    {
        word: "Yesterday",
        meaning: "On the day before today.",
        sentences: [
            "All my troubles seemed so far away yesterday.",
            "Yesterday is history, tomorrow is a mystery.",
            "I saw him just yesterday."
        ],
        situation: "Common word, but good for temporal context or nostalgia."
    },
    {
        word: "Zephyr",
        meaning: "A soft gentle breeze.",
        sentences: [
            "A summer zephyr cooled our faces.",
            "The leaves rustled in the zephyr.",
            "It was a perfect day with a light zephyr blowing."
        ],
        situation: "Use for a pleasant, gentle wind."
    },
    {
        word: "Aesthetic",
        meaning: "Concerned with beauty or the appreciation of beauty.",
        sentences: [
            "The building has a very modern aesthetic.",
            "She has a unique aesthetic sense.",
            "The film was chosen for its aesthetic appeal."
        ],
        situation: "Use when talking about the look, feel, or beauty of something."
    },
    {
        word: "Benevolent",
        meaning: "Well meaning and kindly.",
        sentences: [
            "The benevolent donor gave millions to charity.",
            "He flashed a benevolent smile.",
            "A benevolent leader is loved by the people."
        ],
        situation: "Describe kind, charitable, or good-intentioned people/actions."
    },
    {
        word: "Cacophony",
        meaning: "A harsh, discordant mixture of sounds.",
        sentences: [
            "A cacophony of horns blared from the street.",
            "The classroom erupted into a cacophony of chatter.",
            "He tried to ignore the cacophony of the construction site."
        ],
        situation: "Use for loud, annoying, messy noise."
    },
    {
        word: "Debonair",
        meaning: "(of a man) confident, stylish, and charming.",
        sentences: [
            "He looked debonair in his tuxedo.",
            "The actor played a debonair spy.",
            "His debonair manner won everyone over."
        ],
        situation: "Perfect for describing a stylish, charming gentleman."
    },
    {
        word: "Effervescent",
        meaning: "(of a liquid) giving off bubbles; vivacious and enthusiastic.",
        sentences: [
            "She has an effervescent personality.",
            "The drink was cool and effervescent.",
            "His effervescent humor lightened the mood."
        ],
        situation: "Describe bubbly drinks or bubbly, lively personalities."
    },
    {
        word: "Faux pas",
        meaning: "An embarrassing or tactless act or remark in a social situation.",
        sentences: [
            "Asking her age was a major faux pas.",
            "I committed a faux pas by arriving late.",
            "He laughed off his social faux pas."
        ],
        situation: "Use for social mistakes or blunders."
    },
    {
        word: "Gregarious",
        meaning: "(of a person) fond of company; sociable.",
        sentences: [
            "He is a gregarious person who loves parties.",
            "Dolphins are gregarious animals.",
            "Her gregarious nature helps her make friends easily."
        ],
        situation: "Describe someone who is super social and loves being in groups."
    },
    {
        word: "Halcyon",
        meaning: "Denoting a period of time in the past that was idyllically happy and peaceful.",
        sentences: [
            "She recalled the halcyon days of her youth.",
            "We longed for the halcyon summer of '99.",
            "Those were halcyon times, free of worry."
        ],
        situation: "Use for nostalgic, happy, peaceful past times."
    },
    {
        word: "Iconoclast",
        meaning: "A person who attacks cherished beliefs or institutions.",
        sentences: [
            "Steve Jobs was an iconoclast in the tech world.",
            "The artist is known as an iconoclast.",
            "She challenged the rules like a true iconoclast."
        ],
        situation: "Describe a rebel who challenges the status quo or traditions."
    },
    {
        word: "Juxtaposition",
        meaning: "The fact of two things being seen or placed close together with contrasting effect.",
        sentences: [
            "The juxtaposition of old and new architecture is striking.",
            "Her happy tone was in juxtaposition to the sad news.",
            "The photo captures a strange juxtaposition of wealth and poverty."
        ],
        situation: "Use when comparing two contrasting things placed side-by-side."
    },
    {
        word: "Kismet",
        meaning: "Destiny; fate.",
        sentences: [
            "It was kismet that we met that night.",
            "Do you believe in kismet?",
            "Their meeting was pure kismet."
        ],
        situation: "A synonym for fate, usually with a positive or mystical connotation."
    },
    {
        word: "Languid",
        meaning: "(of a person, manner, or gesture) displaying or having a disinclination for physical exertion or effort; slow and relaxed.",
        sentences: [
            "She gave a languid wave of her hand.",
            "We enjoyed a languid afternoon by the pool.",
            "The cat stretched in a languid manner."
        ],
        situation: "Describe slow, lazy, unhurried movement or atmosphere."
    },
    {
        word: "Munificent",
        meaning: "(of a gift or sum of money) larger or more generous than is usual or necessary.",
        sentences: [
            "A munificent donation saved the library.",
            "He is known for his munificent hospitality.",
            "The munificent reward motivated everyone."
        ],
        situation: "Use for extreme generosity."
    },
    {
        word: "Nostalgia",
        meaning: "A sentimental longing or wistful affection for the past.",
        sentences: [
            "Listening to old songs fills me with nostalgia.",
            "A wave of nostalgia hit him when he saw the photo.",
            "Nostalgia isn't what it used to be."
        ],
        situation: "The feeling of missing the past."
    },
    {
        word: "Oblivion",
        meaning: "The state of being unaware or unconscious of what is happening.",
        sentences: [
            "He drank himself into oblivion.",
            "The details faded into oblivion.",
            "She slept the sleep of oblivion."
        ],
        situation: "State of being completely forgotten or unaware."
    },
    {
        word: "Paradox",
        meaning: "A seemingly absurd or self-contradictory statement or proposition that when investigated or explained may prove to be well founded or true.",
        sentences: [
            "It's a paradox that the more you know, the less you understand.",
            "The time travel movie was full of paradoxes.",
            "He is a living paradox—rich but unhappy."
        ],
        situation: "Use for contradictions that might actually be true."
    },
    {
        word: "Quintessential",
        meaning: "Representing the most perfect or typical example of a quality or class.",
        sentences: [
            "He is the quintessential gentlemen.",
            "Apple pie is the quintessential American dessert.",
            "This is the quintessential romantic comedy."
        ],
        situation: "Use to describe the perfect example of something."
    },
    {
        word: "Rendezvous",
        meaning: "A meeting at an agreed time and place.",
        sentences: [
            "We have a rendezvous at the cafe at noon.",
            "The secret agent missed the rendezvous.",
            "It was a romantic rendezvous under the stars."
        ],
        situation: "Fancy word for a meeting or date."
    },
    {
        word: "Synergy",
        meaning: "The interaction or cooperation of two or more organizations, substances, or other agents to produce a combined effect greater than the sum of their separate effects.",
        sentences: [
            "The synergy between the two teams was incredible.",
            "We aim for synergy in our merger.",
            " Music and lyrics working together create synergy."
        ],
        situation: "Use when 1+1=3; working together creates better results."
    },
    {
        word: "Taciturn",
        meaning: "(of a person) reserved or uncommunicative in speech; saying little.",
        sentences: [
            "The taciturn cowboy nodded once.",
            "He is a taciturn man of few words.",
            "Her father was taciturn but kind."
        ],
        situation: "Describe someone who doesn't talk much."
    },
     {
        word: "Umbra",
        meaning: "The fully shaded inner region of a shadow cast by an opaque object.",
        sentences: [
            "The moon passed into the earth's umbra.",
            "He stood in the umbra of the doorway.",
            "The painting depicted the umbra of the eclipse."
        ],
        situation: "Technical term for shadow, often used in astronomy or art."
    }
];
