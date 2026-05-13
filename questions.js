// ============================================================
//  MPG2026 – L04 Question Bank
//  End-of-Class Quiz – Lesson 4
// ============================================================

const QUIZ_META = {
  courseID: "MPG2026",
  lessonID: "L04",
  quizID:   "MPG2026_L04",
  title:    "Modern Pronunciation and Grammar 2026",
  subtitle: "End-of-Class Quiz – Lesson 4",
};

const SECTIONS = [
  { name: "Infinitive vs Gerund — Meaning",       questions: [1,2,3,4,5,6,7,8] },
  { name: "SVOC Interpretation",                   questions: [9,10,11,12,13] },
  { name: "Structure Awareness",                   questions: [14,15,16,17,18,19] },
  { name: "Word Order",                            questions: [20,21,22,23,24] },
  { name: "Dictation",                             questions: [25,26,27,28] },
  { name: "Dictation + Analysis",                  questions: [29,30] },
];

const COMMENT_BANDS = [
  { min: 27, max: 30, comment: "Excellent work. You read the meaning behind the grammar, not just the form." },
  { min: 23, max: 26, comment: "Good job. You understand most meaning contrasts. Keep refining your interpretation." },
  { min: 18, max: 22, comment: "Nice try. Review the meaning differences in infinitive vs gerund and SVO completion." },
  { min: 13, max: 17, comment: "Keep working. Focus on how grammar changes the timeline and viewpoint of an action." },
  { min:  0, max: 12, comment: "Work harder next time. Think about what each form says about completion and realization." },
];
const CLOSING_NOTE = "Grammar is not a set of rules to memorize — it is a system for expressing how you see an action. Keep going.";

const QUESTIONS = [

  // ── Section 1: Infinitive vs Gerund — Meaning ──────────────

  {
    id: 1, section: 1, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>He stopped smoking.</em>",
    options: {
      A: "He paused in order to smoke.",
      B: "He no longer smokes. The habit ended.",
      C: "He was smoking when something stopped him.",
    },
    correct: "B",
    explanation: "Teacher's Insight: stop + gerund = the -ing action ends. Smoking existed before, then stopped. / 「stop + gerund」は-ingの行動が終わることを意味します。喫煙という行動がすでに存在していて、それが終わりました。",
  },
  {
    id: 2, section: 1, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>He stopped to smoke.</em>",
    options: {
      A: "He quit smoking permanently.",
      B: "He was already smoking when he stopped.",
      C: "He paused what he was doing in order to smoke.",
    },
    correct: "C",
    explanation: "Teacher's Insight: stop + to-infinitive = stop one action for the purpose of doing another. He stopped walking, driving — whatever he was doing — in order to smoke. / 「stop + 不定詞」は別のことをするために一つの行動を止めることを意味します。歩いたり、運転したりするのをやめて、タバコを吸うためです。",
  },
  {
    id: 3, section: 1, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>I remember meeting her at the conference.</em>",
    options: {
      A: "I have a plan to meet her at the conference.",
      B: "I have a memory of a past experience — we already met.",
      C: "I was supposed to meet her but I forgot.",
    },
    correct: "B",
    explanation: "Teacher's Insight: remember + gerund = the -ing action already happened. The meeting is a real past experience that exists in memory. / 「remember + gerund」は-ingの行動がすでに起きたことを意味します。その出会いはすでに実際に起きた過去の出来事です。",
  },
  {
    id: 4, section: 1, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>Remember to lock the door before you leave.</em>",
    options: {
      A: "You already locked the door.",
      B: "You have a memory of locking the door.",
      C: "You must not forget to do this future action.",
    },
    correct: "C",
    explanation: "Teacher's Insight: remember + to-infinitive = don't forget a future responsibility. The locking has not happened yet — it is something that must be done later. / 「remember + 不定詞」は未来の義務を忘れないことを意味します。鍵をかけることはまだ起きていない、後でしなければならないことです。",
  },
  {
    id: 5, section: 1, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>Try restarting the computer.</em>",
    options: {
      A: "Make a strong effort to restart the computer.",
      B: "Do it as an experiment — see if restarting helps.",
      C: "You already tried to restart but it didn't work.",
    },
    correct: "B",
    explanation: "Teacher's Insight: try + gerund = do the action as an experiment or possible solution. The speaker is suggesting: do this and see if it works. / 「try + gerund」は実験や解決策として行動することを意味します。話者はこれを試してみて、うまくいくか見てみましょうと提案しています。",
  },
  {
    id: 6, section: 1, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>She tried to open the window but it was stuck.</em>",
    options: {
      A: "She opened the window as an experiment.",
      B: "She made an effort to open the window, but may not have succeeded.",
      C: "She opened the window and it worked.",
    },
    correct: "B",
    explanation: "Teacher's Insight: try + to-infinitive = make an attempt toward a goal. Success is not guaranteed — and here the result 'it was stuck' confirms she did not succeed. / 「try + 不定詞」は目標に向けて試みることを意味します。成功は保証されていません。「it was stuck」という結果がそれを確認しています。",
  },
  {
    id: 7, section: 1, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>I'll never forget meeting my professor for the first time.</em>",
    options: {
      A: "I have a duty to meet my professor and I won't forget it.",
      B: "I cannot forget a past experience — the meeting has already happened.",
      C: "I am planning to meet my professor soon.",
    },
    correct: "B",
    explanation: "Teacher's Insight: forget + gerund = cannot forget a real past experience. The meeting already happened and lives in memory. / 「forget + gerund」は実際の過去の経験を忘れられないことを意味します。その出会いはすでに起きていて、記憶の中にあります。",
  },
  {
    id: 8, section: 1, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>He forgot to submit his assignment.</em>",
    options: {
      A: "He has a memory of submitting his assignment.",
      B: "He submitted his assignment but doesn't remember.",
      C: "He failed to do a required future action — he did not submit it.",
    },
    correct: "C",
    explanation: "Teacher's Insight: forget + to-infinitive = fail to do something that was required. The submitting was an intended future action that never happened. / 「forget + 不定詞」は必要なことをし忘れることを意味します。提出は意図された未来の行動でしたが、起きませんでした。",
  },

  // ── Section 2: SVO Interpretation ──────────────────────────

  {
    id: 9, section: 2, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>I saw him cross the street.</em>",
    options: {
      A: "I saw the whole action from beginning to end — he crossed completely.",
      B: "I saw only part of the crossing — it was still in progress.",
      C: "I imagined him crossing the street.",
    },
    correct: "A",
    explanation: "Teacher's Insight: SVO + bare infinitive (do) = the whole completed event. 'Cross' with no -ing means the entire crossing was perceived from start to finish. / SVO + 原形不定詞（do）= 出来事全体の完了を意味します。-ingのない「cross」は、横断の始まりから終わりまでを知覚したことを示します。",
  },
  {
    id: 10, section: 2, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>I saw him crossing the street.</em>",
    options: {
      A: "I saw the whole action from beginning to end.",
      B: "I caught him in the middle of the action — it was ongoing.",
      C: "I caused him to cross the street.",
    },
    correct: "B",
    explanation: "Teacher's Insight: SVO + -ing (doing) = action already in progress when perceived. The crossing was happening before and beyond my observation. / SVO + -ing（doing）= 知覚した時点ですでに進行中の行動を意味します。横断は私の観察の前から始まっていて、その後も続いていました。",
  },
  {
    id: 11, section: 2, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>The teacher made us rewrite the report.</em>",
    options: {
      A: "The teacher asked us to rewrite, but we may not have done it.",
      B: "The teacher caused the rewriting to actually happen — it was realized and carried out.",
      C: "The teacher imagined us rewriting the report.",
    },
    correct: "B",
    explanation: "Teacher's Insight: make + O + do = the action is realized. 'Made' carries a sense of realization — the rewriting was actually carried out as a result. / 「make + 目的語 + 原形動詞」= 行動が実現することを意味します。「made」には実現・遂行の感覚があります。書き直しは実際に行われました。",
  },
  {
    id: 12, section: 2, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>The teacher told us to rewrite the report.</em>",
    options: {
      A: "The rewriting definitely happened.",
      B: "The teacher instructed or directed us — but the rewriting may not have happened.",
      C: "The teacher stopped us from rewriting.",
    },
    correct: "B",
    explanation: "Teacher's Insight: tell + O + to-infinitive = direction or instruction, not guaranteed realization. The action is pointed toward but not confirmed as completed. / 「tell + 目的語 + 不定詞」= 指示や方向を示しますが、実現は保証されません。行動は示されていますが、完了したとは確認されていません。",
  },
  {
    id: 13, section: 2, type: "mc",
    stem: "What does this sentence suggest?<br><br><em>I heard my name called.</em>",
    options: {
      A: "I heard someone calling out my name — my name received the action.",
      B: "I called someone's name.",
      C: "I heard my name and then called someone.",
    },
    correct: "A",
    explanation: "Teacher's Insight: SVO + past participle (done) = the object receives the action. 'My name' was called by someone — it is in a passive/resultative state. / SVO + 過去分詞（done）= 目的語が行動を受けることを意味します。「my name」は誰かに呼ばれました。受動的・結果的な状態にあります。",
  },

  // ── Section 3: Structure Awareness ─────────────────────────

  {
    id: 14, section: 3, type: "mc",
    stem: "In <em>I saw him cross the street</em>, what is <em>cross</em>?",
    options: {
      A: "the main verb of the sentence",
      B: "an object complement — it tells us what he did, as a complete action",
      C: "a gerund functioning as subject",
    },
    correct: "B",
    explanation: "Teacher's Insight: In SVO + bare infinitive, 'cross' is the object complement. 'Him' is the object, 'cross' tells us the completed action he performed. / SVO + 原形不定詞構文では、「cross」は目的語補語です。「him」が目的語で、「cross」が彼が行った完了した行動を示します。",
  },
  {
    id: 15, section: 3, type: "mc",
    stem: "In <em>I saw him crossing the street</em>, what does <em>crossing</em> tell us?",
    options: {
      A: "The action was completed at the moment of perception.",
      B: "The action was already in progress — it was ongoing when seen.",
      C: "The action was passive — the street was being crossed by itself.",
    },
    correct: "B",
    explanation: "Teacher's Insight: SVO + -ing means the action was already underway. The -ing form shows that the crossing was happening before I saw him and continued after. / SVO + -ingは行動がすでに進行中だったことを意味します。-ing形は横断が私が彼を見る前から始まっていて、その後も続いていたことを示します。",
  },
  {
    id: 16, section: 3, type: "mc",
    stem: "In <em>I heard my name called</em>, what does <em>called</em> tell us?",
    options: {
      A: "My name performed the action of calling.",
      B: "My name received the action — it was in a passive/resultative state.",
      C: "My name was about to be called but wasn't yet.",
    },
    correct: "B",
    explanation: "Teacher's Insight: SVO + past participle = the object receives or has received the action. 'My name' did not do anything — it was acted upon (called by someone else). / SVO + 過去分詞 = 目的語が行動を受けることを意味します。「my name」は何も行わず、（他の誰かに）呼ばれたのです。",
  },
  {
    id: 17, section: 3, type: "mc",
    stem: "Which sentence suggests the action was <strong>realized and completed</strong>?",
    options: {
      A: "She asked him to wait outside.",
      B: "She made him wait outside.",
      C: "She wanted him to wait outside.",
    },
    correct: "B",
    explanation: "Teacher's Insight: make + O + do carries a strong sense of realization — the waiting actually happened. ask and want only point toward the action but do not confirm it occurred. / 「make + 目的語 + 原形動詞」は実現の強い意味を持ちます。待つことは実際に起きました。「ask」と「want」は行動を示しているだけで、起きたことを確認しません。",
  },
  {
    id: 18, section: 3, type: "mc",
    stem: "Which sentence focuses on an <strong>ongoing, in-progress</strong> action?",
    options: {
      A: "I saw her leave the building.",
      B: "I saw her leaving the building.",
      C: "I heard her leave the building.",
    },
    correct: "B",
    explanation: "Teacher's Insight: SVO + -ing = the action was in progress when perceived. 'Leaving' shows she was in the middle of leaving — not that the whole departure was seen from start to end. / SVO + -ing = 知覚した時点で進行中の行動を意味します。「leaving」は彼女が立ち去る途中であることを示します。出発全体を最初から最後まで見たのではありません。",
  },
  {
    id: 19, section: 3, type: "mc",
    stem: "What is the key difference between these two?<br><br><em>A: He went on explaining the theory.</em><br><em>B: He went on to explain the theory.</em>",
    options: {
      A: "A = he continued the same explanation; B = he moved on to something new after finishing something else.",
      B: "A = he moved on to something new; B = he continued the same explanation.",
      C: "Both sentences mean the same thing.",
    },
    correct: "A",
    explanation: "Teacher's Insight: go on + gerund = continue doing the same thing. go on + to-infinitive = finish one thing and proceed to a new, different action. / 「go on + gerund」は同じことを続けることを意味します。「go on + 不定詞」は一つのことを終えて、新しい別の行動に進むことを意味します。",
  },

  // ── Section 4: Word Order ───────────────────────────────────

  {
    id: 20, section: 4, type: "dragdrop",
    instruction: "Arrange the words to make a correct sentence.",
    blocks: ["The teacher", "made", "us", "rewrite", "the report"],
    correct: ["The teacher", "made", "us", "rewrite", "the report"],
  },
  {
    id: 21, section: 4, type: "dragdrop",
    instruction: "Arrange the words to make a correct sentence.",
    blocks: ["I", "saw", "him", "crossing", "the street"],
    correct: ["I", "saw", "him", "crossing", "the street"],
  },
  {
    id: 22, section: 4, type: "dragdrop",
    instruction: "Arrange the words to make a correct sentence.",
    blocks: ["She", "stopped", "to buy", "a coffee", "on the way home"],
    correct: ["She", "stopped", "to buy", "a coffee", "on the way home"],
  },
  {
    id: 23, section: 4, type: "dragdrop",
    instruction: "Arrange the words to make a correct sentence.",
    blocks: ["I", "heard", "my name", "called"],
    correct: ["I", "heard", "my name", "called"],
  },
  {
    id: 24, section: 4, type: "dragdrop",
    instruction: "Arrange the words to make a correct sentence.",
    blocks: ["She", "told", "him", "to wait", "outside"],
    correct: ["She", "told", "him", "to wait", "outside"],
  },

  // ── Section 5: Dictation ────────────────────────────────────

  {
    id: 25, section: 5, type: "dictation",
    audio: "audio/q25.mp3",
    correct: "He stopped smoking last year",
    note: "stop + gerund = the habit ended. Focus on connected speech — 'stopped smoking' links smoothly.",
  },
  {
    id: 26, section: 5, type: "dictation",
    audio: "audio/q26.mp3",
    correct: "I saw him crossing the street",
    note: "SVO + -ing = ongoing action. Focus on the -ing ending and the weak 'the' before 'street'.",
  },
  {
    id: 27, section: 5, type: "dictation",
    audio: "audio/q27.mp3",
    correct: "The teacher made us rewrite the report",
    note: "make + O + bare infinitive = realized action. Focus on the unstressed 'us' and linking between words.",
  },
  {
    id: 28, section: 5, type: "dictation",
    audio: "audio/q28.mp3",
    correct: "She forgot to submit her assignment",
    note: "forget + to-infinitive = failed future duty. Focus on weak syllable reduction in 'to submit'.",
  },

  // ── Section 6: Dictation + Analysis ────────────────────────

  {
    id: 29, section: 6, type: "dictation_analysis",
    audio: "audio/q29.mp3",
    correct: "I saw him cross the street",
    analysisQuestion: "What does <em>cross</em> (not <em>crossing</em>) suggest in this sentence?",
    options: {
      A: "The action was ongoing — I only saw part of it.",
      B: "The whole action was completed — I saw it from beginning to end.",
      C: "The action was passive — the street crossed him.",
    },
    correctAnalysis: "B",
    explanation: "Teacher's Insight: SVO + bare infinitive = whole completed event. 'Cross' (not 'crossing') tells us the entire action was perceived and finished. Compare: 'I saw him crossing' = I caught only a snapshot of an ongoing action. / SVO + 原形不定詞 = 出来事全体の完了を意味します。「cross」（「crossing」ではない）は行動全体が知覚され、完了したことを示します。比較：「I saw him crossing」= 進行中の行動の一瞬だけを捉えました。",
    note: "SVO + bare infinitive. Focus on the difference between 'cross' and 'crossing' — one sound difference, one meaning difference.",
  },
  {
    id: 30, section: 6, type: "dictation_analysis",
    audio: "audio/q30.mp3",
    correct: "She asked him to wait but he left anyway",
    analysisQuestion: "What does this sentence suggest about whether the waiting happened?",
    options: {
      A: "The waiting definitely happened — ask + to-do guarantees it.",
      B: "The waiting did not happen — ask + to-do directs but does not guarantee realization.",
      C: "The waiting is still in progress right now.",
    },
    correctAnalysis: "B",
    explanation: "Teacher's Insight: ask + O + to-infinitive = direction or request, not realization. 'He left anyway' confirms the waiting did not happen. Compare: 'She made him wait' — that guarantees the action was realized. / 「ask + 目的語 + 不定詞」= 指示や依頼を意味し、実現を意味しません。「he left anyway」は待つことが起きなかったことを確認しています。比較：「She made him wait」はその行動が実現したことを保証します。",
    note: "ask + to-infinitive vs make + bare infinitive. Focus on the contrast between direction and realization.",
  },

];