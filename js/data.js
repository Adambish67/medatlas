// MedAtlas question bank.
//
// EDITORIAL RULES
// 1. Every Journey question needs an objectively defensible, closed answer set
//    (an official list, a certification register, a named set in the prompt).
// 2. Journey questions need at least 8 valid countries.
// 3. Countries are ISO 3166-1 alpha-2 codes and use present-day borders.
// 4. Rarity tiers are editorial estimates until real player data replaces them.
// 5. Mystery Case clues run from obscure to obvious; clue 6 is nearly a giveaway.

export const TIERS = {
  familiar:  { label: 'Familiar',  km: 500,  color: '#57bb62', emoji: '🟩' },
  uncommon:  { label: 'Uncommon',  km: 1500, color: '#4aa3df', emoji: '🟦' },
  rare:      { label: 'Rare',      km: 3000, color: '#a46be0', emoji: '🟪' },
  legendary: { label: 'Legendary', km: 5000, color: '#ffc531', emoji: '🟨' },
};
export const TIER_ORDER = ['familiar', 'uncommon', 'rare', 'legendary'];

const WHO_MALARIA = 'https://www.who.int/teams/global-malaria-programme/elimination/countries-and-territories-certified-malaria-free-by-who';
const nobel = y => `https://www.nobelprize.org/prizes/medicine/${y}/summary/`;

// ───────────────────────── JOURNEY (Farflung-style) ─────────────────────────
export const JOURNEY = [
  {
    id: 'ebola-2014', cat: 'Outbreaks', icon: 'biohazard',
    prompt: 'Pin a country that recorded at least one *Ebola* case during the 2014–2016 West Africa outbreak.',
    familiar: 'GN LR SL', uncommon: 'NG US', rare: 'ML SN GB ES', legendary: 'IT',
    note: 'The outbreak began in Guinea in December 2013 and caused over 28,600 cases and 11,300 deaths. Nigeria and Senegal contained imported chains; the US, UK, Spain and Italy recorded imported or healthcare-worker cases.',
    source: ['WHO', 'https://www.who.int/emergencies/situations/ebola-outbreak-2014-2016-West-Africa'],
  },
  {
    id: 'malaria-free', cat: 'Elimination', icon: 'mosquito',
    prompt: 'Pin a country that WHO certified *malaria-free* between 2010 and 2024.',
    familiar: 'CN LK AR', uncommon: 'EG MA PY DZ SV', rare: 'UZ KG AM MV AZ', legendary: 'TM TJ BZ CV',
    note: 'Morocco and Turkmenistan (2010), Armenia (2011), Maldives (2015), Sri Lanka and Kyrgyzstan (2016), Paraguay and Uzbekistan (2018), Algeria and Argentina (2019), China and El Salvador (2021), Azerbaijan, Tajikistan and Belize (2023), Cabo Verde and Egypt (2024). Certification needs at least three straight years without local transmission.',
    source: ['WHO malaria-free register', WHO_MALARIA],
  },
  {
    id: 'chagas', cat: 'Tropical medicine', icon: 'bug',
    prompt: 'Pin an independent country where *Chagas disease* is endemic.',
    familiar: 'BR MX AR BO', uncommon: 'CO PE VE PY CL EC', rare: 'GT HN SV NI CR PA', legendary: 'BZ GY SR UY',
    note: 'Chagas disease (Trypanosoma cruzi) spreads mainly through triatomine "kissing bugs". It is endemic in 21 continental Latin American countries and territories. The 21st, French Guiana, belongs to France and is excluded here.',
    source: ['WHO fact sheet', 'https://www.who.int/news-room/fact-sheets/detail/chagas-disease-(american-trypanosomiasis)'],
  },
  {
    id: 'searo', cat: 'Global health', icon: 'globe',
    prompt: 'Pin a member state of WHO’s *South-East Asia Region* in 2024.',
    familiar: 'IN TH ID', uncommon: 'BD LK NP MM', rare: 'BT MV TL', legendary: 'KP',
    note: 'WHO regions follow politics, not maps. North Korea belonged to this region (office: New Delhi) while South Korea sat in the Western Pacific. Malaysia, Vietnam and the Philippines are Western Pacific too.',
    source: ['WHO SEARO', 'https://www.who.int/southeastasia'],
  },
  {
    id: 'trachoma', cat: 'Elimination', icon: 'eye',
    prompt: 'Pin one of the first 15 countries WHO validated for eliminating *trachoma* as a public health problem.',
    familiar: 'CN MX MA', uncommon: 'GH IR NP SA KH', rare: 'MM GM LA OM', legendary: 'TG MW VU',
    note: 'Oman was first (2012); Malawi became the 15th in September 2022. Elimination as a public health problem means falling below set thresholds of active trachoma and trichiasis, not zero infections.',
    source: ['WHO', 'https://www.who.int/news/item/21-09-2022-malawi-eliminates-trachoma-as-a-public-health-problem'],
  },
  {
    id: 'nobel-birthplace', cat: 'Nobel laureates', icon: 'medal',
    prompt: 'Pin the present-day country where a *Nobel laureate in Physiology or Medicine* was born.',
    familiar: 'US GB DE FR SE',
    uncommon: 'CH AT JP AU DK IT CA BE NL RU',
    rare: 'HU ES ZA AR PL CN IN PT NO IE CZ',
    legendary: 'UA BR VE NZ FI PK RO LT LU LB ID',
    note: 'Ronald Ross (malaria, 1902) was born in India, Max Theiler (yellow fever vaccine, 1951) in South Africa, Willem Einthoven (ECG, 1924) in Java, Peter Medawar (transplant immunology, 1960) in Brazil and Ardem Patapoutian (touch receptors, 2021) in Lebanon. Paul Ehrlich and Emil von Behring were born in towns that are now in Poland.',
    source: ['Nobel Prize', 'https://www.nobelprize.org/prizes/lists/all-nobel-laureates-in-physiology-or-medicine/'],
  },
  {
    id: 'meningitis-belt', cat: 'Epidemiology', icon: 'biohazard',
    prompt: 'Pin one of the 26 countries in Africa’s *meningitis belt*.',
    familiar: 'NG NE BF ML TD', uncommon: 'SN ET SD GH CM', rare: 'BJ TG GN CI GM GW MR ER SS', legendary: 'CF CD KE UG RW BI TZ',
    note: 'The belt stretches from Senegal to Ethiopia. Dry-season dust and wind drive meningococcal epidemics. MenAfriVac, rolled out across the belt from 2010, nearly wiped out serogroup A epidemics.',
    source: ['WHO fact sheet', 'https://www.who.int/news-room/fact-sheets/detail/meningitis'],
  },
  {
    id: 'tb-high-burden', cat: 'Infectious disease', icon: 'lungs',
    prompt: 'Pin a country on WHO’s 2021–2025 list of 30 *high tuberculosis burden* countries.',
    familiar: 'IN CN ID PH PK NG ZA', uncommon: 'BD CD ET MM VN KE MZ TH', rare: 'AO BR KP PG TZ UG ZM', legendary: 'CF CG GA LS LR MN NA SL',
    note: 'Eight countries (India, Indonesia, China, the Philippines, Pakistan, Nigeria, Bangladesh and DR Congo) account for about two-thirds of the world’s TB cases. Gabon, Mongolia and Uganda joined the list for 2021–2025.',
    source: ['WHO Global TB Programme', 'https://www.who.int/teams/global-tuberculosis-programme/data'],
  },
  {
    id: 'lassa', cat: 'Tropical medicine', icon: 'rat',
    prompt: 'Pin a country where WHO lists *Lassa fever* as endemic.',
    familiar: 'NG SL LR', uncommon: 'GN', rare: 'BJ GH', legendary: 'TG ML',
    note: 'Named after the town of Lassa in Nigeria, where it was identified in 1969. The reservoir is the multimammate rat (Mastomys natalensis); people usually catch it from food or surfaces soiled by rodent urine or droppings.',
    source: ['WHO fact sheet', 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever'],
  },
  {
    id: 'hbhi', cat: 'Malaria', icon: 'mosquito',
    prompt: 'Pin one of the 11 countries in WHO’s *“High Burden to High Impact”* malaria initiative.',
    familiar: 'NG CD IN', uncommon: 'UG MZ BF TZ', rare: 'ML NE CM GH',
    note: 'Launched in 2018 by WHO and the RBM Partnership, it targeted the 11 countries carrying about 70% of the world’s malaria burden: ten in sub-Saharan Africa, plus India.',
    source: ['WHO', 'https://www.who.int/publications/i/item/WHO-CDS-GMP-2018.25'],
  },
  {
    id: 'yellow-fever-americas', cat: 'Tropical medicine', icon: 'mosquito',
    prompt: 'Pin an independent country in the Americas that WHO lists with *yellow fever* transmission risk.',
    familiar: 'BR CO PE', uncommon: 'VE BO EC', rare: 'AR PY PA GY SR', legendary: 'TT',
    note: 'WHO lists 13 countries and territories in the Americas (the 13th is French Guiana). Trinidad and Tobago is the only Caribbean island nation on the list. Max Theiler’s 17D vaccine, from 1937, is still in use.',
    source: ['WHO fact sheet', 'https://www.who.int/news-room/fact-sheets/detail/yellow-fever'],
  },
  {
    id: 'polio-2014', cat: 'Eradication', icon: 'syringe',
    prompt: 'Pin a country that reported a *wild poliovirus* case in 2014.',
    familiar: 'PK AF NG', uncommon: 'SO SY IQ', rare: 'CM ET GQ',
    note: 'In May 2014 WHO declared the international spread of polio a Public Health Emergency of International Concern. Pakistan alone reported 306 cases that year. Africa’s last wild case came in Nigeria in 2016.',
    source: ['Global Polio Eradication Initiative', 'https://polioeradication.org/'],
  },
  {
    id: 'mpox-endemic', cat: 'Outbreaks', icon: 'biohazard',
    prompt: 'Pin one of the 11 countries WHO listed in 2022 as having reported endemic human *mpox*.',
    familiar: 'CD NG', uncommon: 'CF CM CG', rare: 'GA CI LR SL', legendary: 'BJ SS',
    note: 'Human mpox was first identified in DR Congo in 1970. Ghana had detected the virus only in animals, so it is not counted here. Clade I outbreaks spread more widely from 2023.',
    source: ['WHO fact sheet', 'https://www.who.int/news-room/fact-sheets/detail/mpox'],
  },
  {
    id: 'emro', cat: 'Global health', icon: 'globe',
    prompt: 'Pin a member of WHO’s *Eastern Mediterranean Region*.',
    familiar: 'EG SA IR PK', uncommon: 'IQ JO SY LB AE AF YE', rare: 'KW QA BH OM LY TN MA', legendary: 'SO DJ SD PS',
    note: 'The region has 22 members from Morocco to Pakistan, with its office in Cairo. Algeria and Mauritania belong to the African Region, while Israel and Türkiye are in the European Region.',
    source: ['WHO EMRO', 'https://www.emro.who.int/countries.html'],
  },
  {
    id: 'drug-discovery', cat: 'Drug discovery', icon: 'pill',
    prompt: 'Pin the country where one of these was discovered: *penicillin · insulin · aspirin · the first statin · artemisinin · lithium for mania · chlorpromazine · Prontosil · norethisterone*.',
    familiar: 'GB DE CA', uncommon: 'FR CN', rare: 'JP AU', legendary: 'MX',
    note: 'Penicillin (London, 1928), insulin (Toronto, 1921), aspirin (Bayer, 1897) and Prontosil (Bayer, 1932), the first statin (Akira Endo at Sankyo, 1973), artemisinin (Project 523, 1972), lithium (John Cade, Melbourne, 1949), chlorpromazine (Paris, 1952) and norethisterone (Luis Miramontes, Mexico City, 1951).',
    source: ['Nobel Prize: Tu Youyou', nobel(2015)],
  },
  {
    id: 'virus-places', cat: 'Microbiology', icon: 'virus',
    prompt: 'Pin the country containing the place one of these viruses is named after: *Ebola · Marburg · Lassa · Zika · West Nile · Nipah · Hendra · Norwalk · Coxsackie · Hantaan · Junín · Machupo*.',
    familiar: 'CD DE UG', uncommon: 'NG US MY AU', rare: 'KR AR BO',
    note: 'The Ebola River (DR Congo), Marburg (Germany), Lassa (Nigeria), Zika Forest and West Nile district (Uganda), Sungai Nipah (Malaysia), Hendra (Brisbane), Norwalk, Ohio and Coxsackie, New York (US), the Hantan River (South Korea), Junín (Argentina) and the Machupo River (Bolivia).',
    source: ['WHO fact sheets', 'https://www.who.int/news-room/fact-sheets'],
  },
];

// ─────────────────────── MYSTERY CASE (Worldle-style) ───────────────────────
// a: answer · c: six clues, obscure → obvious · s: source
export const CASES = [
  { a: 'CN', s: nobel(2015), c: [
    'A 4th-century handbook by Ge Hong advised soaking sweet wormwood in cold water to treat fevers.',
    'Project 523, a secret 1967 military program, mined that old text for a new antimalarial.',
    'The result, artemisinin, won Tu Youyou the 2015 Nobel Prize in Physiology or Medicine.',
    'SARS first emerged in this country’s Guangdong province in late 2002.',
    'WHO certified it malaria-free in 2021. In the 1940s it reported 30 million cases a year.',
    'Its capital is Beijing.'] },
  { a: 'UG', s: 'https://www.who.int/news-room/fact-sheets/detail/zika-virus', c: [
    'Surgeon Denis Burkitt described a fast-growing childhood lymphoma here in 1958.',
    'West Nile virus was first isolated here in 1937, from a woman in the district that gave it its name.',
    'Zika virus was discovered here in 1947, in a monkey in a forest near Entebbe.',
    'The Bundibugyo species of ebolavirus is named after one of its districts.',
    'It is landlocked and shares Lake Victoria with Kenya and Tanzania.',
    'Its capital is Kampala.'] },
  { a: 'CD', s: 'https://www.who.int/news-room/fact-sheets/detail/ebola-virus-disease', c: [
    'The oldest confirmed HIV-1 sample, “ZR59”, came from a man in this country’s capital in 1959.',
    'The first recorded human mpox case was a 9-month-old boy here in 1970.',
    'A 1976 outbreak at the Yambuku mission hospital revealed a new hemorrhagic fever.',
    'Scientists named that virus after a nearby river so the town would not carry the stigma.',
    'It is Africa’s second-largest country by area.',
    'Its capital is Kinshasa.'] },
  { a: 'BR', s: 'https://www.who.int/news-room/fact-sheets/detail/chagas-disease-(american-trypanosomiasis)', c: [
    'In 1904 its capital at the time rioted against compulsory smallpox vaccination: the “Vaccine Revolt”.',
    'Peter Medawar, a founder of transplant immunology, was born here.',
    'In 1909 physician Carlos Chagas described a whole new disease here: parasite, vector and symptoms.',
    'In 2015 a surge of microcephaly here was linked to Zika virus.',
    'Its 1988 constitution created SUS, one of the largest public health systems in the world.',
    'It is the largest country in South America.'] },
  { a: 'IN', s: nobel(1902), c: [
    'The Sushruta Samhita, an ancient surgical text from here, describes reconstructing noses.',
    'Waldemar Haffkine ran cholera vaccine trials here in the 1890s and made a plague vaccine in Bombay in 1897.',
    'On 20 August 1897 Ronald Ross found malaria parasites in a mosquito here, now marked as World Mosquito Day.',
    'Its last wild polio case was a girl in Howrah, West Bengal, in January 2011.',
    'It is the world’s most populous country.',
    'Its capital is New Delhi.'] },
  { a: 'ZA', s: nobel(1951), c: [
    'Two medicine Nobel laureates born here pioneered the yellow fever vaccine and the CT scanner.',
    'Sydney Brenner, who helped crack the genetic code and made C. elegans a model organism, was born here.',
    'It runs the world’s largest HIV treatment program.',
    'On 3 December 1967 Christiaan Barnard performed the first human heart transplant here.',
    'It sits at the southern tip of Africa.',
    'It has three capitals: Pretoria, Cape Town and Bloemfontein.'] },
  { a: 'JP', s: nobel(2012), c: [
    'Kiyoshi Shiga discovered the dysentery bacillus here in 1897. Shigella is named after him.',
    'Hakaru Hashimoto, born here, described autoimmune thyroiditis in 1912.',
    'A 1956 outbreak of mercury poisoning from factory wastewater is named after one of its cities, Minamata.',
    'Tomisaku Kawasaki described a childhood vasculitis here in 1967.',
    'Shinya Yamanaka won the 2012 Nobel for reprogramming adult cells into stem cells.',
    'Its capital is Tokyo.'] },
  { a: 'PE', s: 'https://en.wikipedia.org/wiki/Daniel_Alcides_Carri%C3%B3n', c: [
    'Each 5 October it marks its Day of Medicine, honoring a student who died after injecting himself with infected blood.',
    'That student proved two local illnesses were one infection, now called Carrión’s disease (bartonellosis).',
    'Inca-era skulls from here show some of the most successful ancient skull surgery (trepanation) known.',
    'The 1991 Latin American cholera epidemic began on its Pacific coast.',
    'The cinchona tree, the source of quinine, appears on its coat of arms.',
    'Its capital is Lima.'] },
  { a: 'CU', s: 'https://www.who.int/news/item/30-06-2015-who-validates-elimination-of-mother-to-child-transmission-of-hiv-and-syphilis-in-cuba', c: [
    'In 1881, physician Carlos Finlay proposed here that mosquitoes spread yellow fever.',
    'In 1900 Walter Reed’s US Army commission confirmed the idea with experiments here.',
    'In 2015 it became the first country WHO validated for ending mother-to-child transmission of HIV and syphilis.',
    'Its Finlay Institute developed one of the first meningococcal B vaccines in the 1980s.',
    'It has one of the highest numbers of doctors per person in the world.',
    'It is the largest Caribbean island. Its capital is Havana.'] },
  { a: 'PA', s: 'https://en.wikipedia.org/wiki/William_C._Gorgas', c: [
    'A French effort to dig a waterway here collapsed in the 1880s. Around 22,000 workers died, mostly of yellow fever and malaria.',
    'From 1904, US Army physician William Gorgas led a war on mosquitoes here.',
    'By 1906 yellow fever had been wiped out of the construction zone.',
    'The Gorgas Memorial Institute, a tropical medicine research center, is in its capital.',
    'It is the narrow link between Central and South America.',
    'Its famous canal joins the Atlantic and Pacific oceans.'] },
  { a: 'MG', s: 'https://www.who.int/news-room/fact-sheets/detail/plague', c: [
    'The rosy periwinkle, source of the cancer drugs vincristine and vinblastine, grows wild only here.',
    'It is one of the last strongholds of human plague, with cases reported nearly every year.',
    'In 2017 it suffered a large urban outbreak of pneumonic plague.',
    'Around 90% of its wildlife, including lemurs, lives nowhere else on Earth.',
    'It is a large island nation in the Indian Ocean, off southeast Africa.',
    'Its capital is Antananarivo.'] },
  { a: 'NG', s: 'https://www.who.int/news-room/fact-sheets/detail/lassa-fever', c: [
    'In 1969 a missionary nurse fell ill in a small town here, revealing a new hemorrhagic fever.',
    'That disease is named after the town and is carried by the multimammate rat.',
    'In 2014 Dr Ameyo Adadevoh stopped Ebola spreading in its largest city, at the cost of her life.',
    'Africa’s last wild poliovirus case was reported here, in 2016.',
    'It is Africa’s most populous country.',
    'Its capital is Abuja.'] },
  { a: 'MX', s: 'https://www.who.int/news-room/fact-sheets/detail/trachoma', c: [
    'Wild yams harvested here (barbasco) were the raw material for the first mass-produced steroid hormones.',
    'In 1951 chemist Luis Miramontes made norethisterone here, an early progestin for birth control pills.',
    'In 2015 it became the third country WHO verified free of river blindness.',
    'In 2017 it became the first country in the Americas to eliminate trachoma.',
    'The 2009 H1N1 flu pandemic was first recognized in outbreaks here.',
    'Its capital is Mexico City.'] },
  { a: 'GB', s: 'https://en.wikipedia.org/wiki/1854_Broad_Street_cholera_outbreak', c: [
    'The world’s last smallpox death happened here in 1978, after an infection caught from a lab.',
    'The first baby conceived by IVF, Louise Brown, was born here in 1978.',
    'In 1854 John Snow traced a cholera outbreak to the Broad Street water pump.',
    'In 1796 Edward Jenner inoculated James Phipps with cowpox in Berkeley.',
    'Its tax-funded National Health Service launched in 1948.',
    'Its capital is London.'] },
  { a: 'DE', s: 'https://www.who.int/campaigns/world-tb-day', c: [
    'Marburg virus is named after a city here, where lab workers caught it from imported monkeys in 1967.',
    'In 1883 Otto von Bismarck created the world’s first national social health insurance here.',
    'Felix Hoffmann at Bayer made pure acetylsalicylic acid, sold as aspirin, here in 1897.',
    'Wilhelm Röntgen discovered X-rays in Würzburg in 1895.',
    'On 24 March 1882 Robert Koch announced the tuberculosis bacillus here, now World TB Day.',
    'Its capital is Berlin.'] },
  { a: 'CA', s: 'https://www.nobelprize.org/prizes/medicine/1923/summary/', c: [
    'Powassan virus is named after a town here where a boy died of encephalitis in 1958.',
    'Its 1984 Health Act guarantees publicly funded hospital and physician care.',
    'In 2003 its largest city had the biggest SARS outbreak outside Asia.',
    'Wilder Penfield mapped the human cortex at the neurological institute he founded in Montreal.',
    'Frederick Banting and Charles Best discovered insulin in Toronto in 1921.',
    'Its capital is Ottawa.'] },
  { a: 'SO', s: 'https://www.who.int/health-topics/smallpox', c: [
    'In October 1977 a hospital cook here became the last person on Earth to catch smallpox naturally.',
    'That man, Ali Maow Maalin, later worked as a polio vaccinator.',
    'Two years of surveillance followed before WHO declared smallpox eradicated in 1980.',
    'It has the longest coastline of mainland Africa.',
    'It forms the tip of the Horn of Africa.',
    'Its capital is Mogadishu.'] },
  { a: 'HT', s: 'https://www.pih.org/country/haiti', c: [
    'Paul Farmer’s Partners In Health began its work in the village of Cange here.',
    'In 2010 cholera arrived here for the first time in about a century. The UN later admitted a role.',
    'In 1804 it became the first independent Black republic.',
    'A devastating earthquake struck near its capital in January 2010.',
    'It shares the island of Hispaniola with the Dominican Republic.',
    'Its capital is Port-au-Prince.'] },
  { a: 'MY', s: 'https://www.who.int/news-room/fact-sheets/detail/nipah-virus', c: [
    'Plasmodium knowlesi, a monkey malaria, is now the main cause of human malaria in its Borneo states.',
    'In 1998–99 a new virus jumped from pigs to farmers here and killed over 100 people.',
    'That virus is named after the village of Sungai Nipah.',
    'Its capital’s skyline includes the Petronas Twin Towers.',
    'It is split between the Malay Peninsula and the island of Borneo.',
    'Its capital is Kuala Lumpur.'] },
  { a: 'AU', s: 'https://www.nobelprize.org/prizes/medicine/2005/summary/', c: [
    'In 1949 psychiatrist John Cade reported here that lithium calms mania.',
    'Its “Slip! Slop! Slap!” campaign (1981) became a model for skin cancer prevention.',
    'In 1984 Barry Marshall drank Helicobacter pylori in Perth to prove it causes gastritis.',
    'A 1994 outbreak among racehorses in a Brisbane suburb revealed Hendra virus.',
    'Howard Florey, who turned penicillin into a usable drug, was born in Adelaide.',
    'Its capital is Canberra.'] },
  { a: 'EG', s: 'https://www.who.int/news/item/20-10-2024-egypt-is-certified-malaria-free-by-who', c: [
    'The Ebers Papyrus, among the oldest medical texts (around 1550 BCE), comes from here.',
    'Theodor Bilharz discovered the blood fluke Schistosoma at a hospital here in 1851.',
    'Mass anti-schistosomiasis injections here (1960s–80s), given with reused needles, spread hepatitis C widely.',
    'From 2018 its “100 Million Healthy Lives” campaign screened tens of millions of people for hepatitis C.',
    'WHO certified it malaria-free in 2024.',
    'Its capital, Cairo, hosts WHO’s Eastern Mediterranean office.'] },
  { a: 'ID', s: 'https://www.nobelprize.org/prizes/medicine/1929/summary/', c: [
    'Christiaan Eijkman’s chickens in Batavia showed polished rice causes beriberi, a step toward discovering vitamins.',
    'Willem Einthoven, inventor of the electrocardiogram, was born in its city of Semarang.',
    'The seventh cholera pandemic began on its island of Sulawesi in 1961.',
    'In the 2000s it reported more human H5N1 bird flu deaths than any other country.',
    'It is the world’s largest archipelagic country.',
    'Its largest city, Jakarta, was once called Batavia.'] },
  { a: 'TZ', s: 'https://www.who.int/news-room/fact-sheets/detail/chikungunya', c: [
    'Chikungunya was first described during a 1952 outbreak on its Makonde Plateau.',
    'The name comes from a Makonde word meaning “that which bends up”.',
    'The Ifakara Health Institute here is a leading center for malaria research.',
    'Its territory includes the Zanzibar archipelago.',
    'It is home to Kilimanjaro, Africa’s highest mountain.',
    'Its capital is Dodoma.'] },
  { a: 'AR', s: 'https://www.nobelprize.org/prizes/medicine/1947/summary/', c: [
    'Bernardo Houssay won Latin America’s first science Nobel (1947) for his work on pituitary hormones.',
    'César Milstein, co-inventor of monoclonal antibodies, was born here.',
    'René Favaloro, a pioneer of coronary bypass surgery, was born in La Plata.',
    'A rodent-borne hemorrhagic fever here is named after the city of Junín.',
    'WHO certified it malaria-free in 2019.',
    'Its capital is Buenos Aires.'] },
  { a: 'SE', s: 'https://www.nobelprize.org/prizes/medicine/2022/summary/', c: [
    'In 1958 Arne Larsson received the first fully implanted pacemaker here.',
    'Nils Bohlin of Volvo invented the three-point seat belt here in 1959.',
    'Neurosurgeon Lars Leksell invented the Gamma Knife here.',
    'Svante Pääbo, born here, won the 2022 Nobel for sequencing the Neanderthal genome.',
    'Its Karolinska Institutet chooses the Nobel Prize in Physiology or Medicine.',
    'Its capital is Stockholm.'] },
  { a: 'TR', s: 'https://en.wikipedia.org/wiki/Beh%C3%A7et%27s_disease', c: [
    'Ancient Pergamon, birthplace of the physician Galen, lies within its borders.',
    'In 1717 Lady Mary Wortley Montagu watched smallpox variolation here and took the practice to Britain.',
    'Dermatologist Hulusi Behçet described a vasculitis here in 1937.',
    'Aziz Sancar, born here, shared the 2015 Nobel in Chemistry for mapping DNA repair.',
    'Its largest city, Istanbul, spans Europe and Asia.',
    'Its capital is Ankara.'] },
  { a: 'VN', s: 'https://en.wikipedia.org/wiki/Carlo_Urbani', c: [
    'Alexandre Yersin, co-discoverer of the plague bacillus, founded a Pasteur Institute here and is buried here.',
    'In 2003 WHO doctor Carlo Urbani raised the alarm about SARS from a hospital in its capital. He died of the disease weeks later.',
    'It was the first country taken off WHO’s list of SARS-affected areas.',
    'It is a long S-shaped country on the South China Sea.',
    'Its largest city is Ho Chi Minh City.',
    'Its capital is Hanoi.'] },
  { a: 'IT', s: 'https://www.nobelprize.org/prizes/medicine/1906/summary/', c: [
    'Bernardino Ramazzini, the father of occupational medicine, was born here.',
    'Camillo Golgi’s “black reaction” stain first revealed whole nerve cells here.',
    'Rita Levi-Montalcini, who discovered nerve growth factor, was born in Turin.',
    'The word “malaria” comes from its language: mala aria, “bad air”.',
    'Venice gave us “quarantine”, from quaranta giorni, the 40 days ships waited offshore.',
    'Its capital is Rome.'] },
  { a: 'GR', s: 'https://en.wikipedia.org/wiki/Georgios_Papanikolaou', c: [
    'Georgios Papanicolaou, inventor of the Pap smear, was born here.',
    'The rod of Asclepius, medicine’s symbol, comes from its mythology.',
    'Words like “epidemic”, “diagnosis” and “therapy” come from its language.',
    'The Hippocratic Oath is named after one of its physicians.',
    'Hippocrates was born on its island of Kos around 460 BCE.',
    'Its capital is Athens.'] },
  { a: 'FR', s: 'https://www.nobelprize.org/prizes/medicine/2008/summary/', c: [
    'In 1816 René Laennec invented the stethoscope here, starting with a rolled-up paper tube.',
    'Chlorpromazine, the first antipsychotic, was developed here in the early 1950s.',
    'In 1885 Louis Pasteur gave the first rabies vaccine to nine-year-old Joseph Meister.',
    'Scientists at its Pasteur Institute identified HIV in 1983.',
    'Jean-Martin Charcot built modern neurology at the Salpêtrière hospital.',
    'Its capital is Paris.'] },
  { a: 'DZ', s: 'https://www.nobelprize.org/prizes/medicine/1907/summary/', c: [
    'In 1880 army doctor Alphonse Laveran first saw malaria parasites in a soldier’s blood here.',
    'Albert Camus set his novel “The Plague” in its city of Oran.',
    'WHO certified it malaria-free in 2019.',
    'Most of it lies within the Sahara.',
    'It is Africa’s largest country by area.',
    'Its capital is Algiers.'] },
  { a: 'BD', s: 'https://www.icddrb.org/', c: [
    'In 1975 toddler Rahima Banu on Bhola Island was the last person to catch variola major smallpox naturally.',
    'Its Cholera Research Laboratory (now icddr,b), founded in 1960, helped prove oral rehydration solution works.',
    'In 2023 it became the first country validated for eliminating kala-azar as a public health problem.',
    'It lies on the world’s largest river delta, formed by the Ganges and Brahmaputra.',
    'It became independent from Pakistan in 1971.',
    'Its capital is Dhaka.'] },
  { a: 'KE', s: 'https://www.who.int/news-room/fact-sheets/detail/rift-valley-fever', c: [
    'Rift Valley fever was first identified here, in sheep, in 1931.',
    'Its KEMRI–Wellcome research program in Kilifi is a hub for malaria and child health research.',
    'From 2019 it was one of three countries to pilot RTS,S, the first malaria vaccine.',
    'It straddles the equator on Africa’s east coast.',
    'Its highest mountain shares the country’s name.',
    'Its capital is Nairobi.'] },
  { a: 'CH', s: 'https://www.icrc.org/en/who-we-are/history', c: [
    'Paracelsus, who taught that “the dose makes the poison”, was born here.',
    'Albert Hofmann first made LSD at Sandoz in Basel and discovered its effects in 1943.',
    'Henry Dunant founded the Red Cross movement here in 1863.',
    'Its flag, colors reversed, became the Red Cross emblem.',
    'WHO’s headquarters are in Geneva.',
    'Its capital is Bern.'] },
  { a: 'NL', s: 'https://www.nobelprize.org/prizes/medicine/1924/summary/', c: [
    'In 1943, during wartime occupation, Willem Kolff built the first working dialysis machine here.',
    'In 2002 it became the first country to legalize euthanasia under strict conditions.',
    'Willem Einthoven developed the electrocardiogram in Leiden.',
    'Antonie van Leeuwenhoek first saw bacteria through his handmade microscopes in Delft.',
    'About a quarter of the country lies below sea level.',
    'Its capital is Amsterdam.'] },
  { a: 'AT', s: 'https://www.nobelprize.org/prizes/medicine/1930/summary/', c: [
    'In 1847 Ignaz Semmelweis showed that handwashing slashed childbed fever at its capital’s General Hospital.',
    'Karl Landsteiner discovered the ABO blood groups here in 1901.',
    'Hans Asperger described a form of autism here in 1944.',
    'Sigmund Freud developed psychoanalysis here.',
    'It is a landlocked country in the Alps.',
    'Its capital is Vienna.'] },
  { a: 'HU', s: 'https://www.nobelprize.org/prizes/medicine/2023/summary/', c: [
    'Moritz Kaposi, who described Kaposi sarcoma, was born here.',
    'Albert Szent-Györgyi isolated vitamin C from the local paprika.',
    'Ignaz Semmelweis, the “savior of mothers”, was born in Buda.',
    'Katalin Karikó, born here, shared the 2023 Nobel for mRNA vaccine technology.',
    'The Danube splits its capital into two historic halves.',
    'Its capital is Budapest.'] },
];

// Ticker facts for the home screen
export const FACTS = [
  'The word MALARIA comes from Italian “mala aria”: bad air.',
  'QUARANTINE comes from the Venetian “quaranta giorni”: 40 days.',
  'WORLD TB DAY (24 March) marks Robert Koch’s 1882 announcement.',
  'WORLD MOSQUITO DAY (20 August) honors Ronald Ross’s 1897 discovery.',
  'Smallpox is the only human disease ever eradicated (1980).',
  'Chikungunya means “that which bends up” in Makonde.',
  'Tu Youyou found artemisinin in a 4th-century text.',
  'The Gorgas campaign wiped yellow fever out of Panama by 1906.',
];

// Build answer maps and validate content at load time
for (const q of JOURNEY) {
  q.key = {};
  for (const t of TIER_ORDER) for (const k of (q[t] || '').split(/\s+/).filter(Boolean)) {
    if (q.key[k]) console.warn('Duplicate answer', q.id, k);
    q.key[k] = t;
  }
  if (Object.keys(q.key).length < 8) console.error('Journey question has < 8 answers:', q.id);
}
for (const c of CASES) if (c.c.length !== 6) console.error('Case needs 6 clues:', c.a);
