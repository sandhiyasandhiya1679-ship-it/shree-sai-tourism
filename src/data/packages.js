/**
 * Editable South India Tour Packages (32 Packages).
 * Note: Pricing is intentionally marked as customizable / on enquiry rather than invented.
 */
export const packageCategories = [
  { id: 'all', label: { en: 'All South India', ta: 'அனைத்து தென்னிந்தியா' } },
  { id: 'tamilnadu-temples', label: { en: 'Tamil Nadu Temples & Heritage', ta: 'தமிழ்நாடு ஆலய & பாரம்பரியம்' } },
  { id: 'hill-stations', label: { en: 'Hill Stations & Waterfalls', ta: 'மலைவாசஸ்தலங்கள் & அருவிகள்' } },
  { id: 'kerala', label: { en: 'Kerala Backwaters & Hills', ta: 'கேரளா படகு இல்லம் & மலைகள்' } },
  { id: 'karnataka', label: { en: 'Karnataka Heritage & Coorg', ta: 'கர்நாடகா & கூர்க்' } },
  { id: 'andhra-coast', label: { en: 'Andhra, Telangana & Coast', ta: 'ஆந்திரா, தெலங்கானா & கடற்கரை' } },
];

export const initialPackages = [
  {
    id: 'thanjavur-navagraha-heritage',
    category: 'tamilnadu-temples',
    destination: {
      en: 'Thanjavur & Navagraha Heritage Circuit',
      ta: 'தஞ்சாவூர் & நவக்கிரக ஆன்மீக சுற்றுலா',
    },
    region: { en: 'Tamil Nadu Temple Trail', ta: 'தமிழ்நாடு ஆலயப் பயணம்' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/thanjavur.jpg',
    description: {
      en: 'A serene spiritual journey covering Thiruvarur Thyagarajar Temple, Brihadeeswarar Big Temple in Thanjavur, and revered Navagraha shrines around Kumbakonam.',
      ta: 'திருவாரூர் தியாகராஜர் கோவில், தஞ்சாவூர் பெரிய கோவில் மற்றும் கும்பகோணம் நவக்கிரகத் தலங்களை உள்ளடக்கிய ஆன்மீகப் பயணம்.',
    },
    highlights: {
      en: [
        'Brihadeeswarar Temple (UNESCO Heritage)',
        'Navagraha Temple Circuit around Kumbakonam',
        'Thiruvarur & Velankanni / Nagoor optional extensions',
        'Flexible pickup from Thiruvarur & nearby hubs',
      ],
      ta: [
        'தஞ்சாவூர் பெரிய கோவில் தரிசனம்',
        'கும்பகோணம் சுற்றியுள்ள நவக்கிரகத் தலங்கள்',
        'திருவாரூர் மற்றும் வேளாங்கண்ணி இணைப்பு வசதி',
        'திருவாரூரிலிருந்து வசதியான பிக்அப்',
      ],
    },
  },
  {
    id: 'rameswaram-madurai-kanyakumari',
    category: 'tamilnadu-temples',
    destination: {
      en: 'Rameswaram, Madurai & Kanyakumari',
      ta: 'இராமேஸ்வரம், மதுரை & கன்னியாகுமரி',
    },
    region: { en: 'Southern Pilgrimage & Coast', ta: 'தென் தமிழக ஆன்மீக & கடற்கரைச் சுற்றுலா' },
    days: 4,
    nights: 3,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/rameswaram.jpg',
    description: {
      en: 'Experience Madurai Meenakshi Amman Temple, Rameswaram Pamban Bridge and Ramanathaswamy Temple, and the unforgettable sunrise at Kanyakumari.',
      ta: 'மதுரை மீனாட்சி அம்மன் கோவில், இராமேஸ்வரம் பாம்பன் பாலம் மற்றும் கன்னியாகுமரி சூரிய உதயத்தை காணும் முழுமையான குடும்பச் சுற்றுலா.',
    },
    highlights: {
      en: [
        'Madurai Meenakshi Temple & Tirumalai Nayakkar Mahal',
        'Rameswaram Pamban Bridge & Dhanushkodi visit',
        'Kanyakumari Vivekananda Rock & Sunrise Point',
        'Customizable for Sedan, Innova Crysta, or Tempo Traveller',
      ],
      ta: [
        'மதுரை மீனாட்சி அம்மன் திருக்கோவில்',
        'பாம்பன் பாலம் மற்றும் தனுஷ்கோடி பயணம்',
        'கன்னியாகுமரி விவேகானந்தர் பாறை & சூரிய உதயம்',
        'குடும்பத்திற்கு ஏற்ற வாகனத் தேர்வு வசதி',
      ],
    },
  },
  {
    id: 'madurai-palani-kodaikanal-spiritual',
    category: 'tamilnadu-temples',
    destination: {
      en: 'Madurai, Palani & Thiruparankundram',
      ta: 'மதுரை, பழனி & திருப்பரங்குன்றம் ஆன்மீகப் பயணம்',
    },
    region: { en: 'Arupadai Veedu & Temple Circuit', ta: 'அறுபடை வீடு & ஆலயச் சுற்றுலா' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/madurai.jpg',
    description: {
      en: 'Dedicated family pilgrimage covering Madurai Meenakshi Temple, Thiruparankundram, Pazhamudircholai, and Palani Murugan Temple.',
      ta: 'மதுரை மீனாட்சி அம்மன் கோவில், திருப்பரங்குன்றம், பழமுதிர்ச்சோலை மற்றும் பழனி முருகன் கோவில் தரிசனப் பயணம்.',
    },
    highlights: {
      en: [
        'Madurai Meenakshi Amman & Alagar Kovil',
        'Thiruparankundram & Pazhamudircholai Murugan shrines',
        'Palani Dandayuthapani Swamy Temple darshan',
        'Senior-friendly pacing and hotel stay support',
      ],
      ta: [
        'மதுரை மீனாட்சி & அழகர் கோவில் தரிசனம்',
        'திருப்பரங்குன்றம் & பழமுதிர்ச்சோலை முருகன் தலங்கள்',
        'பழனி தண்டாயுதபாணி சுவாமி கோவில்',
        'முதியோருக்கு ஏற்ற வசதியான பயணத் திட்டம்',
      ],
    },
  },
  {
    id: 'thiruvarur-kumbakonam-temple-trail',
    category: 'tamilnadu-temples',
    destination: {
      en: 'Thiruvarur, Kumbakonam & Darasuram',
      ta: 'திருவாரூர், கும்பகோணம் & தாராசுரம் ஆலயச் சுற்றுலா',
    },
    region: { en: 'Cauvery Delta Heritage', ta: 'காவிரி டெல்டா பாரம்பரியத் தலங்கள்' },
    days: 2,
    nights: 1,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/thanjavur.jpg',
    description: {
      en: 'Explore Chola architectural masterpieces across Thiruvarur, Swamimalai, Darasuram Airavatesvara Temple, and Kumbakonam Sarangapani Temple.',
      ta: 'திருவாரூர், சுவாமிமலை, தாராசுரம் ஐராவதீஸ்வரர் கோவில் மற்றும் கும்பகோணம் சாரங்கபாணி கோவில்களை இணைக்கும் சிறப்புப் பயணம்.',
    },
    highlights: {
      en: [
        'Darasuram Airavatesvara UNESCO Chola Temple',
        'Swamimalai Murugan & Adi Kumbeswarar temples',
        'Thiruvarur Thyagarajar Temple & Kamalalayam Tank',
        'Ideal weekend tour for families & heritage lovers',
      ],
      ta: [
        'தாராசுரம் ஐராவதீஸ்வரர் சோழர் கோவில்',
        'சுவாமிமலை & ஆதி கும்பேஸ்வரர் கோவில்கள்',
        'திருவாரூர் தியாகராஜர் கோவில் & கமலாலயம்',
        'வார இறுதி குடும்பச் சுற்றுலாவிற்கு உகந்தது',
      ],
    },
  },
  {
    id: 'velankanni-nagoor-karaikal',
    category: 'tamilnadu-temples',
    destination: {
      en: 'Velankanni, Nagoor & Thirunallar',
      ta: 'வேளாங்கண்ணி, நாகூர் & திருநள்ளாறு சுற்றுலா',
    },
    region: { en: 'Coromandel Spiritual Coast', ta: 'கடற்கரை ஆன்மீகத் தலங்கள்' },
    days: 2,
    nights: 1,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/velankanni.jpg',
    description: {
      en: 'A harmonious coastal pilgrimage uniting Basilica of Our Lady of Good Health in Velankanni, Nagoor Dargah, and Thirunallar Saneeswaran Temple.',
      ta: 'வேளாங்கண்ணி பேராலயம், நாகூர் தர்கா மற்றும் திருநள்ளாறு சனீஸ்வரன் கோவிலை இணைக்கும் இணக்கமான கடற்கரைப் பயணம்.',
    },
    highlights: {
      en: [
        'Velankanni Basilica & Coastal Beach Walk',
        'Nagoor Dargah & Nagapattinam Soundararaja Temple',
        'Thirunallar Dharbaranyeswarar Temple & Karaikal Beach',
        'Quick pickup from Thiruvarur & nearby towns',
      ],
      ta: [
        'வேளாங்கண்ணி ஆரோக்கிய மாதா பேராலயம்',
        'நாகூர் தர்கா & நாகப்பட்டினம் தரிசனம்',
        'திருநள்ளாறு சனீஸ்வரன் கோவில் & காரைக்கால்',
        'திருவாரூரிலிருந்து குறுகிய கால குடும்பப் பயணம்',
      ],
    },
  },
  {
    id: 'trichy-srirangam-samayapuram',
    category: 'tamilnadu-temples',
    destination: {
      en: 'Trichy Srirangam, Rockfort & Samayapuram',
      ta: 'திருச்சி ஸ்ரீரங்கம், மலைக்கோட்டை & சமயபுரம்',
    },
    region: { en: 'Central Tamil Nadu Temples', ta: 'மத்திய தமிழ்நாடு ஆலயங்கள்' },
    days: 2,
    nights: 1,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/trichy.jpg',
    description: {
      en: 'Visit Srirangam Ranganathaswamy Temple, Thiruvanaikaval Jambukeswarar Temple, Samayapuram Mariamman Temple, and Trichy Rockfort.',
      ta: 'ஸ்ரீரங்கம் ரங்கநாதர் கோவில், திருவானைக்காவல் ஜம்புகேஸ்வரர் கோவில், சமயபுரம் மாரியம்மன் மற்றும் மலைக்கோட்டை தரிசனம்.',
    },
    highlights: {
      en: [
        'Srirangam Ranganathaswamy Temple',
        'Thiruvanaikaval & Samayapuram Amman Temple',
        'Ucchi Pillayar Rockfort & Kallanai Dam',
        'Convenient Trichy Airport / Railway pickup options',
      ],
      ta: [
        'ஸ்ரீரங்கம் அரங்கநாதர் பெருமாள் கோவில்',
        'திருவானைக்காவல் & சமயபுரம் மாரியம்மன் கோவில்',
        'உச்சிப் பிள்ளையார் மலைக்கோட்டை & கல்லணை',
        'திருச்சி விமான நிலைய இணைப்பு வசதி',
      ],
    },
  },
  {
    id: 'mahabalipuram-kanchipuram-heritage',
    category: 'tamilnadu-temples',
    destination: {
      en: 'Mahabalipuram & Kanchipuram Heritage',
      ta: 'மாமல்லபுரம் & காஞ்சிபுரம் பாரம்பரிய சுற்றுலா',
    },
    region: { en: 'Northern Tamil Nadu Coast', ta: 'வட தமிழ்நாடு கடற்கரை' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/mahabalipuram.jpg',
    description: {
      en: 'Discover Pallava rock-cut Shore Temple, Pancha Rathas, and Arjuna’s Penance in Mahabalipuram paired with Kanchipuram’s grand temples and silk weaving.',
      ta: 'மாமல்லபுரம் கடற்கரைக் கோவில், பஞ்ச ரதங்கள் மற்றும் காஞ்சிபுரம் பட்டுப் பாரம்பரிய ஆலயங்களைப் பார்க்கும் சுற்றுலா.',
    },
    highlights: {
      en: [
        'Mahabalipuram Shore Temple & Pancha Rathas',
        'Kanchipuram Kamakshi Amman & Ekambareswarar Temples',
        'DakshinaChitra & ECR Coastal Scenic Drive',
        'Ideal for educational & family heritage trips',
      ],
      ta: [
        'மாமல்லபுரம் கடற்கரைக் கோவில் & ஐந்து ரதங்கள்',
        'காஞ்சி காமாட்சி அம்மன் & ஏகாம்பரநாதர் கோவில்',
        'கிழக்குக் கடற்கரைச் சாலை (ECR) அழகிய பயணம்',
        'கல்வி மற்றும் குடும்பச் சுற்றுலாவிற்கு சிறந்தது',
      ],
    },
  },
  {
    id: 'chidambaram-pichavaram-gangai',
    category: 'tamilnadu-temples',
    destination: {
      en: 'Chidambaram, Pichavaram & Gangaikonda',
      ta: 'சிதம்பரம், பிச்சாவரம் & கங்கைகொண்ட சோழபுரம்',
    },
    region: { en: 'Heritage & Mangrove Boating', ta: 'பாரம்பரியம் & படகுச் சுற்றுலா' },
    days: 2,
    nights: 1,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/pichavaram.jpg',
    description: {
      en: 'Combine Chidambaram Natarajar Temple and Gangaikonda Cholapuram with tranquil boat rides through Pichavaram’s lush mangrove forests.',
      ta: 'சிதம்பரம் நடராஜர் கோவில், கங்கைகொண்ட சோழபுரம் மற்றும் பிச்சாவரம் அலையாத்திக் காடுகளில் படகு சவாரியை இணைக்கும் பயணம்.',
    },
    highlights: {
      en: [
        'Pichavaram Mangrove Forest Boat Tour',
        'Chidambaram Thillai Natarajar Temple',
        'Gangaikonda Cholapuram Brihadeeswarar Temple',
        'Short drive from Thiruvarur for weekend groups',
      ],
      ta: [
        'பிச்சாவரம் அலையாத்திக் காடு படகுப் பயணம்',
        'சிதம்பரம் தில்லை நடராஜர் திருக்கோவில்',
        'கங்கைகொண்ட சோழபுரம் பெருவுடையார் கோவில்',
        'வார இறுதி குழுப் பயணங்களுக்கு ஏற்றது',
      ],
    },
  },
  {
    id: 'tiruvannamalai-vellore-golden-temple',
    category: 'tamilnadu-temples',
    destination: {
      en: 'Tiruvannamalai & Vellore Golden Temple',
      ta: 'திருவண்ணாமலை & வேலூர் தங்கக் கோவில்',
    },
    region: { en: 'Eastern Ghats Spiritual Trail', ta: 'திருவண்ணாமலை ஆன்மீக வழித்தடம்' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/tirupati.jpg',
    description: {
      en: 'Sacred journey to Arunachaleswarar Temple & Girivalam path in Tiruvannamalai alongside Sripuram Golden Temple and Vellore Fort.',
      ta: 'திருவண்ணாமலை அருணாசலேஸ்வரர் கோவில், கிரிவலம் மற்றும் வேலூர் ஸ்ரீபுரம் தங்கக் கோவில் தரிசனச் சுற்றுலா.',
    },
    highlights: {
      en: [
        'Arunachaleswarar Temple & Ramana Ashram',
        'Sripuram Mahalakshmi Golden Temple, Vellore',
        'Vellore Fort & Jalakandeswarar Temple',
        'Available for Pournami & family group trips',
      ],
      ta: [
        'அருணாசலேஸ்வரர் கோவில் & ரமணாஸ்ரமம்',
        'வேலூர் ஸ்ரீபுரம் மகாலட்சுமி தங்கக் கோவில்',
        'வேலூர் கோட்டை & ஜலகண்டேஸ்வரர் கோவில்',
        'பௌர்ணமி மற்றும் குடும்ப குழுப் பயணங்களுக்கு ஏற்றது',
      ],
    },
  },
  {
    id: 'tiruchendur-tirunelveli-courtallam',
    category: 'tamilnadu-temples',
    destination: {
      en: 'Tiruchendur, Nellaiappar & Courtallam',
      ta: 'திருச்செந்தூர், நெல்லையப்பர் & குற்றாலம்',
    },
    region: { en: 'Southern Coast & Waterfalls', ta: 'தென் கடற்கரை & அருவிகள்' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/kanyakumari.jpg',
    description: {
      en: 'Seaside darshan at Tiruchendur Murugan Temple followed by Tirunelveli Nellaiappar Temple and refreshing waterfalls at Courtallam.',
      ta: 'திருச்செந்தூர் கடற்கரை முருகன் கோவில், திருநெல்வேலி நெல்லையப்பர் கோவில் மற்றும் குற்றால அருவிகளை உள்ளடக்கிய பயணம்.',
    },
    highlights: {
      en: [
        'Tiruchendur Subramanya Swamy Temple',
        'Tirunelveli Nellaiappar & Nava Tirupati option',
        'Courtallam Main Falls & Five Falls visit',
        'Spacious Tempo Traveller & SUV options',
      ],
      ta: [
        'திருச்செந்தூர் சுப்பிரமணிய சுவாமி கோவில்',
        'நெல்லையப்பர் & நவதிருப்பதி தரிசன வாய்ப்பு',
        'குற்றாலம் பேரருவி & ஐந்தருவி சுற்றுலா',
        'குடும்பம் மற்றும் குழு பயணங்களுக்கு சிறந்தது',
      ],
    },
  },
  {
    id: 'ooty-coonoor-nilgiris',
    category: 'hill-stations',
    destination: {
      en: 'Ooty & Coonoor Nilgiri Escape',
      ta: 'ஊட்டி & குன்னூர் நீலகிரி மலைச் சுற்றுலா',
    },
    region: { en: 'Nilgiri Hills, Tamil Nadu', ta: 'நீலகிரி மலைவாசஸ்தலம்' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/ooty.jpg',
    description: {
      en: 'Unwind amidst misty Nilgiri tea estates, Botanical Gardens, Ooty Lake boating, Doddabetta Peak, and scenic Coonoor viewpoints.',
      ta: 'பசுமைத் தேயிலைத் தோட்டங்கள், தாவரவியல் பூங்கா, ஊட்டி ஏரி படகு சவாரி மற்றும் குன்னூர் காட்சி முனைகளை ரசிக்கும் இனிமையான பயணம்.',
    },
    highlights: {
      en: [
        'Ooty Botanical Garden & Boat House',
        'Doddabetta Peak & Pykara Lake waterfalls',
        'Coonoor Sim’s Park & Dolphin’s Nose',
        'Experienced hill-route drivers for safe ghat travel',
      ],
      ta: [
        'ஊட்டி தாவரவியல் பூங்கா & படகு இல்லம்',
        'தொட்டபெட்டா சிகரம் & பைக்காரா அருவி',
        'குன்னூர் சிம்ஸ் பூங்கா',
        'மலைப்பாதை அனுபவம் கொண்ட ஓட்டுநர்கள்',
      ],
    },
  },
  {
    id: 'kodaikanal-misty-retreat',
    category: 'hill-stations',
    destination: {
      en: 'Kodaikanal Misty Hills Retreat',
      ta: 'கொடைக்கானல் பசுமை மலைச் சுற்றுலா',
    },
    region: { en: 'Palani Hills, Tamil Nadu', ta: 'பழனி மலைத்தொடர், தமிழ்நாடு' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/kodaikanal.jpg',
    description: {
      en: 'Discover the Princess of Hill Stations with pine forest walks, Kodaikanal Lake, Coaker’s Walk, Pillar Rocks, and peaceful family stays.',
      ta: 'பைன் மரக் காடுகள், கொடைக்கானல் ஏரி, கோக்கர்ஸ் வாக் மற்றும் பில்லர் ராக்ஸ் ஆகியவற்றை ரசிக்க ஏற்ற குடும்ப மலைப் பயணம்.',
    },
    highlights: {
      en: [
        'Kodaikanal Lake & Bryant Park',
        'Coaker’s Walk, Pillar Rocks & Guna Caves',
        'Optional Palani Temple darshan en route',
        'Hotel & room reservation assistance included on request',
      ],
      ta: [
        'கொடைக்கானல் ஏரி & பிரையன்ட் பூங்கா',
        'கோக்கர்ஸ் வாக் & பில்லர் ராக்ஸ்',
        'பழனி முருகன் கோவில் தரிசன இணைப்பு வசதி',
        'விருப்பத்திற்கேற்ப ஹோட்டல் அறை முன்பதிவு உதவி',
      ],
    },
  },
  {
    id: 'yercaud-hogenakkal-falls',
    category: 'hill-stations',
    destination: {
      en: 'Yercaud Coffee Hills & Hogenakkal Falls',
      ta: 'ஏற்காடு மலை & ஒகேனக்கல் அருவிச் சுற்றுலா',
    },
    region: { en: 'Shevaroy Hills, Tamil Nadu', ta: 'சேர்வராயன் மலை, தமிழ்நாடு' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/ooty.jpg',
    description: {
      en: 'Peaceful coffee-scented hills of Yercaud paired with Emerald Lake, Lady’s Seat, Pagoda Point, and the dramatic cascades of Hogenakkal.',
      ta: 'ஏற்காடு காபித் தோட்டங்கள், ஏரி, லேடீஸ் சீட் மற்றும் ஒகேனக்கல் அருவிகளை இணைக்கும் இனிமையான வார இறுதிப் பயணம்.',
    },
    highlights: {
      en: [
        'Yercaud Lake, Botanical Garden & Lady’s Seat',
        'Pagoda Point & Shevaroy Temple viewpoint',
        'Hogenakkal Falls & optional coracle boat ride',
        'Great weekend escape for families & college groups',
      ],
      ta: [
        'ஏற்காடு ஏரி & லேடீஸ் சீட் காட்சி முனை',
        'பகோடா பாயிண்ட் & சேர்வராயன் கோவில்',
        'ஒகேனக்கல் அருவி & பரிசல் சவாரி',
        'குடும்பம் மற்றும் கல்லூரி குழுக்களுக்கு உகந்தது',
      ],
    },
  },
  {
    id: 'valparai-athirappilly-pollachi',
    category: 'hill-stations',
    destination: {
      en: 'Valparai, Aliyar & Athirappilly Falls',
      ta: 'வால்பாறை, ஆழியாறு & அதிரப்பள்ளி அருவி',
    },
    region: { en: 'Anamalai Rainforest Circuit', ta: 'ஆனைமலை மழைக்காடு சுற்றுலா' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/athirappilly.jpg',
    description: {
      en: 'Drive through 40 hairpin bends past Aliyar Dam into Valparai’s misty tea estates and cross into Kerala for majestic Athirappilly Waterfalls.',
      ta: 'ஆழியாறு அணை வழியாக வால்பாறை தேயிலைத் தோட்டங்கள் மற்றும் கேரளாவின் பிரம்மாண்ட அதிரப்பள்ளி அருவியைக் காணும் இயற்கைப் பயணம்.',
    },
    highlights: {
      en: [
        'Aliyar Dam & Valparai Nallamudi Viewpoint',
        'Sholayar Dam & Balaji Temple amidst tea gardens',
        'Athirappilly & Vazhachal Waterfalls',
        'Ideal SUV & Tempo Traveller scenic road trip',
      ],
      ta: [
        'ஆழியாறு அணை & வால்பாறை நல்லமுடி காட்சி முனை',
        'சோலையாறு அணை & தேயிலை எஸ்டேட் பயணம்',
        'அதிரப்பள்ளி & வாழச்சால் அருவிகள்',
        'எஸ்யூவி மற்றும் டெம்போ டிராவலர் பயணத்திற்கு சிறந்தது',
      ],
    },
  },
  {
    id: 'yelagiri-jawadhu-weekend',
    category: 'hill-stations',
    destination: {
      en: 'Yelagiri Hills & Punganoor Lake',
      ta: 'ஏலகிரி மலை & புங்கனூர் ஏரிச் சுற்றுலா',
    },
    region: { en: 'Eastern Ghats Hill Escape', ta: 'ஏலகிரி மலைவாசஸ்தலம்' },
    days: 2,
    nights: 1,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/kodaikanal.jpg',
    description: {
      en: 'Relaxed two-day hill retreat featuring Punganoor Lake boating, Nature Park, Swamimalai Trek viewpoint, and Jalagamparai Waterfalls.',
      ta: 'புங்கனூர் ஏரி படகு சவாரி, இயற்கைப் பூங்கா மற்றும் ஜலகம்பாறை அருவியை ரசிக்க ஏற்ற 2 நாள் மலைச் சுற்றுலா.',
    },
    highlights: {
      en: [
        'Punganoor Artificial Lake & Nature Park',
        'Nilavoor Lake & Swamimalai Hill Viewpoint',
        'Jalagamparai Waterfalls (seasonal)',
        'Comfortable family sedan & MPV packages',
      ],
      ta: [
        'புங்கனூர் ஏரி & இயற்கைப் பூங்கா',
        'நிலாவூர் ஏரி & சுவாமிமலை காட்சி முனை',
        'ஜலகம்பாறை அருவி (சீசன் நேரங்களில்)',
        'குடும்ப கார் & எம்பிவி பயணங்களுக்கு ஏற்றது',
      ],
    },
  },
  {
    id: 'meghamalai-suruli-thekkady',
    category: 'hill-stations',
    destination: {
      en: 'Meghamalai, Suruli Falls & Thekkady',
      ta: 'மேகமலை, சுருளி அருவி & தேக்கடி',
    },
    region: { en: 'Highways Mountain Trail', ta: 'மேகமலை – தேக்கடி மலைத்தொடர்' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/munnar.jpg',
    description: {
      en: 'Explore the Highwavys cloud-kissed tea valleys of Meghamalai, Suruli Waterfalls near Theni, and lush spice plantations in Thekkady.',
      ta: 'மேகமலை மேகக் கூட்டங்கள், தேனி சுருளி அருவி மற்றும் தேக்கடி வாசனைத் திரவியத் தோட்டங்களைப் பார்க்கும் சிறப்புப் பயணம்.',
    },
    highlights: {
      en: [
        'Meghamalai Maharaja Mettu & Tea Estates',
        'Suruli Waterfalls & Kuchanur Saneeswaran Temple',
        'Thekkady Periyar Lake & Spice Garden tour',
        'Driven by experienced hill-terrain chauffeurs',
      ],
      ta: [
        'மேகமலை மகாராஜா மெட்டு காட்சி முனை',
        'சுருளி அருவி & குச்சனூர் கோவில்',
        'தேக்கடி பெரியாறு ஏரி & மசாலா தோட்டங்கள்',
        'அனுபவமிக்க மலைப்பாதை ஓட்டுநர்கள்',
      ],
    },
  },
  {
    id: 'kolli-hills-agaya-gangai',
    category: 'hill-stations',
    destination: {
      en: 'Kolli Hills & Agaya Gangai Falls',
      ta: 'கொல்லிமலை & ஆகாய கங்கை அருவி',
    },
    region: { en: 'Namakkal Hills, Tamil Nadu', ta: 'நாமக்கல் மலைத்தொடர், தமிழ்நாடு' },
    days: 2,
    nights: 1,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/wayanad.jpg',
    description: {
      en: 'Thrilling 70-hairpin-bend drive up Kolli Hills to Arapaleeswarar Temple, Agaya Gangai Waterfalls, Seekuparai Viewpoint, and Botanical Garden.',
      ta: '70 கொண்டை ஊசி வளைவுகள் வழியாக கொல்லிமலை அறப்பளீஸ்வரர் கோவில் மற்றும் ஆகாய கங்கை அருவிக்குச் செல்லும் சாகசப் பயணம்.',
    },
    highlights: {
      en: [
        '70 Hairpin Bends Scenic Mountain Ascent',
        'Arapaleeswarar Temple & Agaya Gangai Falls',
        'Seekuparai Viewpoint & Tampcol Medicinal Farm',
        'Recommended with Innova Crysta or Tempo Traveller',
      ],
      ta: [
        '70 கொண்டை ஊசி வளைவுகள் கொண்ட மலைப்பயணம்',
        'அறப்பளீஸ்வரர் கோவில் & ஆகாய கங்கை அருவி',
        'சீக்குப்பாறை காட்சி முனை & மூலிகைப் பண்ணை',
        'இன்னோவா கிரிஸ்டா & டெம்போ டிராவலருக்கு சிறந்தது',
      ],
    },
  },
  {
    id: 'kerala-alleppey-munnar',
    category: 'kerala',
    destination: {
      en: 'Munnar & Alleppey Backwaters',
      ta: 'மூணாறு & ஆலப்புழா படகு இல்லச் சுற்றுலா',
    },
    region: { en: 'Kerala Scenic Circuit', ta: 'கேரளா இயற்கைச் சுற்றுலா' },
    days: 4,
    nights: 3,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/kerala-backwaters.jpg',
    description: {
      en: 'Journey from Thiruvarur to Munnar’s tea valleys and onward to tranquil Alleppey backwater boat cruises with curated stay support.',
      ta: 'திருவாரூரிலிருந்து மூணாறு தேயிலை மலைகள் மற்றும் ஆலப்புழா படகு இல்லப் பயணத்தை இணைக்கும் இனிமையான சுற்றுலா.',
    },
    highlights: {
      en: [
        'Munnar Tea Museum, Mattupetty Dam & Echo Point',
        'Alleppey Backwater Boat Tour arrangements',
        'Comfortable vehicles for interstate comfort',
        'Customizable family & group itineraries',
      ],
      ta: [
        'மூணாறு தேயிலைத் தோட்டங்கள் & மாட்டுப்பட்டி அணை',
        'ஆலப்புழா படகு இல்லச் சுற்றுலா ஏற்பாடுகள்',
        'மாநிலங்களுக்கு இடையேயான வசதியான வாகனப் பயணம்',
        'குடும்பம் மற்றும் குழுக்களுக்கு ஏற்ப மாற்றிக்கொள்ளலாம்',
      ],
    },
  },
  {
    id: 'munnar-thekkady-alleppey-grand',
    category: 'kerala',
    destination: {
      en: 'Munnar, Thekkady & Alleppey Grand Tour',
      ta: 'மூணாறு, தேக்கடி & ஆலப்புழா முழு சுற்றுலா',
    },
    region: { en: 'Complete Central Kerala', ta: 'மத்திய கேரளா சிறப்புச் சுற்றுலா' },
    days: 5,
    nights: 4,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/munnar.jpg',
    description: {
      en: 'Five-day classic Kerala holiday blending Munnar misty mountains, Periyar Wildlife Sanctuary in Thekkady, and Alleppey houseboat cruising.',
      ta: 'மூணாறு பனி மலைகள், தேக்கடி பெரியாறு சரணாலயம் மற்றும் ஆலப்புழா படகு இல்லத்தை இணைக்கும் 5 நாள் கேரள சுற்றுலா.',
    },
    highlights: {
      en: [
        'Eravikulam National Park & Kundala Lake',
        'Thekkady Periyar Boat Safari & Spice Gardens',
        'Alleppey Backwaters Shikara / Houseboat cruise',
        'Hotel & boat tour coordination available',
      ],
      ta: [
        'இரவிகுளம் தேசிய பூங்கா & குண்டலா ஏரி',
        'தேக்கடி பெரியாறு படகு சவாரி',
        'ஆலப்புழா படகு இல்ல அனுபவம்',
        'ஹோட்டல் மற்றும் படகு முன்பதிவு உதவி',
      ],
    },
  },
  {
    id: 'wayanad-misty-forests',
    category: 'kerala',
    destination: {
      en: 'Wayanad Misty Forests & Edakkal Caves',
      ta: 'வயநாடு பசுமைக் காடுகள் & எடக்கல் குகைகள்',
    },
    region: { en: 'North Kerala Western Ghats', ta: 'வட கேரளா மேற்குத் தொடர்ச்சி மலை' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/wayanad.jpg',
    description: {
      en: 'Discover Banasura Sagar Dam, Edakkal Caves, Pookode Lake, Soochipara Waterfalls, and Lakkidi Viewpoint in emerald Wayanad.',
      ta: 'பானாசுரா சாகர் அணை, எடக்கல் குகைகள், பூக்கோடு ஏரி மற்றும் சூச்சிப்பாறை அருவிகளை உள்ளடக்கிய வயநாடு சுற்றுலா.',
    },
    highlights: {
      en: [
        'Banasura Sagar Dam & Pookode Lake',
        'Edakkal Caves & Soochipara Waterfalls',
        'Lakkidi Viewpoint & Kuruvadweep Island',
        'Ideal for youth groups, families & nature lovers',
      ],
      ta: [
        'பானாசுரா சாகர் அணை & பூக்கோடு ஏரி',
        'எடக்கல் குகைகள் & சூச்சிப்பாறை அருவி',
        'லக்கிடி காட்சி முனை & குருவதீவு',
        'நண்பர்கள் மற்றும் குடும்ப சுற்றுலாவிற்கு சிறந்தது',
      ],
    },
  },
  {
    id: 'cochin-athirappilly-guruvayur',
    category: 'kerala',
    destination: {
      en: 'Cochin, Athirappilly & Guruvayur Temple',
      ta: 'கொச்சி, அதிரப்பள்ளி & குருவாயூர் கோவில்',
    },
    region: { en: 'Kerala Heritage & Pilgrimage', ta: 'கேரள பாரம்பரிய & ஆலயச் சுற்றுலா' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/athirappilly.jpg',
    description: {
      en: 'Combine Guruvayur Sri Krishna Temple darshan with Athirappilly Waterfalls, Fort Kochi Chinese Fishing Nets, and Marine Drive.',
      ta: 'குருவாயூர் ஸ்ரீ கிருஷ்ணர் கோவில் தரிசனம், அதிரப்பள்ளி அருவி மற்றும் போர்ட் கொச்சி கடற்கரையை இணைக்கும் பயணம்.',
    },
    highlights: {
      en: [
        'Guruvayur Sri Krishna Temple & Elephant Sanctuary',
        'Athirappilly & Vazhachal Waterfalls',
        'Fort Kochi, Mattancherry & Marine Drive',
        'Available for family sedans, SUVs & coach vans',
      ],
      ta: [
        'குருவாயூர் கிருஷ்ணர் கோவில் தரிசனம்',
        'அதிரப்பள்ளி & வாழச்சால் நீர்வீழ்ச்சிகள்',
        'போர்ட் கொச்சி & மரைன் டிரைவ்',
        'கார், எஸ்யூவி மற்றும் வேன் வாடகை வசதி',
      ],
    },
  },
  {
    id: 'kovalam-trivandrum-poovar',
    category: 'kerala',
    destination: {
      en: 'Trivandrum, Kovalam & Poovar Backwaters',
      ta: 'திருவனந்தபுரம், கோவளம் & பூவார் படகுச் சுற்றுலா',
    },
    region: { en: 'South Kerala Coastline', ta: 'தென் கேரளா கடற்கரை' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/kovalam.jpg',
    description: {
      en: 'Pay homage at Sri Padmanabhaswamy Temple in Trivandrum, cruise Poovar’s golden estuary, and relax along Kovalam Lighthouse Beach.',
      ta: 'திருவனந்தபுரம் பத்மநாபசுவாமி கோவில் தரிசனம், பூவார் படகு சவாரி மற்றும் கோவளம் கலங்கரை விளக்க கடற்கரைச் சுற்றுலா.',
    },
    highlights: {
      en: [
        'Sri Padmanabhaswamy Temple & Napier Museum',
        'Poovar Backwaters Estuary Boat Ride',
        'Kovalam Lighthouse Beach & Azhimala Shiva Statue',
        'Seamless extension option to Kanyakumari',
      ],
      ta: [
        'ஸ்ரீ பத்மநாபசுவாமி கோவில் தரிசனம்',
        'பூவார் படகுச் சுற்றுலா',
        'கோவளம் கடற்கரை & ஆழிமலை சிவன் சிலை',
        'கன்னியாகுமரியுடன் இணைக்கும் வசதி',
      ],
    },
  },
  {
    id: 'thekkady-vagamon-hills',
    category: 'kerala',
    destination: {
      en: 'Vagamon Pine Meadows & Thekkady',
      ta: 'வாகமன் பசும்புல்வெளி & தேக்கடி சுற்றுலா',
    },
    region: { en: 'Idukki Highlands, Kerala', ta: 'இடுக்கி மலைப்பகுதி, கேரளா' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/kerala-backwaters.jpg',
    description: {
      en: 'Breathe in crisp mountain air across Vagamon’s rolling green meadows, pine valleys, and Kurisumala paired with Thekkady wildlife boating.',
      ta: 'வாகமனின் பசுமைப் புல்வெளிகள், பைன் காடுகள் மற்றும் தேக்கடி வனவிலங்கு படகு சவாரியை இணைக்கும் அமைதியான மலைப் பயணம்.',
    },
    highlights: {
      en: [
        'Vagamon Meadows, Pine Forest & Thangalpara',
        'Thekkady Periyar Wildlife Sanctuary Boat Ride',
        'Kumily Spice Market & Cultural Kathakali show',
        'Ideal for Urbania & Innova Crysta family trips',
      ],
      ta: [
        'வாகமன் புல்வெளி & பைன் மரக்காடு',
        'தேக்கடி பெரியாறு படகு சவாரி',
        'குமுளி மசாலா சந்தை',
        'அர்பேனியா மற்றும் இன்னோவா குடும்பப் பயணங்களுக்கு சிறந்தது',
      ],
    },
  },
  {
    id: 'mysore-srirangapatna-ooty',
    category: 'karnataka',
    destination: {
      en: 'Mysore Palace, Brindavan & Ooty',
      ta: 'மைசூர் அரண்மனை, பிருந்தாவன் & ஊட்டி',
    },
    region: { en: 'Karnataka – Tamil Nadu Royal Loop', ta: 'கர்நாடகா – தமிழ்நாடு சுற்றுலா' },
    days: 4,
    nights: 3,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/mysore.jpg',
    description: {
      en: 'Combine the royal grandeur of Mysore Palace, Chamundi Hills, and Brindavan Musical Gardens with a scenic drive through Bandipur into Ooty.',
      ta: 'மைசூர் அரண்மனை, சாமுண்டி மலை, பிருந்தாவன் தோட்டம் மற்றும் பந்திப்பூர் வழியாக ஊட்டியை இணைக்கும் பிரம்மாண்ட சுற்றுலா.',
    },
    highlights: {
      en: [
        'Mysore Maharaja Palace & Chamundeshwari Temple',
        'KRS Dam Brindavan Gardens & Srirangapatna',
        'Bandipur / Mudumalai Forest Drive to Ooty',
        'Popular for family tours & educational excursions',
      ],
      ta: [
        'மைசூர் மகாராஜா அரண்மனை & சாமுண்டி மலை',
        'பிருந்தாவன் தோட்டம் & ஸ்ரீரங்கப்பட்டினம்',
        'பந்திப்பூர் – முதுமலை வன வழித்தடம் வழியாக ஊட்டி',
        'குடும்பம் மற்றும் கல்விச் சுற்றுலாக்களுக்கு பிரபலமானது',
      ],
    },
  },
  {
    id: 'coorg-coffee-estates',
    category: 'karnataka',
    destination: {
      en: 'Coorg Coffee Estates & Abbey Falls',
      ta: 'கூர்க் காபி எஸ்டேட் & அபே அருவி',
    },
    region: { en: 'Kodagu, Karnataka', ta: 'கொடகு (கூர்க்), கர்நாடகா' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/coorg.jpg',
    description: {
      en: 'Experience the Scotland of India with Abbey Falls, Raja’s Seat, Dubare Elephant Camp, Talacauvery, and Bylakuppe Golden Temple.',
      ta: 'அபே அருவி, ராஜாஸ் சீட், துபாரே யானைகள் முகாம், தலைக்காவிரி மற்றும் பைலகுப்பே தங்கக் கோவிலைக் காணும் கூர்க் சுற்றுலா.',
    },
    highlights: {
      en: [
        'Abbey Falls & Raja’s Seat Sunset Point',
        'Dubare Elephant Camp & Nisargadhama',
        'Bylakuppe Namdroling Tibetan Monastery',
        'Talacauvery & Bhagamandala Temple visit',
      ],
      ta: [
        'அபே அருவி & ராஜாஸ் சீட் காட்சி முனை',
        'துபாரே யானைகள் முகாம் & நிசர்கதாமா',
        'பைலகுப்பே திபெத்திய தங்கக் கோவில்',
        'தலைக்காவிரி & பாகமண்டலா தரிசனம்',
      ],
    },
  },
  {
    id: 'bangalore-mysore-coorg',
    category: 'karnataka',
    destination: {
      en: 'Bengaluru, Mysore & Coorg Explorer',
      ta: 'பெங்களூரு, மைசூர் & கூர்க் சிறப்பு சுற்றுலா',
    },
    region: { en: 'South Karnataka Circuit', ta: 'தென் கர்நாடகா சுற்றுலா' },
    days: 5,
    nights: 4,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/mysore.jpg',
    description: {
      en: 'Complete five-day Karnataka experience covering Bengaluru’s Lalbagh & Vidhana Soudha, Mysore’s royal heritage, and misty Coorg hills.',
      ta: 'பெங்களூரு லால்பாக், மைசூர் அரச அரண்மனை மற்றும் கூர்க் மலைவாசஸ்தலத்தை இணைக்கும் 5 நாள் கர்நாடகா சுற்றுலா.',
    },
    highlights: {
      en: [
        'Bengaluru Lalbagh, ISKCON & Cubbon Park',
        'Mysore Palace, Zoo & St. Philomena’s Church',
        'Coorg Abbey Falls, Madikeri Fort & Coffee Plantations',
        'Available with 16-Seater Urbania & 21-Seater Coach',
      ],
      ta: [
        'பெங்களூரு லால்பாக் & இஸ்கான் கோவில்',
        'மைசூர் அரண்மனை & உயிரியல் பூங்கா',
        'கூர்க் அபே அருவி & காபித் தோட்டங்கள்',
        'அர்பேனியா மற்றும் கோச் வேன் வசதியுடன்',
      ],
    },
  },
  {
    id: 'hampi-badami-heritage',
    category: 'karnataka',
    destination: {
      en: 'Hampi Vijayanagara & Badami Caves',
      ta: 'ஹம்பி விஜயநகர பாரம்பரியம் & பாதாமி குகைகள்',
    },
    region: { en: 'North Karnataka UNESCO Heritage', ta: 'வட கர்நாடகா வரலாற்றுத் தலங்கள்' },
    days: 4,
    nights: 3,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/hampi.jpg',
    description: {
      en: 'Step back into history at Hampi’s Virupaksha Temple, Vittala Stone Chariot, Lotus Mahal, and the Chalukyan rock-cut caves of Badami & Pattadakal.',
      ta: 'ஹம்பி விருபாக்ஷா கோவில், கல்லால் ஆன தேர், தாமரை மகால் மற்றும் பாதாமி, பட்டடக்கல் குகைக் கோவில்களைப் பார்க்கும் வரலாற்றுப் பயணம்.',
    },
    highlights: {
      en: [
        'Hampi Virupaksha Temple & Vittala Stone Chariot',
        'Tungabhadra River Coracle & Matanga Hill Sunset',
        'Badami Cave Temples, Aihole & Pattadakal',
        'Designed for heritage groups & educational tours',
      ],
      ta: [
        'ஹம்பி விருபாக்ஷா கோவில் & கல் தேர்',
        'துங்கபத்ரா நதி & மதங்கா மலை காட்சி',
        'பாதாமி குகைகள், ஐஹோளே & பட்டடக்கல்',
        'வரலாறு & கல்விச் சுற்றுலாக்களுக்கு சிறந்தது',
      ],
    },
  },
  {
    id: 'chikmagalur-belur-halebidu',
    category: 'karnataka',
    destination: {
      en: 'Chikmagalur, Belur & Halebidu Temples',
      ta: 'சிக்மகளூர் மலை & பேளூர் – ஹளேபீடு கோவில்கள்',
    },
    region: { en: 'Malnad Hills & Hoysala Heritage', ta: 'மல்நாடு மலை & ஹொய்சாள சிற்பங்கள்' },
    days: 4,
    nights: 3,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/coorg.jpg',
    description: {
      en: 'Marvel at Hoysala stone carvings at Belur & Halebidu before ascending into Chikmagalur’s Mullayanagiri Peak, Hebbe Falls, and coffee estates.',
      ta: 'பேளூர் மற்றும் ஹளேபீடு ஹொய்சாள சிற்பக் கோவில்களுடன் சிக்மகளூர் முல்லையனகிரி சிகரம் மற்றும் காபி தோட்டங்களை இணைக்கும் சுற்றுலா.',
    },
    highlights: {
      en: [
        'Belur Chennakesava & Halebidu Hoysaleswara Temples',
        'Mullayanagiri Peak & Baba Budangiri Hills',
        'Hirekolale Lake & Coffee Estate trails',
        'Comfortable long-distance SUV & bus options',
      ],
      ta: [
        'பேளூர் & ஹளேபீடு சிற்பக் கோவில்கள்',
        'முல்லையனகிரி சிகரம் & பாபா புடன்கிரி',
        'ஹிரேகொலாலே ஏரி & காபி தோட்டங்கள்',
        'நீண்ட தூர எஸ்யூவி மற்றும் பேருந்து வசதி',
      ],
    },
  },
  {
    id: 'tirupati-kanipakam-srikalahasti',
    category: 'andhra-coast',
    destination: {
      en: 'Tirupati Balaji, Tiruchanur & Srikalahasti',
      ta: 'திருப்பதி ஏழுமலையான், திருச்சானூர் & ஸ்ரீகாளஹஸ்தி',
    },
    region: { en: 'Andhra Pradesh Pilgrimage', ta: 'ஆந்திரப் பிரதேச ஆன்மீகப் பயணம்' },
    days: 2,
    nights: 1,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/tirupati.jpg',
    description: {
      en: 'Well-coordinated pilgrimage transport from Thiruvarur to Tirumala Venkateswara Temple, Padmavathi Ammavari Temple in Tiruchanur, and Srikalahasti.',
      ta: 'திருவாரூரிலிருந்து திருமலை திருப்பதி ஏழுமலையான் கோவில், திருச்சானூர் பத்மாவதி தாயார் கோவில் மற்றும் ஸ்ரீகாளஹஸ்தி தரிசனப் பயணம்.',
    },
    highlights: {
      en: [
        'Tirupati & Tirumala Hill Transport Coordination',
        'Tiruchanur Padmavathi Temple & Kapila Theertham',
        'Srikalahasti Vayu Lingam Temple visit',
        'Available for sedans, SUVs, vans & 40-seater buses',
      ],
      ta: [
        'திருப்பதி & திருமலை பயண ஏற்பாடு',
        'திருச்சானூர் பத்மாவதி தாயார் கோவில்',
        'ஸ்ரீகாளஹஸ்தி சிவன் கோவில் தரிசனம்',
        'குடும்ப கார்கள் முதல் 40 இருக்கை பேருந்து வரை',
      ],
    },
  },
  {
    id: 'pondicherry-auroville-paradise',
    category: 'andhra-coast',
    destination: {
      en: 'Puducherry French Quarter & Auroville',
      ta: 'புதுச்சேரி பிரெஞ்சு நகரம் & ஆரோவில்',
    },
    region: { en: 'Puducherry Coastal Escape', ta: 'புதுச்சேரி கடற்கரைச் சுற்றுலா' },
    days: 2,
    nights: 1,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/pondicherry.jpg',
    description: {
      en: 'Stroll the colorful French Colony streets, Promenade Beach, Sri Aurobindo Ashram, Auroville Matrimandir viewpoint, and Chunnambar Paradise Beach.',
      ta: 'புதுச்சேரி பிரெஞ்சு காலனி, ராக் பீச், அரவிந்தர் ஆசிரமம், ஆரோவில் மற்றும் பாரடைஸ் கடற்கரையை சுற்றிப் பார்க்கும் இனிமையான பயணம்.',
    },
    highlights: {
      en: [
        'White Town Heritage Walk & Promenade Beach',
        'Auroville Matrimandir & Sri Aurobindo Ashram',
        'Chunnambar Boat House & Paradise Beach',
        'Easy 1-to-2 day getaway from Thiruvarur',
      ],
      ta: [
        'ஒயிட் டவுன் & கடற்கரை உலா',
        'ஆரோவில் & அரவிந்தர் ஆசிரமம்',
        'சுண்ணாம்பாறு படகு இல்லம் & பாரடைஸ் பீச்',
        'திருவாரூரிலிருந்து 1-2 நாள் சிறந்த சுற்றுலா',
      ],
    },
  },
  {
    id: 'kanyakumari-trivandrum',
    category: 'andhra-coast',
    destination: {
      en: 'Kanyakumari & Trivandrum Coastal Tour',
      ta: 'கன்னியாகுமரி & திருவனந்தபுரம் சுற்றுலா',
    },
    region: { en: 'Tamil Nadu – Kerala Border', ta: 'தமிழ்நாடு – கேரளா எல்லை' },
    days: 3,
    nights: 2,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/kanyakumari.jpg',
    description: {
      en: 'Combine Kanyakumari’s iconic Triveni Sangam ocean views with Suchindram Temple, Padmanabhapuram Palace, and Kovalam coastline.',
      ta: 'கன்னியாகுமரி முக்கடல் சங்கமம், சுசீந்திரம் கோவில், பத்மநாபபுரம் அரண்மனை மற்றும் கோவளம் கடற்கரையை இணைக்கும் சிறப்புப் பயணம்.',
    },
    highlights: {
      en: [
        'Vivekananda Rock Memorial ferry & Sunset Point',
        'Suchindram Thanumalayan Temple',
        'Padmanabhapuram Wooden Palace & Kovalam Beach',
        'Ideal for families & senior-friendly travel pacing',
      ],
      ta: [
        'விவேகானந்தர் பாறை & சூரிய அஸ்தமனக் காட்சி',
        'சுசீந்திரம் தாணுமாலயன் திருக்கோவில்',
        'பத்மநாபபுரம் அரண்மனை & கோவளம் கடற்கரை',
        'அனைத்து வயதினருக்கும் ஏற்ற வசதியான பயணம்',
      ],
    },
  },
  {
    id: 'hyderabad-charminar-ramoji',
    category: 'andhra-coast',
    destination: {
      en: 'Hyderabad Charminar, Golconda & Ramoji',
      ta: 'ஹைதராபாத் சார்மினார், கோல்கொண்டா & ராமோஜி',
    },
    region: { en: 'Telangana Heritage & City Tour', ta: 'தெலங்கானா நகர & வரலாற்றுச் சுற்றுலா' },
    days: 4,
    nights: 3,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/hyderabad.jpg',
    description: {
      en: 'Explore Hyderabad’s iconic Charminar, Golconda Fort, Hussain Sagar Lake, Salar Jung Museum, and a full day at Ramoji Film City.',
      ta: 'சார்மினார், கோல்கொண்டா கோட்டை, ஹுசைன் சாகர் ஏரி மற்றும் ராமோஜி பிலிம் சிட்டியை இணைக்கும் 4 நாள் ஹைதராபாத் சுற்றுலா.',
    },
    highlights: {
      en: [
        'Charminar, Chowmahalla Palace & Laad Bazaar',
        'Golconda Fort & Hussain Sagar Buddha Statue',
        'Full-day Ramoji Film City excursion',
        'Air ticket + local vehicle coordination available',
      ],
      ta: [
        'சார்மினார் & சௌமஹல்லா அரண்மனை',
        'கோல்கொண்டா கோட்டை & ஹுசைன் சாகர்',
        'முழு நாள் ராமோஜி பிலிம் சிட்டி பயணம்',
        'விமான டிக்கெட் மற்றும் வாகன ஏற்பாடு வசதி',
      ],
    },
  },
  {
    id: 'vizag-araku-valley',
    category: 'andhra-coast',
    destination: {
      en: 'Visakhapatnam & Araku Valley Hills',
      ta: 'விசாகப்பட்டினம் & அரக்கு பள்ளத்தாக்கு',
    },
    region: { en: 'Coastal Andhra & Eastern Ghats', ta: 'ஆந்திர கடற்கரை & கிழக்குத் தொடர்ச்சி மலை' },
    days: 5,
    nights: 4,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/destinations/ooty.jpg',
    description: {
      en: 'Discover Kailasagiri, RK Beach, and Submarine Museum in Vizag paired with Borra Caves and scenic coffee valleys of Araku.',
      ta: 'விசாகப்பட்டினம் கைலாசகிரி, நீர்மூழ்கி அருங்காட்சியகம், போரா குகைகள் மற்றும் அரக்கு காபி பள்ளத்தாக்குச் சுற்றுலா.',
    },
    highlights: {
      en: [
        'Visakhapatnam RK Beach & Submarine Museum',
        'Borra Limestone Caves & Katiki Waterfalls',
        'Araku Valley Tribal Museum & Coffee Gardens',
        'Flight / train pickup + local sightseeing support',
      ],
      ta: [
        'விசாகப்பட்டினம் கடற்கரை & நீர்மூழ்கி அருங்காட்சியகம்',
        'போரா குகைகள் & அருவிகள்',
        'அரக்கு பள்ளத்தாக்கு காபி தோட்டங்கள்',
        'ரயில் / விமான நிலைய இணைப்பு சேவை',
      ],
    },
  },
  {
    id: 'grand-south-india-3-state',
    category: 'andhra-coast',
    destination: {
      en: 'Grand South India 3-State Explorer',
      ta: 'தென்னிந்தியா 3 மாநில மெகா சுற்றுலா',
    },
    region: { en: 'Tamil Nadu – Kerala – Karnataka', ta: 'தமிழ்நாடு – கேரளா – கர்நாடகா' },
    days: 7,
    nights: 6,
    startingPrice: { en: 'Custom Quote on Enquiry', ta: 'விசாரணையில் கட்டண விவரம்' },
    image: '/images/hero/tamilnadu-hero.jpg',
    description: {
      en: 'A flagship seven-day South India family & group tour connecting Madurai, Munnar, Alleppey, Ooty, and Mysore Palace in one seamless trip.',
      ta: 'மதுரை, மூணாறு, ஆலப்புழா, ஊட்டி மற்றும் மைசூர் அரண்மனையை ஒரே பயணத்தில் இணைக்கும் 7 நாள் தென்னிந்திய மெகா சுற்றுலா.',
    },
    highlights: {
      en: [
        'Madurai Meenakshi Temple & Kanyakumari / Munnar options',
        'Alleppey Backwaters & Ooty Nilgiri Hills',
        'Mysore Palace & Brindavan Gardens',
        'Ideal for 16-Seater Urbania, Coach Van & 40-Seater Bus',
      ],
      ta: [
        'மதுரை மீனாட்சி கோவில் & மூணாறு மலைகள்',
        'ஆலப்புழா படகு இல்லம் & ஊட்டி',
        'மைசூர் அரண்மனை & பிருந்தாவன் தோட்டம்',
        'அர்பேனியா, கோச் வேன் மற்றும் 40 இருக்கை பேருந்திற்கு சிறந்தது',
      ],
    },
  },
];
