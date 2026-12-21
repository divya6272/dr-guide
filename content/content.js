/**
 * content.js — EVERY word shown on the site lives here, in English and Hindi.
 * Dr. Shanu reviews and edits this one file; nothing else needs to change.
 *
 * Items marked CONFIRM were written from what the clinic shared (reel text,
 * common DM questions) and need her to confirm or correct them.
 */
const L = (en, hi) => ({ en, hi });

export const SITE = Object.freeze({
  /** Set to true once Dr. Shanu has reviewed all the text. While false, a "draft" ribbon shows. */
  approved: false,
  clinic: {
    name: 'Anksh Physiotherapy Clinic',
    doctor: 'Dr. Shanu Rohira Paryani',
    degree: 'MPT (Ortho)',
    tagline: L('Spine, Joint & Women Health Expert', 'स्पाइन, जोड़ और महिला स्वास्थ्य विशेषज्ञ'),
    address: 'Plot No 1852, Scheme No 114 Part 1, Near Khalsa Chowk, Indore, MP 452010',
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
    /** CONFIRM: put the fee here, e.g. L('₹199', '₹199'). null = "ask on WhatsApp". */
    fee: null,
  },
});

export const UI = Object.freeze({
  draft: L('Draft: Dr. Shanu is still reviewing this page.', 'ड्राफ्ट: डॉ. शानू अभी इस पेज की समीक्षा कर रही हैं।'),
  skip: L('Skip to main content', 'मुख्य सामग्री पर जाएँ'),
  langSwitch: L('हिन्दी', 'English'),
  textSmaller: L('Smaller text', 'छोटे अक्षर'),
  textLarger: L('Larger text', 'बड़े अक्षर'),
  heroKicker: L('After delivery, or planning ahead?', 'डिलीवरी के बाद, या पहले से जानकारी?'),
  heroTitle: L('Does your tummy feel loose or "hanging" after delivery?', 'क्या डिलीवरी के बाद आपका पेट ढीला या "लटका" हुआ लगता है?'),
  heroText: L(
    'You may feel tired, with back pain too. It could be Diastasis Recti (DR). Learn what it is in two minutes, then join Dr. Shanu\'s free-to-ask online session.',
    'आपको थकान और कमर दर्द भी हो सकता है। यह डायस्टेसिस रेक्टी (DR) हो सकता है। दो मिनट में समझिए यह क्या है, फिर डॉ. शानू के ऑनलाइन सेशन से जुड़िए।',
  ),
  register: L('Register on WhatsApp', 'WhatsApp पर रजिस्टर करें'),
  takeQuiz: L('Take the 1-minute quiz', '1 मिनट का क्विज़ लें'),
  photoAlt: L('Dr. Shanu Rohira Paryani at the Anksh Physiotherapy reception', 'अंकश फिज़ियोथेरेपी के रिसेप्शन पर डॉ. शानू रोहिरा परयानी'),
  sessionTitle: L('Online session every Sunday', 'हर रविवार ऑनलाइन सेशन'),
  nextLabel: L('Next session', 'अगला सेशन'),
  liveNow: L('Happening now', 'अभी चल रहा है'),
  today: L('Today', 'आज'),
  timeLabel: L('Time', 'समय'),
  timeValue: L('10:00 to 11:00 AM (IST)', 'सुबह 10:00 से 11:00 बजे (IST)'),
  modeLabel: L('Where', 'कहाँ'),
  modeValue: L('Online (from your phone)', 'ऑनलाइन (अपने फ़ोन से)'),
  feeLabel: L('Fee', 'फ़ीस'),
  feeAsk: L('Ask on WhatsApp', 'WhatsApp पर पूछें'),
  howTitle: L('How to register', 'रजिस्टर कैसे करें'),
  howSteps: [
    L('Tap "Register on WhatsApp" (or comment DR on the clinic\'s reel).', '"WhatsApp पर रजिस्टर करें" दबाएँ (या क्लिनिक की रील पर DR कमेंट करें)।'),
    L('Send the message that opens. It is already written for you.', 'जो मैसेज खुले उसे भेज दें। वह पहले से लिखा हुआ है।'),
    L('The clinic team will share the joining details with you.', 'क्लिनिक की टीम आपको जुड़ने की जानकारी भेजेगी।'), // CONFIRM
  ],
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
  ],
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
  registerMessage: L('Hi, I would like to register for the Sunday DR session.', 'नमस्ते, मैं रविवार के DR सेशन के लिए रजिस्टर करना चाहती हूँ।'),
  registerMessageWith: L('Hi, I would like to register for the Sunday DR session. About me: {about}.', 'नमस्ते, मैं रविवार के DR सेशन के लिए रजिस्टर करना चाहती हूँ। मेरे बारे में: {about}।'),
  aboutParts: {
    pregnant: L('pregnant', 'गर्भवती'),
    planning: L('planning a pregnancy', 'प्रेगनेंसी की योजना'),
    normal: L('normal delivery', 'नॉर्मल डिलीवरी'),
    csection: L('C-section', 'सी-सेक्शन'),
    lt6w: L('less than 6 weeks ago', '6 हफ़्ते से कम'),
    '6w6m': L('6 weeks to 6 months ago', '6 हफ़्ते से 6 महीने पहले'),
    gt6m: L('more than 6 months ago', '6 महीने से ज़्यादा पहले'),
  },
});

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
    a: L('Dr. Shanu explains Diastasis Recti (DR) in simple words: what it is, and why the tummy can feel loose or "hanging", tired and achy in the back after delivery.', 'डॉ. शानू सरल शब्दों में डायस्टेसिस रेक्टी (DR) समझाती हैं: यह क्या है, और डिलीवरी के बाद पेट ढीला या "लटका", थकान और कमर दर्द क्यों हो सकते हैं।'), // CONFIRM
    keywords: ['what', 'kya', 'hota', 'happens', 'session', 'includes', 'सेशन', 'क्या', 'होता'],
  },
  {
    id: 'join',
    q: L('How do I join or get added?', 'मैं कैसे जुड़ूँ या ऐड हूँ?'),
    a: L('Register first: tap the WhatsApp button on this page, or comment DR on the clinic\'s reel. The clinic team will share the joining details.', 'पहले रजिस्टर करें: इस पेज का WhatsApp बटन दबाएँ, या क्लिनिक की रील पर DR कमेंट करें। क्लिनिक की टीम जुड़ने की जानकारी भेजेगी।'), // CONFIRM
    keywords: ['join', 'kaise', 'link', 'add', 'added', 'register', 'registration', 'group', 'zoom', 'meet', 'jud', 'जुड़', 'कैसे', 'रजिस्टर', 'ऐड'],
  },
  {
    id: 'fee',
    q: L('Is there a fee?', 'क्या इसकी फ़ीस है?'),
    a: L('Please ask the clinic on WhatsApp for the current fee details.', 'वर्तमान फ़ीस की जानकारी के लिए कृपया क्लिनिक से WhatsApp पर पूछें।'), // CONFIRM: replace once the fee is final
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
    keywords: ['contact', 'number', 'phone', 'call', 'whatsapp', 'address', 'kahan', 'location', 'clinic', 'instagram', 'संपर्क', 'नंबर', 'कहाँ', 'पता', 'क्लिनिक'],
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
    text: L('Dr. Shanu explains DR after delivery in simple words. Register on WhatsApp and bring your questions.', 'डॉ. शानू डिलीवरी के बाद के DR को सरल शब्दों में समझाती हैं। WhatsApp पर रजिस्टर करें और अपने सवाल साथ लाएँ।'),
  },
  csectionNote: L('After a C-section, wait for your doctor\'s clearance before any exercise.', 'सी-सेक्शन के बाद, कोई भी एक्सरसाइज़ शुरू करने से पहले डॉक्टर की अनुमति का इंतज़ार करें।'),
});
