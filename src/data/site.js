// All copy is taken verbatim from sangspa.com (see docs/source-audit/content). Nothing invented.
// Changes are listed in docs/content-review.md.

export const contact = {
  email: 'reservation@sangspaubud.com',
  hours: '09:00 AM — 10:00 PM',
  hoursNote: 'Open Daily',
  instagram: 'https://www.instagram.com/sangspaofficial/',
  tiktok: 'https://www.tiktok.com/@sangspaofficial',
  branches: {
    ubud: {
      key: 'ubud',
      name: 'Sang Spa Ubud',
      short: 'Ubud',
      route: '/sang-spa-ubud',
      address: 'Jl. Jembawan No.13B, Ubud, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571',
      addressShort: 'Jl. Jembawan No.13B, Ubud',
      phone: '+62 812 4611 3339',
      wa: '6281246113339',
      map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.8758467668795!2d115.26421037589583!3d-8.511433786187379!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23d6e976c4667%3A0x48d3ec9a1d095c32!2sSang%20Spa%20and%20Yoga%20Centre!5e0!3m2!1sen!2sid!4v1769756784828!5m2!1sen!2sid',
      directions: 'https://maps.app.goo.gl/gyhyXxyg5fUNiMbq8',
    },
    tropical: {
      key: 'tropical',
      name: 'Sang Spa Tropical',
      short: 'Tropical',
      route: '/sang-spa-tropical',
      address: 'Jl. Raya Pengosekan, Ubud, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571',
      addressShort: 'Jl. Raya Pengosekan Ubud',
      phone: '+62 821 3849 822',
      wa: '628213849822',
      map: 'https://www.google.com/maps?q=Sang+Spa+Tropical,+Jl.+Raya+Pengosekan,+Ubud,+Bali&output=embed',
      directions: 'https://www.google.com/maps/search/?api=1&query=Sang+Spa+Tropical+Jl+Raya+Pengosekan+Ubud',
    },
  },
};

export const nav = [
  { label: 'Sang Spa Ubud', href: '/sang-spa-ubud' },
  { label: 'Sang Spa Tropical', href: '/sang-spa-tropical' },
  { label: 'Healing Retreat', href: '/healing-retreat' },
  { label: 'Membership', href: '/#membership' },
  { label: 'About Us', href: '/about-us' },
];

export const footerLinks = [
  { label: 'Sang Spa Ubud', href: '/sang-spa-ubud' },
  { label: 'Sang Spa Tropical', href: '/sang-spa-tropical' },
  { label: 'Healing Retreat', href: '/healing-retreat' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Wisdom', href: '/blog' },
  { label: 'Faqs', href: '/#faq' },
  { label: 'Terms & Conditions', href: '/terms-conditions' },
];

export const home = {
  title: 'Authentic Balinese Healing in Ubud',
  lead: 'Since 2007, we’ve welcomed travelers from around the world to experience Genuine Balinese Healing.',
  introTitle: 'Every treatment is a journey into Restoration',
  introText:
    'Our holistic approach to wellness is rooted in ancient Balinese wisdom, embracing the concept of balance and harmony. We support you in recognizing how precious it is to be connected with yourself, feeling your breath, your body, and your present moment throughout your journey.',
  facts: [
    { big: 'Since 2007', small: 'Welcoming travelers to Genuine Balinese Healing' },
    { big: 'Two sanctuaries', small: 'Jembawan village and the Pengosekan jungle, Ubud' },
    { big: '09:00 – 22:00', small: 'Open daily at both sanctuaries' },
  ],
  sanctuaries: [
    {
      key: 'ubud',
      name: 'Sang Spa Ubud',
      line: 'Rooted in the culture and wellness traditions of Bali',
      text: 'A calm space to rest, recharge, and reset in Ubud.',
      images: ['ubud-dsc04054', 'ubud-1-loby-ssy'],
      alts: ['The garden path leading to Sang Spa Ubud', 'The lobby of Sang Spa Ubud'],
    },
    {
      key: 'tropical',
      name: 'Sang Spa Tropical',
      line: 'A tranquil place to relax and recharge in a tropical atmosphere.',
      text: 'Nestled in the heart of Ubud and away from crowds.',
      images: ['trop-fac-8-hallway', 'trop-fac-5-bathtub-sst'],
      alts: ['The flowering pathway at Sang Spa Tropical', 'A flower bath with rose petals at Sang Spa Tropical'],
    },
  ],
};

// Campaign from the source home page. Hidden automatically after the end date.
export const offers = {
  title: 'Restore & Save For a Limited Time',
  lead: 'Give your body space to soften, release tension, and return to your day with greater ease.',
  until: '2026-12-16T23:59:59+08:00',
  dates: '06 NOV – 16 DEC 2026',
  where: 'Available Daily At Sang Spa Ubud, Tropical, & Signature',
  items: [
    {
      id: 'deep-body-restoration',
      title: 'Deep Body Restoration',
      sub: 'Complete 150-Minute Restorative Ritual',
      lines: ['30m Herbal Bath', '90m Aromatherapy Massage'],
      highlight: 'Complimentary 30 Minutes Hair Wash',
      image: 'offer-rainy-day-herbal-bath-back-desktop-832w',
      alt: 'Guest relaxing in a flower-filled herbal bath, seen from the side and behind',
    },
    {
      id: 'morning-serenity',
      title: 'Morning Serenity',
      sub: 'Enjoy your Morning Privilege',
      lines: ['Happy Hour 09:00–13:00'],
      highlight: '10% OFF, valid for treatments 90 minutes or longer',
      image: 'offer-morning-serenity-side-back-massage-832w',
      alt: 'Guest with a flower in her hair receiving a relaxing back and shoulder massage',
    },
    {
      id: 'share-a-moment-of-harmony',
      title: 'Share a Moment of Harmony',
      sub: 'Complete Couple Ritual for Two',
      lines: ['Massage + Scrub + Romantic Flower Bath'],
      highlight: 'Complimentary Refreshment: Juice & Salad. Includes romantic candlelight & rose petal setup for two',
      image: 'offer-harmony-smiling-couple-bath-832w',
      alt: 'Smiling couple enjoying a romantic shared flower bath',
    },
  ],
};

export const gallery = [
  { image: 'gal-reflexology', alt: 'Reflexology at Sang Spa', name: 'Bali Reflexology Massage', dur: '60 min', price: 'IDR 349K ++' },
  { image: 'moment-dsc02539', alt: 'A guest resting in a herbal flower bath', name: 'Body Massage & Scrub', dur: '120 min', price: 'IDR 789K ++' },
  { image: 'gal-facial', alt: 'Facial at Sang Spa', name: 'Aromatic Facial', dur: '60 min', price: 'IDR 289K ++' },
  { image: 'gal-hair-spa', alt: 'Hair Spa at Sang Spa', name: 'Hair Spa', dur: '60 min', price: 'IDR 309K ++' },
  { image: 'gal-hot-stone', alt: 'Hot Stone at Sang Spa', name: 'Hot Stone Body Massage', dur: '90 min', price: 'IDR 829K ++' },
  { image: 'moment-dsc05895', alt: 'A therapist massaging a guest’s back', name: 'Traditional Balinese Massage', dur: '90 min', price: 'IDR 689K ++' },
  { image: 'moment-dsc04080', alt: 'A bowl of coconut milk held over a body scrub', name: 'Body Massage & Mask', dur: '120 min', price: 'IDR 789K ++' },
  { image: 'trop-menu-body-massage-scrub-mask', alt: 'A body scrub being applied', name: 'Body Massage Scrub & Mask', dur: '135 min', price: 'IDR 829K ++' },
];

export const membership = {
  title: 'Sang Spa Connect',
  lead: 'An exclusive circle of wellness. Choose your sanctuary, deepen your practice, and let us welcome you back — again and again.',
  programs: [
    {
      key: 'circle',
      tab: 'Sang Spa Ubud',
      name: 'Eling Circle',
      quote: '“Welcome back to yourself.” A sacred membership to renew body and mind.',
      cardType: 'Monthly Member',
      cardNo: '0000 0026 2025',
      image: 'ubud-1-loby-ssy',
      tiers: [
        { id: 'gentle-return', name: 'Gentle Return', kind: 'The Essentials', text: 'A steady foundation for your well-being. Perfect for maintaining a consistent rhythm of self-care and gentle maintenance.', perks: ['2x Signature Rituals', '15 Min Complimentary (Each visit)'], cta: 'Inquire' },
        { id: 'deep-connection', name: 'Deep Connection', kind: 'Restorative Balance', badge: 'Recommended', text: 'Deepen your practice. A weekly commitment to restoration that keeps you grounded, nourished, and truly connected to yourself.', perks: ['4x Signature Rituals', '15 Min Complimentary (Each)', 'Love-Self Juice (Each visit)'], cta: 'Join Circle' },
        { id: 'holistic-commitment', name: 'Holistic Commitment', kind: 'Ultimate Transformation', text: 'The ultimate devotion to self. An all-encompassing journey of transformation, cleansing, and total renewal for the dedicated soul.', perks: ['6x Signature Rituals', '15 Min Complimentary (Each)', '2x Detox Flower Baths (Free)'], cta: 'Inquire' },
      ],
    },
    {
      key: 'passport',
      tab: 'Sang Spa Tropical',
      name: 'Eling Passport',
      quote: '“Your key to a lush escape.” Immerse yourself in tropical renewal.',
      cardType: 'Lifestyle Access',
      cardNo: 'EJ-8821-BALI',
      image: 'trop-fac-2-garden-sst',
      tiers: [
        { id: 'tropical-me-time', name: 'Tropical Me-Time', kind: 'Flexible Escape', text: 'Your flexible passport to paradise. A quick, revitalizing escape designed for those moments when you simply need to press pause.', perks: ['2x Tropical Rituals', '15 Min Complimentary (Each)'], cta: 'Inquire' },
        { id: 'immersive-journey', name: 'Immersive Journey', kind: 'Deep Nature', badge: 'Best Value', text: 'Fully immerse in the tropical rhythm. Regular retreats into nature to reset your senses, sip fresh elixirs, and breathe freely.', perks: ['4x Tropical Rituals', '15 Min Complimentary (Each)', 'Tropical Juice (Each visit)'], cta: 'Get Passport' },
        { id: 'tropical-lifestyle', name: 'Tropical Lifestyle', kind: 'Full Sanctuary Access', text: 'Live the sanctuary life. Unlimited possibilities for those who seek to make exploration, detox, and nature their daily lifestyle.', perks: ['6x Tropical Rituals', '15 Min Complimentary (Each)', '2x Detox Flower Baths (Free)'], cta: 'Inquire' },
      ],
    },
  ],
};

export const faq = [
  { topic: 'Arrival', q: 'How Early Should I Arrive for My Appointment?', a: 'We recommend arriving at least 15–20 minutes before your scheduled appointment. This allows you to check in comfortably, enjoy a moment of relaxation, and prepare your body and mind for a truly holistic experience.' },
  { topic: 'Therapist', q: 'Can I Request a Male or Female Therapist?', a: 'Yes, absolutely. Your comfort is our priority. You are welcome to request a male or female therapist, and we will do our best to accommodate your preference based on availability.' },
  { topic: 'What to bring', q: 'What Other Essentials Should I Bring?', a: 'You don’t need to bring much—just yourself and a relaxed mindset. We provide all essential amenities, including towels, robes, and spa products. If you have any personal preferences or specific needs, feel free to inform our team in advance.' },
  { topic: 'What to wear', q: 'What Do I Wear for My Massage?', a: 'For most treatments, you will be provided with disposable underwear or a robe, depending on the therapy. Our therapists are professionally trained to ensure your privacy and comfort at all times. You may undress to your level of comfort.' },
  { topic: 'Tipping', q: 'Is It Customary to Tip in Bali?', a: 'Tipping is not mandatory, but it is always appreciated as a gesture of gratitude for excellent service. If you feel satisfied with your experience, you are welcome to offer a tip at your discretion.' },
];

export const ubud = {
  title: 'Sang Spa Ubud',
  lead: 'A calm space to rest, recharge, and reset in Ubud.',
  sanctuaryTitle: 'Our Sanctuary',
  sanctuaryLead: 'Created in awareness of nature’s rhythm, designed not to impress, but to hold space.',
  standard: [
    { title: 'Warm Balinese Hospitality', text: 'Every guest is welcomed with genuine care, kindness, and attentive service.' },
    { title: 'Authentic Healing Touch', text: 'Treatments delivered with skilled techniques inspired by traditional Balinese wellness.' },
    { title: 'Calm & Restorative Space', text: 'A peaceful environment designed to help guests relax, recharge, and feel at ease.' },
  ],
  facilities: [
    { image: 'ubud-1-loby-ssy', name: 'Serene Entry', line: 'Welcome to peace and tranquility' },
    { image: 'ubud-2-garden-ssy', name: 'Lush Gardens', line: 'Tropical nature in every corner' },
    { image: 'ubud-3-couple-room-ssy', name: 'Couple’s Suites', line: 'Shared spaces for connected healing' },
    { image: 'ubud-4-single-room-ssy', name: 'Private Rooms', line: 'Your personal sanctuary for therapy' },
    { image: 'ubud-6-salon-area-ssy', name: 'Salon Area', line: 'Complete your wellness journey' },
    { image: 'ubud-dsc04054', name: 'Spa Elements', line: 'Attention to holistic details' },
  ],
  menuTitle: 'Sang Spa Ubud Menu',
  menuLead: 'A space for calm, balance, and renewal.',
  moments: ['moment-dsc02383', 'moment-dsc02539', 'moment-dsc02561', 'moment-dsc03041', 'moment-dsc03118', 'moment-dsc04080', 'moment-dsc05895'],
  momentsAlt: [
    'A therapist pressing the sole of a guest’s foot',
    'A guest relaxing in a herbal bath',
    'Water poured into cupped hands',
    'Jars of herbs and flowers on a shelf',
    'A therapist holding a small bottle of oil',
    'A bowl of coconut milk held over a body scrub',
    'A therapist massaging a guest’s back',
  ],
  findTitle: 'Where to Find Us',
  findText: 'Nestled in the quiet, artistic lane of Jembawan. A sanctuary hidden in plain sight, just steps away from the heart of Ubud.',
};

export const tropical = {
  title: 'Sang Spa Tropical',
  lead: 'Your tropical escape to relax, unwind, and recharge.',
  escapeTitle: 'Tropical Escape at Sang Spa',
  escapeText: 'A calm tropical sanctuary in Ubud where you can relax, unwind, and enjoy a peaceful escape surrounded by nature.',
  escapePoints: [
    { title: 'Tropical Surroundings', text: 'Lush greenery and natural elements create a soothing atmosphere.' },
    { title: 'Warm Atmosphere', text: 'A cozy and welcoming space designed for relaxation.' },
    { title: 'Holiday Escape', text: 'A perfect place to pause and recharge during your time in Ubud.' },
  ],
  facilitiesTitle: 'Facilities',
  facilitiesLead: 'Comfortable facilities designed to enhance relaxation and well-being.',
  facilities: [
    { image: 'trop-fac-1-loby-sst', name: 'Serene Entry', line: 'Welcome to our jungle sanctuary' },
    { image: 'trop-fac-2-garden-sst', name: 'Lush Gardens', line: 'Tropical nature in every corner' },
    { image: 'trop-fac-3-couple-room-sst', name: 'Couple’s Suites', line: 'Shared spaces for connected healing' },
    { image: 'trop-fac-4-single-room-sst', name: 'Private Rooms', line: 'Your personal haven for therapy' },
    { image: 'trop-fac-5-bathtub-sst', name: 'Canopy Baths', line: 'Signature soaking rituals in nature' },
    { image: 'trop-fac-6-salon-sst', name: 'Salon Area', line: 'Complete your wellness journey' },
    { image: 'trop-fac-7-toilet-sst', name: 'Modern Amenities', line: 'Clean and comfortable facilities' },
    { image: 'trop-fac-8-hallway', name: 'Tranquil Pathways', line: 'Wander through our tropical estate' },
    { image: 'trop-fac-dsc02710', name: 'Spa Elements', line: 'Attention to holistic details' },
  ],
  menuTitle: 'Nature’s Menu',
  menuLead: 'Effortless relaxation, right here.',
  promiseTitle: 'Nature’s Promise',
  promiseLead: 'Why booking direct is the natural choice.',
  promises: [
    { title: 'Priority Riverside', text: 'Direct bookings get first priority for our coveted river-view pavilions.', image: 'trop-menu-holistic-spa-package', alt: 'A therapist preparing a guest for a treatment' },
    { title: 'Jungle Rate Guarantee', text: 'We guarantee the best price when you book directly with us, naturally.', image: 'trop-menu-good-karma', alt: 'Two therapists giving a four-hands massage' },
    { title: 'Fresh Preparation', text: 'We prepare your herbal baths and scrubs fresh upon your confirmed arrival.', image: 'trop-menu-body-massage-scrub-mask', alt: 'A natural body scrub being applied' },
  ],
  findTitle: 'Navigate to Nature',
  findText: 'We are located in Pengosekan, a quiet artistic village just minutes from the Ubud Centre.',
};

export const retreat = {
  title: 'The Healing Retreat',
  lead: 'A Half-Day Sacred Journey to Restore Your Body, Mind & Spirit.',
  price: 'Rp 1,559,000',
  duration: '5 Hours',
  availability: 'Daily (Except Mon)',
  tax: '++ (12% Tax not included)',
  experiencesTitle: 'Experiences',
  experiencesLead: 'A curated sequence designed to gently reset your nervous system.',
  steps: [
    { name: 'Intention', text: 'Mindful opening to connect with your inner landscape.' },
    { name: 'Gentle Yoga', text: 'Grounding flow to unblock stagnant energy.' },
    { name: 'Sound Bath', text: 'Tibetan bowls vibration therapy to dissolve tension.' },
    { name: 'Purification', text: 'Sacred Balinese “Melukat” water ritual.' },
    { name: 'Sattvic Meal', text: 'Nourish with organic, plant-based healing food.' },
  ],
  whyTitle: 'Reconnect with Your True Self',
  whyText: 'In the noise of modern life, the soul longs for a pause. This retreat is your permission to stop, breathe, and simply be.',
  benefits: ['Relieve mental and emotional exhaustion.', 'Digital detox to restore inner peace.'],
  guides: 'Guided by Masters: Yogi Putra & Healers',
  reflectionsTitle: 'Experience Reflections',
  reflections: [
    { name: 'Monica Wahib', quote: 'It was a truly spiritual and renewing experience. The meditation, yoga, sound healing, and water cleansing were beautifully arranged.' },
    { name: 'Paige Su', quote: 'The 5-hour retreat was magical and transformative. Yogi Putra and the team were so kind. Highly recommend it!' },
    { name: 'Krystya Darma', quote: 'A sacred place where I could reconnect with my inner child. Truly a must-try experience!' },
  ],
  secureTitle: 'Secure Your Sanctuary',
  faqTitle: 'Common Questions',
  faq: [
    { q: 'How do I book the session?', a: 'You can book directly via WhatsApp or our Website. Spaces fill up fast (limited to 4 pax), so early booking is recommended.' },
    { q: 'Are shower facilities available?', a: 'Yes, we provide premium clean facilities, towels, and amenities for all guests to use before and after rituals.' },
    { q: 'Is this suitable for beginners?', a: 'Absolutely. The yoga and meditation are intuitive and gentle, guided by experienced Masters suitable for all levels.' },
  ],
};

export const about = {
  title: 'It’s All About Your Journey',
  lead: 'Sang Spa began with a simple belief: genuine care does not need to be loud.',
  wisdomTitle: 'Wisdom of Harmony',
  wisdom: [
    { title: 'Tri Hita Karana', text: 'The ancient Balinese wisdom, Tri Hita Karana, reminds us to be always connected to the source of the energy (GOD), to human beings, and to nature. To be balanced in these three things, we have to create a deep connection to our inner self.' },
    { title: 'The Mantra “Sang”', text: 'Sang is an old sacred Mantra that awakens the Heart Chakra energy to be balanced. Our treatments were created by our yogi founder to align the flow of your body energy, following your deep pressure points to increase heart performance.' },
  ],
  stones: [
    { image: 'retreat-moment-dsc00690-111', alt: 'A guest meditating with her hands on her heart', label: 'The source' },
    { image: 'ubud-menu-eat-pray-love-package', alt: 'Two therapists caring for two guests', label: 'Human beings' },
    { image: 'ubud-2-garden-ssy', alt: 'The garden at Sang Spa Ubud', label: 'Nature' },
  ],
  care: [
    { title: 'A quieter kind of care', text: 'Genuine care does not need to be loud. It can be felt in the way a guest is welcomed, the time taken to understand how the body feels that day, and the calm that settles before a treatment begins.' },
    { title: 'Botanical, sensory, and personal', text: 'Natural textures, botanical aromas, warm water, gentle sound, and tropical greenery are part of the Sang Spa experience because the senses influence how quickly the mind can settle.' },
    { title: 'Use thoughtfully, not excessively', text: 'A comfortable treatment should provide what a guest needs without treating abundance as a measure of quality. “Natural” does not justify waste.' },
  ],
  sanctuariesTitle: 'Our Sanctuaries',
  sanctuariesLead: 'Two distinct atmospheres, one authentic soul.',
  sanctuaries: [
    { key: 'ubud', place: 'Jembawan, Ubud', name: 'Sang Spa Ubud', text: 'A sanctuary of silence in the heart of the village. Perfect for deep healing and yoga practice.', image: 'ubud-1-loby-ssy', alt: 'The lobby of Sang Spa Ubud' },
    { key: 'tropical', place: 'Pengosekan, Ubud', name: 'Sang Spa Tropical', text: 'Surrounded by lush tropical gardens. An escape to nature for body scrub and flower baths.', image: 'trop-fac-8-hallway', alt: 'The flowering pathway at Sang Spa Tropical' },
  ],
  awardsTitle: 'Recognized by the World',
  awards: ['award-3-1-239x300-1', 'award-6-237x300-2', 'award-7-240x300-2', 'award-8-228x300-2', 'award-10-1-228x300-2', 'award-11-229x300-2', 'award-12-228x300-2'],
  closeTitle: 'Ready to pause time?',
  closeText: 'Your journey to tranquility is just one click away.',
};

export const terms = {
  title: 'Terms & Conditions',
  lead: 'Terms of Service & Booking Policies',
  intro:
    'We are deeply honored to host you across our Ubud, Tropical, and Healing Retreat sanctuaries. To guarantee a tranquil, seamless experience for you and our other esteemed guests, please carefully review our comprehensive booking and cancellation terms below. By securing a reservation, you constitute your explicit acknowledgment and binding agreement to these policies.',
  sections: [
    {
      id: 'cancellation', title: 'Cancellation & Rescheduling Protocol',
      text: 'At Sang Spa, we highly value both your time and the dedicated schedules of our professional therapists. To maintain the integrity of our booking system, the following terms apply:',
      items: [
        ['Grace Period (Free Cancellation)', 'Cancellations or requests for rescheduling may be executed free of charge, provided they are formally submitted at least 24 (twenty-four) hours prior to your scheduled appointment.'],
        ['Late Cancellation', 'Any cancellation or modification made less than 24 hours before the scheduled service will incur a penalty equivalent to 50% (fifty percent) of the total reserved service value.'],
        ['No-Show Status', 'Guests who fail to arrive for their scheduled appointment without prior formal notification will be classified as a “No-Show.” In such instances, 100% (one hundred percent) of the total service value will be charged.'],
      ],
    },
    {
      id: 'arrival', title: 'Arrival & Punctuality',
      items: [
        ['Check-In', 'We cordially request that you arrive at least 15 minutes prior to your scheduled treatment. This allows adequate time for registration, a brief consultation, and pre-treatment relaxation.'],
        ['Tardy Arrivals', 'In the event of a delayed arrival, your treatment duration will be proportionally condensed to avoid disrupting the schedules of subsequent guests. Please be advised that the full standard service fee will remain strictly applicable.'],
      ],
    },
    {
      id: 'channels', title: 'Authorized Communication Channels',
      text: 'All requests regarding cancellations, rescheduling, or policy inquiries are only legally recognized when initiated through our official communication channels:',
      items: [
        ['WhatsApp / Telephone', '+62 812 4611 3339'],
        ['Email', 'reservation@sangspaubud.com'],
      ],
    },
    {
      id: 'refunds', title: 'Financial & Refund Protocol',
      items: [
        ['Processing Time', 'Approved refunds will be processed and disbursed within a maximum of 7 (seven) calendar days following written confirmation from Sang Spa management via the authorized channels outlined in Section 3.'],
        ['Administrative & Institutional Fees', 'Any financial levies, including but not limited to wire transfer costs, currency exchange margins, or third-party processing fees, are the sole responsibility of the guest and shall be deducted directly from the principal refund amount.'],
        ['Disbursement Method', 'Refunds will exclusively be remitted via bank transfer to a verified bank account designated by the guest.'],
        ['Waiver of Dispute Rights', 'For transactions processed through partnered third-party platforms, the guest expressly agrees to waive the right to initiate unwarranted chargebacks, disputes, or transaction contestations through said platforms.'],
        ['Amicable Resolution', 'All grievances or financial discrepancies must first be directed to Sang Spa management in good faith, allowing us the opportunity to achieve a fair and amicable resolution.'],
      ],
    },
    {
      id: 'force-majeure', title: 'Force Majeure',
      text: 'In the event of extraordinary circumstances beyond reasonable human control—including but not limited to certified medical emergencies, severe natural disasters, or unexpected governmental mandates—Sang Spa reserves the discretionary right to review, waive, or adjust standard cancellation penalties. Guests seeking exemption under Force Majeure must provide valid, official supporting documentation for management’s consideration.',
      after: 'Sang Spa reserves the unilateral right to amend these Terms & Conditions at any time without prior notice. The prevailing policies at the exact time of your booking confirmation shall definitively govern your reservation. Should you require any clarification, please consult our front desk personnel.',
    },
  ],
};
