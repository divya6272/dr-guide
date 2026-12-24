/**
 * content.js — EVERY word shown on the site lives here, in English and Hindi.
 * Dr. Shanu reviews and edits this one file; nothing else needs to change.
 *
 * Items marked CONFIRM were written from what the clinic shared (reel text,
 * common DM questions) and need her to confirm or correct them.
 */
const L = (en, hi) => ({ en, hi });

export const SITE = Object.freeze({
  /** Dr. Shanu has reviewed the text. Set to false to show the yellow "draft" ribbon again. */
  approved: true,
  clinic: {
    name: 'Anksh Physiotherapy Clinic',
    doctor: 'Dr. Shanu Rohira Paryani',
    degree: 'MPT (Ortho)',
    tagline: L('Spine, Joint & Women Health Expert', 'स्पाइन, जोड़ और महिला स्वास्थ्य विशेषज्ञ'),
    address: 'Plot No 1852, Scheme No 114 Part 1, Near Khalsa Chowk, Indore, MP 452010',
    mapsUrl: 'https://maps.app.goo.gl/5PacWMkcCjf7Z4Th9',
    phones: ['8003067111', '9479737922'],
    whatsapp: '919479737922',
    instagram: 'ankshphysiotherapy',
    youtube: 'ankshphysiotherapy',
  },
  session: {
    weekday: 0, // Sunday
    startHour: 10,
    startMinute: 0,
    durationMin: 60,
    /** From the clinic's poster: registration fee ₹99. CONFIRM it applies to every Sunday. Also update the 'fee' FAQ answer below if it changes. */
    fee: L('₹99', '₹99'),
  },
});

export const UI = Object.freeze({
  draft: L('Draft: Dr. Shanu is still reviewing this page.', 'ड्राफ्ट: डॉ. शानू अभी इस पेज की समीक्षा कर रही हैं।'),
  skip: L('Skip to main content', 'मुख्य सामग्री पर जाएँ'),
  navWhy: L('Why join', 'क्यों जुड़ें'),
  navPlans: L('Sessions', 'सेशन'),
  plansTitle: L('Your path with Dr. Shanu', 'डॉ. शानू के साथ आपका रास्ता'),
  plansIntro: L('Start with the Sunday webinar. Then choose the help that fits you.', 'रविवार के वेबिनार से शुरू करें। फिर वह मदद चुनें जो आपके लिए सही हो।'),
  stepWord: L('Step {n}', 'चरण {n}'),
  book: L('Book this session', 'यह सेशन बुक करें'),
  teamTitle: L('Meet the Anksh team', 'अंकश की टीम से मिलिए'),
  teamTagline: L('Move Better · Feel Stronger · Live Healthier', 'बेहतर चलें · मज़बूत महसूस करें · स्वस्थ जिएँ'),
  teamChips: [L('Pain Relief', 'दर्द से राहत'), L('Recover Faster', 'जल्दी रिकवरी'), L('Live Active', 'सक्रिय जीवन')],
  teamAlt: L('The Anksh Physiotherapy team with Dr. Shanu in front of the clinic logo', 'क्लिनिक के लोगो के सामने डॉ. शानू और अंकश फ़िज़ियोथेरेपी की टीम'),
  quizResultPersonal: L('Prefer personal advice? Book a personal consultation.', 'पर्सनल सलाह चाहिए? पर्सनल कंसल्टेशन बुक करें।'),
  navDr: L('What is DR', 'DR क्या है'),
  navQuiz: L('Quiz', 'क्विज़'),
  navAsk: L('Ask AI', 'AI से पूछें'),
  heroChips: [
    L('Online webinar', 'ऑनलाइन वेबिनार'),
    L('Every Sunday, 10 AM', 'हर रविवार, सुबह 10 बजे'),
    L('English + हिन्दी', 'English + हिन्दी'),
  ],
  badgeDoctor: L('Physiotherapist · Women\'s health', 'फ़िज़ियोथेरेपिस्ट · महिला स्वास्थ्य'),
  stickyRegister: L('Register · {fee}', 'रजिस्टर करें · {fee}'),
  aiBadge: L('GenAI assistant', 'GenAI असिस्टेंट'),
  aiSub: L('Ask in English, Hindi or Hinglish. It answers only from Dr. Shanu\'s own information, and sends medical questions to a doctor.', 'English, हिन्दी या Hinglish में पूछें। यह सिर्फ़ डॉ. शानू की जानकारी से जवाब देता है, और मेडिकल सवाल डॉक्टर के पास भेजता है।'),
  quizProgress: L('Answered {n} of {t}', '{t} में से {n} के जवाब दिए'),
  staffLink: L('For clinic staff', 'क्लिनिक स्टाफ़ के लिए'),
  langSwitch: L('हिन्दी', 'English'),
  textSmaller: L('Smaller text', 'छोटे अक्षर'),
  textLarger: L('Larger text', 'बड़े अक्षर'),
  heroKicker: L('After delivery, or planning ahead?', 'डिलीवरी के बाद, या पहले से जानकारी?'),
  heroTitle: L('Does your tummy feel loose or "hanging" after delivery?', 'क्या डिलीवरी के बाद आपका पेट ढीला या "लटका" हुआ लगता है?'),
  heroText: L(
    'You may feel tired, with back pain too. It could be Diastasis Recti (DR). Learn what it is in two minutes, then join Dr. Shanu\'s online webinar for just ₹99.',
    'आपको थकान और कमर दर्द भी हो सकता है। यह डायस्टेसिस रेक्टी (DR) हो सकता है। दो मिनट में समझिए यह क्या है, फिर डॉ. शानू के ऑनलाइन वेबिनार से सिर्फ़ ₹99 में जुड़िए।',
  ),
  register: L('Register for the webinar', 'वेबिनार के लिए रजिस्टर करें'),
  takeQuiz: L('Take the 1-minute quiz', '1 मिनट का क्विज़ लें'),
  photoAlt: L('Dr. Shanu Rohira Paryani at the Anksh Physiotherapy reception', 'अंकश फिज़ियोथेरेपी के रिसेप्शन पर डॉ. शानू रोहिरा परयानी'),
  sessionTitle: L('Sunday group webinar', 'रविवार ग्रुप वेबिनार'),
  whenLabel: L('When', 'कब'),
  whenValue: L('Every Sunday, 10:00 to 11:00 AM (IST)', 'हर रविवार, सुबह 10:00 से 11:00 बजे (IST)'),
  joinLabel: L('How you join', 'कैसे जुड़ें'),
  joinValue: L('A WhatsApp group for the session', 'सेशन का WhatsApp ग्रुप'),
  bookTitle: L('Book your session', 'अपना सेशन बुक करें'),
  bookIntro: L('Choose a session and leave your name and phone number. The clinic will contact you.', 'सेशन चुनें और अपना नाम व फ़ोन नंबर दें। क्लिनिक आपसे संपर्क करेगी।'),
  fSession: L('Which session?', 'कौन सा सेशन?'),
  fName: L('Your name', 'आपका नाम'),
  fPhone: L('Phone number (10 digits)', 'फ़ोन नंबर (10 अंक)'),
  fWhen: L('Preferred day or time (optional)', 'पसंदीदा दिन या समय (वैकल्पिक)'),
  fWhenHint: L('Please do not write medical details here.', 'कृपया यहाँ मेडिकल जानकारी न लिखें।'),
  fWebinarNote: L('The webinar is every Sunday 10:00 to 11:00 AM, so no time is needed.', 'वेबिनार हर रविवार सुबह 10:00 से 11:00 बजे है, इसलिए समय बताने की ज़रूरत नहीं।'),
  fConsent: L('I agree that the clinic may contact me on this number about my booking.', 'मैं सहमत हूँ कि क्लिनिक मेरी बुकिंग के बारे में इस नंबर पर संपर्क कर सकती है।'),
  fSubmit: L('Send booking request', 'बुकिंग रिक्वेस्ट भेजें'),
  fSending: L('Sending…', 'भेज रहे हैं…'),
  eName: L('Please enter your name (2 to 60 letters).', 'कृपया अपना नाम लिखें (2 से 60 अक्षर)।'),
  ePhone: L('Please enter a valid 10-digit mobile number.', 'कृपया 10 अंकों का सही मोबाइल नंबर लिखें।'),
  ePlan: L('Please choose a session.', 'कृपया एक सेशन चुनें।'),
  eConsent: L('Please tick the box to continue.', 'आगे बढ़ने के लिए बॉक्स पर टिक करें।'),
  bookDone: L('Request sent. The clinic will contact you on {phone}.', 'रिक्वेस्ट भेज दी गई। क्लिनिक आपसे {phone} पर संपर्क करेगी।'),
  bookDemo: L('Demo mode: this request was NOT sent to the clinic yet. Please confirm on WhatsApp.', 'डेमो मोड: यह रिक्वेस्ट अभी क्लिनिक को नहीं भेजी गई। कृपया WhatsApp पर कन्फ़र्म करें।'),
  bookFail: L('We could not send your request. Please send it on WhatsApp instead.', 'हम आपकी रिक्वेस्ट नहीं भेज पाए। कृपया इसे WhatsApp पर भेजें।'),
  bookTooMany: L('Too many requests. Please try again in a while, or use WhatsApp.', 'बहुत ज़्यादा रिक्वेस्ट। कृपया थोड़ी देर बाद कोशिश करें, या WhatsApp इस्तेमाल करें।'),
  sendOnWhatsApp: L('Send on WhatsApp', 'WhatsApp पर भेजें'),
  bookWaMessage: L('Hi, I would like to book: {plan}. My name is {name}, phone {phone}. {when}', 'नमस्ते, मैं बुक करना चाहती हूँ: {plan}। मेरा नाम {name} है, फ़ोन {phone}। {when}'),
  seeAllSessions: L('See all sessions', 'सभी सेशन देखें'),
  modeLabel: L('Where', 'कहाँ'),
  modeValue: L('Online, from your phone', 'ऑनलाइन, अपने फ़ोन से'),
  feeLabel: L('Fee', 'फ़ीस'),
  feeAsk: L('Ask on WhatsApp', 'WhatsApp पर पूछें'),
  howTitle: L('How to register', 'रजिस्टर कैसे करें'),
  howSteps: [
    L('Choose "Sunday group webinar" in the booking form and send your name and phone number.', 'बुकिंग फ़ॉर्म में "रविवार ग्रुप वेबिनार" चुनें और अपना नाम व फ़ोन नंबर भेजें।'),
    L('The clinic contacts you and adds you to the WhatsApp group for the session.', 'क्लिनिक आपसे संपर्क करके आपको सेशन के WhatsApp ग्रुप में जोड़ेगी।'), // CONFIRM: how the group link is shared
    L('Be online every Sunday, 10:00 to 11:00 AM. Dr. Shanu explains what DR is.', 'हर रविवार सुबह 10:00 से 11:00 बजे ऑनलाइन रहें। डॉ. शानू समझाती हैं कि DR क्या है।'),
  ],
  whyTitle: L('Why join the session?', 'सेशन में क्यों जुड़ें?'),
  whyIntro: L('So you do not have to guess. You hear it from a physiotherapist.', 'ताकि आपको अंदाज़ा न लगाना पड़े। आप सीधे फ़िज़ियोथेरेपिस्ट से सुनती हैं।'),
  drTitle: L('What is DR?', 'DR क्या है?'),
  tabPost: L('After delivery', 'डिलीवरी के बाद'),
  tabPre: L('Before delivery', 'डिलीवरी से पहले'),
  diagramNormal: L('Muscles close together', 'मांसपेशियाँ पास-पास'),
  diagramDr: L('A gap between the muscles', 'मांसपेशियों के बीच गैप'),
  diagramAlt: L('Simple drawing of the tummy muscles: a small gap on the left, a wider gap with DR on the right.', 'पेट की मांसपेशियों का सरल चित्र: बाईं ओर छोटा गैप, दाईं ओर DR में चौड़ा गैप।'),
  seeDoctorTitle: L('See a doctor soon if you have', 'डॉक्टर को जल्दी दिखाएँ यदि'),
  quizTitle: L('Quick quizzes', 'छोटे क्विज़'),
  tabMyth: L('Myth or fact?', 'मिथक या सच?'),
  tabStage: L('Which stage are you in?', 'आप किस चरण में हैं?'),
  myth: L('Myth', 'मिथक'),
  fact: L('Fact', 'सच'),
  rightAnswer: L('Right!', 'सही!'),
  wrongAnswer: L('Not quite.', 'पूरी तरह नहीं।'),
  scoreText: L('You got {n} of {t} right.', 'आपके {t} में से {n} जवाब सही रहे।'),
  q1: L('Where are you right now?', 'आप अभी कहाँ हैं?'),
  stageOptions: [
    { value: 'pregnant', label: L('I am pregnant', 'मैं गर्भवती हूँ') },
    { value: 'planning', label: L('I am planning a pregnancy', 'मैं प्रेगनेंसी की योजना बना रही हूँ') },
    { value: 'delivered', label: L('I have delivered', 'मेरी डिलीवरी हो चुकी है') },
  ],
  q2: L('How did you deliver?', 'डिलीवरी कैसे हुई?'),
  deliveryOptions: [
    { value: 'normal', label: L('Normal delivery', 'नॉर्मल डिलीवरी') },
    { value: 'csection', label: L('C-section', 'सी-सेक्शन') },
  ],
  q3: L('How long ago?', 'कितना समय हुआ?'),
  sinceOptions: [
    { value: 'lt6w', label: L('Less than 6 weeks', '6 हफ़्ते से कम') },
    { value: '6w6m', label: L('6 weeks to 6 months', '6 हफ़्ते से 6 महीने') },
    { value: 'gt6m', label: L('More than 6 months', '6 महीने से ज़्यादा') },
    { value: 'years', label: L('It has been years (I will type how many)', 'सालों हो गए (मैं कितने साल लिखूँगी)') },
  ],
  yearsLabel: L('How many years ago?', 'कितने साल पहले?'),
  yearsHint: L('Type a number, for example 2', 'संख्या लिखें, जैसे 2'),
  yearsInvalid: L('Please type a whole number of years, from 1 to 60.', 'कृपया साल की पूरी संख्या लिखें, 1 से 60 के बीच।'),
  seeResult: L('See my result', 'मेरा नतीजा देखें'),
  fillAll: L('Please answer all the questions.', 'कृपया सभी सवालों के जवाब दें।'),
  resultNote: L('This is general information, not a check-up.', 'यह सामान्य जानकारी है, जाँच नहीं।'),
  faqTitle: L('Questions people ask', 'लोग अक्सर क्या पूछते हैं'),
  askTitle: L('Ask about DR or the session', 'DR या सेशन के बारे में पूछें'),
  askHint: L('Answers come only from Dr. Shanu\'s information. For your own body, please ask her.', 'जवाब सिर्फ़ डॉ. शानू की जानकारी से आते हैं। अपने शरीर के बारे में उनसे ही पूछें।'),
  askPlaceholder: L('Type your question', 'अपना सवाल लिखें'),
  ask: L('Ask', 'पूछें'),
  thinking: L('Thinking…', 'सोच रहे हैं…'),
  sourceAi: L('Answered from the clinic\'s information', 'क्लिनिक की जानकारी से जवाब'),
  sourceFaq: L('From the FAQ', 'FAQ से'),
  sourceSafety: L('Safety note', 'सुरक्षा सूचना'),
  noAnswer: L('I do not have this information. Please ask the clinic on WhatsApp.', 'मेरे पास यह जानकारी नहीं है। कृपया क्लिनिक से WhatsApp पर पूछें।'),
  askClinic: L('Ask the clinic on WhatsApp', 'क्लिनिक से WhatsApp पर पूछें'),
  contactTitle: L('Talk to the clinic', 'क्लिनिक से बात करें'),
  call: L('Call', 'कॉल करें'),
  instagram: L('Instagram', 'Instagram'),
  youtube: L('YouTube', 'YouTube'),
  directions: L('Get directions', 'रास्ता देखें'),
  footer: L(
    'This page gives general information to help you understand DR. It is not medical advice and does not replace a check-up by a doctor or physiotherapist.',
    'यह पेज DR को समझने के लिए सामान्य जानकारी देता है। यह चिकित्सीय सलाह नहीं है और डॉक्टर या फ़िज़ियोथेरेपिस्ट की जाँच का विकल्प नहीं है।',
  ),
  registerMessage: L('Hi, I would like to know more about the DR sessions.', 'नमस्ते, मैं DR सेशन के बारे में और जानना चाहती हूँ।'),
});

/** The reasons to join, taken from the clinic's own poster. No promises about results. */
export const WHY = Object.freeze([
  { title: L('Understand DR properly', 'DR को ठीक से समझें'), text: L('Learn what DR is and why your tummy may feel the way it does, from a physiotherapist.', 'जानिए DR क्या है और आपका पेट ऐसा क्यों महसूस हो सकता है, एक फ़िज़ियोथेरेपिस्ट से।') },
  { title: L('Core recovery guidance', 'कोर रिकवरी की जानकारी'), text: L('Hear how recovery of the core muscles is approached after delivery.', 'सुनिए डिलीवरी के बाद कोर मांसपेशियों की रिकवरी कैसे देखी जाती है।') },
  { title: L('Know the precautions', 'सावधानियाँ जानें'), text: L('Find out what to be careful about, so you do not do the wrong thing by accident.', 'जानिए किन बातों में सावधानी रखनी है, ताकि अनजाने में गलत चीज़ न हो।') },
  { title: L('Physiotherapy guidance', 'फ़िज़ियोथेरेपी मार्गदर्शन'), text: L('Guidance from Dr. Shanu, a physiotherapist who works with women\'s health.', 'डॉ. शानू से मार्गदर्शन, जो महिला स्वास्थ्य में काम करने वाली फ़िज़ियोथेरेपिस्ट हैं।') },
  { title: L('Easy and affordable', 'आसान और किफ़ायती'), text: L('Online from your phone, one hour on a Sunday morning, with a small registration fee.', 'अपने फ़ोन से ऑनलाइन, रविवार सुबह एक घंटा, और छोटी सी रजिस्ट्रेशन फ़ीस।') },
]);

/** The three ways to work with Dr. Shanu. Fees as shared by the clinic. CONFIRM: mode and duration of the personal consultation. */
export const PLANS = Object.freeze([
  {
    id: 'webinar',
    fee: L('₹99', '₹99'),
    title: L('Sunday group webinar', 'रविवार ग्रुप वेबिनार'),
    text: L('Join the group and hear Dr. Shanu explain what DR is. The best place to start.', 'ग्रुप से जुड़ें और डॉ. शानू से सुनें कि DR क्या है। शुरुआत के लिए सबसे अच्छा।'),
    points: [L('Every Sunday, 10:00 to 11:00 AM', 'हर रविवार, सुबह 10:00 से 11:00'), L('Online, with a WhatsApp group', 'ऑनलाइन, WhatsApp ग्रुप के साथ'), L('Book with your name and phone', 'नाम और फ़ोन नंबर से बुक करें')],
  },
  {
    id: 'personal',
    fee: L('₹300', '₹300'),
    title: L('Personal consultation', 'पर्सनल कंसल्टेशन'),
    text: L('For those who prefer not to join a group and want to understand their own case personally.', 'उनके लिए जो ग्रुप में नहीं आना चाहतीं और अपनी स्थिति को पर्सनली समझना चाहती हैं।'),
    points: [L('One-to-one with Dr. Shanu', 'डॉ. शानू के साथ वन-टू-वन'), L('Your own case, explained personally', 'आपकी अपनी स्थिति, पर्सनली समझाई गई'), L('Book on this page', 'इसी पेज पर बुक करें')],
  },
  {
    id: 'treatment',
    fee: L('₹1200', '₹1200'),
    title: L('Treatment package', 'ट्रीटमेंट पैकेज'),
    text: L('When you understand your case and want treatment from Dr. Shanu herself. After the sessions, you continue on your own.', 'जब आप अपनी स्थिति समझ चुकी हों और खुद डॉ. शानू से इलाज चाहती हों। सेशन के बाद आप खुद आगे जारी रखती हैं।'),
    points: [L('4 sessions in a month', 'महीने में 4 सेशन'), L('One session every week', 'हर हफ़्ते 1 सेशन'), L('Then you continue on your own', 'फिर आप खुद जारी रखती हैं')],
  },
]);

export const EDU = Object.freeze({
  post: {
    title: L('DR after delivery', 'डिलीवरी के बाद DR'),
    points: [
      L('Diastasis Recti (DR) is a gap between the left and right sides of the tummy muscle, the "six-pack" muscle.', 'डायस्टेसिस रेक्टी (DR) पेट की उस मांसपेशी के बाएँ और दाएँ हिस्से के बीच का गैप है जिसे "सिक्स-पैक" मांसपेशी कहते हैं।'),
      L('During pregnancy the growing baby stretches these muscles and the tissue between them, so a gap can form.', 'प्रेगनेंसी में बढ़ता बच्चा इन मांसपेशियों और उनके बीच के ऊतक को खींचता है, इसलिए गैप बन सकता है।'),
      L('It can follow a normal delivery as well as a C-section. It is common and it is not your fault.', 'यह नॉर्मल डिलीवरी के बाद भी हो सकता है और सी-सेक्शन के बाद भी। यह आम है और आपकी गलती नहीं है।'),
      L('Signs can include a tummy that feels loose or "hanging", a bulge in the middle, tiredness and back pain.', 'संकेतों में पेट का ढीला या "लटका" लगना, बीच में उभार, थकान और कमर दर्द हो सकते हैं।'),
      L('Only a physiotherapist can check for DR, so do not guess. Ask before you start any new exercise.', 'DR की जाँच सिर्फ़ फ़िज़ियोथेरेपिस्ट कर सकती हैं, इसलिए अंदाज़ा न लगाएँ। कोई भी नई एक्सरसाइज़ शुरू करने से पहले पूछें।'),
    ],
  },
  pre: {
    title: L('DR before delivery', 'डिलीवरी से पहले DR'),
    points: [
      L('A gap can start to form during pregnancy as the baby grows. This is why it helps to know about DR early.', 'बच्चा बढ़ने के साथ प्रेगनेंसी में ही गैप बनना शुरू हो सकता है। इसलिए DR के बारे में पहले से जानना फ़ायदेमंद है।'),
      L('Knowing what DR is lets you notice changes sooner and ask the right questions after delivery.', 'DR को जानने से आप बदलाव जल्दी पहचान पाती हैं और डिलीवरी के बाद सही सवाल पूछ पाती हैं।'),
      L('Ask your doctor or physiotherapist before starting any new workout in pregnancy.', 'प्रेगनेंसी में कोई भी नई एक्सरसाइज़ शुरू करने से पहले अपने डॉक्टर या फ़िज़ियोथेरेपिस्ट से पूछें।'),
      L('You can ask the clinic on WhatsApp if the Sunday session suits you.', 'रविवार का सेशन आपके लिए सही है या नहीं, यह क्लिनिक से WhatsApp पर पूछ सकती हैं।'),
    ],
  },
  seeDoctor: [
    L('Heavy bleeding, fever or a wound (stitch) that looks infected', 'ज़्यादा ब्लीडिंग, बुखार या टांके/घाव में इंफेक्शन जैसा लगना'),
    L('Severe or sharp pain', 'तेज़ या असहनीय दर्द'),
    L('Chest pain, trouble breathing or fainting', 'सीने में दर्द, साँस लेने में तकलीफ़ या बेहोशी'),
  ],
});

export const FAQS = Object.freeze([
  {
    id: 'when',
    q: L('When and at what time is the session?', 'सेशन कब और किस समय होता है?'),
    a: L('Every Sunday, 10:00 to 11:00 AM (IST).', 'हर रविवार, सुबह 10:00 से 11:00 बजे (IST)।'),
    keywords: ['when', 'kab', 'date', 'day', 'din', 'time', 'timing', 'baje', 'kitne baje', 'sunday', 'रविवार', 'इतवार', 'कब', 'समय', 'बजे', 'schedule'],
  },
  {
    id: 'what',
    q: L('What happens in the session?', 'सेशन में क्या होता है?'),
    a: L('It is an online webinar on DR (Diastasis Recti) awareness and recovery. Dr. Shanu, a physiotherapist, explains what DR is, core recovery, precautions, and physiotherapy guidance.', 'यह DR (डायस्टेसिस रेक्टी) अवेयरनेस और रिकवरी पर ऑनलाइन वेबिनार है। फ़िज़ियोथेरेपिस्ट डॉ. शानू बताती हैं कि DR क्या है, कोर रिकवरी, सावधानियाँ और फ़िज़ियोथेरेपी मार्गदर्शन।'),
    keywords: ['what', 'kya', 'hota', 'happens', 'session', 'includes', 'सेशन', 'क्या', 'होता'],
  },
  {
    id: 'join',
    q: L('How do I book or join?', 'मैं बुक कैसे करूँ या कैसे जुड़ूँ?'),
    a: L('Use the booking form on this page: choose the session, then send your name and phone number. The clinic will contact you, and for the Sunday webinar will add you to the WhatsApp group.', 'इस पेज के बुकिंग फ़ॉर्म में सेशन चुनें और अपना नाम व फ़ोन नंबर भेजें। क्लिनिक आपसे संपर्क करेगी, और रविवार के वेबिनार के लिए आपको WhatsApp ग्रुप में जोड़ेगी।'), // CONFIRM
    keywords: ['join', 'kaise', 'link', 'add', 'added', 'register', 'registration', 'group', 'zoom', 'meet', 'book', 'booking', 'appointment', 'jud', 'जुड़', 'कैसे', 'रजिस्टर', 'ऐड', 'बुक', 'अपॉइंटमेंट'],
  },
  {
    id: 'fee',
    q: L('Is there a fee?', 'क्या इसकी फ़ीस है?'),
    a: L('The Sunday group webinar is ₹99. A personal consultation is ₹300, and the treatment package (4 sessions in a month) is ₹1200.', 'रविवार का ग्रुप वेबिनार ₹99 का है। पर्सनल कंसल्टेशन ₹300 का है, और ट्रीटमेंट पैकेज (महीने में 4 सेशन) ₹1200 का है।'), // keep ₹99 in sync with SITE.session.fee
    keywords: ['fee', 'fees', 'paise', 'paisa', 'price', 'cost', 'charge', 'charges', 'free', 'payment', 'pay', 'kitne paise', 'पैसे', 'फीस', 'फ़ीस', 'शुल्क'],
  },
  {
    id: 'who',
    q: L('Who is the session for?', 'यह सेशन किसके लिए है?'),
    a: L('Mainly for women after delivery, normal or C-section, whose tummy feels loose or "hanging", or who have tiredness and back pain. If you are pregnant or planning, read the "Before delivery" guide here and ask the clinic whether the session suits you.', 'मुख्य रूप से डिलीवरी के बाद की महिलाओं के लिए, नॉर्मल या सी-सेक्शन, जिन्हें पेट ढीला या "लटका" लगता है, या थकान और कमर दर्द है। यदि आप गर्भवती हैं या योजना बना रही हैं, तो यहाँ "डिलीवरी से पहले" गाइड पढ़ें और क्लिनिक से पूछें कि सेशन आपके लिए सही है या नहीं।'), // CONFIRM
    keywords: ['eligible', 'suitable', 'pregnant', 'pregnancy', 'planning', 'before delivery', 'session for', 'who can', 'किसके', 'गर्भवती', 'प्रेगनेंसी'],
  },
  {
    id: 'csection',
    q: L('Does DR happen only after a C-section?', 'क्या DR सिर्फ़ सी-सेक्शन के बाद होता है?'),
    a: L('No. DR can happen after a normal delivery too. It comes from the changes of pregnancy, not only from a C-section.', 'नहीं। DR नॉर्मल डिलीवरी के बाद भी हो सकता है। यह प्रेगनेंसी के बदलावों से आता है, सिर्फ़ सी-सेक्शन से नहीं।'),
    keywords: ['csection', 'c-section', 'c', 'section', 'normal', 'only', 'sirf', 'सी-सेक्शन', 'सेक्शन', 'नॉर्मल', 'सिर्फ़', 'सिर्फ'],
  },
  {
    id: 'doctor',
    q: L('Who takes the session?', 'सेशन कौन लेता है?'),
    a: L('Dr. Shanu Rohira Paryani, MPT (Ortho), a spine, joint and women\'s health expert in Indore.', 'डॉ. शानू रोहिरा परयानी, MPT (Ortho), इंदौर की स्पाइन, जोड़ और महिला स्वास्थ्य विशेषज्ञ।'),
    keywords: ['doctor', 'dr', 'kaun', 'who', 'mam', 'madam', 'maam', 'shanu', 'डॉक्टर', 'कौन', 'मैम', 'शानू'],
  },
  {
    id: 'contact',
    q: L('How do I contact the clinic?', 'क्लिनिक से कैसे संपर्क करें?'),
    a: L('Use the WhatsApp, call or Instagram buttons at the bottom of this page. The clinic is near Khalsa Chowk, Indore.', 'इस पेज के नीचे दिए WhatsApp, कॉल या Instagram बटन इस्तेमाल करें। क्लिनिक इंदौर में खालसा चौक के पास है।'),
    keywords: ['contact', 'number', 'phone', 'call', 'whatsapp', 'instagram', 'संपर्क', 'नंबर'],
  },
  {
    id: 'personal',
    q: L('Can I get personal advice instead of the group?', 'क्या ग्रुप की जगह पर्सनल सलाह मिल सकती है?'),
    a: L('Yes. A personal consultation with Dr. Shanu is ₹300, for those who prefer not to join a group. Book it with the booking form on this page.', 'हाँ। जो ग्रुप में नहीं आना चाहतीं, उनके लिए डॉ. शानू के साथ पर्सनल कंसल्टेशन ₹300 का है। इस पेज के बुकिंग फ़ॉर्म से बुक करें।'), // CONFIRM: mode and duration
    keywords: ['personal', 'consultation', 'consult', 'private', 'individual', 'one-to-one', 'alone', 'group', 'nahi aana', 'nahi aani', 'पर्सनल', 'कंसल्टेशन'],
  },
  {
    id: 'treatment',
    q: L('What is the treatment package?', 'ट्रीटमेंट पैकेज क्या है?'),
    a: L('The treatment package is ₹1200: 4 sessions in a month, one every week, with Dr. Shanu. After that you continue on your own.', 'ट्रीटमेंट पैकेज ₹1200 का है: डॉ. शानू के साथ महीने में 4 सेशन, हर हफ़्ते 1। उसके बाद आप खुद जारी रखती हैं।'),
    keywords: ['treatment', 'package', 'therapy', 'sessions', 'month', 'mahine', 'ilaj', 'इलाज', 'पैकेज', 'ट्रीटमेंट'],
  },
  {
    id: 'where',
    q: L('Where is the clinic?', 'क्लिनिक कहाँ है?'),
    a: L('Anksh Physiotherapy Clinic, Plot No 1852, Scheme No 114 Part 1, Near Khalsa Chowk, Indore. Use the directions button at the bottom of this page.', 'अंकश फ़िज़ियोथेरेपी क्लिनिक, प्लॉट नं 1852, स्कीम नं 114 पार्ट 1, खालसा चौक के पास, इंदौर। इस पेज के नीचे रास्ता देखें बटन इस्तेमाल करें।'),
    keywords: ['where', 'location', 'address', 'kahan', 'map', 'directions', 'clinic', 'indore', 'khalsa', 'कहाँ', 'पता', 'क्लिनिक', 'इंदौर'],
  },
]);

export const MYTH_FACT = Object.freeze([
  {
    id: 'mf1',
    statement: L('DR happens only after a C-section.', 'DR सिर्फ़ सी-सेक्शन के बाद होता है।'),
    answer: 'myth',
    explain: L('It can follow a normal delivery too. It comes from the changes of pregnancy.', 'यह नॉर्मल डिलीवरी के बाद भी हो सकता है। यह प्रेगनेंसी के बदलावों से आता है।'),
  },
  {
    id: 'mf2',
    statement: L('DR means a gap between the two sides of the tummy muscle.', 'DR का मतलब पेट की मांसपेशी के दोनों हिस्सों के बीच का गैप है।'),
    answer: 'fact',
    explain: L('Yes. The gap forms because pregnancy stretches the muscle and the tissue between its sides.', 'हाँ। प्रेगनेंसी मांसपेशी और उसके दोनों हिस्सों के बीच के ऊतक को खींचती है, इसलिए गैप बनता है।'),
  },
  {
    id: 'mf3',
    statement: L('DR is only about how the tummy looks.', 'DR सिर्फ़ पेट के दिखने की बात है।'),
    answer: 'myth',
    explain: L('It can also come with tiredness and back pain, so it is worth getting guidance, not just looking at the mirror.', 'इसके साथ थकान और कमर दर्द भी हो सकते हैं, इसलिए सिर्फ़ शीशे में देखने के बजाय सही मार्गदर्शन लेना ठीक है।'),
  },
  {
    id: 'mf4',
    statement: L('Doing lots of sit-ups is the best way to fix DR.', 'ढेर सारे सिट-अप्स DR ठीक करने का सबसे अच्छा तरीका हैं।'),
    answer: 'myth',
    explain: L('Some exercises put extra pressure on the tummy. Ask a physiotherapist before you start.', 'कुछ एक्सरसाइज़ पेट पर ज़्यादा दबाव डालती हैं। शुरू करने से पहले फ़िज़ियोथेरेपिस्ट से पूछें।'),
  },
  {
    id: 'mf5',
    statement: L('DR can happen after any pregnancy, not just the first.', 'DR किसी भी प्रेगनेंसी के बाद हो सकता है, सिर्फ़ पहली के बाद नहीं।'),
    answer: 'fact',
    explain: L('Yes. Any pregnancy can stretch these muscles.', 'हाँ। कोई भी प्रेगनेंसी इन मांसपेशियों को खींच सकती है।'),
  },
]);

export const STAGE_RESULTS = Object.freeze({
  pre: {
    title: L('Good news: you can learn about DR early', 'अच्छी बात: आप DR के बारे में पहले से जान सकती हैं'),
    text: L('Read the "Before delivery" guide above. Ask the clinic on WhatsApp if the Sunday session suits you at this stage.', 'ऊपर का "डिलीवरी से पहले" गाइड पढ़ें। इस चरण में रविवार का सेशन आपके लिए सही है या नहीं, क्लिनिक से WhatsApp पर पूछें।'),
  },
  recent: {
    title: L('Take it gently for now', 'अभी आराम से चलें'),
    text: L('You delivered recently. Please check with your own doctor before you start any exercise. You can still register to learn about DR and ask your questions.', 'आपकी डिलीवरी हाल ही में हुई है। कोई भी एक्सरसाइज़ शुरू करने से पहले अपने डॉक्टर से पूछें। DR के बारे में जानने और सवाल पूछने के लिए आप रजिस्टर कर सकती हैं।'),
  },
  post: {
    title: L('The Sunday session is made for you', 'रविवार का सेशन आपके लिए है'),
    text: L('Dr. Shanu explains DR after delivery in simple words. Register for the Sunday webinar.', 'डॉ. शानू डिलीवरी के बाद के DR को सरल शब्दों में समझाती हैं। रविवार के वेबिनार के लिए रजिस्टर करें।'),
  },
  csectionNote: L('After a C-section, wait for your doctor\'s clearance before any exercise.', 'सी-सेक्शन के बाद, कोई भी एक्सरसाइज़ शुरू करने से पहले डॉक्टर की अनुमति का इंतज़ार करें।'),
});
