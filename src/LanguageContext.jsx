import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    // NAVBAR
    home: "Home",
    about: "About",
    work: "Our Work",
    awareness: "Awareness",
    gallery: "Gallery",
    media: "Media",
    support: "Support",
    contact: "Contact",
    donate: "♥ Donate",

    // HOME HERO
    heroTitle: "They Cannot Speak.",
    heroTitle2: "We Can Make a",
    difference: "Difference.",

    heroDescription:
      "Every piece of plastic thrown carelessly can become a threat to an innocent life. We are working to protect cows, rescue animals, and create awareness for a cleaner India.",

    supportMission: "♥ Support Our Mission →",
    learnStory: "▣ Learn Our Story →",

    // MISSION HIGHLIGHTS
    rescueCare: "Rescue & Care",
    injuredCows: "for Injured Cows",
    createAwareness: "Create Awareness",
    plasticPollution: "About Plastic Pollution",
    buildCleaner: "Build a Cleaner",
    kinderIndia: "& Kinder India",
    joinUs: "Join Us in This",
    nobleCause: "Noble Cause",

    // PLASTIC SECTION
    hiddenDanger: "THE HIDDEN DANGER",
    plasticNotFood: "Plastic Is",
    notFood: "Not Food.",
    saveLives: "Save Their Lives.",

    plasticDescription:
      "Every day, cows accidentally consume plastic thrown into open garbage. This plastic can accumulate inside their digestive system, leading to serious health complications and sometimes death.",

    protectAnimals: "Protect innocent animals",
    keepClean: "Keep our surroundings clean",
    spreadAwareness: "Spread plastic awareness",
    understandDanger: "Understand the Danger",

    sayNoPlastic: "Say NO to Plastic",
    smallActions: "Small actions can protect innocent lives.",

    // DEMONSTRATION
    awarenessInitiative: "Awareness Initiative",
    uniqueInitiative: "OUR UNIQUE INITIATIVE",
    silentDemo: "A Silent Demonstration.",
    powerfulMessage: "A Powerful Message.",

    demoDescription:
      "Sometimes, seeing the problem is more powerful than simply hearing about it. Our steel cow demonstration model visually explains how plastic waste can accumulate inside a cow's stomach and highlights the dangers of careless plastic disposal.",

    realityDanger: "See the Reality. Understand the Danger.",

    demoSubtext:
      "An awareness initiative encouraging people to take responsibility for animal protection.",

    exploreAwareness: "Explore Our Awareness Work",

    // MEDIA
    mediaRecognition: "MEDIA & RECOGNITION",
    ourMission: "Our Mission.",
    theirHeadlines: "Their Headlines.",

    mediaDescription:
      "Our efforts to protect cows and spread awareness about plastic pollution have also received attention in newspapers. We believe every story shared can inspire more people to become part of the change.",

    exploreMedia: "Explore Media Coverage",
    workInNews: "Our Work in the News",

    // SUPPORT
    beReason: "BE THE REASON FOR CHANGE",
    together: "Together, We Can Create",
    kinderWorld: "A Kinder World.",

    supportDescription:
      "Protecting animals begins with awareness. Every responsible action brings us closer to a cleaner and safer India.",

    supportOurMission: "Support Our Mission",
    getInvolved: "Get Involved",

    // ABOUT
    aboutTitle: "About Us",
    whoWeAre: "Who We Are",
    aboutDescription:
      "We are an animal welfare organization dedicated to protecting, rescuing, and caring for animals in need.",

    mission: "Our Mission",
    vision: "Our Vision",

    // FOOTER
    footerText: "Together, We Can Make a Difference.",

    // CONTACT PAGE
contactInfo: "CONTACT INFORMATION",
contactHeading: "We're Always Here For You.",
contactIntro: "Whether you have a question or want to support our cause, feel free to connect with us.",

emailUs: "Email Us",
emailDescription: "Send us your questions or enquiries.",

callUs: "Call Us",
callDescription: "We are happy to speak with you.",

visitUs: "Visit Us",
visitDescription: "Come and connect with our team.",
ngoAddress: "Your NGO Address, Gujarat, India",

getInTouch: "GET IN TOUCH",
yourVoice: "Your Voice",
mattersToUs: "Matters To Us.",

contactMessage: "Every message matters. Whether you want to report an injured animal, volunteer, donate or simply learn more about our work, we would love to hear from you.",

contactNote: "Together, we can create a kinder world for every living being.",

followJourney: "FOLLOW OUR JOURNEY",

yourName: "Your Name",
namePlaceholder: "Enter your name",

emailAddress: "Email Address",
emailPlaceholder: "Enter your email",

phoneNumber: "Phone Number",
phonePlaceholder: "Enter your phone number",

subject: "Subject",
selectEnquiry: "Select an enquiry",

animalRescue: "Animal Rescue",
volunteering: "Volunteering",
donation: "Donation",
generalEnquiry: "General Enquiry",
other: "Other",

yourMessage: "Your Message",
messagePlaceholder: "Tell us how we can help you...",

sendMessage: "Send Message",
formSuccess: "Thank you for contacting us! We will get back to you soon.",

findLocation: "FIND OUR LOCATION",
comeSayHello: "Come Say Hello.",
welcomeMessage: "We would love to welcome you.",

bePartOfChange: "BE PART OF THE CHANGE",
oneConversation: "One Conversation.",
oneStepChange: "One Step Towards Change.",

contactBottomDescription: "Your kindness, time and support can change an animal's life. Let's work together to make this world a better place.",

knowOurMission: "Know Our Mission",
// GALLERY
gallerySubtitle: "OUR WORK & ACTIVITIES",
galleryTitle: "Every Picture Tells",
galleryTitleHighlight: "A Story.",

galleryDescription:
  "A glimpse of our efforts, social activities, awareness campaigns, events and the work we do to protect animals and create a better society.",

allActivities: "All Activities",
animalCare: "Animal Care",
socialWork: "Social Work",
awarenessPrograms: "Awareness Programs",
newspaperMedia: "Newspaper & Media",
eventsFunctions: "Events & Functions",

viewImage: "View Image",
galleryEmpty: "No photographs available in this category yet.",
closeImage: "Close Image",

"Cow Care & Protection": "Cow Care & Protection",
"Community Social Work": "Community Social Work",
"Plastic Awareness Campaign": "Plastic Awareness Campaign",
"Newspaper Coverage": "Newspaper Coverage",
"Awareness Function": "Awareness Function",
"Animal Welfare Activities": "Animal Welfare Activities",
"Helping Our Community": "Helping Our Community",
"Spreading Awareness": "Spreading Awareness",
// DONATE PAGE
donateHeroTag: "SUPPORT OUR MISSION",
donateHeroTitle: "Your Kindness Can",
donateHeroHighlight: "Change A Life.",
donateHeroDescription:
  "Every contribution helps us protect animals, support communities and create a kinder world.",

donateLabel: "MAKE A DIFFERENCE",
donateHeading: "Every Little Help Matters.",
donateDescription:
  "Your generous contribution helps us provide food, shelter, medical treatment and care to animals in need.",

animalProtection: "Animal Protection & Care",
medicalSupport: "Medical Help & Treatment",
socialWelfare: "Social Welfare Activities",
communityDevelopment: "Community Development",

scanDonate: "SCAN & DONATE",
makeContribution: "Make Your Contribution",
scanDescription:
  "Scan the QR code using any UPI application to make your donation.",
scanToPay: "Scan to Pay",
upiApps: "Google Pay · PhonePe · Paytm · BHIM",
securePayment: "🔒 Secure UPI Payment",
donateThankyou: "Thank you for supporting our mission ❤️",

donateImpactTag: "YOUR SUPPORT MATTERS",
donateImpactHeading: "Together, We Can Make A Difference.",
donateImpactDescription:
  "Every donation, big or small, brings us one step closer to a world filled with kindness and compassion.",

  // ABOUT
aboutTitle: "About Us",
whoWeAre: "Who We Are",

founderTag: "THE PERSON BEHIND THE MISSION",
founderHeading: "Meet Our Founder & Director",

founderDescription:
  "Natu Parmar, the Founder and Director, has dedicated his journey to social welfare and community development. He was previously associated with Navsarjan Trust, where he gained experience and contributed to social initiatives. After leaving Navsarjan Trust, he went on to establish Navnirman Trust with a vision of creating positive change in society. His work reflects a commitment to humanity, animal welfare, cow protection and helping communities in need. Through his efforts, he aims to inspire people to come together and build a more compassionate and responsible society.",

founderRole: "Founder & Director",
trustName: "Navnirman Trust",

aboutDescription:
  "We are an animal welfare organization dedicated to protecting, rescuing, and caring for animals in need.",

mission: "Our Mission",
vision: "Our Vision",
  },

  gu: {
    // NAVBAR
    home: "હોમ",
    about: "અમારા વિશે",
    work: "અમારું કાર્ય",
    awareness: "જાગૃતિ",
    gallery: "ગેલેરી",
    media: "મીડિયા",
    support: "સહયોગ",
    contact: "સંપર્ક",
    donate: "♥ દાન કરો",

    // HOME HERO
    heroTitle: "તેઓ બોલી શકતા નથી.",
    heroTitle2: "આપણે લાવી શકીએ છીએ",
    difference: "બદલાવ.",

    heroDescription:
      "બેદરકારીથી ફેંકવામાં આવતો પ્લાસ્ટિકનો દરેક ટુકડો નિર્દોષ જીવ માટે જોખમ બની શકે છે. અમે ગાયોના રક્ષણ, પ્રાણીઓના બચાવ અને સ્વચ્છ ભારત માટે જાગૃતિ ફેલાવવાનું કાર્ય કરી રહ્યા છીએ.",

    supportMission: "♥ અમારા કાર્યમાં સહયોગ આપો →",
    learnStory: "▣ અમારી સફર જાણો →",

    // MISSION HIGHLIGHTS
    rescueCare: "બચાવ અને સંભાળ",
    injuredCows: "ઘાયલ ગાયો માટે",
    createAwareness: "જાગૃતિ ફેલાવો",
    plasticPollution: "પ્લાસ્ટિક પ્રદૂષણ વિશે",
    buildCleaner: "સ્વચ્છ અને",
    kinderIndia: "દયાળુ ભારત બનાવો",
    joinUs: "આ ઉમદા કાર્યમાં",
    nobleCause: "અમારી સાથે જોડાઓ",

    // PLASTIC SECTION
    hiddenDanger: "છુપાયેલું જોખમ",
    plasticNotFood: "પ્લાસ્ટિક",
    notFood: "ખોરાક નથી.",
    saveLives: "તેમનો જીવ બચાવો.",

    plasticDescription:
      "દરરોજ ગાયો ખુલ્લા કચરામાં ફેંકવામાં આવેલો પ્લાસ્ટિક અજાણતાં ખાઈ જાય છે. આ પ્લાસ્ટિક તેમના પાચનતંત્રમાં જમા થઈ ગંભીર સ્વાસ્થ્ય સમસ્યાઓ ઊભી કરી શકે છે અને ક્યારેક મૃત્યુનું કારણ પણ બની શકે છે.",

    protectAnimals: "નિર્દોષ પ્રાણીઓનું રક્ષણ કરો",
    keepClean: "આપણી આસપાસ સ્વચ્છતા રાખો",
    spreadAwareness: "પ્લાસ્ટિક વિશે જાગૃતિ ફેલાવો",
    understandDanger: "જોખમ સમજો",

    sayNoPlastic: "પ્લાસ્ટિકને ના કહો",
    smallActions: "નાના પ્રયત્નો નિર્દોષ જીવોનું રક્ષણ કરી શકે છે.",

    // DEMONSTRATION
    awarenessInitiative: "જાગૃતિ અભિયાન",
    uniqueInitiative: "અમારી વિશિષ્ટ પહેલ",
    silentDemo: "એક મૌન પ્રદર્શન.",
    powerfulMessage: "એક શક્તિશાળી સંદેશ.",

    demoDescription:
      "ક્યારેક સમસ્યાને પોતાની આંખે જોવી એ માત્ર સાંભળવા કરતાં વધુ અસરકારક હોય છે. અમારું સ્ટીલ ગાયનું પ્રદર્શન મોડેલ ગાયના પેટમાં પ્લાસ્ટિકનો કચરો કેવી રીતે જમા થઈ શકે છે તે સમજાવે છે અને બેદરકારીથી પ્લાસ્ટિક ફેંકવાના જોખમો વિશે જાગૃતિ ફેલાવે છે.",

    realityDanger: "વાસ્તવિકતા જુઓ. જોખમ સમજો.",

    demoSubtext:
      "પ્રાણીઓના રક્ષણની જવાબદારી સ્વીકારવા લોકોને પ્રેરિત કરતી જાગૃતિ પહેલ.",

    exploreAwareness: "અમારું જાગૃતિ કાર્ય જુઓ",

    // MEDIA
    mediaRecognition: "મીડિયા અને માન્યતા",
    ourMission: "અમારું કાર્ય.",
    theirHeadlines: "સમાચારની હેડલાઇન્સ.",

    mediaDescription:
      "ગાયોના રક્ષણ અને પ્લાસ્ટિક પ્રદૂષણ વિશે જાગૃતિ ફેલાવવાના અમારા પ્રયાસોને અખબારોમાં પણ સ્થાન મળ્યું છે. અમારું માનવું છે કે દરેક શેર કરેલી વાર્તા વધુ લોકોને પરિવર્તનનો ભાગ બનવા પ્રેરિત કરી શકે છે.",

    exploreMedia: "મીડિયામાં અમારા વિશે જાણો",
    workInNews: "સમાચારમાં અમારું કાર્ય",

    // SUPPORT
    beReason: "બદલાવનું કારણ બનો",
    together: "સાથે મળીને આપણે બનાવી શકીએ",
    kinderWorld: "એક દયાળુ દુનિયા.",

    supportDescription:
      "પ્રાણીઓનું રક્ષણ જાગૃતિથી શરૂ થાય છે. દરેક જવાબદાર પગલું આપણને સ્વચ્છ અને સુરક્ષિત ભારત તરફ લઈ જાય છે.",

    supportOurMission: "અમારા કાર્યમાં સહયોગ આપો",
    getInvolved: "અમારી સાથે જોડાઓ",

    // ABOUT
    aboutTitle: "અમારા વિશે",
    whoWeAre: "અમે કોણ છીએ?",
    aboutDescription:
      "અમે જરૂરિયાતમંદ પ્રાણીઓના રક્ષણ, બચાવ અને સંભાળ માટે સમર્પિત સંસ્થા છીએ.",

    mission: "અમારું મિશન",
    vision: "અમારું વિઝન",

    // FOOTER
    footerText: "સાથે મળીને આપણે બદલાવ લાવી શકીએ છીએ.",

    // CONTACT PAGE
contactInfo: "સંપર્ક માહિતી",
contactHeading: "અમે હંમેશા તમારી સાથે છીએ.",
contactIntro: "તમારો કોઈ પ્રશ્ન હોય કે અમારા કાર્યમાં સહયોગ આપવા માંગતા હો, તો નિઃસંકોચ અમારો સંપર્ક કરો.",

emailUs: "ઈમેલ કરો",
emailDescription: "તમારા પ્રશ્નો અથવા પૂછપરછ અમને મોકલો.",

callUs: "કૉલ કરો",
callDescription: "અમને તમારી સાથે વાત કરવામાં આનંદ થશે.",

visitUs: "મુલાકાત લો",
visitDescription: "અમારી ટીમને મળવા આવો.",
ngoAddress: "તમારી સંસ્થાનું સરનામું, ગુજરાત, ભારત",

getInTouch: "અમારો સંપર્ક કરો",
yourVoice: "તમારો અવાજ",
mattersToUs: "અમારા માટે મહત્વપૂર્ણ છે.",

contactMessage: "દરેક સંદેશ અમારા માટે મહત્વપૂર્ણ છે. તમે ઘાયલ પ્રાણીની જાણ કરવા માંગતા હો, સ્વયંસેવક બનવા માંગતા હો, દાન આપવા માંગતા હો કે અમારા કાર્ય વિશે જાણવા માંગતા હો, અમને તમારો સંપર્ક કરવામાં આનંદ થશે.",

contactNote: "સાથે મળીને આપણે દરેક જીવ માટે વધુ દયાળુ દુનિયા બનાવી શકીએ છીએ.",

followJourney: "અમારી સફરને અનુસરો",

yourName: "તમારું નામ",
namePlaceholder: "તમારું નામ લખો",

emailAddress: "ઈમેલ સરનામું",
emailPlaceholder: "તમારો ઈમેલ લખો",

phoneNumber: "ફોન નંબર",
phonePlaceholder: "તમારો ફોન નંબર લખો",

subject: "વિષય",
selectEnquiry: "પૂછપરછ પસંદ કરો",

animalRescue: "પ્રાણી બચાવ",
volunteering: "સ્વયંસેવક બનવું",
donation: "દાન",
generalEnquiry: "સામાન્ય પૂછપરછ",
other: "અન્ય",

yourMessage: "તમારો સંદેશ",
messagePlaceholder: "અમને જણાવો કે અમે તમારી કેવી રીતે મદદ કરી શકીએ...",

sendMessage: "સંદેશ મોકલો",
formSuccess: "અમારો સંપર્ક કરવા બદલ આભાર! અમે ટૂંક સમયમાં તમારો સંપર્ક કરીશું.",

findLocation: "અમારું સ્થાન શોધો",
comeSayHello: "અમને મળવા આવો.",
welcomeMessage: "અમે તમારું સ્વાગત કરવા આતુર છીએ.",

bePartOfChange: "બદલાવનો ભાગ બનો",
oneConversation: "એક વાતચીત.",
oneStepChange: "બદલાવ તરફ એક પગલું.",

contactBottomDescription: "તમારી દયા, સમય અને સહયોગ કોઈ પ્રાણીનું જીવન બદલી શકે છે. ચાલો સાથે મળીને આ દુનિયાને વધુ સારી બનાવીએ.",

knowOurMission: "અમારા મિશન વિશે જાણો",
// GALLERY
gallerySubtitle: "અમારું કાર્ય અને પ્રવૃત્તિઓ",
galleryTitle: "દરેક તસવીર કહે છે",
galleryTitleHighlight: "એક વાર્તા.",

galleryDescription:
  "પ્રાણીઓનું રક્ષણ અને વધુ સારા સમાજના નિર્માણ માટેના અમારા પ્રયાસો, સામાજિક પ્રવૃત્તિઓ, જાગૃતિ અભિયાનો અને કાર્યક્રમોની એક ઝલક.",

allActivities: "તમામ પ્રવૃત્તિઓ",
animalCare: "પ્રાણી સંભાળ",
socialWork: "સામાજિક કાર્ય",
awarenessPrograms: "જાગૃતિ કાર્યક્રમો",
newspaperMedia: "અખબારો અને મીડિયા",
eventsFunctions: "કાર્યક્રમો અને સમારંભો",

viewImage: "તસવીર જુઓ",
galleryEmpty: "આ વિભાગમાં હાલમાં કોઈ તસવીરો ઉપલબ્ધ નથી.",
closeImage: "તસવીર બંધ કરો",

"Cow Care & Protection": "ગાયોની સંભાળ અને રક્ષણ",
"Community Social Work": "સામાજિક સેવા કાર્ય",
"Plastic Awareness Campaign": "પ્લાસ્ટિક જાગૃતિ અભિયાન",
"Newspaper Coverage": "અખબારમાં પ્રસિદ્ધિ",
"Awareness Function": "જાગૃતિ કાર્યક્રમ",
"Animal Welfare Activities": "પ્રાણી કલ્યાણ પ્રવૃત્તિઓ",
"Helping Our Community": "સમાજની મદદ",
"Spreading Awareness": "જાગૃતિ ફેલાવવી",

// DONATE PAGE
donateHeroTag: "અમારા અભિયાનને સહયોગ આપો",
donateHeroTitle: "તમારી દયાભાવના",
donateHeroHighlight: "કોઈનું જીવન બદલી શકે છે.",
donateHeroDescription:
  "તમારું દરેક યોગદાન અમને પ્રાણીઓનું રક્ષણ કરવા, સમાજને મદદ કરવા અને એક દયાળુ વિશ્વનું નિર્માણ કરવામાં મદદ કરે છે.",

donateLabel: "પરિવર્તન લાવવામાં સહભાગી બનો",
donateHeading: "તમારી નાની મદદ પણ મહત્વપૂર્ણ છે.",
donateDescription:
  "તમારું ઉદાર યોગદાન જરૂરિયાતમંદ પ્રાણીઓને ખોરાક, આશ્રય, તબીબી સારવાર અને સંભાળ પૂરી પાડવામાં મદદ કરે છે.",

animalProtection: "પ્રાણી સંરક્ષણ અને સંભાળ",
medicalSupport: "તબીબી સહાય અને સારવાર",
socialWelfare: "સામાજિક કલ્યાણ પ્રવૃત્તિઓ",
communityDevelopment: "સમુદાયનો વિકાસ",

scanDonate: "સ્કેન કરો અને દાન આપો",
makeContribution: "તમારું યોગદાન આપો",
scanDescription:
  "દાન આપવા માટે કોઈપણ UPI એપ્લિકેશન દ્વારા આ QR કોડ સ્કેન કરો.",
scanToPay: "સ્કેન કરીને ચુકવણી કરો",
upiApps: "Google Pay · PhonePe · Paytm · BHIM",
securePayment: "🔒 સુરક્ષિત UPI ચુકવણી",
donateThankyou: "અમારા અભિયાનને સહયોગ આપવા બદલ આભાર ❤️",

donateImpactTag: "તમારો સહયોગ મહત્વપૂર્ણ છે",
donateImpactHeading: "ચાલો, સાથે મળીને પરિવર્તન લાવીએ.",
donateImpactDescription:
  "તમારું દરેક દાન, ભલે નાનું હોય કે મોટું, આપણને દયા, કરુણા અને માનવતાથી ભરપૂર વિશ્વ બનાવવાની નજીક લઈ જાય છે.",

  // ABOUT
aboutTitle: "અમારા વિશે",
whoWeAre: "અમે કોણ છીએ?",

founderTag: "અમારા અભિયાન પાછળની વ્યક્તિ",
founderHeading: "અમારા સ્થાપક અને નિયામકને મળો",

founderDescription:
  "નટુ પરમાર, સ્થાપક અને નિયામક તરીકે, પોતાનું જીવન સામાજિક કલ્યાણ અને સમાજના વિકાસ માટે સમર્પિત કરી રહ્યા છે. તેઓ અગાઉ નવસર્જન ટ્રસ્ટ સાથે જોડાયેલા હતા, જ્યાં તેમણે અનુભવ મેળવ્યો અને સામાજિક પ્રવૃત્તિઓમાં યોગદાન આપ્યું. નવસર્જન ટ્રસ્ટ છોડ્યા બાદ તેમણે સમાજમાં સકારાત્મક પરિવર્તન લાવવાના ઉદ્દેશ્ય સાથે નવ નિર્માણ ટ્રસ્ટની સ્થાપના કરી. તેમનું કાર્ય માનવતા, પ્રાણી કલ્યાણ, ગૌરક્ષણ અને જરૂરિયાતમંદ લોકોની મદદ પ્રત્યેની પ્રતિબદ્ધતા દર્શાવે છે. તેઓ લોકોને સાથે મળીને વધુ દયાળુ અને જવાબદાર સમાજનું નિર્માણ કરવા પ્રેરિત કરે છે.",

founderRole: "સ્થાપક અને નિયામક",
trustName: "નવનિર્માણ ટ્રસ્ટ",

aboutDescription:
  "અમે જરૂરિયાતમંદ પ્રાણીઓના રક્ષણ, બચાવ અને સંભાળ માટે સમર્પિત સંસ્થા છીએ.",

mission: "અમારું મિશન",
vision: "અમારું વિઝન",
  }
};

export function LanguageProvider({ children }) {

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("ngo-language") || "en";
  });

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem("ngo-language", lang);
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{ language, changeLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);