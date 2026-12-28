/* Original questions: [prompt, options, correct index, explanation, category, optional source]. */
const triviaBank = [];
function addTrivia(category, rows) { for (const row of rows) triviaBank.push([...row.slice(0,4), category, row[4] || null]); }
addTrivia('Geography', [
 ['Which sea is defined by ocean currents rather than land boundaries?',['Sargasso Sea','Celebes Sea','Weddell Sea','Banda Sea'],0,'The Sargasso Sea lies within the North Atlantic gyre; its boundaries are currents rather than coastlines.','https://oceanservice.noaa.gov/facts/sargassosea.html'],
 ['Cabinda is an exclave of which country?',['Gabon','Angola','Cameroon','Equatorial Guinea'],1,'Cabinda belongs to Angola but is separated from the rest of it by territory of the Democratic Republic of the Congo.'],
 ['The Bab el-Mandeb connects the Red Sea to which body of water?',['Gulf of Oman','Persian Gulf','Gulf of Aden','Arabian Gulf'],2,'The Bab el-Mandeb links the southern Red Sea with the Gulf of Aden.'],
 ['Which river flows through Vienna, Bratislava, Budapest and Belgrade?',['Rhine','Dnieper','Vistula','Danube'],3,'All four capitals stand on the Danube, which ultimately reaches the Black Sea.'],
 ['Which independent country is entirely surrounded by South Africa?',['Lesotho','Eswatini','Botswana','Namibia'],0,'Lesotho is an enclave within South Africa. Eswatini also borders Mozambique.'],
 ['The Dardanelles connect the Aegean Sea with which sea?',['Black Sea','Sea of Marmara','Adriatic Sea','Ionian Sea'],1,'The Dardanelles lead into the Sea of Marmara; the Bosporus connects Marmara with the Black Sea.'],
 ['Paramaribo is the capital of which country?',['Guyana','Belize','Suriname','Guinea-Bissau'],2,'Paramaribo is the capital of Suriname, on the northern coast of South America.'],
 ['Which lake is the deepest in the world?',['Tanganyika','Superior','Caspian Sea','Baikal'],3,'Lake Baikal in Siberia reaches a maximum depth of about 1,642 metres.'],
 ['The inland Okavango Delta lies primarily in which country?',['Botswana','Zambia','Angola','Namibia'],0,'The Okavango River spreads into an inland delta in northern Botswana rather than reaching the sea.'],
 ['Tashkent is the capital of which Central Asian country?',['Tajikistan','Uzbekistan','Kyrgyzstan','Turkmenistan'],1,'Tashkent is Uzbekistan’s capital. Dushanbe, Bishkek and Ashgabat are the other three capitals.']
]);
addTrivia('History', [
 ['Which 1648 settlement ended the Thirty Years’ War?',['Peace of Augsburg','Treaty of Utrecht','Peace of Westphalia','Congress of Vienna'],2,'The Westphalian settlements of 1648 brought the Thirty Years’ War to an end.'],
 ['Which two crowns signed the Treaty of Tordesillas in 1494?',['France and England','Spain and France','Portugal and England','Spain and Portugal'],3,'The treaty set a new line dividing the overseas claims of Spain and Portugal.','https://www.unesco.org/en/memory-world/treaty-tordesillas'],
 ['Which Ottoman sultan captured Constantinople in 1453?',['Mehmed II','Suleiman I','Selim I','Bayezid II'],0,'Mehmed II conquered Constantinople in 1453, ending the Byzantine Empire.'],
 ['At the Battle of Manzikert in 1071, the Byzantines were defeated by which power?',['Mamluk Sultanate','Seljuk Empire','Mongol Empire','Safavid Empire'],1,'Seljuk forces under Alp Arslan defeated the army of Emperor Romanos IV Diogenes.'],
 ['Which writing system does NOT appear on the Rosetta Stone?',['Demotic','Egyptian hieroglyphs','Latin','Ancient Greek'],2,'The same decree appears in hieroglyphic, Demotic and Greek inscriptions. Latin is absent.'],
 ['Haiti declared independence from France in which year?',['1776','1789','1821','1804'],3,'Haitian independence was proclaimed on 1 January 1804 following the Haitian Revolution.'],
 ['The Tokugawa shogunate established its political centre in which city?',['Edo','Kyoto','Nara','Osaka'],0,'The Tokugawa governed from Edo, the city later renamed Tokyo. Kyoto remained the imperial seat.'],
 ['Fatehpur Sikri was built as an imperial capital under which Mughal ruler?',['Babur','Akbar','Aurangzeb','Shah Jahan'],1,'Akbar developed Fatehpur Sikri as his capital in the sixteenth century.'],
 ['The Marshall Plan takes its name from which US office-holder?',['Secretary of the Treasury','Vice President','Secretary of State','Secretary of Defense'],2,'George C. Marshall was US Secretary of State when he proposed the European recovery programme in 1947.'],
 ['The ancient city of Aksum, centre of the Aksumite kingdom, is in which present-day country?',['Sudan','Eritrea','Yemen','Ethiopia'],3,'Aksum is in northern Ethiopia. The kingdom’s territory extended beyond the boundaries of the modern country.']
]);
addTrivia('Medicine', [
 ['Which cranial nerve supplies the lateral rectus muscle of the eye?',['Abducens (VI)','Trochlear (IV)','Oculomotor (III)','Trigeminal (V)'],0,'The abducens nerve supplies the lateral rectus, which turns the eye outward.','https://www.ncbi.nlm.nih.gov/books/NBK430711/'],
 ['Vitamin B12 bound to intrinsic factor is primarily absorbed in which region?',['Duodenum','Terminal ileum','Jejunum','Ascending colon'],1,'The intrinsic factor–B12 complex is taken up in the terminal ileum.','https://www.ncbi.nlm.nih.gov/sites/books/NBK114302/'],
 ['Haemophilia A is associated with deficiency of which clotting factor?',['Factor IX','Factor VII','Factor VIII','Factor XI'],2,'Haemophilia A involves factor VIII; haemophilia B involves factor IX.','https://www.cdc.gov/hemophilia/about/index.html'],
 ['Which pancreatic islet cells secrete insulin?',['Alpha cells','Delta cells','PP cells','Beta cells'],3,'Beta cells produce insulin. Alpha cells produce glucagon and delta cells produce somatostatin.'],
 ['The sinoatrial node is located in which heart chamber?',['Right atrium','Left atrium','Right ventricle','Left ventricle'],0,'The sinoatrial node lies in the right atrial wall near the opening of the superior vena cava.'],
 ['Which antibody class is transferred across the human placenta in substantial amounts?',['IgA','IgG','IgM','IgE'],1,'Maternal IgG crosses the placenta and contributes to passive immunity in the fetus.'],
 ['The first filtration of blood in a nephron occurs across capillaries in which structure?',['Loop of Henle','Collecting duct','Glomerulus','Distal convoluted tubule'],2,'Glomerular capillaries filter fluid into Bowman’s space; tubular segments then modify that filtrate.'],
 ['Which is the major negatively charged ion in normal extracellular fluid?',['Phosphate','Bicarbonate','Sulphate','Chloride'],3,'Chloride is the predominant extracellular anion. Sodium is the major extracellular cation.'],
 ['Which part of the brain is particularly associated with coordinating movement and balance?',['Cerebellum','Hippocampus','Hypothalamus','Pineal gland'],0,'The cerebellum helps coordinate movement, motor learning and balance.'],
 ['Which vessel normally carries oxygenated blood into the left atrium?',['Pulmonary artery','Pulmonary vein','Superior vena cava','Coronary sinus'],1,'Pulmonary veins return oxygenated blood from the lungs to the left atrium in normal adult circulation.']
]);
addTrivia('Biology', [
 ['Which metal is central to the oxygen-binding sites of haemocyanin?',['Iron','Zinc','Copper','Magnesium'],2,'Haemocyanin uses copper. Its oxygenated form gives the blood of octopuses and many other invertebrates a blue colour.','https://www.ebi.ac.uk/pdbe/articles/what-do-snails-spiders-octopods-and-queen-england-have-common'],
 ['Crossing-over between homologous chromosomes normally occurs during which stage?',['Metaphase II','Anaphase I','Telophase II','Prophase I'],3,'Crossing-over takes place during prophase I of meiosis, particularly the pachytene stage.'],
 ['Which enzyme catalyses the initial carbon-fixation step of the Calvin cycle?',['RuBisCO','ATP synthase','DNA ligase','Catalase'],0,'RuBisCO catalyses the addition of carbon dioxide to ribulose-1,5-bisphosphate.'],
 ['Which plant tissue primarily conducts water and mineral ions from the roots?',['Phloem','Xylem','Cambium','Epidermis'],1,'Xylem carries water and dissolved minerals. Phloem distributes sugars and other organic compounds.'],
 ['Which group typically has bilateral larvae but five-part radial symmetry as adults?',['Cnidarians','Molluscs','Echinoderms','Annelids'],2,'Echinoderms such as sea stars usually develop from bilateral larvae into adults with pentaradial organisation.'],
 ['Which organelle contains acid hydrolases used to break down cellular material?',['Golgi apparatus','Peroxisome','Ribosome','Lysosome'],3,'Lysosomes maintain an acidic interior that supports enzymes involved in intracellular digestion.'],
 ['Chloroplasts are thought to descend from which group of bacteria?',['Cyanobacteria','Spirochaetes','Chlamydiae','Mycoplasmas'],0,'The endosymbiotic origin of chloroplasts traces to a photosynthetic cyanobacterial ancestor.'],
 ['Reverse transcriptase synthesises which molecule from an RNA template?',['Protein','DNA','Lipid','Glycogen'],1,'Reverse transcriptase makes DNA using RNA as its template, a key step in the life cycle of retroviruses.'],
 ['Peptidoglycan is a characteristic component of the cell walls of which group?',['Archaea','Fungi','Bacteria','Plants'],2,'Many bacterial cell walls contain peptidoglycan. Fungi use chitin, while plant walls contain cellulose.'],
 ['Similar features that evolved independently in different lineages are described as what?',['Homologous structures','Vestigial structures','Atavistic structures','Analogous structures'],3,'Analogous structures arise through convergent evolution rather than inheritance of that feature from a shared ancestor.']
]);
addTrivia('Science & Space', [
 ['The SI unit katal measures which quantity?',['Catalytic activity','Magnetic flux','Luminous intensity','Absorbed radiation dose'],0,'One katal corresponds to catalytic activity converting one mole of substrate per second.'],
 ['The chemical symbol W for tungsten derives from which name?',['Wismut','Wolfram','Wasserstoff','Weissmetall'],1,'W comes from wolfram, an alternative name for tungsten.'],
 ['The large surface lakes of Saturn’s moon Titan contain mainly which substances?',['Liquid water and ammonia','Liquid nitrogen and oxygen','Liquid methane and ethane','Sulphuric acid and water'],2,'Titan’s very low temperatures allow methane and ethane to form surface lakes and seas.'],
 ['Which physicist discovered the neutron in 1932?',['Ernest Rutherford','Niels Bohr','Paul Dirac','James Chadwick'],3,'James Chadwick established the existence of the neutron in 1932.'],
 ['Raman scattering involves which kind of interaction between light and matter?',['Inelastic scattering','Total internal reflection','Nuclear fission','Gravitational lensing'],0,'In Raman scattering, photons exchange energy with molecular vibrations or other excitations, changing their frequency.'],
 ['Which element is most abundant by mass in Earth’s crust?',['Silicon','Oxygen','Aluminium','Iron'],1,'Oxygen accounts for roughly 46% of the crust by mass, much of it bound in silicate minerals.'],
 ['The Chandrasekhar limit concerns the maximum mass of which type of object?',['Neutron star','Main-sequence star','White dwarf','Brown dwarf'],2,'The limit is about 1.4 solar masses for an idealised non-rotating white dwarf supported by electron degeneracy pressure.'],
 ['Which property of a simple sound wave is chiefly associated with perceived pitch?',['Amplitude','Intensity','Propagation speed','Frequency'],3,'Frequency largely determines pitch, whereas amplitude is more closely related to loudness.'],
 ['What is the SI unit of thermodynamic entropy?',['Joule per kelvin','Watt per metre','Newton per second','Pascal per mole'],0,'Entropy is measured in joules per kelvin, written J/K.'],
 ['Avogadro’s constant is exactly how many entities per mole?',['6.62607015 × 10²³','6.02214076 × 10²³','3.14159265 × 10²³','9.10938370 × 10²³'],1,'The mole is defined using exactly 6.02214076 × 10²³ specified elementary entities.']
]);
addTrivia('Arts & Literature', [
 ['Who wrote the short-story collection Ficciones?',['Julio Cortázar','Gabriel García Márquez','Jorge Luis Borges','Mario Vargas Llosa'],2,'Ficciones is a celebrated collection by the Argentine writer Jorge Luis Borges.'],
 ['Most of James Joyce’s Ulysses takes place on which date?',['16 July 1914','6 June 1904','16 June 1914','16 June 1904'],3,'The novel follows events in Dublin on 16 June 1904, commemorated as Bloomsday.'],
 ['Which composer wrote the symphony known as From the New World?',['Antonín Dvořák','Bedřich Smetana','Leoš Janáček','Bohuslav Martinů'],0,'Dvořák’s Symphony No. 9 is known as From the New World.'],
 ['Who painted The Ambassadors, famous for its distorted skull?',['Albrecht Dürer','Hans Holbein the Younger','Jan van Eyck','Lucas Cranach the Elder'],1,'Holbein’s 1533 painting contains an anamorphic skull that resolves from an oblique viewing angle.'],
 ['A poem made from lines taken from other poems is known as what?',['Sestina','Villanelle','Cento','Pantoum'],2,'A cento assembles passages from existing works into a new composition.'],
 ['Which novel features the scholar Edward Casaubon?',['Bleak House','Vanity Fair','The Portrait of a Lady','Middlemarch'],3,'Edward Casaubon is Dorothea Brooke’s first husband in George Eliot’s Middlemarch.'],
 ['Who wrote The Master and Margarita?',['Mikhail Bulgakov','Boris Pasternak','Nikolai Gogol','Ivan Turgenev'],0,'The novel is by Mikhail Bulgakov and was published after his death.'],
 ['Which architectural feature helps support a circular dome above a square space?',['Flying buttress','Pendentive','Tracery','Finial'],1,'Pendentives are curved triangular surfaces that transition from a square plan to the circular base of a dome.'],
 ['The imaginary-prison etchings called Carceri d’invenzione were made by whom?',['Francisco Goya','William Blake','Giovanni Battista Piranesi','Gustave Doré'],2,'Piranesi’s Carceri depict immense imaginary interiors, stairways and architectural spaces.'],
 ['Picasso’s Guernica was painted for the Spanish pavilion at which 1937 event?',['Venice Biennale','New York World’s Fair','Barcelona International Exposition','Paris International Exposition'],3,'Guernica was shown in the Spanish Republic’s pavilion at the 1937 Paris exposition.']
]);
addTrivia('Food & Drink', [
 ['Which mould species is traditionally used to make koji for sake and miso?',['Aspergillus oryzae','Penicillium roqueforti','Rhizopus stolonifer','Saccharomyces cerevisiae'],0,'Aspergillus oryzae produces enzymes that break down starches and proteins during koji production.'],
 ['What chiefly causes choux pastry to puff up during baking?',['Yeast fermentation','Steam','Baking powder','Whipped cream'],1,'Its high moisture content produces steam, which expands the pastry and creates the hollow interior.','https://en.wikipedia.org/wiki/Choux_pastry'],
 ['Saffron consists of which part of the saffron crocus?',['Petals','Anthers','Stigmas','Leaves'],2,'Saffron is obtained from the dried red stigmas of Crocus sativus.'],
 ['Which compound is chiefly responsible for the heat of chilli peppers?',['Piperine','Menthol','Allicin','Capsaicin'],3,'Capsaicin activates heat-sensitive receptors. Piperine is associated with the pungency of black pepper.'],
 ['The Maillard reaction primarily involves reducing sugars reacting with which groups?',['Amino groups','Phosphate groups','Sulphate groups','Chloride ions'],0,'The Maillard reaction involves carbonyl groups of reducing sugars and amino groups, contributing to browned flavours.'],
 ['Manzanilla sherry is associated with which Spanish town?',['Jerez de la Frontera','Sanlúcar de Barrameda','Málaga','Montilla'],1,'Manzanilla is a biologically aged sherry associated with Sanlúcar de Barrameda.'],
 ['Which substance is the principal traditional coagulant in nigari used for tofu?',['Calcium carbonate','Sodium bicarbonate','Magnesium chloride','Potassium nitrate'],2,'Nigari is a mineral-rich salt mixture, principally magnesium chloride, used to coagulate soy milk.'],
 ['The spice sumac is generally made from which part of the plant?',['Roots','Bark','Flowers','Dried fruits'],3,'Culinary sumac is made from the dried, ground fruits of edible sumac species and has a tart flavour.'],
 ['Robusta coffee is associated with which species?',['Coffea canephora','Coffea arabica','Theobroma cacao','Camellia sinensis'],0,'Robusta is Coffea canephora; arabica coffee comes from Coffea arabica.'],
 ['A classic beurre blanc is an emulsion based principally on which fat?',['Olive oil','Butter','Duck fat','Cocoa butter'],1,'Beurre blanc emulsifies butter into a reduction typically made with white wine, vinegar and shallots.']
]);
addTrivia('Sport & Games', [
 ['In snooker, how many balls are on the table at the start, including the cue ball?',['21','23','22','24'],2,'A standard rack has 15 reds, six other coloured balls and the white cue ball: 22 in total.'],
 ['The leader of the Giro d’Italia’s general classification wears which colour jersey?',['Yellow','Green','Red','Pink'],3,'The maglia rosa is pink, reflecting the colour of the newspaper that founded the race.'],
 ['In fencing, which weapon has the whole body as its valid target and no right-of-way rule?',['Épée','Foil','Sabre','All three weapons'],0,'Épée permits touches across the whole body and does not use foil or sabre’s priority conventions.'],
 ['In a five-day cricket match, what first-innings lead normally permits enforcement of the follow-on?',['150 runs','200 runs','250 runs','300 runs'],1,'For a scheduled match of five days or more, the normal follow-on threshold is a lead of 200 runs.'],
 ['In regulation baseball, how far is the pitching rubber from the back point of home plate?',['60 feet','62 feet','60 feet 6 inches','66 feet'],2,'The official pitching distance is 60 feet 6 inches.'],
 ['Who won all four men’s singles Grand Slam tennis tournaments in 1969?',['Ken Rosewall','Roy Emerson','John Newcombe','Rod Laver'],3,'Rod Laver completed the calendar-year Grand Slam in 1969, after also achieving it in 1962.'],
 ['A standard feathered badminton shuttle has how many feathers?',['16','12','18','20'],0,'A feathered shuttle is made with 16 feathers fixed into its base.'],
 ['Which event is NOT part of the men’s decathlon?',['110 metres hurdles','Hammer throw','Pole vault','Discus throw'],1,'The decathlon includes discus, shot put and javelin; hammer throw is not one of its ten events.'],
 ['In normal-play Nim, a position with a zero nim-sum is generally what?',['A first-player win','A draw','Losing for the player to move with perfect play','Illegal'],2,'A zero bitwise XOR of the heap sizes is a losing position for the player to move under normal-play rules, assuming perfect play.'],
 ['In Olympic archery, the standard individual outdoor recurve target is shot from what distance?',['50 metres','60 metres','90 metres','70 metres'],3,'The standard Olympic outdoor recurve distance is 70 metres.']
]);

addTrivia('Technology', [
 ['Amdahl’s law gives what maximum speed-up if 25% of a task must remain serial?',['2×','4×','8×','25×'],1,'Even infinitely fast parallel work leaves the serial quarter: maximum speed-up is 1 / 0.25 = 4.'],
 ['Which SQL clause filters groups after aggregation?',['WHERE','ORDER BY','HAVING','LIMIT'],2,'HAVING filters grouped results, while WHERE filters rows before grouping.'],
 ['In database ACID properties, what does the I stand for?',['Integrity','Indexing','Inheritance','Isolation'],3,'Isolation concerns how concurrent transactions are separated from one another.'],
 ['A stack follows which retrieval order?',['Last in, first out','First in, first out','Smallest value first','Random access only'],0,'A stack removes the most recently added item first: LIFO.'],
 ['What does HTTP status 304 indicate in response to a conditional request?',['Permanent redirect','Not modified','Resource deleted','Authentication required'],1,'304 indicates that a cached representation can be reused under the request’s validation conditions.'],
 ['What is the maximum number of bytes used for one Unicode scalar value in UTF-8?',['2','3','4','8'],2,'UTF-8 encodes a Unicode scalar value using one to four bytes. A displayed character may contain multiple scalar values.'],
 ['Binary search over a sorted array has which worst-case comparison complexity?',['O(n)','O(n log n)','O(n²)','O(log n)'],3,'Each comparison approximately halves the remaining search space, giving logarithmic comparison complexity.'],
 ['Which tree family is commonly used to organise database indexes on disk?',['B-tree','Parse tree','Suffix trie only','Decision stump'],0,'B-trees and variants keep many keys per node, reducing the number of disk-page accesses needed for lookup.'],
 ['In static single-assignment form, which construct combines values from different control-flow paths?',['Lambda literal','Phi function','Semaphore','Virtual table'],1,'An SSA phi function selects the appropriate definition depending on the incoming control-flow edge.'],
 ['Under IEEE 754 equality comparison, how does NaN compare with itself?',['Always equal','Always greater','Not equal','Equal only if positive'],2,'NaN is unordered; ordinary equality comparison with NaN is false, including comparison with itself.']
]);
addTrivia('Economics', [
 ['For a Giffen good, which effect outweighs the substitution effect?',['Network effect','Multiplier effect','Wealth signalling effect','Income effect'],3,'A sufficiently strong income effect for an inferior good can outweigh substitution and produce upward-sloping demand.'],
 ['Comparative advantage is determined by which quantity?',['Opportunity cost','Total population','Absolute output alone','Nominal exchange rate alone'],0,'Comparative advantage concerns the opportunity cost of producing one good rather than another.'],
 ['The GDP deflator is calculated as which ratio, multiplied by 100?',['Real GDP / nominal GDP','Nominal GDP / real GDP','Exports / imports','Consumption / investment'],1,'The GDP deflator compares nominal GDP with real GDP for the same period.'],
 ['The monetary-policy trilemma says a country cannot fully combine monetary independence and free capital movement with what?',['A balanced budget','Progressive taxation','A fixed exchange rate','A trade surplus'],2,'The classic trilemma permits at most two of a fixed exchange rate, free capital movement and independent monetary policy.'],
 ['On a standard Lorenz-curve plot, perfect income equality follows which line?',['A horizontal line','A vertical line','A downward diagonal','The 45-degree diagonal'],3,'Perfect equality gives the same cumulative share of income as population, producing the 45-degree diagonal.'],
 ['For an existing fixed-rate bond, a rise in required market yield generally causes its price to do what?',['Fall','Rise','Remain exactly unchanged','Become negative automatically'],0,'Discounting the same promised cash flows at a higher required yield reduces their present value.'],
 ['A market with one buyer facing many sellers is called what?',['Monopoly','Monopsony','Oligopoly','Monopolistic competition'],1,'Monopsony is a single-buyer market structure; monopoly refers to a single seller.'],
 ['Which concept describes an additional cost imposed on third parties outside a market transaction?',['Sunk cost','Consumer surplus','Negative externality','Economy of scale'],2,'A negative externality is an uncompensated cost borne by others, such as pollution affecting nearby residents.'],
 ['In game theory, a Nash equilibrium is a set of strategies in which what is true?',['Every player has the same payoff','Cooperation is guaranteed','Total welfare is maximised','No player benefits by changing strategy alone'],3,'At a Nash equilibrium, each strategy is a best response to the others; it need not maximise collective welfare.'],
 ['The extra output from adding one unit of an input, holding other inputs fixed, is its what?',['Marginal product','Average cost','Total factor productivity','Price elasticity'],0,'Marginal product measures the change in output from an incremental change in one input.']
]);
addTrivia('Language', [
 ['The vowel changes in sing–sang–sung are an example of what?',['Metathesis','Ablaut','Apocope','Epenthesis'],1,'Ablaut is a systematic alternation of vowel quality within related grammatical forms.'],
 ['The relationship between go and its past tense went illustrates what?',['Assimilation','Reduplication','Suppletion','Palatalisation'],2,'Suppletion uses a form from a historically different root to fill part of a grammatical paradigm.'],
 ['A hapax legomenon is a word that occurs how often in a specified corpus?',['Never','Exactly twice','At least a hundred times','Once'],3,'A hapax legomenon occurs once in the text or corpus being considered.'],
 ['Which language is generally classified as a language isolate?',['Basque','Welsh','Finnish','Albanian'],0,'Basque has no demonstrated genealogical relationship with another living language.'],
 ['In an ergative–absolutive system, the subject of an intransitive verb patterns with what?',['The agent of a transitive verb','The object of a transitive verb','Only possessors','Only indirect objects'],1,'The intransitive subject and transitive object share absolutive alignment; the transitive agent is ergative.'],
 ['Which IPA symbol represents a glottal stop?',['ŋ','θ','ʔ','ʃ'],2,'The symbol ʔ represents a glottal stop, produced by closing and releasing the vocal folds.'],
 ['The initial sound in the English word this is usually described as what?',['Voiceless dental fricative','Voiced alveolar stop','Voiceless alveolar fricative','Voiced dental fricative'],3,'The initial consonant is usually /ð/, a voiced dental fricative.'],
 ['A grammatical dual number refers specifically to how many?',['Two','Three','Any small group','An unspecified plural'],0,'Dual number distinguishes exactly two from singular and plural.'],
 ['Calling the monarchy the Crown is an example of which figure of speech?',['Anaphora','Metonymy','Oxymoron','Litotes'],1,'Metonymy substitutes something associated with an entity, such as the Crown for the monarchy.'],
 ['A language that builds words with relatively separable affixes, each often expressing one function, is described as what?',['Isolating','Fusional','Agglutinative','Tonal'],2,'Agglutinative morphology combines sequences of relatively distinct morphemes, as in many forms of Turkish.']
]);
addTrivia('Mythology', [
 ['In Greek mythology, who is the mother of the nine Muses?',['Hera','Demeter','Leto','Mnemosyne'],3,'Mnemosyne, associated with memory, is the mother of the nine Muses by Zeus.'],
 ['The world tree Yggdrasil is traditionally described as which type of tree?',['Ash','Oak','Yew','Cedar'],0,'In traditional Norse accounts, Yggdrasil is the immense ash tree linking the worlds.'],
 ['Which Egyptian deity is especially associated with writing and scribes?',['Sobek','Thoth','Anubis','Set'],1,'Thoth is associated with writing, knowledge and scribal activity.'],
 ['Enkidu is the companion of which Mesopotamian hero?',['Atrahasis','Etana','Gilgamesh','Adapa'],2,'Enkidu becomes Gilgamesh’s companion in the Epic of Gilgamesh.'],
 ['Which Roman god is associated with doorways, beginnings and transitions?',['Vulcan','Mercury','Saturn','Janus'],3,'Janus is associated with beginnings and passageways and is commonly depicted with two faces.'],
 ['Garuda is the traditional mount of which Hindu deity?',['Vishnu','Shiva','Ganesha','Brahma'],0,'Garuda, a great bird-like being, is the vahana or mount of Vishnu.'],
 ['In Japanese mythology, Amaterasu is associated primarily with what?',['The moon','The sun','The sea','Thunder'],1,'Amaterasu is the sun deity in Japanese mythology.'],
 ['The name Quetzalcoatl is commonly translated as what?',['Smoking mirror','Hummingbird of the south','Feathered serpent','Lord of the rain'],2,'Quetzalcoatl is the feathered-serpent deity known in Mesoamerican traditions.'],
 ['Which river of the Greek underworld is associated with forgetfulness?',['Styx','Acheron','Phlegethon','Lethe'],3,'Lethe is associated with forgetting; drinking from its waters is said to cause loss of memory.'],
 ['Which Greek deity is associated with metalworking and the forge?',['Hephaestus','Hermes','Ares','Apollo'],0,'Hephaestus is the divine craftsman and god of the forge in Greek mythology.']
]);

function seededTriviaRandom(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function triviaShuffle(items, random) {
  const copy = [...items];
  for (let i=copy.length-1;i>0;i--) { const j=Math.floor(random()*(i+1)); [copy[i],copy[j]]=[copy[j],copy[i]]; }
  return copy;
}
function buildDailyTrivia(dayNumber) {
  const categories=[...new Set(triviaBank.map(q=>q[4]))];
  const random=seededTriviaRandom(dayNumber);
  const pools=categories.map(category=>triviaShuffle(triviaBank.filter(q=>q[4]===category),random));
  const selected=pools.map(pool=>pool.shift());
  for(let i=0;selected.length<20;i++) selected.push(pools[(dayNumber+i)%categories.length].shift());
  return triviaShuffle(selected,random).map(q=>{
    const choices=triviaShuffle(q[1].map((text,i)=>({text,correct:i===q[2]})),random);
    return [q[0],choices.map(c=>c.text),choices.findIndex(c=>c.correct),q[3],q[4],q[5]];
  });
}
