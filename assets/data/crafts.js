/* crafts.js – Fun Zone > Craft Corner
   One step-by-step craft for every "Give It a Second Life" idea on the recycling item pages.
   Needs recycling.js to be loaded first. Photos go in assets/images/crafts/<id>.jpg */

/* Ideas that already have a full craft in RECYCLING_CRAFTS (recycling.js) */
const IDEA_CRAFT_MAP = {
  "plastic-bottles-1": "bottle-plant-pot",
  "plastic-bottles-2": "bottle-star",
  "cardboard-boxes-1": "box-organizer",
  "egg-cartons-1": "egg-seed-starter"
};
function craftIdFor(itemId, n) { return IDEA_CRAFT_MAP[itemId + "-" + n] || (itemId + "-" + n); }

const IDEA_CRAFTS = (function () {
  const out = [];
  function c(item, n, time, level, materials, steps, science) {
    const it = RECYCLING_ITEMS.find(function (x) { return x.id === item; });
    const idea = it.ideas.find(function (x, i) { return (x.n || i + 1) === n; });
    out.push({ id: item + "-" + n, title: idea.t, cat: it.cat, from: it.name, fromId: it.id, time: time, level: level,
      adult: !!idea.adult, materials: materials, steps: steps, science: science });
  }

  /* ---------- GLASS ---------- */
  c("glass-bottles",1,"10 min","Easy",
    ["1 clean glass bottle with a narrow neck", "Sunflower stickers or sunflower pictures cut from paper", "Clear glue", "A small card or paper tag and a pen", "Twine or thin string", "Water", "A few white flowers, such as daisies or chrysanthemums, with a leaf or two", "Blunt scissors"],
    ["Soak the bottle in warm soapy water, peel off the label, then rinse and dry it.", "Stick sunflower stickers on the bottom half of the bottle, or glue sunflower pictures on and cover them with a thin layer of clear glue.", "Write a short message on the paper tag, punch a hole in it, and tie it around the neck with twine.", "Fill the bottle about halfway with fresh water.", "Snip the ends of the flower stems at a slant and put 3 stems and a leaf or two into the bottle so the flowers lean out at the top.", "Set the bottle on a table and lay a couple of spare blossoms beside it. Change the water every two days."],
    "Stems have tiny tubes inside that pull water up, a bit like a straw, so the flowers stay fresh.");
  c("glass-bottles",2,"10 min","Easy",
    ["1 clean glass bottle with a narrow neck", "Water", "A potted plant with dry-ish soil", "A stick to make a hole", "A tray or plate"],
    ["Place the potted plant on a tray so any drips are caught.", "An adult uses the stick to make a hole in the soil at the edge of the pot, near the stem, about as deep as the bottle neck.", "Fill the bottle with water. An adult holds a finger over the opening, flips it upside down and quickly pushes the neck into the hole, so the bottle stands upright, upside down, in the soil.", "Check the bottle every day and refill it when it is empty."],
    "Water only leaves the bottle when the soil dries out and lets a little air in, so the plant gets just what it needs.");
  c("glass-bottles",3,"25 min","Easy",
    ["1 to 3 clean, dry glass bottles (green, blue or clear wine bottles look great)", "Glitter or glitter glue", "Washable paint in red, green or blue", "White snowflake stickers", "A paintbrush", "Battery-powered LED fairy lights (one string per bottle)", "Paper towels"],
    ["Wash the bottles, remove the labels and dry them completely, inside and out.", "Paint the outside of each bottle in a single color, such as green, blue or red. Let the first coat dry, then sprinkle glitter on the second coat while it is still wet.", "Let the bottles dry for at least an hour.", "Press white snowflake stickers all over the bottles.", "Carefully feed the battery fairy lights through the neck so that they curl around inside the bottle, keeping the battery pack outside at the neck.", "Switch the lights on, put the bottles together in a group, and watch them glow. Never use a real flame in a bottle."],
    "Glass lets light pass through, and glitter bounces it in all directions, so the bottle sparkles.");

  c("glass-jars",1,"15 min","Easy",
    ["Clean glass jars (mason jars with lid rings work well)", "Acrylic paint in pastel or bright colors", "A paintbrush", "A black marker or paint pen", "Pink paint and cotton swabs for the cheeks", "Colored paper for ears or a bow (optional)", "Pencils, markers and brushes"],
    ["Wash the jars well, remove the labels and dry them completely.", "Paint the outside of each jar in one color, such as pink, orange, yellow, green, blue or purple. Let it dry, then add a second coat.", "Draw a happy face with the black marker: eyes, a small smile and, for fun, a mustache.", "Dip a cotton swab in pink paint and dab two round cheeks on each face. Let everything dry.", "Glue small paper cat ears or a bow on top if you like. Screw on the lid ring.", "Fill each jar with pencils, markers or brushes and line them up on your desk."],
    "A jar has a flat bottom and straight sides, so it stands steady and does not tip over easily. Acrylic paint dries to a hard, smooth coat.");
  c("glass-jars",2,"15 min","Easy",
    ["1 clean glass jar with a lid (a mason jar is perfect)", "Green glass paint or acrylic paint in 2 shades", "A small brush", "Battery-powered copper-wire fairy lights in warm white", "Paper towels"],
    ["Wash the jar and dry it completely, inside and out.", "With a small brush, paint short upward strokes of green all around the bottom of the outside of the jar so it looks like blades of grass. Use two shades of green and make some blades taller than others.", "Let the paint dry completely.", "Switch on the fairy lights and gently coil the wire inside the jar so the little lights sparkle like fireflies. Keep the battery pack at the top.", "Close the lid and put the jar in a dark corner or on a table in the evening. Never use a real flame inside a jar."],
    "LED lights make light without much heat, so they are safe inside a jar. The glass lets the glow shine out, and the green paint blocks some of it so the grass looks dark at the bottom.");
  c("glass-jars",3,"10 min","Easy",
    ["1 or 2 small clean glass jars", "Cotton wool", "Water", "About 10 mung beans", "A sunny windowsill", "Paper and a pencil for drawing"],
    ["Wash the jar. Pull the cotton wool into a thick layer and press it flat into the bottom of the jar.", "Sprinkle water on the cotton until it is damp but not dripping.", "Spread the mung beans on top of the cotton, a little apart from each other.", "Put the jar near a bright window.", "Add a few drops of water each day to keep the cotton damp, and draw what you see.", "After a few days the beans grow roots and tall green shoots, like the second jar in the picture."],
    "Water wakes up the seed. The root grows down toward water, and the shoot grows up toward the light.");

  c("cork-bottles",2,"25 min","Easy",
    ["1 or 2 clean, dry bottles with a cork or cap", "Table salt", "Chalk in pink, orange, purple and green", "A paper funnel", "Small bowls and a spoon"],
    ["Roll a sheet of paper into a cone and tape it to make a funnel.", "Put two spoons of salt in each of 4 bowls. Rub a piece of chalk over the salt in each bowl until it is colored pink, orange, purple or green.", "Put the funnel in the bottle neck and pour in a layer of pink.", "Tilt the bottle to one side and pour the next color, so the layer lies on a slant. Tilt it the other way for the next one to make waves.", "Keep layering the colors until the bottle is full, then press in the cork and set it on a shelf."],
    "Dry salt grains do not dissolve, so they stack up in layers. The chalk dust sticks to each tiny grain.");
  c("cork-bottles",3,"10 min","Easy",
    ["1 or 2 small, clean glass bottles (textured or colored ones look great)", "Water", "A few flower stems, such as purple statice or any small flowers", "Blunt scissors", "The cork, kept to set beside the bottle"],
    ["Wash the bottle and peel off the label. Rinse and dry the outside so the glass shines.", "Fill it about one third full of water.", "Gather a small bunch of flower stems and snip them at a slant so they stand about one and a half times as tall as the bottle.", "Put the whole bunch in the neck so the flowers fan out at the top like a bouquet.", "Set the bottle on a table in bright light. Put a second bottle and the cork beside it, and change the water every few days."],
    "A narrow neck holds the stems upright and close together. Water travels up through tiny tubes in each stem to feed the flowers.");


  /* ---------- METAL ---------- */

  c("tin-cans",1,"15 min","Easy",
    ["2 clean steel cans of the same size", "3 to 4 meters of string", "A nail and hammer (adult)", "2 large buttons or paper clips", "Tape for the rims"],
    ["Wash and dry both cans. An adult covers the rims with tape.", "An adult pokes a small hole in the center of the bottom of each can.", "Thread one end of the string through each hole and tie a big knot, or tie it to a paper clip, inside the can so it cannot pull out.", "Hold a can each, with the open end facing you, and walk apart until the string is straight and tight.", "One person talks into a can while the other holds theirs to an ear. Then swap."],
    "Your voice makes the bottom of the can vibrate. The vibrations travel along the tight string to the other can.");
  c("tin-cans",2,"30 min","Medium",
    ["1 clean tin can","A plastic lid that fits over the open end","Strong tape","Colored paper and glue","Scissors (adult)"],
    ["Wash and dry the can. An adult covers the sharp rim with tape.","An adult cuts a coin slot in the plastic lid.","Place the lid over the open end and tape it down firmly all the way around.","Cover the can with paper and decorate it.","Drop in your coins. An adult removes the tape when it is time to count."],
    "Gravity pulls coins down through the slot, and the closed can keeps them safe.");
  c("tin-cans",3,"1 day (freezing time)","Medium",
    ["1 clean steel can","Water and a freezer","A pattern of dots drawn on paper","A nail and hammer (adult)","A towel","An LED tea light","Wire or string for a handle"],
    ["Fill the can with water and freeze it overnight.","Tape the dot pattern around the can.","An adult taps the nail through the dots with the hammer. The ice stops the can from squashing.","Run warm water over the can until the ice slides out, and dry it.","An adult makes two holes near the rim and adds a wire handle.","Switch on an LED tea light inside. Never use a real flame."],
    "The ice holds up the metal walls so the can does not dent. Light shines out of the holes in a pattern of dots.");

  c("foil-trays",1,"25 min","Easy",
    ["1 clean foil tray", "Thick paper for a template", "A pencil", "Scissors (adult)", "A magazine or a folded towel to press on", "A blunt pencil or a ballpoint pen with no ink to draw lines", "A hole punch", "Thin twine or string"],
    ["Wash and dry the tray and cut it open, then flatten it with your hands so you have a smooth foil sheet.", "On paper, draw a simple acorn shape and a leaf shape with pointed edges, like a holly leaf. Cut them out as templates.", "Trace each template onto the foil with a pencil.", "An adult cuts out the shapes and folds the sharp edges slightly over, or covers them with tape.", "Put the shapes on a magazine and press lines into the foil with a blunt pencil: veins on the leaf and a criss-cross pattern on the acorn cap.", "Punch a hole near the top, thread a loop of twine through it and hang the ornaments on a Christmas tree."],
    "Shiny foil bounces light back, like a mirror, so your ornament sparkles. Pressing lines in the foil makes it bend, and the bent lines catch the light in different directions.");
  c("foil-trays",2,"5 min","Easy",
    ["1 or 2 clean foil trays, flattened", "A large tray or box lid to put the foil on", "Washable paint in several colors", "Brushes and a sponge brush", "A cup of water", "Paper towels"],
    ["Flatten the foil on the table and press it into a big tray or box lid so it is smooth.", "Squeeze blobs of different colors onto the foil and keep them around the edges like a palette.", "Paint with fingers, brushes and a sponge brush. Try stripes, dots, a sun and a person like in the picture.", "Mix two colors together right on the foil to make a new color.", "Wipe the foil clean with a paper towel and paint again. Throw away only the foil that is covered in paint."],
    "Mixing paint colors makes new ones. Red and blue make purple, and blue and yellow make green. Foil is smooth and shiny, so the paint slides and you can see your colors mix.");

  c("biscuit-tins",1,"20 min","Easy",
    ["1 round biscuit tin with its lid", "Spools of thread in different colors", "A small box of needles and pins", "A measuring tape", "Buttons", "Small scissors", "A piece of felt (optional)"],
    ["Wash and dry the tin and the lid.", "Line the bottom with a piece of felt if you like.", "Put the spools of thread in the tin, sorted by color, so you can see each one.", "Add a small box of needles and pins, a roll of tape, and the small scissors.", "Coil the measuring tape and tuck it in along the edge.", "Put the buttons in a small corner. Close the lid and ask a grown-up to show you how to sew a button safely."],
    "Sorting things into groups by color or size is a math skill called classifying.");
  c("biscuit-tins",2,"30 min","Medium",
    ["1 clean tin","A nail and hammer (adult)","Small pebbles","Soil","A small succulent","A spoon"],
    ["An adult makes 3 or 4 drainage holes in the bottom of the tin and checks the edges.","Add a layer of pebbles to the bottom.","Spoon soil on top of the pebbles.","Dig a small hole and plant the succulent.","Water it with just a few spoonfuls and put it in bright light."],
    "Succulents store water in their thick leaves, so they only need a little water.");

  c("metal-bottle-caps",1,"30 min","Medium",
    ["6 to 8 clean metal bottle caps","A sturdy paper plate","Pipe cleaners or thin craft wire","A hammer and a nail (adult)","Markers, stickers or paint"],
    ["An adult flattens each cap with a hammer and pokes a hole in the middle with a nail.","Decorate the paper plate with markers, stickers or paint and let it dry.","Thread two caps onto each pipe cleaner, with their shiny sides facing out.","Poke pipe cleaners through holes around the edge of the plate and twist the ends tight.","Shake it, tap it and dance to your own rhythm!"],
    "Shaking makes the metal caps knock together and vibrate. Vibrations in the air are the sounds you hear.");
  c("metal-bottle-caps",2,"40 min","Easy",
    ["24 clean metal bottle caps", "Black, red and yellow paint (or paint pens)", "A brush", "A square of cardboard", "A ruler", "White paper or white paint", "Black paper or black marker"],
    ["Make the board. Draw 8 rows of 8 squares, each about 4 cm wide, on the cardboard. Color every other square black and leave the rest white, so you get a checkerboard.", "Paint the top of every bottle cap black and let it dry.", "Make the ladybugs. On 12 caps, paint the top half red on each side of a thin black center line. On the other 12, do the same with yellow.", "Add black dots to each red or yellow wing and a small black head at the top. Let the paint dry.", "Set the ladybug caps on the dark squares: the red team on one side and the yellow team on the other. Take turns and play checkers."],
    "Checkers is a game of planning ahead. You think about what the other player will do next and plan your moves.");
  c("metal-bottle-caps",3,"20 min","Easy",
    ["Colorful metal bottle caps", "Small flat round magnets", "Strong glue", "Paper towels", "A pair of pliers (adult)"],
    ["Wash and dry the caps. Choose caps with bright colors and pictures on top, like the ones in the photo.", "An adult uses pliers to gently flatten any bent edges.", "Put a drop of strong glue in the center of the inside of each cap.", "Press a flat magnet into the glue and hold it for a minute.", "Let the glue dry completely.", "Stick your magnets in a row on the fridge or a magnet board."],
    "A magnet pulls on steel and iron. That pull is called a magnetic force, and it is strong enough to hold your cap on the fridge.");

  c("milk-tins",1,"15 min","Easy",
    ["1 clean tin with the lid removed", "Dotted paper or fabric, cut into a circle bigger than the tin top (or a balloon)", "Scissors (adult)", "A thick rubber band", "Pink ribbon or tape to cover the band", "2 pencils with a pom-pom or cotton ball taped on the end", "A few grains of rice"],
    ["An adult checks the rim and covers any sharp edges with tape.", "Cut a circle of dotted paper or fabric about 4 cm wider than the tin opening. You can also use a balloon with the neck cut off.", "Stretch the circle tightly across the open end of the tin so there are no wrinkles.", "Slide a thick rubber band over the edge to hold it tight, then wrap pink ribbon or tape around the band to hide it.", "Make drumsticks by taping a pom-pom or a cotton ball to the end of each pencil.", "Tap the top with the drumsticks. Put grains of rice on top and watch them jump when you drum."],
    "Tapping makes the drum skin vibrate. The tin makes the sound louder.");
  c("milk-tins",3,"20 min","Easy",
    ["1 large clean tin with ribbed sides", "White paint (or white spray paint, with an adult)", "A paintbrush", "Black ribbon with small white flowers, or washi tape", "Glue or double-sided tape", "Wooden spoons, whisks and spatulas"],
    ["Wash the tin, remove the label and dry it. An adult checks the rim and covers it with tape if it is sharp.", "Paint the whole outside of the tin white. Let it dry, then add a second coat so the color is even.", "Glue or tape a band of decorative ribbon around the top edge of the tin.", "Add a second band around the bottom, like the black ribbon with white flowers in the picture.", "Let everything dry. Then put your wooden spoons, whisks and spatulas in it and stand it by the stove."],
    "A wide, heavy base keeps the tin from tipping over when it holds tall tools.");

  c("old-spoons",1,"15 min","Easy",
    ["Clean old metal spoons", "White paper, cut into circles or ovals that fit on the spoon bowls", "Colored pencils and a fine black pen", "Clear glue", "A clear sealer or clear tape", "A garden bed or pots"],
    ["Wash and dry the spoons.", "Draw a small picture of each plant on a paper oval, such as a pumpkin, a radish or a flower, and write its name next to it.", "Color the picture and let it dry.", "Glue the paper onto the inside bowl of the spoon, then cover it with a thin coat of clear glue or a piece of clear tape so rain will not spoil it.", "Push each spoon handle into the soil next to its plant so the bowl faces outward.", "Check your markers after it rains."],
    "Metal does not rot in damp soil, so your markers last a long time. A clear coat keeps the paper dry.");
  c("old-spoons",2,"30 min","Medium",
    ["4 old metal spoons for each butterfly: 2 larger ones and 2 smaller ones", "A short piece cut from a spoon handle for the body", "Thin craft wire for the antennae", "Strong metal glue or wire", "A drill or metal punch (adult)", "Pliers (adult)", "A board or wall hook to display it"],
    ["Wash and dry all the spoons. Find a safe place to work and ask an adult to help with every cutting and bending step.", "An adult cuts the handles off the spoons with metal snips, leaving just the bowls. Keep one handle for the body.", "Sort the bowls into 2 larger pieces for the top wings and 2 smaller pieces for the bottom wings. An adult drills or punches a few small slits in each bowl to make a wing pattern.", "Place the 4 bowls on the table like a butterfly with the narrow ends pointing toward the middle. Lay the short handle piece down the center as the body and join everything together with strong metal glue or wire.", "Bend two thin wires into curly antennae and attach them at the top of the body.", "Make a few in different sizes and fix them to a board or hang them on the wall as decor."],
    "Stainless steel is strong and shiny and does not rust easily, so an old spoon can be given a whole new life as a butterfly.");

  /* ---------- PAPER ---------- */
  c("newspaper-magazines",1,"10 min","Easy",
    ["Large sheets of newspaper (pages with pictures look great)", "A present in a box", "Tape", "Red and white string or twine", "Scissors", "A small piece of brown card for a tag", "A pen", "A small sprig of leaves, a pinecone or red berries (optional)"],
    ["Put the box in the middle of the newspaper. Cut the paper so it is just big enough to go all the way around the box with a little overlap.", "Fold one side over the box and tape it down. Fold the other side over the top, fold the cut edge under so it is neat, and tape it in place.", "Fold the ends in neatly like an envelope, crease each corner sharply and tape it flat.", "Cut a long piece of twine. Wrap it around the box one way, cross it over the top and wrap it the other way so it makes a cross.", "Tie the twine in a bow on top. Tuck a sprig of leaves or some berries under the bow.", "Cut a tag from brown card, write a message like 'Merry Christmas' and tie it on."],
    "Reusing paper means fewer trees are cut down to make new wrapping paper.");
  c("newspaper-magazines",2,"1 hour plus drying","Medium",
    ["Newspaper strips","1 cup flour and 1 cup water","A bowl to use as a mold","Plastic wrap","Paint and a brush"],
    ["Cover the outside of the bowl with plastic wrap so the paper will not stick.","Mix the flour and water into a smooth paste, like thin pancake batter.","Tear the newspaper into strips.","Dip a strip in the paste, wipe off the extra, and lay it on the bowl. Cover the whole bowl with 3 or 4 layers.","Let it dry for 1 or 2 days, then lift it off the mold.","Paint your bowl and let it dry."],
    "The paste glues the paper fibers together. As the water dries away, the layers turn into a hard shell.");
  c("newspaper-magazines",3,"15 min","Easy",
    ["Sheets of newspaper", "A small jar or can to use as a mold", "Potting soil", "Seeds", "A tray", "Water"],
    ["Cut a strip of newspaper about 30 cm long and 12 cm wide. Fold it in half lengthwise so it is stronger.", "Wrap the strip around the jar, leaving about 3 cm of paper hanging over the bottom.", "Fold the extra paper over the bottom of the jar and press it flat. Slide the paper off the jar.", "Stand the pots close together in a tray so they hold each other up, and fill each one with soil.", "Plant a seed in each pot and water gently. When the seedlings are big, plant the whole pot in the ground."],
    "Paper breaks down in soil, and roots can grow right through it.");

  c("cardboard-boxes",2,"40 min","Medium",
    ["A flat cardboard lid or box","Cardboard strips","Cardboard tubes","Tape","A marble","A few books"],
    ["Prop the lid against a stack of books so it slopes down.","Tape cardboard strips on the lid to make zigzag walls.","Tape tubes in places to make tunnels.","Let a marble roll from the top and see where it goes.","Change the walls to make the marble go faster or slower."],
    "Gravity pulls the marble downhill. A steeper slope makes it go faster.");
  c("cardboard-boxes",3,"45 min","Medium",
    ["1 large, strong cardboard box", "Extra cardboard cut into strips about 6 cm wide", "Strong glue or tape", "Scissors or a craft knife (adult)", "Strong tape for the hinge", "A ruler and pencil", "Toys and books to put inside"],
    ["An adult cuts the box across the middle, so you have a deep bottom half and a shallow top half for the lid.", "Cut the extra cardboard into strips about 6 cm wide. Make them the same length as the sides of the box.", "Glue the strips around the outside of the bottom half in horizontal rows, one on top of the other, leaving a tiny gap between them, so it looks like a crate made of slats.", "Cover the lid in the same way.", "Tape the lid to the back of the box with strong tape to make a hinge.", "Fill the crate with toys and books, with the stuffed animals on top. The lid lifts up to open like a chest."],
    "Cardboard has a wavy layer inside that makes it strong for its weight. Stacking strips in rows makes the walls even stronger.");

  c("notebook-paper",1,"15 min","Easy",
    ["Scrap paper with one clean side (lined paper, brown paper bags, old notes)", "Scissors", "A ruler", "A hole punch", "2 small binder rings, or string", "A piece of cardboard or brown paper bag for the back"],
    ["Sort your scrap paper and pick sheets with a clean blank side.", "Cut them into rectangles about 10 by 15 cm, all the same size.", "Stack them with the blank sides up. Put a piece of cardboard or brown paper bag at the back as the cover.", "Punch two holes in the left edge, through the whole stack.", "Thread a binder ring through each hole and snap it closed, or tie the pages together with string.", "Flip the pages over like a notebook and use your notepad for lists and notes."],
    "Using the blank side doubles the life of the paper.");
  c("notebook-paper",2,"20 min","Easy",
    ["Several sheets of lined notebook paper", "A ruler or tape measure", "A pencil"],
    ["Fold a sheet in half lengthwise, crease it well and open it again so you have a center line.", "Fold the top two corners in to the center line to make a point, like a roof.", "Fold the two slanted edges in to the center line again, so the nose is long and narrow.", "Fold the plane in half along the center line, with the folds on the outside.", "Fold each wing down so it is level with the body, and make the creases sharp.", "Hold the plane under the body and throw it gently forward. Measure how far it flies and try other folds to beat your distance."],
    "Four forces affect a plane in flight: lift, drag, thrust and gravity. The shape of the wings changes how it flies.");
  c("notebook-paper",3,"1 day","Medium",
    ["Scrap paper","Water","A blender (adult)","A wire screen or mesh in a frame","A large basin","A sponge and towel"],
    ["Tear the paper into small pieces and soak it in water for a few hours.","An adult blends it with water into a soft pulp.","Pour the pulp into a basin with more water and stir.","Slide the screen under the pulp and lift it out, letting the water drain.","Press the water out with a sponge, flip the paper onto a towel and let it dry flat for a day."],
    "Paper is made of tiny plant fibers. They tangle together and lock into a sheet as the water drains.");

  c("egg-cartons",2,"5 min","Easy",
    ["1 clean egg carton with 12 cups", "Paints in many colors", "Brushes", "A cup of water", "Painted pebbles or paper to paint on"],
    ["Open the egg carton and place it on the table so the cups face up.", "Squeeze a different color of paint into each cup, using as many colors as you can.", "Stand a brush in the cone between the cups, so each brush is ready to use.", "Mix two colors together in an empty cup to make a new color.", "Paint pebbles or paper. When the carton gets too wet or messy, throw it away."],
    "Mixing two colors makes a new one, like yellow and blue making green.");
  c("egg-cartons",3,"30 min","Medium",
    ["1 egg carton","Scissors (adult)","Paint","Green paper","Glue","Pipe cleaners or paper strips"],
    ["An adult cuts the egg cups apart.","Paint the cups in bright colors and let them dry.","Cut small snips into the edges of each cup to make petals and bend them out.","Glue each cup to a green paper stem.","Put your flowers together in a bouquet."],
    "Flowers have petals in bright colors to attract bees and butterflies.");

  c("paper-bags",1,"15 min","Easy",
    ["1 or 2 large brown paper bags", "A school book", "Scissors (adult or careful hands)", "A ruler", "Tape", "A marker for a name label"],
    ["Cut the bag open along one side and cut off the bottom so you have one big flat sheet of brown paper. Smooth it with your hands.", "Lay the open book in the middle of the paper. Cut the paper so it is about 4 cm taller than the book and wide enough to wrap all the way around the covers, plus 8 cm.", "Fold the top and bottom edges of the paper over the top and bottom of the book and crease them firmly.", "Close the book. Fold the left and right ends of the paper inward to make two flaps, then slide the front and back covers into them.", "Check that the flaps fit snugly and tape them if needed. Keep the cover plain and brown, or write your name on a small label on the front."],
    "Creases hold their shape because the paper fibers bend and stay bent. Folded flaps hold the cover tight around the book.");
  c("paper-bags",2,"15 min","Easy",
    ["Brown paper lunch bags", "Googly eyes", "Colored paper in many colors", "Orange yarn", "Markers", "Glue and scissors"],
    ["Lay the bag flat with the folded flap facing up. The flap is the puppet's head.", "Glue googly eyes on the flap. Draw a nose, a smile and the mouth right on the fold so the mouth opens and closes.", "Give each puppet its own look: floppy dark ears and a nose for a dog, orange yarn hair for a boy, pointed blue ears and a red mouth for a cat, or long pink ears and whiskers for a bunny.", "Cut a body shape from colored paper, such as a green shirt, a blue oval tummy or a pink oval, and glue it below the head.", "Slip your hand into the bag with your fingers in the flap and talk. Make a whole family of puppets."],
    "Your fingers and thumb work like a hinge, so you can make the puppet's mouth open and close.");
  c("paper-bags",3,"15 min","Easy",
    ["Small brown paper bags (the flat-bottom kind)", "Scissors", "A white gel pen or paint pen", "Black-and-white striped ribbon, about 40 cm for each bag", "Tissue paper", "A small gift or treat"],
    ["Open the bag and fold down any creases so it stands up by itself.", "Cut the top edge in small scallops or a zigzag, like the edges in the picture.", "Write 'Thank you' in curly letters on the front with the white gel pen. Let the ink dry.", "Put a little tissue paper inside, then slide in the gift or treat.", "Gather the top of the bag together in your hand and wrap the ribbon around it.", "Tie the ribbon in a bow and fluff the loops so it looks tidy."],
    "Folds and gathers make paper stiffer, so the top of the bag can hold the ribbon without tearing.");

  c("cardboard-tubes",1,"20 min","Easy",
    ["2 toilet-paper tubes", "1 short piece cut from a third tube, for the middle", "Green paint and a brush", "Colorful tape in orange, yellow and pink", "White or cream yarn (about 1 m)", "Glue and scissors", "A hole punch"],
    ["Paint both tubes and the short middle piece green. Let the paint dry.", "Wrap two or three stripes of colorful tape around each end of the two long tubes, like the orange and pink bands in the picture.", "Lay the two tubes side by side and glue the short green piece across the middle so it joins them. Hold them for a minute until the glue grabs.", "Punch a hole near the outer edge of each tube.", "Braid three strands of yarn into a neck cord, thread each end through a hole and knot it. You can wrap a little orange tape or yarn around each knot.", "Hang the binoculars around your neck and go bird watching."],
    "Real binoculars use lenses to bend light and make faraway things look bigger. Your tubes cannot do that, but they help you focus on one spot.");
  c("cardboard-tubes",2,"15 min","Easy",
    ["1 cardboard tube", "Vegetable shortening or peanut butter (check for allergies)", "Birdseed on a plate", "Thin twine, about 60 cm", "A butter knife"],
    ["Thread the twine through the tube and tie the two ends together to make a loop for hanging.", "Use the butter knife to spread a thin layer of shortening all over the outside of the tube.", "Roll the tube in birdseed on the plate until it is covered with seeds.", "Press the seeds in lightly so they stick.", "Hang the feeder from a tree branch with the loop, then watch the birds from far away."],
    "Birds need seeds and fat for energy, especially when it is cold. The shortening works like glue.");
  c("cardboard-tubes",3,"25 min","Easy",
    ["4 or 5 cardboard tubes", "A sturdy piece of cardboard for the base", "Acrylic paints and a brush", "Striped or colored paper", "Googly eyes", "Red pom-poms for noses", "Pipe cleaners for antennae", "Craft foam or felt for ears", "Glue"],
    ["Cut the tubes to different heights, with an adult's help if they are thick.", "Paint each tube a different color, such as pink, yellow, green or lilac, or cover it with striped paper. Let it dry.", "Turn each tube into a little creature: glue on two googly eyes, a red pom-pom nose, and ears from foam or felt.", "Add pipe-cleaner antennae to some of them, and long pink ears to a bunny.", "Glue the tubes onto the cardboard base in a group, with the tallest at the back.", "Let the glue dry, then fill the tubes with pencils, brushes and an eraser."],
    "Tubes are very strong when you push down on them, which is why they hold things so well.");

  c("cereal-boxes",1,"25 min","Medium",
    ["1 empty cereal box","Scissors (adult)","A ruler and pencil","Colored paper or wrapping paper","Glue"],
    ["An adult measures and draws a slanted line from one top corner of the box down to the opposite side.","An adult cuts along the line, so the front of the box is lower than the back.","Cover the outside with colored paper and glue it down.","Decorate it with drawings and stickers.","Stand magazines or notebooks in it."],
    "A slanted cut lets you see and grab what is inside, and the box walls keep things standing upright.");
  c("cereal-boxes",2,"30 min","Easy",
    ["The front panel of a cereal box with a big colorful picture", "A ruler and pencil", "Scissors (adult)", "An envelope or zip bag to keep the pieces in"],
    ["An adult cuts the front panel off the cereal box and trims the edges so it is a neat rectangle.", "Turn it over to the plain gray side. With a ruler, draw lines to make a grid of 4 rows and 4 columns, so you have 16 equal squares.", "An adult carefully cuts along every line to make 16 square pieces.", "Mix up the pieces on the table, with the picture side up.", "Put the puzzle back together by matching the colors and letters. Keep it in an envelope when you are done."],
    "Puzzles help your brain practice finding shapes and patterns that fit together.");
  c("cereal-boxes",3,"40 min","Medium",
    ["Cereal boxes","Markers","Scissors (adult)","Tape","A second box for the stage"],
    ["Draw characters on the box fronts with markers.","An adult cuts them out, leaving a flap at the bottom.","Fold the flap back so each character stands up.","Make a stage from another box by cutting a big window.","Act out a story with your characters."],
    "A folded flap makes a wide base. It keeps the character from tipping over.");

  c("juice-cartons",1,"25 min","Easy",
    ["1 clean, dry juice carton (cut open at the top)", "Scissors (adult)", "White, red, black, teal and gold paint", "Brushes", "1 wooden skewer or stick for the mast", "Paper for the sail", "Glue and tape", "1 small bottle cap", "A tub of water"],
    ["An adult cuts the top and one side away so the carton becomes a low, open boat shape, with the front end slightly pointed.", "Paint the whole boat white. Let it dry, then paint a red stripe along the bottom and a thin black line above it, like the boats in the picture.", "Paint 2 or 3 round portholes along the side: a teal circle with a black center. Paint or glue the bottle cap gold on the front as a lantern.", "Cut a triangle sail from paper and decorate it. Tape or glue it to the skewer.", "Push the mast through the bottom of the boat, or stand it in a lump of clay inside.", "Test your boat in a tub of water. Gently blow on the sail to move it, and try adding a small bag of snacks or coins as cargo."],
    "Boats float because they push water out of the way. The waxy layer on a carton keeps water out, and paint adds more protection.");
  c("juice-cartons",2,"25 min","Medium",
    ["1 clean, dry carton","Scissors (adult)","String","A hole punch or nail (adult)","Birdseed"],
    ["An adult cuts a large window in one side of the carton, leaving about 5 cm at the bottom.","An adult makes a small hole at the top and threads string through.","Fill the bottom with birdseed.","Hang the feeder in a tree and watch from a distance."],
    "Birds learn where food is and come back again and again.");
  c("juice-cartons",3,"25 min","Easy",
    ["Clean juice cartons (one for each plant)", "Scissors (adult)", "A nail (adult)", "Potting soil", "Seeds such as tomato", "A marker for the labels", "A tray"],
    ["Wash and dry the carton. Lay it on its side with the cap on the front.", "An adult cuts away the top side of the carton, leaving about a 2 cm rim around the edge, so it makes an open tray.", "An adult pokes a few holes in the bottom side for drainage.", "Fill it with soil and plant seeds in a row, then cover them lightly.", "Write the plant's name on the side, such as 'Tomato', with the marker.", "Line the cartons up on a tray in a sunny spot and water gently."],
    "Holes in the bottom let extra water out so the roots can breathe.");

  c("pizza-boxes",1,"1 hour","Medium",
    ["1 clean pizza box","Foil","Plastic wrap","Black paper","Tape","A ruler and a stick","Craft knife (adult)","A sunny day"],
    ["An adult cuts a three-sided flap in the lid, leaving a 2 cm border.","Cover the inside of the flap with foil and tape it down.","Tape plastic wrap tightly over the opening to make a window.","Line the bottom of the box with black paper.","Set the box in the sun and prop the flap open with a stick so the foil reflects sunlight into the box.","Place a snack inside and wait. Ask a grown-up to take it out."],
    "Foil reflects sunlight into the box. Black paper absorbs the heat and plastic wrap traps it inside.");
  c("pizza-boxes",2,"20 min","Easy",
    ["1 clean, grease-free pizza box with a flat lid", "A sheet of white paper cut a little smaller than the lid", "Masking tape", "Paint and brushes", "A cup of water"],
    ["Check that the box is clean and dry, with no grease spots. Close the lid and lay the box flat.", "Tape the sheet of white paper to the middle of the lid, so it makes a clean painting square.", "Stand the box up on its long edge and tilt it back so it makes a tent (A) shape: the lid with the paper leans back, and the bottom half props it up from behind.", "Press a few strips of tape along the bottom edge so the easel does not slide.", "Paint your picture on the white paper. When it is dry, peel the paper off, tape on a fresh sheet and paint another one."],
    "The tent shape is made of triangles, and a triangle is a very steady shape, so the easel can hold up your painting without falling over.");
  c("pizza-boxes",3,"40 min","Easy",
    ["1 clean pizza box", "White felt or white paper to cover the inside", "Brown felt or brown paper strips", "Red felt or paper for 5 circles", "Yellow felt or paper for 5 X shapes", "Glue and scissors", "A ruler and pencil"],
    ["Cut white felt (or paper) to fit the bottom half of the box and glue it in so it covers the whole floor.", "Cut four brown strips. Glue two going up and down and two going across to make a tic-tac-toe grid with nine squares.", "Cut 5 red circles and 5 yellow X shapes from felt or paper, all about the same size, a little smaller than one square.", "Cut a white strip and glue it along the inside of the lid. This is the shelf where the spare game pieces rest.", "Open the box like in the picture, with the grid in the bottom half and the extra pieces in the lid. Take turns placing a red circle or a yellow X. The first player to get three in a row wins."],
    "Tic-tac-toe is a game of patterns and planning ahead. You think about where the other player will go next.");

  /* ---------- PLASTIC ---------- */
  c("plastic-bottles",3,"20 min","Easy",
    ["1 clean clear plastic bottle", "Scissors (adult)", "Washi tape in 2 or 3 patterns (stripes, dots, chevrons)", "Pencils, markers and scissors to fill it"],
    ["Wash the bottle and peel off the label. Dry it well.", "An adult cuts the bottle about 12 cm up from the bottom, keeping the bumpy base. This is your pencil cup.", "Smooth the cut edge by running a strip of tape around it.", "Wrap a wide band of washi tape around the middle of the cup. Add a second band of a different pattern right beside it, like the stripe and polka-dot bands in the picture.", "Fill the cup with pencils, markers and scissors."],
    "Plastic is light and waterproof, and a clear bottle lets you see what is inside. The bumpy base helps the cup stand steady.");

  c("plastic-jugs",1,"15 min","Easy",
    ["1 clean jug with a cap","A push pin or nail (adult)","Water"],
    ["Wash the jug well and rinse out all the soap.","An adult pokes 6 to 8 small holes in the cap.","Fill the jug with water and screw the cap on.","Tip the jug to water your plants like rain."],
    "Many small holes spread the water out, like a shower, so it does not wash away the soil.");
  c("plastic-jugs",2,"15 min","Easy",
    ["1 clean plastic jug with a handle and its cap", "A marker", "Scissors or a craft knife (adult)", "Sandpaper or tape"],
    ["Wash and dry the jug and keep the cap screwed on.", "Turn the jug so the handle is at the back. Draw a slanted line that starts on the front, about 4 cm below the cap, and runs down to the corner of the base.", "An adult cuts along the line and takes away the front piece. What is left is a scoop with the handle on top.", "Smooth the cut edge with sandpaper or cover it with tape so it is not sharp.", "Use the scoop to dig soil out of a bag and fill your plant pots."],
    "A slanted cut makes a scoop shape that holds soil. The handle gives you a strong grip.");

  c("plastic-caps",1,"40 min","Easy",
    ["About 60 red plastic caps", "2 white or grey caps for the eyes", "5 black caps for the mouth", "1 square of cardboard", "Patterned paper in pastel colors", "Strong glue", "A pencil"],
    ["Wash and dry all the caps. Sort them into piles: red, white or grey, and black.", "Glue the pastel paper onto the cardboard to make a colorful background.", "Lightly sketch a crab in pencil: a round body in the middle, two claws on top, four skinny legs on each side.", "Fill the body with red caps, packing them close together. Glue each one with its open side down.", "Make the legs and claws from rows of red caps, with a small cluster of caps at the end of each claw.", "Glue two eye caps on top of the body, with a black dot in each, and curve 5 black caps into a smile. Let it dry flat."],
    "Sorting and arranging caps by color helps you see patterns and shapes, and round shapes fit together in neat rows.");
  c("plastic-caps",2,"15 min","Easy",
    ["Plastic caps of different sizes", "Craft foam or foam stickers in animal, vehicle and letter shapes", "Strong glue", "Washable paint on a plate or a stamp pad", "Paper"],
    ["Wash and dry the caps.", "Cut small shapes from craft foam, such as a fish, car, frog, star or letter. Or use foam stickers.", "Glue one foam shape onto the flat top of each cap. Use small shapes for small caps and bigger ones for big caps. Let the glue dry.", "Press the foam side of a stamp into a thin layer of paint or onto the stamp pad.", "Press it firmly on paper, then lift it straight up to see your picture.", "Make a scene or a pattern by stamping the shapes again and again."],
    "A stamp copies its shape again and again, which is how real printing presses make many copies of the same picture.");
  c("plastic-caps",3,"40 min","Medium",
    ["45 clean plastic caps sorted into 9 colors (1 pink, 2 light blue, 3 black, 4 yellow, 5 brown, 6 red, 7 blue, 8 white, 9 green)", "9 small boxes or blocks, covered in matching colored paper", "9 wooden skewers or sticks, cut to different heights", "A strip of cardboard", "A marker", "A push pin or nail (adult)", "Clay or strong glue"],
    ["Cover each of the 9 small boxes with colored paper in the same colors as your caps. Line them up in a row from 1 to 9.", "Draw 9 boxes on the cardboard strip and write the numbers 1 to 9 inside them. Set the strip in front of the row.", "An adult pokes a small hole in the center of each cap with a push pin.", "Stick one skewer into the top of each box, using clay or glue to hold it upright. Cut the sticks a little taller as the numbers get bigger.", "Thread the caps onto the sticks to match the number: 1 pink cap on box 1, 2 light blue on box 2, and so on up to 9 green caps on box 9.", "Play: say a number and find the box, count the caps, or take caps off and add them back to add and subtract."],
    "Touching and moving objects helps your brain understand numbers. Each stack grows by one cap, so you can see that 5 is one more than 4.");

  c("plastic-cups",1,"15 min","Easy",
    ["2 plastic cups of the same size for each plant (red ones work well)", "A nail or scissors (adult)", "Potting soil", "Seeds such as tomato", "A permanent marker", "Water"],
    ["An adult pokes 3 holes in the bottom of one cup. This is the planting cup.", "Fit the planting cup inside the second cup, which has no holes and catches the extra water.", "Fill the planting cup with soil, leaving a little room at the top.", "Push 2 seeds into the soil and cover them lightly.", "Write the name of the plant and the date on the outside with a marker.", "Water a little each day and keep the cups in a bright spot. When the seedlings are tall, lift out the planting cup and plant it in the garden."],
    "Holes let extra water drain out so the roots do not rot, and the second cup catches it so nothing spills.");
  c("plastic-cups",2,"20 min","Easy",
    ["15 clean plastic cups of the same size (red ones work well)", "A flat table or floor", "A timer"],
    ["Turn all the cups upside down so the open end faces the table.", "Set 5 cups in a row, touching each other, to make the bottom level.", "Build the second level: put 4 cups on top, each one sitting across the gap between two cups below.", "Keep going with 3 cups, then 2 cups, and finish with 1 cup on top, so you have a pyramid of 5 levels like in the picture.", "Try again with a timer, or try a different shape like a wall or a castle."],
    "A wide base and a narrow top make a tower steadier. Each cup rests on two cups below, so the weight is shared out.");
  c("plastic-cups",3,"15 min","Easy",
    ["2 clean plastic cups of the same size (red ones work well)", "A long piece of string, about 3 to 5 meters", "A push pin or nail (adult)", "2 paper clips or large knots", "A friend to talk to"],
    ["An adult pokes a small hole in the center of the bottom of each cup.", "Thread one end of the string through the hole of the first cup from the outside, and tie a big knot, or tie it around a paper clip, inside the cup so it cannot slip out.", "Thread the other end through the second cup the same way.", "Take a cup each, with the open end facing your face, and walk apart until the string is straight and tight.", "One person talks softly into a cup while the other holds their cup to their ear. Then swap.", "Try it with a loose string, then a tight one, and hear the difference."],
    "Your voice makes the cup vibrate, and the vibrations travel along the tight string to the other cup. If the string is loose or touching something, the vibrations stop and the sound disappears.");

  c("plastic-buckets",1,"5 min","Easy",
    ["1 clean bucket with handles", "A flat, steady spot under a rain pipe (downspout) or open area outside", "A piece of mesh or cloth to cover it (optional)", "A watering can"],
    ["Wash the bucket and rinse it well.", "Find a downspout, the pipe that carries rain off the roof, and put the bucket right underneath it on flat ground so the water drips straight in.", "If you do not have a downspout, put the bucket in an open spot away from trees.", "After the rain, look at how much water collected.", "Use the rainwater to water your plants. Do not drink it, and cover the bucket with mesh so mosquitoes cannot lay eggs in it."],
    "Rainwater is part of the water cycle: water goes up as vapor, forms clouds and falls back down as rain.");
  c("plastic-buckets",3,"20 min","Easy",
    ["1 clean plastic bucket with two handles (a bright color, like pink)", "A damp cloth", "Stuffed toys, blocks and balls"],
    ["Wash and dry the bucket so it is clean inside and out.", "Choose a corner of your room where the bin will sit, near where you play.", "Fill the bucket with soft toys, with the biggest ones in the bottom.", "Put a few smaller toys around them.", "Use the handles to carry the bin to wherever you want to play, and tidy up by tossing the toys back in."],
    "A bucket handle makes it easy to carry things from one place to another.");

  c("plastic-straws",1,"1 hour","Medium",
    ["About 60 colorful drinking straws (red, yellow, green, blue, pink, orange)", "Stiff paper or thin cardboard for a star template", "Pencil and ruler", "Tape and white glue", "Scissors", "Thin string for hanging", "6 pearl-like beads or buttons", "Gold foil, ribbon or tape for the tassel bands", "Battery-powered LED fairy lights (optional)"],
    ["Draw a big five-pointed star on stiff paper with a pencil and ruler. This is your guide, so make it about 30 cm wide.", "Make the star's outline: tape or glue 3 straws side by side in rainbow colors to make a thick strip. Make 10 strips the same length, one for each side of the star.", "Lay the strips on your template and join them at the corners, matching the pointed tips. Tape or glue them from the back until the star holds its shape, then lift it off the paper.", "Make the center flower: flatten some straws, bend each one into a teardrop loop and glue the ends. Make 6 loops in blue, yellow and pink, glue them in a circle and put a pearl bead in the middle. Glue it in the center of the star.", "Make five smaller loop flowers the same way, each with a pearl. Glue one on every tip of the star.", "Make two tassels: cut about 10 straws 20 cm long and snip the lower half of each into thin strips so they fan out. Bunch them together, wrap gold foil or ribbon around the top, and glue one tassel under each of the two bottom points.", "Tie a loop of string to the top point so you can hang it. For a glowing parol, tape a battery LED string to the back. Never use a real flame."],
    "Colored straws let light shine through, so the parol glows in many colors when a light is behind it. A star has the same shape in each of its five points. That is called symmetry.");
  c("plastic-straws",2,"25 min","Easy",
    ["Colorful drinking straws (clean)", "Large round beads", "Strong string or thin ribbon", "A hole punch", "Blunt scissors", "A clasp, or a ribbon to tie at the back"],
    ["Cut the straws into pieces about 6 to 10 cm long. Make the pieces near the middle of the necklace the longest and the ones near the back a little shorter.", "Flatten about 1 cm at one end of each straw piece and punch a hole through it.", "Cut a long piece of string. Thread on a bead, then slide the string through the hole of a straw piece so the straw hangs down.", "Add another bead, then another straw piece. Keep going in a rainbow color pattern: bead, straw, bead, straw.", "Fill the whole string until the straws fan out all around like in the picture, then tie the ends together or add a clasp at the back."],
    "A pattern is something that repeats in the same order, like red, yellow, blue, red, yellow, blue. Making one is good practice for math.");
  c("plastic-straws",3,"30 min","Easy",
    ["About 40 straws in 2 colors (a strong 'frame' color and an 'in-between' color)", "Tape or glue", "Scissors", "2 books to rest the ends on", "Coins to test the bridge"],
    ["Make the deck: lay 10 straws side by side and tape them together at both ends so they make a flat road.", "Make two side frames. For each one, tape two long straws to the top and bottom, then cut the other straws into equal pieces and tape them in a zig-zag between them to form triangles, like the blue straws in the picture.", "Stand one frame along each side of the deck and tape it firmly. The deck sits along the bottom.", "Add short straws across the top to link the two side frames so they stay straight.", "Rest your bridge between two books, then add coins one by one to see how many it can hold."],
    "Triangles are strong shapes. The zig-zag of triangles spreads the weight out along the bridge, so it holds more than a plain flat bridge.");

  return out;
})();

/* All crafts for the Craft Corner: the 6 original projects first, then the new ones */
const ALL_CRAFTS = RECYCLING_CRAFTS.concat(IDEA_CRAFTS);
