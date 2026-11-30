/* =========================================================
   Recycling data – 24 items (Glass 3, Metal 6, Paper 9, Plastic 6).
   HOW TO ADD A PHOTO: save it in assets/images/recycling/<folder>/
   using the file name written in the "image" field below
   (jpg, jpeg, png or webp all work). Until then a colored
   placeholder is shown, so nothing looks broken.
   Each item also has 2 or 3 reuse "ideas" (an optional n: keeps an idea's craft id stable, e.g. n:2 = "<item>-2") (adult = needs grown-up help).
   ========================================================= */
const RECYCLING_MATERIALS = [
  {name:"Paper and cardboard", text:"Newspapers, notebooks and boxes. Keep them clean and dry."},
  {name:"Plastic", text:"Bottles and containers. Rinse them and check the recycling symbol."},
  {name:"Glass", text:"Bottles and jars. Glass can be recycled again and again."},
  {name:"Metal", text:"Aluminum and steel cans. Rinse them and flatten if you can."}
];

const RECYCLING_FACTS = [
  {big:"~95%", text:"less energy is needed to make aluminum from recycled cans than from raw ore."},
  {big:"∞", text:"Glass can be recycled many times without losing its quality."},
  {big:"3 R's", text:"Reduce first, then reuse, then recycle. This order helps the planet most."},
  {big:"RA 9003", text:"The Philippine Ecological Solid Waste Management Act of 2000 asks communities to separate waste at the source."},
  {big:"Jan", text:"January is Zero Waste Month in the Philippines, a good time to start new recycling habits."},
  {big:"Magnet", text:"A magnet sticks to steel cans but not to aluminum cans. Try it as a sorting test!"}
];

/* The 7 plastic numbers (resin identification codes) */
const PLASTIC_CODES = [
  {n:1, abbr:"PET", name:"Polyethylene terephthalate", found:"Water, soda and juice bottles", note:"Widely recycled. Becomes new bottles and polyester fibers."},
  {n:2, abbr:"HDPE", name:"High-density polyethylene", found:"Milk jugs, detergent and shampoo bottles", note:"Strong and widely recycled. Becomes pipes and new bottles."},
  {n:3, abbr:"PVC", name:"Polyvinyl chloride", found:"Pipes, some packaging", note:"Hard to recycle. Do not burn it."},
  {n:4, abbr:"LDPE", name:"Low-density polyethylene", found:"Plastic bags, squeeze bottles", note:"Soft and stretchy. Reuse bags or use a drop-off point."},
  {n:5, abbr:"PP", name:"Polypropylene", found:"Bottle caps, yogurt tubs, straws", note:"Often accepted. Becomes bins and containers."},
  {n:6, abbr:"PS", name:"Polystyrene", found:"Foam trays, cups and boxes", note:"Hard to recycle. Choose reusable cups and boxes instead."},
  {n:7, abbr:"OTHER", name:"Other plastics", found:"Mixed plastics and some bottles", note:"Often not recycled. Check your local guide."}
];

/* How recycling works: the journey of a bottle */
const RECYCLING_STEPS = [
  {t:"Collect", d:"You put clean recyclables in the right bin and a collector picks them up."},
  {t:"Sort", d:"At a sorting center, people and machines separate paper, plastic, glass and metal. Magnets pull out steel."},
  {t:"Clean and break down", d:"Materials are washed, then shredded, pulped or melted."},
  {t:"Make something new", d:"The material becomes new products, and the loop starts again."}
];

/* Eco challenge checklist */
const ECO_CHALLENGES = [
  "I brought a reusable bottle or bag today.",
  "I rinsed a bottle, can or jar before recycling it.",
  "I put waste in the correct bin.",
  "I reused something instead of throwing it away.",
  "I used both sides of a sheet of paper.",
  "I turned off a light or tap I was not using.",
  "I told someone at home about recycling."
];

const RECYCLING_CATEGORIES = ['Glass', 'Metal', 'Paper', 'Plastic'];
const RECYCLING_FOLDERS = {Glass:'glass', Metal:'metal', Paper:'paper', Plastic:'plastic'};

const RECYCLING_ITEMS = [
  /* ---------------- GLASS (10) ---------------- */
  {id:"glass-bottles",name:"Glass Bottles",cat:"Glass",image:"glass-bottles.jpg",credit:{source:"https://www.garboglass.com/news/glass-light-weight-bottle-production-and-the-advantages.html"},
   short:"Drink and sauce bottles are made of glass that can be melted and used again.",
   tip:"Rinse the bottle and take off the cap. Caps go with metal or plastic.",
   becomes:"New bottles and jars.",
   fact:"Glass is made from sand, soda ash and limestone, and it can be melted again and again.",
   ideas:[
     {t:"Flower vase", how:"Wash the bottle, peel off the label, fill it with water and add a few flowers or leafy stems.", adult:false},
     {t:"Self-watering plant helper", how:"Fill a bottle with water, then turn it upside down and push the neck into the soil of a potted plant so it waters slowly.", adult:true},
     {t:"Decorated gift bottle", how:"Paint a clean bottle, sprinkle on glitter and press on snowflake stickers. Slip battery fairy lights inside for a glowing gift.", adult:false}]},
  {id:"glass-jars",name:"Glass Jars",cat:"Glass",image:"glass-jars.jpg",credit:{source:"https://www.berlinpackaging.com/6701b03gld-16-oz-clear-glass-mason-jars-gold-screw-top-cap/"},
   short:"Food jars can be washed and recycled many times without losing quality.",
   tip:"Rinse out any food. Remove the lid and recycle it separately.",
   becomes:"New glass jars and bottles.",
   fact:"Reusing a jar takes no extra energy at all, which makes it even better than recycling it.",
   ideas:[
     {t:"Pencil and brush holder", how:"Paint a clean jar in a bright color, add a smiling face with a marker and fill it with pencils and brushes.", adult:false},
     {t:"Firefly night light", how:"Paint green blades of grass around the bottom of a clean jar and coil a battery fairy light inside. Never use a real flame.", adult:false},
     {t:"Sprout jar", how:"Spread mung beans on a thick layer of damp cotton wool in a jar near a window and watch the roots and shoots grow each day.", adult:false}]},
  {id:"cork-bottles",name:"Cork Bottles",cat:"Glass",image:"cork-bottles.jpg",credit:{source:"https://www.waresofknutsford.co.uk/blog/why-glass-bottles-with-cork-stoppers-are-perfect-for-preserving-beverages/"},
   short:"Glass bottles with a cork stopper can be washed, corked again and reused, or put in the glass bin once they are clean.",
   tip:"Rinse the bottle with warm water. Pull out the cork and keep it for crafts, since cork does not go in the glass bin.",
   becomes:"New glass bottles.",
   fact:"Cork comes from the bark of the cork oak tree, and the tree grows its bark back after it is harvested.",
   ideas:[
     {n:2, t:"Rainbow salt bottle", how:"Color salt with chalk, then pour it in layers into a clean bottle using a paper funnel.", adult:false},
     {n:3, t:"Bud vase", how:"Use a narrow bottle for a single flower or a leafy branch on a desk or table.", adult:false}]},
  {id:"tin-cans",name:"Tin Cans",cat:"Metal",image:"tin-cans.jpg",credit:{source:"https://www.hp-can.com/300-400g-3Pcs-Tin-Can-pd552682168.html"},
   short:"Food cans for fish, beans and milk are mostly steel with a thin coat of tin. A magnet sticks to them.",
   tip:"Rinse out the food and keep the label if it comes off easily.",
   becomes:"New steel items like beams and tools.",
   fact:"A magnet sticks to a tin can, which is a handy test for sorting metal.",
   ideas:[
     {t:"Tin can telephone", how:"Join two clean cans with a long string pulled tight. Talk into one while a friend listens to the other. Sound travels as vibrations!", adult:true},
     {t:"Coin bank", how:"Have an adult cut a coin slot in a plastic lid placed on top of a clean can, then decorate the outside and drop in your coins.", adult:true},
     {t:"Hanging lantern", how:"Fill a can with water and freeze it. An adult can tap a pattern of nail holes, then put an LED light inside.", adult:true}]},
  {id:"foil-trays",name:"Foil and Trays",cat:"Metal",image:"foil-trays.jpg",credit:{source:"https://www.blackstone-ney.com/blog/foil-test-foil-variabilities/",photographer:"Trays photo: https://www.ubuy.com.ph/productuk/4CT9UT794-gtwinsone-aluminium-foil-trays-20-pack-tin-foil-containers-with-lids-1000ml-medium-disposable-foil-trays-for-baking-bbq-roasting-takeaway-cooking"},
   short:"Clean aluminum foil and trays can be recycled in many places.",
   tip:"Wipe off food first. Check your local rules, since they can differ.",
   becomes:"New aluminum products.",
   fact:"Foil is just a very thin sheet of aluminum, so clean foil can be recycled like a can.",
   ideas:[
     {t:"Foil Christmas ornaments", how:"Cut an acorn or leaf shape from a clean tray, press lines into it with a pencil, punch a hole at the top and hang it up.", adult:true},
     {t:"Paint palette", how:"Flatten a clean tray and use it as a shiny surface to dab, mix and paint with your fingers and brushes.", adult:false}]},
  {id:"biscuit-tins",name:"Biscuit Tins",cat:"Metal",image:"biscuit-tins.jpg",credit:{source:""},
   short:"Metal tins that held biscuits or cookies are strong and can be recycled when they are empty.",
   tip:"Empty and wipe the tin. Take off any plastic lining or wrapper.",
   becomes:"New steel products.",
   fact:"Steel cans were first called tin cans because steel was coated with a thin layer of tin to stop rust.",
   ideas:[
     {t:"Sewing kit", how:"Store needles, thread and buttons in a tin so everything is in one place.", adult:false},
     {t:"Mini garden planter", how:"Have an adult make drainage holes in the bottom, then plant a small succulent in the tin.", adult:true}]},
  {id:"metal-bottle-caps",name:"Metal Bottle Caps",cat:"Metal",image:"metal-bottle-caps.jpg",credit:{source:"https://www.etsy.com/listing/680190253/200-used-bottle-caps-for-craft-projects"},
   short:"Steel bottle caps are metal, but they are small and can fall through sorting machines.",
   tip:"Drop caps inside a steel can and pinch the top closed, or ask your center how to bring them.",
   becomes:"New steel items.",
   fact:"Small items slip through sorting machines, so collecting caps in one can helps them get recycled.",
   ideas:[
     {t:"Tambourine", how:"An adult flattens a few caps and pokes a hole in the middle of each. Thread them in pairs onto wire or pipe cleaners fixed around a paper plate, then shake and tap it to make music.", adult:true},
     {t:"Checkers set", how:"Paint bottle caps as red and yellow ladybugs and draw a black-and-white board on cardboard to play checkers.", adult:false},
     {t:"Fridge magnets", how:"Glue a small magnet inside a colorful cap and stick it on the fridge. Ask an adult to help with the strong glue.", adult:true}]},
  {id:"milk-tins",name:"Powdered Milk Tins",cat:"Metal",image:"milk-tins.jpg",credit:{source:"https://www.flickr.com/photos/davidden/4390965639"},
   short:"Large metal tins with a lid are strong and can be reused many times.",
   tip:"Wipe the tin out, remove the plastic lid and scoop, and recycle the steel body. Check that it is metal, not plastic.",
   becomes:"New steel products.",
   fact:"Tight lids keep food dry and fresh, which is why powders like milk are stored in tins.",
   ideas:[
     {t:"Tin drum", how:"An adult checks the rim. Stretch a balloon or pretty paper across the open end, hold it tight and tap it with pencil drumsticks. Feel the drum skin vibrate!", adult:true},
     {n:3, t:"Kitchen tool holder", how:"Paint a clean tin white, add a pretty ribbon band around the top and bottom and use it to hold wooden spoons and whisks.", adult:true}]},
  {id:"old-spoons",name:"Old Spoons",cat:"Metal",image:"old-spoons.jpg",credit:{source:"https://www.shutterstock.com/search/spoon-sizes"},
   short:"Bent or broken metal spoons are scrap metal that can be reused or sold.",
   tip:"Do not put them in the recycling bin. Reuse them in a craft or take them to a scrap metal buyer.",
   becomes:"New steel items.",
   fact:"Most spoons are made of stainless steel, which does not rust easily.",
   ideas:[
     {t:"Plant markers", how:"Write the name of each plant on a spoon with a permanent marker and push the handle into the soil.", adult:false},
     {t:"Butterfly decor", how:"Bend and arrange old spoons and forks into a butterfly with a body and wings, then glue them onto a board or hang it on the wall.", adult:true}]},

  /* ---------------- PAPER (10) ---------------- */
  {id:"newspaper-magazines",name:"Newspaper and Magazines",cat:"Paper",image:"newspaper-magazines.jpg",credit:{source:"https://affairscloud.com/important-newspapers-magazines-of-different-countries-2/"},
   short:"Old newspapers and magazines can be turned into new paper.",
   tip:"Keep paper clean and dry. Wet or greasy paper is hard to recycle.",
   becomes:"New newspaper and paper products.",
   fact:"Paper is made from wood fibers, and the fibers get a little shorter every time paper is recycled.",
   ideas:[
     {t:"Gift wrap", how:"Wrap a present in newspaper or a colorful magazine page, tie it with red and white twine and add a tag.", adult:false},
     {t:"Paper mache bowl", how:"Mix flour and water into a paste, layer newspaper strips over a bowl and let it dry for a day or two.", adult:false},
     {t:"Newspaper seedling pots", how:"Fold newspaper around a small jar to form a pot. Plant seeds in it and later plant the whole pot in the soil.", adult:false}]},
  {id:"cardboard-boxes",name:"Cardboard Boxes",cat:"Paper",image:"cardboard-boxes.jpg",credit:{source:"https://www.boxfactory.com.au/packing-boxes-brisbane/individual-boxes/"},
   short:"Delivery boxes and cartons are made of paper fibers that can be used again.",
   tip:"Flatten boxes to save space and remove plastic or tape if you can.",
   becomes:"New cardboard and boxes.",
   fact:"Corrugated cardboard has a wavy layer inside that makes it light but strong.",
   ideas:[
     {t:"Desk organizer", how:"Cut a box into sections for pens, paper and rulers and cover it with colored paper.", adult:true},
     {t:"Marble run", how:"Tape cardboard tubes and strips to a flat box at a slope and let a marble roll down. Gravity does the work!", adult:false},
     {t:"Toy storage box", how:"Cover a strong box with rows of cardboard strips to make a lidded crate for toys and books.", adult:true}]},
  {id:"notebook-paper",name:"Notebook and Office Paper",cat:"Paper",image:"notebook-paper.jpg",credit:{source:"http://dreamstime.com/photos-images/pile-papers-desk.html"},
   short:"Used notebook pages and printer paper can be recycled after you use both sides.",
   tip:"Use both sides first, then recycle it clean and dry.",
   becomes:"New paper and paper towels.",
   fact:"Using both sides of a sheet doubles how long it stays useful.",
   ideas:[
     {t:"Scrap notepad", how:"Cut paper with one blank side into small squares, stack them and clip or staple them into a notepad.", adult:false},
     {t:"Paper airplane", how:"Fold different designs and test which one flies farthest. Wings and weight change how it flies!", adult:false},
     {t:"Handmade recycled paper", how:"Soak torn paper in water, blend it into pulp with an adult, spread it on a screen and let it dry flat.", adult:true}]},
  {id:"egg-cartons",name:"Egg Cartons",cat:"Paper",image:"egg-cartons.jpg",credit:{source:"https://www.yahoo.com/lifestyle/always-add-empty-egg-cartons-100000720.html"},
   short:"Paper egg cartons are made from pressed paper pulp and can be recycled or reused.",
   tip:"Keep them dry. Foam cartons are not paper and need a different bin.",
   becomes:"New paper pulp products.",
   fact:"Many egg cartons are made from recycled paper pulp, so they can be recycled again.",
   ideas:[
     {t:"Seed starter", how:"Fill each cup with soil, plant one seed in each and water gently. Plant the whole cup in the garden later.", adult:false},
     {t:"Paint palette", how:"Squeeze a different color into each cup and mix new colors in the empty ones.", adult:false},
     {t:"Egg carton flowers", how:"Cut the cups apart, paint them and glue them to green paper stems for a colorful bouquet.", adult:true}]},
  {id:"paper-bags",name:"Brown Paper Bags",cat:"Paper",image:"paper-bags.jpg",credit:{source:"https://www.goodhousekeeping.com/home/craft-ideas/a74182141/ways-to-use-paper-bags/"},
   short:"Clean brown paper bags can be recycled, and they are easy to reuse first.",
   tip:"Remove plastic handles and tape. Do not recycle greasy bags.",
   becomes:"New paper and cardboard.",
   fact:"Paper bags break down much faster in nature than plastic bags, but reusing them is even better.",
   ideas:[
     {t:"Book cover", how:"Cut a bag open and fold it around a school book to make a plain brown cover.", adult:false},
     {t:"Paper bag puppet", how:"Draw a face on the bottom flap of a bag, add ears, hair and a body from colored paper, and use your hand inside to make it talk.", adult:false},
     {t:"Gift bag", how:"Cut the top of a small bag into scallops, write a thank-you message and tie the top with a ribbon bow.", adult:false}]},
  {id:"cardboard-tubes",name:"Cardboard Tubes",cat:"Paper",image:"cardboard-tubes.jpg",credit:{source:"https://essextubes.com/what-to-do-with-large-cardboard-tubes/"},
   short:"Tubes from tissue and kitchen paper are strong and easy to recycle.",
   tip:"Flatten them and put them in the paper bin. Remove any plastic wrap first.",
   becomes:"New cardboard and paper products.",
   fact:"A tube is strong for its weight because its round shape spreads out the pressure.",
   ideas:[
     {t:"Binoculars", how:"Paint two tubes, glue a short tube between them and tie on a yarn cord to hang around your neck for bird watching.", adult:false},
     {t:"Seed bird feeder", how:"Spread a thin layer of vegetable shortening on a tube, roll it in birdseed and hang it from a branch with string.", adult:false},
     {t:"Pencil organizer", how:"Glue several tubes onto a cardboard base to make tidy slots for pens and pencils.", adult:false}]},
  {id:"cereal-boxes",name:"Cereal Boxes",cat:"Paper",image:"cereal-boxes.jpg",credit:{source:"https://vocal.media/journal/how-to-override-the-bad-packaging-of-cereal-boxes"},
   short:"Thin cardboard boxes are made of paperboard and can be recycled when flat and dry.",
   tip:"Take out the plastic bag inside, flatten the box and keep it dry.",
   becomes:"New paperboard and boxes.",
   fact:"Paperboard is thinner than the cardboard in delivery boxes, but it is made from the same wood fibers.",
   ideas:[
     {t:"Magazine holder", how:"An adult cuts the box at a slant and you cover it with colored paper to hold magazines or notebooks.", adult:true},
     {t:"Homemade puzzle", how:"Cut the front off a cereal box and let an adult cut it into 16 square pieces. Try to put the picture back together.", adult:true},
     {t:"Paper doll theater", how:"Draw characters on the box fronts, cut them out and stand them up with a folded flap to act out a story.", adult:true}]},
  {id:"juice-cartons",name:"Juice and Milk Cartons",cat:"Paper",image:"juice-cartons.jpg",credit:{source:"https://www.recyclecoach.com/recyclepedia/milk-and-juice-cartons"},
   short:"These cartons are mostly paper with thin layers of plastic and sometimes foil inside.",
   tip:"Rinse, flatten and check your local guide. Not every recycling center accepts them.",
   becomes:"Paper products and building boards.",
   fact:"The layers of paper, plastic and foil keep drinks fresh for a long time, but they make cartons harder to recycle.",
   ideas:[
     {t:"Carton boat", how:"An adult cuts a clean carton into an open boat shape. Paint it, add a paper sail on a stick and test it in a tub of water.", adult:true},
     {t:"Bird feeder", how:"An adult cuts a window in the side of a clean carton and pokes a hole for string. Fill the bottom with seeds and hang it up.", adult:true},
     {t:"Seedling tray", how:"An adult cuts the top side off a carton, pokes holes in the bottom and fills it with soil to sprout seeds.", adult:true}]},
  {id:"pizza-boxes",name:"Pizza Boxes",cat:"Paper",image:"pizza-boxes.jpg",credit:{source:"https://www.cardboardboxes.co.uk/product/pizza-style-packaging-boxes/"},
   short:"The clean parts of a pizza box can be recycled, but the greasy parts cannot.",
   tip:"Tear off the clean top and recycle it. Put the greasy bottom in the compost or residual bin.",
   becomes:"New paper and cardboard (clean parts only).",
   fact:"Grease soaks into paper fibers and makes them hard to turn into new paper.",
   ideas:[
     {t:"Solar oven", how:"An adult helps cut a flap in the lid, cover it with foil and seal plastic wrap behind it. Set it in the sun to warm a snack. Heat from sunlight does the cooking!", adult:true},
     {t:"Art canvas", how:"Tape paper to a clean pizza box lid and stand the box up like an easel for painting.", adult:false},
     {t:"Board game", how:"Turn a clean pizza box into a tic-tac-toe game with a felt grid and red and yellow pieces.", adult:false}]},

  /* ---------------- PLASTIC (10) ---------------- */
  {id:"plastic-bottles",name:"Plastic Bottles",cat:"Plastic",image:"plastic-bottles.jpg",credit:{source:"https://www.tricorbraun.com/blog/benefits-of-pet-plastic-bottle-packaging.html"},
   short:"Water and soda bottles are some of the most recycled plastic items.",
   tip:"Rinse the bottle, empty it and check the recycling symbol on the bottom.",
   becomes:"New bottles and fibers used in clothes.",
   fact:"Most water and soda bottles have a number 1 (PET) on the bottom.",
   ideas:[
     {t:"Plant pot", how:"An adult cuts a clean bottle in half and leaves ears on the top edge. Paint a pig, bunny or frog face, add soil and plant a succulent.", adult:true},
     {t:"Christmas star decoration", how:"An adult cuts the bottom ring off a clean bottle. Decorate it with glitter glue or foil and add a ribbon loop to hang it.", adult:true},
     {t:"Pencil holder", how:"An adult cuts the top off a bottle and smooths the edge. Cover the outside with paper, paint or stickers.", adult:true}]},
  {id:"plastic-jugs",name:"Milk and Detergent Jugs",cat:"Plastic",image:"plastic-jugs.jpg",credit:{source:"https://somedayilllearn.com/milk-jug-watering-can/"},
   short:"Strong plastic jugs can be recycled into many everyday things.",
   tip:"Rinse them out and put the cap back on if your local rules say so.",
   becomes:"New jugs, pipes and plastic items.",
   fact:"Milk and detergent jugs are usually number 2 plastic (HDPE), which is strong and easy to recycle.",
   ideas:[
     {t:"Watering can", how:"Wash a jug well. An adult pokes small holes in the cap. Fill the jug with water and tip it to water plants.", adult:true},
     {t:"Garden scoop", how:"An adult cuts the bottom of a jug at a slant, leaving the handle on, to make a scoop for soil.", adult:true}]},
  {id:"plastic-caps",name:"Plastic Bottle Caps",cat:"Plastic",image:"plastic-caps.jpg",credit:{source:"https://medium.com/@eva.gaspericc/the-ugly-journey-of-a-plastic-bottle-cap-c17ad1f7362e"},
   short:"Plastic caps are often made of a different plastic from the bottle, and they are small.",
   tip:"Follow your local guide. Some centers want caps on the bottle, others want them kept separate.",
   becomes:"New bins, containers and crates.",
   fact:"Caps are often number 5 plastic (polypropylene), a different type from the bottle itself.",
   ideas:[
     {t:"Cap mosaic", how:"Glue red caps onto cardboard to build a crab, then add eyes and a smile from different colored caps.", adult:false},
     {t:"Cap stamps", how:"Glue foam shapes onto the top of caps, dip them in paint and press them on paper to print pictures.", adult:false},
     {t:"Counting game", how:"Stack caps on sticks to match the numbers 1 to 9 and use them for counting, adding and subtracting. An adult pokes the holes.", adult:true}]},
  {id:"plastic-cups",name:"Plastic Cups and Takeaway Containers",cat:"Plastic",image:"plastic-cups.jpg",credit:{source:"https://pixabay.com/photos/recycle-cups-plastic-container-3540561/"},
   short:"Clear plastic cups and boxes can be recycled where they are accepted, but reusing them is better.",
   tip:"Rinse them, stack them and check the number on the bottom before recycling.",
   becomes:"New plastic items.",
   fact:"Clear cups are often number 1 (PET) or number 5 (PP) plastic. Look at the number under the cup.",
   ideas:[
     {t:"Seedling cups", how:"An adult pokes holes in the bottom of a cup. Fill it with soil, plant a seed and water it a little each day.", adult:true},
     {t:"Cup tower challenge", how:"See how high you can stack cups into a pyramid without it falling. Try different shapes and count your levels.", adult:false},
     {t:"Cup phone", how:"An adult pokes a hole in the bottom of two cups. Thread a long string through both, knot the ends and talk while the string is tight.", adult:true}]},
  {id:"plastic-buckets",name:"Buckets and Basins",cat:"Plastic",image:"plastic-buckets.jpg",credit:{source:"https://www.alibaba.com/product-detail/Hot-Sale-Round-Shape-PP-Plastic_1600526097682.html"},
   short:"Hard plastic buckets and basins last for years and can be recycled when they are finally worn out.",
   tip:"Reuse them as long as you can. When they crack, bring them to a junk shop or recycling center.",
   becomes:"New plastic items.",
   fact:"Strong buckets and basins are often number 2 (HDPE) plastic, which lasts a long time and can be recycled.",
   ideas:[
     {t:"Rainwater catcher", how:"Set a clean bucket under a downspout or in an open spot on a rainy day and use the water for plants. Do not drink it.", adult:false},
     {n:3, t:"Toy bin", how:"Decorate a bucket with drawings and use it to store blocks, balls and stuffed toys.", adult:false}]},
  {id:"plastic-straws",name:"Plastic Straws",cat:"Plastic",image:"plastic-straws.jpg",credit:{source:"https://www.dreamstime.com/photos-images/plastic-straws.html"},
   short:"Plastic straws are usually too small to recycle, so the best choice is to say no.",
   tip:"Say no to a straw you do not need and use a reusable one. Reuse the ones you already have for crafts.",
   becomes:"They are usually not recycled, so reuse them first.",
   fact:"Many are made of polypropylene (number 5), but they are too small and light for sorting machines to catch.",
   ideas:[
     {t:"Christmas star parol", how:"Cut straws to length, tie them into a star shape with string and decorate it for a bright Christmas lantern.", adult:false},
     {t:"Bead necklace", how:"Thread colorful beads and flattened straw pieces onto string so the straws fan out like a rainbow collar.", adult:false},
     {t:"Bridge challenge", how:"Build a bridge from straws and tape with triangle frames on both sides, then see how many coins it can hold.", adult:false}]}
];

/* ---------- Craft Corner: 6 step-by-step projects ---------- */
/* Photos go in assets/images/recycling/crafts/<id>.jpg */
const RECYCLING_CRAFTS = [
  {id:"bottle-plant-pot", title:"Plastic Bottle Plant Pot", cat:"Plastic", time:"20 min", level:"Easy", adult:true,
   materials:["1 clean plastic bottle with a bumpy base (1 or 2 liters)", "Scissors (adult)", "A nail (adult)", "Acrylic paint in pink, white or green", "Black marker", "Pink paper or paint for the inside of the ears", "Soil and a small succulent plant", "Paintbrush"],
   steps:["Wash the bottle and peel off the label.", "An adult cuts the bottle in half. Keep the bottom half, and when cutting, leave two upright tabs on the top edge for the animal's ears. Make them pointed for a pig, or long and tall for a bunny.", "An adult pokes 4 or 5 small holes in the bottom for drainage.", "Paint the whole pot in one color, pink for a pig, white for a bunny or green for a frog. Add a second coat when the first is dry.", "Draw the face with a black marker: eyes, a snout and a tongue for the pig, whiskers for the bunny, or big eyes and a wide smile for the frog. Paint the inside of the ears pink.", "Let it dry, then add soil, plant the succulent in the top and water it a little."],
   science:"Drainage holes let extra water out so the roots do not rot. Roots need both water and air."},
  {id:"bottle-star", title:"Bottle Christmas Star", cat:"Plastic", time:"25 min", level:"Medium", adult:true,
   materials:["1 clean plastic bottle","Scissors (adult)","Glitter glue, foil or paint","Ribbon or string","Glue"],
   steps:["Wash and dry the bottle.","An adult cuts a ring about 3 cm tall from the bottom of the bottle.","Paint the ring or cover it with foil, then add glitter glue.","Cut a small star from foil or paper and glue it in the middle.","Tie a ribbon through a small hole at the top and hang it on your tree."],
   science:"Smooth, shiny foil reflects light, so your star sparkles when light hits it."},
  {id:"jar-terrarium", title:"Jar Terrarium", cat:"Glass", time:"30 min", level:"Medium", adult:false,
   materials:["1 large clear glass jar with a cork or lid", "Small pebbles or gravel", "A little charcoal (optional)", "Potting soil", "Moss in small clumps", "A few big smooth stones", "A tiny toy animal or two", "A spoon", "A spray bottle of water"],
   steps:["Wash the jar well and dry it completely.", "Spread a layer of small pebbles about 2 cm deep at the bottom. Sprinkle a little charcoal on top if you have some.", "Add a layer of soil on top and shape it into small hills, higher at the back and lower at the front.", "Set 2 or 3 big smooth stones on the soil.", "Press clumps of moss onto the soil between the stones so they look like little green hills.", "Place the tiny toy animals among the moss and stones.", "Spray with a little water until the moss is damp but not soaked. Close the lid and put the jar in bright light, not in direct hot sun."],
   science:"Pebbles collect extra water so the roots stay healthy. Plants release water vapor that can drip back down in a closed jar, so the water goes round and round."},
  {id:"box-organizer", title:"Cardboard Desk Organizer", cat:"Paper", time:"30 min", level:"Medium", adult:true,
   materials:["1 sturdy cardboard box","Cardboard tubes or small boxes","Glue or tape","Colored paper","Scissors (adult)"],
   steps:["Choose a box about the size of a shoebox and flatten the flaps.","An adult cuts the box down to about 12 cm tall.","Glue cardboard tubes and small boxes inside to make sections.","Cover the outside with colored paper.","Label each section for pens, erasers and notes."],
   science:"The wavy layer inside cardboard makes it strong for its weight. Stacking shapes spreads out the load."},
  {id:"egg-seed-starter", title:"Egg Carton Seed Starter", cat:"Paper", time:"15 min", level:"Easy", adult:false,
   materials:["2 paper egg cartons (the gray or brown pulp kind)", "Potting soil", "Seeds such as lettuce, bean or tomato", "A tray to sit them on and catch water", "A small cup of water or a spray bottle"],
   steps:["Cut off the lids and set the two cartons side by side on the tray. The cone-shaped peaks between the cups stay as they are.", "Fill each cup with potting soil, packing it down lightly.", "Poke a small hole in the soil in each cup and drop in one or two seeds, then cover them lightly with soil.", "Water gently, using a spray bottle or a spoon of water, so the soil is damp but not soaked.", "Keep the tray in a bright, warm spot and water a little each day.", "When the seedlings have a few leaves, cut the cups apart and plant each one in the garden, paper and all."],
   science:"Seeds sprout when they get water, warmth and air. The paper cup is soft and breaks down in the soil, so the roots can grow right through it."}
];
