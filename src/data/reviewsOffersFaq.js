/**
 * Genuine supplied customer feedback ONLY.
 * No fake names, dates, photos, or extra ratings are invented.
 */
export const genuineReviews = [
  {
    id: 'rev-1',
    quote: {
      en: 'Nice travel experience and good driver, ontime pickup and safety driving.',
      ta: 'மிகச் சிறந்த பயண அனுபவம், நல்ல ஓட்டுநர், சரியான நேரத்தில் பிக்அப் மற்றும் பாதுகாப்பான ஓட்டுநர் சேவை.',
    },
    sourceLabel: { en: 'Verified Customer Feedback', ta: 'வாடிக்கையாளர் கருத்து' },
    isVerbatim: true,
  },
  {
    id: 'rev-2',
    quote: {
      en: 'Best travels good, very safe and very nice hotels all good.',
      ta: 'சிறந்த டிராவல்ஸ், மிகவும் பாதுகாப்பான பயணம் மற்றும் மிக நல்ல ஹோட்டல் ஏற்பாடுகள்.',
    },
    sourceLabel: { en: 'Verified Customer Feedback', ta: 'வாடிக்கையாளர் கருத்து' },
    isVerbatim: true,
  },
  {
    id: 'rev-3',
    quote: {
      en: 'Praised for courteous driver service, reliable route knowledge, and a safe journey.',
      ta: 'பணிவான ஓட்டுநர் சேவை, சிறந்த வழித்தட அறிவு மற்றும் பாதுகாப்பான பயணத்திற்காக வாடிக்கையாளரால் பாராட்டப்பட்டது.',
    },
    sourceLabel: { en: 'Supplied Customer Feedback Summary', ta: 'வாடிக்கையாளர் பாராட்டு' },
    isVerbatim: false,
  },
];

/**
 * Editable Special Offers.
 * Note: No invented discounts or expiry dates are displayed.
 */
export const initialOffers = [
  {
    id: 'offer-family-pilgrimage',
    badge: { en: 'Customizable Plan', ta: 'விருப்பத் திட்டம்' },
    title: {
      en: 'Family & Temple Circuit Package Enquiries',
      ta: 'குடும்ப மற்றும் ஆன்மீக சுற்றுலா சிறப்பு ஏற்பாடுகள்',
    },
    description: {
      en: 'Planning a Navagraha, Thanjavur, Rameswaram, or Velankanni trip from Thiruvarur? Contact us for customized vehicle + hotel itinerary options.',
      ta: 'திருவாரூரிலிருந்து நவக்கிரகம், தஞ்சாவூர், இராமேஸ்வரம் அல்லது வேளாங்கண்ணி செல்ல திட்டமிடுகிறீர்களா? உங்கள் தேவைக்கேற்ப வாகனம் & தங்குமிட ஏற்பாடுகளுக்கு அணுகவும்.',
    },
    validity: { en: 'Seasonal & Custom Quotes Available — Enquire Now', ta: 'தற்போதைய சலுகைகளுக்கு நேரடியாக விசாரிக்கவும்' },
    image: '/images/destinations/thanjavur.jpg',
  },
  {
    id: 'offer-group-bus-van',
    badge: { en: 'Group Travel', ta: 'குழுப் பயணம்' },
    title: {
      en: 'Group Tours, Educational Trips & Wedding Transport',
      ta: 'குழு சுற்றுலா, கல்விச் சுற்றுலா & திருமண வாகன சேவை',
    },
    description: {
      en: 'Enquire for our 40 Seater AC Bus, 21 Seater Coach Van AC, 16 Seater Urbania, or 18/12 Seater Tempo Travellers for group travel.',
      ta: '40 இருக்கை ஏசி பேருந்து, 21 இருக்கை கோச் வேன், 16 இருக்கை அர்பேனியா மற்றும் டெம்போ டிராவலர் குழு பயணங்களுக்கு விசாரிக்கவும்.',
    },
    validity: { en: 'Subject to Fleet Availability — Manual Confirmation', ta: 'வாகன இருப்பைப் பொறுத்து உறுதிப்படுத்தப்படும்' },
    image: '/images/vehicles/bus-40-seater.jpg',
  },
  {
    id: 'offer-airport-outstation',
    badge: { en: 'Airport & Outstation', ta: 'விமான நிலையம் & வெளியூர்' },
    title: {
      en: 'Airport Transfers & South India Outstation Packages',
      ta: 'விமான நிலையப் போக்குவரத்து & வெளியூர் பயணங்கள்',
    },
    description: {
      en: 'Punctual airport pickups and drops plus customized Ooty, Kodaikanal, Kanyakumari, and Kerala tours tailored to your schedule.',
      ta: 'சரியான நேரத்தில் விமான நிலைய பிக்அப்-டிராப் மற்றும் ஊட்டி, கொடைக்கானல், கன்னியாகுமரி, கேரளா சுற்றுலா ஏற்பாடுகள்.',
    },
    validity: { en: 'Enquire via Call or WhatsApp for Current Rates', ta: 'தற்போதைய கட்டண விவரங்களுக்கு அழைக்கவும் அல்லது வாட்ஸ்அப் செய்யவும்' },
    image: '/images/destinations/ooty.jpg',
  },
];

export const faqItems = [
  {
    id: 'faq-1',
    question: {
      en: 'How can I book a vehicle?',
      ta: 'வாகனத்தை எவ்வாறு முன்பதிவு செய்வது?',
    },
    answer: {
      en: 'You can submit the Online Trip Enquiry form on our website, message us directly on WhatsApp at 094446 56367, or call us directly. Our team will check vehicle availability and confirm your booking manually.',
      ta: 'எங்கள் இணையதளத்தில் உள்ள ஆன்லைன் பயண விசாரணை படிவத்தை பூர்த்தி செய்யலாம், 094446 56367 என்ற எண்ணிற்கு வாட்ஸ்அப் செய்யலாம் அல்லது நேரடியாக அழைக்கலாம். எங்கள் குழு வாகன இருப்பை சரிபார்த்து முன்பதிவை உறுதிப்படுத்தும்.',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'How can I enquire about tour packages?',
      ta: 'சுற்றுலா தொகுப்புகள் பற்றி எவ்வாறு விசாரிப்பது?',
    },
    answer: {
      en: 'Browse our Tour Packages section, click "Enquire Now" on any itinerary, or tell us your preferred destinations, dates, and passenger count in the enquiry form or on WhatsApp for a tailored travel plan.',
      ta: 'எங்கள் சுற்றுலா தொகுப்புகள் பகுதியில் உள்ள எந்தவொரு பயணத் திட்டத்திலும் "இப்போதே விசாரிக்கவும்" என்பதைக் கிளிக் செய்யலாம் அல்லது உங்கள் விருப்ப இடங்கள் மற்றும் தேதிகளை வாட்ஸ்அப் மூலம் பகிரலாம்.',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Are vehicles available for outstation trips?',
      ta: 'வெளியூர் பயணங்களுக்கு வாகனங்கள் கிடைக்குமா?',
    },
    answer: {
      en: 'Yes, we arrange vehicles for local Thiruvarur trips as well as outstation tours across Tamil Nadu, Kerala, and other South Indian destinations.',
      ta: 'ஆம், திருவாரூர் உள்ளூர் பயணங்கள் மட்டுமின்றி தமிழ்நாடு, கேரளா மற்றும் தென்னிந்தியா முழுவதும் வெளியூர் சுற்றுலாக்களுக்கு வாகனங்கள் வழங்கப்படுகின்றன.',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'What seating capacities are available?',
      ta: 'என்னென்ன இருக்கை வசதிகள் கொண்ட வாகனங்கள் உள்ளன?',
    },
    answer: {
      en: 'Our fleet spans from 4+1 sedans (Maruti Dzire, Toyota Etios) and 6+1 / 7+1 MPVs (Maruti Ertiga, Toyota Rumion, Innova Crysta) to 12 & 18 Seater Tempo Travellers, 16 Seater Urbania, 21 Seater Coach Van AC, and a 40 Seater AC Bus.',
      ta: '4+1 செடான்கள் (டிசையர், எட்டியோஸ்), 6+1 / 7+1 எம்பிவிகள் (எர்டிகா, ரூமியன், இன்னோவா கிரிஸ்டா), 12 & 18 இருக்கை டெம்போ டிராவலர், 16 இருக்கை அர்பேனியா, 21 இருக்கை ஏசி கோச் வேன் மற்றும் 40 இருக்கை ஏசி பேருந்து வரை உள்ளன.',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'Are AC vehicles available?',
      ta: 'ஏசி வசதி கொண்ட வாகனங்கள் கிடைக்குமா?',
    },
    answer: {
      en: 'Yes, we offer AC coach options including our 40 Seater AC Bus and Coach Van AC – 21 Seater, and you can confirm AC preferences for any car, MPV, Urbania, or Tempo Traveller when submitting your enquiry.',
      ta: 'ஆம், 40 இருக்கை ஏசி பேருந்து மற்றும் 21 இருக்கை ஏசி கோச் வேன் உள்ளிட்ட ஏசி வாகனங்கள் உள்ளன. கார் மற்றும் வேன்களுக்கான ஏசி விவரத்தை விசாரணையின்போது உறுதிப்படுத்திக்கொள்ளலாம்.',
    },
  },
  {
    id: 'faq-6',
    question: {
      en: 'Can I arrange airport pickup?',
      ta: 'விமான நிலைய பிக்அப் மற்றும் டிராப் ஏற்பாடு செய்ய முடியுமா?',
    },
    answer: {
      en: 'Yes, we provide punctual airport taxi pickup and drop-off services between Thiruvarur / nearby towns and major airports such as Trichy, Chennai, and Madurai.',
      ta: 'ஆம், திருவாரூர் மற்றும் சுற்றுவட்டாரப் பகுதிகளிலிருந்து திருச்சி, சென்னை, மதுரை ஆகிய விமான நிலையங்களுக்கு சரியான நேரத்தில் பிக்அப் மற்றும் டிராப் சேவை வழங்கப்படுகிறது.',
    },
  },
  {
    id: 'faq-7',
    question: {
      en: 'Can I book hotel reservations?',
      ta: 'ஹோட்டல் அறை முன்பதிவு செய்து தரப்படுமா?',
    },
    answer: {
      en: 'Yes, along with transportation, Shree Sai Tourism assists with hotel reservations and room reservations suited to your travel itinerary and family needs.',
      ta: 'ஆம், பயண வாகனங்களுடன் உங்கள் பயணத் திட்டம் மற்றும் குடும்ப வசதிக்கு ஏற்ற ஹோட்டல் மற்றும் அறை முன்பதிவு உதவிகளையும் செய்து தருகிறோம்.',
    },
  },
  {
    id: 'faq-8',
    question: {
      en: 'Can I arrange group tours?',
      ta: 'குழு சுற்றுலாக்கள் ஏற்பாடு செய்ய முடியுமா?',
    },
    answer: {
      en: 'Certainly! We organize family reunions, temple group tours, educational tours, and corporate outings with 12-seater to 40-seater vehicles and coordinated pickup services.',
      ta: 'நிச்சயமாக! குடும்ப நிகழ்வுகள், ஆன்மீகக் குழுப் பயணங்கள், கல்விச் சுற்றுலாக்கள் மற்றும் அலுவலகப் பயணங்களுக்கு 12 முதல் 40 இருக்கை வாகனங்களுடன் முழுமையான ஏற்பாடு செய்கிறோம்.',
    },
  },
  {
    id: 'faq-9',
    question: {
      en: 'How do I confirm vehicle availability?',
      ta: 'வாகனம் கிடைப்பதை எவ்வாறு உறுதிப்படுத்துவது?',
    },
    answer: {
      en: 'Submit your travel dates, pickup location, destination, and passenger count through our Online Trip Enquiry form or WhatsApp. An enquiry does not auto-confirm a booking—our team manually verifies availability and confirms directly with you.',
      ta: 'உங்கள் பயண தேதி, புறப்படும் இடம், சேரும் இடம் மற்றும் பயணிகளின் எண்ணிக்கையை ஆன்லைன் படிவம் அல்லது வாட்ஸ்அப் மூலம் அனுப்பவும். எங்கள் குழு வாகன இருப்பை நேரடியாக சரிபார்த்து உங்களுக்கு உறுதிப்படுத்தும்.',
    },
  },
];
