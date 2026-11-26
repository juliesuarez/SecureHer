// ─────────────────────────────────────────────────────────────────────────────
// UI text in every language. To add a language (e.g. Acholi, Ateso, Lugbara,
// Lusoga): copy the `en` block, translate it, and add it to LANGS + DICTS.
//
// ⚠️ Luganda (lg) and Runyankole (nyn) are DRAFT machine translations.
// A native speaker must check every line before Demo Day, then set
// `reviewed: true`. Swahili (sw) should also be checked.
// ─────────────────────────────────────────────────────────────────────────────

const en = {
  reviewed: true,
  nav: { check: "Check a message", learn: "Learn", help: "Get help", report: "Report", myReports: "My reports" },
  quickExit: "Quick exit",
  quickExitShort: "Exit",
  quickExitHint: "Leave this site fast",
  language: "Language",
  home: {
    title: "Is this message a scam?",
    body: "Paste or upload any message that worries you. Get an answer in seconds, in your language.",
    counter: "scams reported in Uganda this week",
    moreTitle: "More ways to stay safe",
  },
  cards: {
    learn: ["Common scams in Uganda", "How the tricks work and how to spot them."],
    checklist: ["Safety checklist", "Simple steps to protect your phone and accounts."],
    assessment: ["Safety check-up", "Answer 8 questions and get your safety score."],
    report: ["Something happened to me", "Hacked, harassed or threatened? Get step-by-step help."],
    help: ["Get help", "Who to call in Uganda, and where to report."],
  },
  checker: {
    label: "The message",
    placeholder: "Paste the message here…",
    upload: "Add a screenshot",
    uploadTip: "Tip: cover your own name and number first.",
    removeImage: "Remove picture",
    check: "Check it",
    checking: "Checking…",
    privacy: "We don't keep your message.",
    examples: "Try an example:",
    empty: "Paste a message or add a screenshot first.",
    tooBig: "That picture is too big. Try a smaller screenshot.",
    error: "Something went wrong. Please try again.",
    why: "Why",
    doNow: "What to do now",
    readAloud: "Read it to me",
    stop: "Stop",
    report: "Report this scam",
    reported: "Thank you. Your report helps protect other women.",
    another: "Check another message",
    sourceAi: "Checked by AI",
    sourceRules: "Checked by SecureHer rules",
  },
  verdict: { scam: "Scam", careful: "Be careful", ok: "Looks OK" },
  fallback: {
    scamReason: "This looks like a common scam in Uganda: {pattern}.",
    carefulReason: "This message has some warning signs. Check before you do anything.",
    okReason: "We did not find common scam signs. Still, never share your PIN or codes.",
    imageOnly: "We could not read the picture right now. Please paste the text of the message instead.",
    steps: {
      noMoney: "Do not send any money.",
      noPin: "Never share your PIN or any code sent to your phone.",
      callKnown: "Call the person or company on a number you already know — not the number in the message.",
      block: "Block and report the sender.",
      askSomeone: "Ask someone you trust before you reply.",
    },
  },
  patterns: {
    "wrong-transfer": "\"I sent you money by mistake\"",
    "fake-promo": "a fake prize or promotion",
    "job-abroad": "a fake job abroad",
    "loan-app": "loan app shaming",
    "hacked-relative": "a hacked WhatsApp account asking for money or a code",
    "sim-swap": "a SIM swap trick",
    "fake-grant": "a fake grant or scholarship",
    sextortion: "sextortion",
  } as Record<string, string>,
  help: {
    title: "Get help",
    intro: "Where to get help and where to report in Uganda. If you are in danger, call 999 or 112 first.",
    laws: "The law protects you",
    call: "Call",
  },
  footer: "If you are in danger right now, call 999 or 112.",
  draft: "Draft translation — being checked by native speakers.",
  wa: {
    welcome: "Hello! I'm SecureHer 👋\nForward me any message that worries you and I'll tell you if it looks like a scam.\n\nTo change language, send: English, Luganda, Runyankole or Swahili.",
    langSet: "OK! I will answer in English.",
    footer: "— SecureHer. We don't keep your message.",
    slowDown: "Please wait a minute before sending more messages.",
  },
};

export type Dict = typeof en;

const lg: Dict = {
  reviewed: false,
  nav: { check: "Kebera obubaka", learn: "Yiga", help: "Funa obuyambi", report: "Loopa", myReports: "Bye nnaloopa" },
  quickExit: "Fuluma mangu",
  quickExitShort: "Fuluma",
  quickExitHint: "Va ku mukutu guno mangu",
  language: "Olulimi",
  home: {
    title: "Obubaka buno bwa bufere?",
    body: "Teeka wano obubaka bwonna obukweraliikiriza. Ofuna eky'okuddamu mu bwangu, mu lulimi lwo.",
    counter: "obufere obuloopeddwa mu Uganda wiiki eno",
    moreTitle: "Engeri endala ez'okwekuuma",
  },
  cards: {
    learn: ["Obufere obumanyiddwa mu Uganda", "Engeri gye bukolebwamu n'engeri y'okubutegeera."],
    checklist: ["Olukalala lw'obukuumi", "Emitendera emyangu okukuuma essimu yo n'akawunti zo."],
    assessment: ["Kebera obukuumi bwo", "Ddamu ebibuuzo 8 ofune obubonero bwo."],
    report: ["Waliwo ekintuuseeko", "Bakuhakinga, bakutiisatiisa oba bakuyisa bubi? Funa obuyambi."],
    help: ["Funa obuyambi", "Ani gw'okuba mu Uganda, n'wa gy'oloopa."],
  },
  checker: {
    label: "Obubaka",
    placeholder: "Teeka obubaka wano…",
    upload: "Teekamu ekifaananyi (screenshot)",
    uploadTip: "Amagezi: sooka obikke erinnya lyo ne nnamba yo.",
    removeImage: "Ggyamu ekifaananyi",
    check: "Kebera",
    checking: "Tukebera…",
    privacy: "Tetukuuma bubaka bwo.",
    examples: "Gezaako ekyokulabirako:",
    empty: "Sooka oteeke obubaka oba ekifaananyi.",
    tooBig: "Ekifaananyi kinene nnyo. Gezaako ekitono.",
    error: "Waliwo ekisobye. Gezaako nate.",
    why: "Lwaki",
    doNow: "Ky'olina okukola kati",
    readAloud: "Kinsomere",
    stop: "Komya",
    report: "Loopa obufere buno",
    reported: "Webale. Okuloopa kwo kuyamba okukuuma abakazi abalala.",
    another: "Kebera obubaka obulala",
    sourceAi: "Kikeberedwa AI",
    sourceRules: "Kikeberedwa amateeka ga SecureHer",
  },
  verdict: { scam: "Bufere", careful: "Weegendereze", ok: "Kirabika kirungi" },
  fallback: {
    scamReason: "Kino kirabika ng'obufere obumanyiddwa mu Uganda: {pattern}.",
    carefulReason: "Obubaka buno bulimu obubonero obw'okulabula. Sooka okebere nga tonnakola kintu kyonna.",
    okReason: "Tetulabye bubonero bwa bufere. Naye togabana PIN yo wadde koodi.",
    imageOnly: "Tetusobodde kusoma kifaananyi kati. Teeka ebigambo by'obubaka mu kifo ky'ekifaananyi.",
    steps: {
      noMoney: "Tosindika ssente zonna.",
      noPin: "Togabana PIN yo wadde koodi yonna eweerezeddwa ku ssimu yo.",
      callKnown: "Kuba omuntu oba kkampuni ku nnamba gy'omanyi dda — so si nnamba eri mu bubaka.",
      block: "Bloka era oloope eyakuweereza.",
      askSomeone: "Buuza omuntu gwe weesiga nga tonnaddamu.",
    },
  },
  patterns: {
    "wrong-transfer": "\"Nkuweerezza ssente mu nsobi\"",
    "fake-promo": "ekirabo oba promosiyoni eky'obulimba",
    "job-abroad": "omulimu ogw'obulimba ebweru w'eggwanga",
    "loan-app": "app ya looni ewemula abantu",
    "hacked-relative": "WhatsApp eyahakingiddwa esaba ssente oba koodi",
    "sim-swap": "okukyusa SIM mu bufere",
    "fake-grant": "grant oba sikaala ey'obulimba",
    sextortion: "okutiisatiisa n'ebifaananyi eby'ekyama",
  },
  help: {
    title: "Funa obuyambi",
    intro: "W'ofunira obuyambi n'w'oloopera mu Uganda. Bw'oba mu kabi, sooka okube 999 oba 112.",
    laws: "Amateeka gakukuuma",
    call: "Kuba",
  },
  footer: "Bw'oba mu kabi kati, kuba 999 oba 112.",
  draft: "Okuvvuunula kukyakeberwa abategeera olulimi.",
  wa: {
    welcome: "Oli otya! Nze SecureHer 👋\nMpeereza obubaka bwonna obukweraliikiriza nkugambe oba bwa bufere.\n\nOkukyusa olulimi, wandiika: English, Luganda, Runyankole oba Swahili.",
    langSet: "Kale! Nja kuddamu mu Luganda.",
    footer: "— SecureHer. Tetukuuma bubaka bwo.",
    slowDown: "Lindako akaseera nga tonnaweereza bubaka obulala.",
  },
};

const nyn: Dict = {
  reviewed: false,
  nav: { check: "Shwijuma obutumwa", learn: "Yega", help: "Tunga obuyambi", report: "Ripota", myReports: "Ebi naripota" },
  quickExit: "Ruga aha mangu",
  quickExitShort: "Ruga",
  quickExitHint: "Ruga aha mukutu ogu ahonaaho",
  language: "Orurimi",
  home: {
    title: "Obutumwa obu n'obw'obushuma?",
    body: "Teeka hanu obutumwa bwona oburikukutiinisa. Nootunga eky'okugarukamu ahonaaho, omu rurimi rwawe.",
    counter: "obushuma oburaripotirwe omu Uganda sabiiti egi",
    moreTitle: "Emiringo endiijo y'okwerinda",
  },
  cards: {
    learn: ["Obushuma oburikumanyirwa omu Uganda", "Oku burikukorwa n'oku waakubumanya."],
    checklist: ["Orukaratasi rw'okwerinda", "Emitendera emyangu y'okurinda esimu yaawe."],
    assessment: ["Shwijuma oku orikwerinda", "Garukamu ebibuuzo 8 otunge obubaro bwawe."],
    report: ["Hariho ekintuireho", "Bakuhakinga, bakutiinisa nari bakugaya? Tunga obuyambi."],
    help: ["Tunga obuyambi", "Ou orikubaasa kuteera omu Uganda, n'ah'orikuripotera."],
  },
  checker: {
    label: "Obutumwa",
    placeholder: "Teeka obutumwa hanu…",
    upload: "Teekamu ekishushani (screenshot)",
    uploadTip: "Amagyezi: banza oshweke eiziina ryawe na namba yaawe.",
    removeImage: "Ihamu ekishushani",
    check: "Shwijuma",
    checking: "Nitushwijuma…",
    privacy: "Titurikubiika butumwa bwawe.",
    examples: "Gyezaho eky'okureeberaho:",
    empty: "Banza oteeke obutumwa nari ekishushani.",
    tooBig: "Ekishushani nikihango munonga. Gyezaho ekikye.",
    error: "Hariho ekitagenzire gye. Ongere ogyezeho.",
    why: "Ahabw'enki",
    doNow: "Eki orikwetenga kukora hati",
    readAloud: "Nshomera",
    stop: "Hamya",
    report: "Ripota obushuma obu",
    reported: "Webare. Okuripota kwawe nikuyamba kurinda abakazi abandi.",
    another: "Shwijuma obutumwa obundi",
    sourceAi: "Bishwijumirwe AI",
    sourceRules: "Bishwijumirwe ebiragiro bya SecureHer",
  },
  verdict: { scam: "Bushuma", careful: "Yegyendesereze", ok: "Nikirebeka gye" },
  fallback: {
    scamReason: "Eki nikirebeka nk'obushuma oburikumanyirwa omu Uganda: {pattern}.",
    carefulReason: "Obutumwa obu nibuhwaho obumanyiso bw'okwegyendesereza. Banza oshwijume otakakozire kintu.",
    okReason: "Titwareebire bumanyiso bw'obushuma. Kwonka otaha muntu PIN yaawe nari koodi.",
    imageOnly: "Titubaasize kushoma ekishushani hati. Teeka ebigambo by'obutumwa ahabw'ekishushani.",
    steps: {
      noMoney: "Otatuma sente zoona.",
      noPin: "Otaha muntu PIN yaawe nari koodi yoona etumirwe aha simu yaawe.",
      callKnown: "Teera omuntu nari kampuni aha namba ei orikumanya — ti namba eri omu butumwa.",
      block: "Bloka kandi oripote owaakutumira.",
      askSomeone: "Buuza omuntu ou orikwesiga otakagarukamu.",
    },
  },
  patterns: {
    "wrong-transfer": "\"Nkakutumira sente nkashoberwa\"",
    "fake-promo": "ekiconco ky'obubbi",
    "job-abroad": "omurimo gw'obubbi aheeru y'eihanga",
    "loan-app": "app y'eibanja erikuhemura abantu",
    "hacked-relative": "WhatsApp ehakingirwe neeshaba sente nari koodi",
    "sim-swap": "okuhindura SIM omu bushuma",
    "fake-grant": "grant nari sikaala y'obubbi",
    sextortion: "okutiinisa n'ebishushani by'ekyama",
  },
  help: {
    title: "Tunga obuyambi",
    intro: "Ah'orikutungira obuyambi n'ah'orikuripotera omu Uganda. Waaba ori omu kabi, banza oteere 999 nari 112.",
    laws: "Ebiragiro nibikurinda",
    call: "Teera",
  },
  footer: "Waaba ori omu kabi hati, teera 999 nari 112.",
  draft: "Okuhindura orurimi nikukyashwijumwa abarikumanya orurimi.",
  wa: {
    welcome: "Agandi! Ninyowe SecureHer 👋\nNtumira obutumwa bwona oburikukutiinisa nkugambire yaaba n'obushuma.\n\nOkuhindura orurimi, handiika: English, Luganda, Runyankole nari Swahili.",
    langSet: "Kare! Ninyija kugarukamu omu Runyankole.",
    footer: "— SecureHer. Titurikubiika butumwa bwawe.",
    slowDown: "Rindaho akaanya otakatumire butumwa obundi.",
  },
};

const sw: Dict = {
  reviewed: false,
  nav: { check: "Kagua ujumbe", learn: "Jifunze", help: "Pata msaada", report: "Ripoti", myReports: "Ripoti zangu" },
  quickExit: "Toka haraka",
  quickExitShort: "Toka",
  quickExitHint: "Ondoka kwenye tovuti hii haraka",
  language: "Lugha",
  home: {
    title: "Je, ujumbe huu ni utapeli?",
    body: "Bandika au pakia ujumbe wowote unaokutia wasiwasi. Pata jibu kwa sekunde, kwa lugha yako.",
    counter: "matukio ya utapeli yameripotiwa Uganda wiki hii",
    moreTitle: "Njia zaidi za kuwa salama",
  },
  cards: {
    learn: ["Utapeli wa kawaida Uganda", "Jinsi hila zinavyofanya kazi na jinsi ya kuzitambua."],
    checklist: ["Orodha ya usalama", "Hatua rahisi za kulinda simu na akaunti zako."],
    assessment: ["Ukaguzi wa usalama", "Jibu maswali 8 upate alama yako ya usalama."],
    report: ["Kuna jambo limenitokea", "Umedukuliwa, unanyanyaswa au unatishiwa? Pata msaada hatua kwa hatua."],
    help: ["Pata msaada", "Nani wa kupigia Uganda, na wapi pa kuripoti."],
  },
  checker: {
    label: "Ujumbe",
    placeholder: "Bandika ujumbe hapa…",
    upload: "Ongeza picha ya skrini",
    uploadTip: "Ushauri: funika jina na namba yako kwanza.",
    removeImage: "Ondoa picha",
    check: "Kagua",
    checking: "Inakagua…",
    privacy: "Hatuhifadhi ujumbe wako.",
    examples: "Jaribu mfano:",
    empty: "Bandika ujumbe au ongeza picha ya skrini kwanza.",
    tooBig: "Picha hiyo ni kubwa mno. Jaribu picha ndogo zaidi.",
    error: "Kuna tatizo. Tafadhali jaribu tena.",
    why: "Kwa nini",
    doNow: "Fanya hivi sasa",
    readAloud: "Nisomee",
    stop: "Simamisha",
    report: "Ripoti utapeli huu",
    reported: "Asante. Ripoti yako inasaidia kulinda wanawake wengine.",
    another: "Kagua ujumbe mwingine",
    sourceAi: "Imekaguliwa na AI",
    sourceRules: "Imekaguliwa kwa kanuni za SecureHer",
  },
  verdict: { scam: "Utapeli", careful: "Kuwa mwangalifu", ok: "Inaonekana salama" },
  fallback: {
    scamReason: "Huu unaonekana kama utapeli wa kawaida Uganda: {pattern}.",
    carefulReason: "Ujumbe huu una dalili za hatari. Hakikisha kabla ya kufanya chochote.",
    okReason: "Hatukupata dalili za kawaida za utapeli. Hata hivyo, usishiriki PIN wala namba za siri kamwe.",
    imageOnly: "Hatukuweza kusoma picha sasa hivi. Tafadhali bandika maandishi ya ujumbe badala yake.",
    steps: {
      noMoney: "Usitume pesa yoyote.",
      noPin: "Usishiriki PIN yako wala namba ya siri iliyotumwa kwenye simu yako.",
      callKnown: "Mpigie mtu au kampuni kwa namba unayoijua tayari — si namba iliyo kwenye ujumbe.",
      block: "Mzuie na umripoti aliyetuma.",
      askSomeone: "Muulize mtu unayemwamini kabla ya kujibu.",
    },
  },
  patterns: {
    "wrong-transfer": "\"Nimekutumia pesa kwa makosa\"",
    "fake-promo": "zawadi au promosheni ya uongo",
    "job-abroad": "kazi ya uongo nje ya nchi",
    "loan-app": "programu ya mkopo inayoaibisha",
    "hacked-relative": "WhatsApp iliyodukuliwa ikiomba pesa au namba ya siri",
    "sim-swap": "hila ya kubadilisha SIM",
    "fake-grant": "ruzuku au ufadhili wa uongo",
    sextortion: "vitisho vya kusambaza picha za faragha",
  },
  help: {
    title: "Pata msaada",
    intro: "Mahali pa kupata msaada na kuripoti Uganda. Ukiwa hatarini, piga 999 au 112 kwanza.",
    laws: "Sheria inakulinda",
    call: "Piga",
  },
  footer: "Ukiwa hatarini sasa hivi, piga 999 au 112.",
  draft: "Tafsiri ya awali — inakaguliwa na wazungumzaji asilia.",
  wa: {
    welcome: "Habari! Mimi ni SecureHer 👋\nNitumie ujumbe wowote unaokutia wasiwasi nami nitakuambia kama unaonekana kuwa utapeli.\n\nKubadilisha lugha, tuma: English, Luganda, Runyankole au Swahili.",
    langSet: "Sawa! Nitajibu kwa Kiswahili.",
    footer: "— SecureHer. Hatuhifadhi ujumbe wako.",
    slowDown: "Tafadhali subiri dakika moja kabla ya kutuma ujumbe zaidi.",
  },
};

export const LANGS = [
  { code: "en", name: "English", aiName: "English", speech: "en" },
  { code: "lg", name: "Luganda", aiName: "Luganda", speech: "lg" },
  { code: "nyn", name: "Runyankole", aiName: "Runyankole-Rukiga (Runyankore)", speech: "nyn" },
  { code: "sw", name: "Kiswahili", aiName: "Swahili", speech: "sw" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];
export const LANG_CODES = LANGS.map((l) => l.code) as [Lang, ...Lang[]];
export const DEFAULT_LANG: Lang = "en";

const DICTS: Record<Lang, Dict> = { en, lg, nyn, sw };

export function isLang(v: unknown): v is Lang {
  return typeof v === "string" && (LANG_CODES as string[]).includes(v);
}

export function getDict(lang: Lang): Dict {
  return DICTS[lang] ?? en;
}

export function langInfo(lang: Lang) {
  return LANGS.find((l) => l.code === lang) ?? LANGS[0];
}
