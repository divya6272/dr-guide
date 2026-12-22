/**
 * safety.js — red-flag detection shared by the browser and the server.
 * The assistant never tries to judge symptoms: anything that sounds medical
 * or distressing gets a fixed, careful reply instead of an AI answer.
 */

const MEDICAL_PATTERNS = [
  /bleed|blood|khoon|खून|रक्त/i,
  /fever|bukhar|बुखार/i,
  /\bpus\b|discharge|infect|मवाद|संक्रमण/i,
  /stitch|tanka|टांके|टांका|wound|ghav|घाव/i,
  /chest pain|breathless|shortness of breath|saans|सांस|सीने/i,
  /faint|behosh|बेहोश|chakkar|चक्कर/i,
  /(severe|unbearable|sharp|intense|bahut tez|bahut zyada|asahya|असहनीय|तेज़?) *(pain|dard|दर्द)/i,
];

const DISTRESS_PATTERNS = [
  /suicid|end my life|kill myself|khud ko khatam|मरना चाहती|जान दे|आत्महत्या/i,
];

/** Returns 'mental', 'medical' or null for a piece of user text. */
export function triage(text) {
  if (typeof text !== 'string') return null;
  if (DISTRESS_PATTERNS.some((re) => re.test(text))) return 'mental';
  if (MEDICAL_PATTERNS.some((re) => re.test(text))) return 'medical';
  return null;
}

export const SAFETY_REPLY = Object.freeze({
  medical: {
    en: 'This sounds like something a doctor should check soon. Please contact your doctor or the nearest hospital, and call 112 if it is an emergency. This assistant cannot assess symptoms.',
    hi: 'यह ऐसी बात लगती है जो डॉक्टर को जल्द दिखानी चाहिए। कृपया अपने डॉक्टर या नज़दीकी अस्पताल से संपर्क करें, और आपातकाल में 112 पर कॉल करें। यह असिस्टेंट लक्षणों की जाँच नहीं कर सकता।',
    hinglish: 'Ye aisi baat lagti hai jo doctor ko jaldi dikhani chahiye. Kripya apne doctor ya nazdeeki hospital se sampark karein, aur emergency mein 112 par call karein. Ye assistant symptoms ki jaanch nahi kar sakta.',
  },
  mental: {
    en: 'I am sorry you are feeling this way, and you do not have to carry it alone. Please talk to someone you trust or your doctor today. Tele-MANAS (14416) is a free helpline that is open 24 hours, and if you are in immediate danger call 112.',
    hi: 'मुझे दुख है कि आप ऐसा महसूस कर रही हैं, और आपको यह अकेले नहीं सहना है। कृपया आज ही किसी भरोसेमंद व्यक्ति या अपने डॉक्टर से बात करें। Tele-MANAS (14416) एक मुफ़्त हेल्पलाइन है जो 24 घंटे खुली रहती है, और तुरंत ख़तरे में हों तो 112 पर कॉल करें।',
    hinglish: 'Mujhe dukh hai ki aap aisa mehsoos kar rahi hain, aur aapko ye akele nahi sehna hai. Kripya aaj hi kisi bharosemand vyakti ya apne doctor se baat karein. Tele-MANAS (14416) ek muft helpline hai jo 24 ghante khuli rehti hai, aur turant khatre mein hon to 112 par call karein.',
  },
});
