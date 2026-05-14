"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

type Reading = {
  title: string;
  personality: string;
  strengths: string;
  challenges: string;
  love: string;
  work: string;
  money: string;
  advice: string;
  color: string;
  luckyDay: string;
  energyWord: string;
  compatibility: string;
  deeperMeaning: string;
  hiddenLesson: string;
  bestEnvironment: string;
  peopleFeel: string;
  shadowSide: string;
  luckyDayMeaning: string;
};

type FocusType = "self" | "love" | "work" | "money" | "future";
type VibeType = "classic" | "deep" | "soft";

const readings: Record<number, Reading> = {
  1: {
    title: "The Independent One",
    personality:
      "You like doing things your own way. You naturally want progress, freedom, and control over your life. People with this number often look strong on the outside and do not enjoy being limited by others.",
    strengths:
      "You are driven, direct, brave, and good at starting new things. You can take initiative when others hesitate.",
    challenges:
      "At times you can become impatient, stubborn, or too focused on doing everything alone. You may dislike asking for help even when it would make things easier.",
    love:
      "In love, you need honesty, loyalty, and someone who respects your independence. You care deeply, but you do not want to feel controlled.",
    work:
      "You do well in paths where leadership, independence, and confidence matter. You usually perform best when you feel in charge of your direction.",
    money:
      "With money, you often think in a direct and strategic way. You usually want results, progress, and the feeling that you are building something real.",
    advice:
      "Trust your strength, but do not turn every situation into a battle. Let people support you too.",
    color: "Red",
    luckyDay: "Sunday",
    energyWord: "Leader",
    compatibility: "You usually connect best with people who respect your space, confidence, and ambition. Soft but independent energy suits you.",
    deeperMeaning: "Your deeper path is about learning how to lead without becoming closed off. You are here to build confidence, direction, and self-trust.",
    hiddenLesson: "Your hidden lesson is patience. Not everything needs to happen immediately to be meaningful.",
    bestEnvironment: "You grow best in places where you have freedom, responsibility, and room to make your own decisions.",
    peopleFeel: "People may feel that you are confident, direct, and harder to influence than most.",
    shadowSide: "When pressure builds, you may become impatient or act like you do not need anyone.",
    luckyDayMeaning: "Sunday energy supports fresh starts, confidence, leadership, and decisions that require courage."
  },
  2: {
    title: "The Sensitive One",
    personality:
      "You are naturally more emotional, thoughtful, and aware of other people’s energy. You often notice things others miss and can be very understanding.",
    strengths:
      "You are caring, calm, intuitive, diplomatic, and good at creating peace between people.",
    challenges:
      "You may overthink, take things personally, or hide your real feelings to avoid conflict. Your mood can be affected by the energy around you.",
    love:
      "In love, you want closeness, softness, and emotional safety. You care deeply and often give more than people realize.",
    work:
      "You do well in roles that involve teamwork, support, communication, or emotional intelligence.",
    money:
      "With money, you may be more cautious or emotional than people expect. Security often matters more to you than showing off.",
    advice:
      "Stop doubting your value. Sensitivity is not weakness when you know how to protect your energy.",
    color: "Silver",
    luckyDay: "Monday",
    energyWord: "Harmony",
    compatibility: "You usually connect best with emotionally mature people who are gentle, loyal, and consistent with you.",
    deeperMeaning: "Your deeper path is about emotional wisdom, trust, and learning that softness can still be powerful.",
    hiddenLesson: "Your hidden lesson is not absorbing everyone else’s mood as your own.",
    bestEnvironment: "You grow best in peaceful spaces with honest communication and emotionally safe people.",
    peopleFeel: "People may feel that you are gentle, aware, and emotionally safer than most.",
    shadowSide: "When pressure builds, you may overthink, withdraw, or take other people’s moods personally.",
    luckyDayMeaning: "Monday energy supports emotional clarity, calm conversations, rest, and relationship balance."
  },
  3: {
    title: "The Expressive One",
    personality:
      "You are creative, social, and full of personality. You usually have a natural way with words, humor, or self-expression.",
    strengths:
      "You are charismatic, imaginative, optimistic, and good at bringing life into a room or project.",
    challenges:
      "You can get distracted, avoid deeper emotions, or lose consistency when things stop feeling exciting.",
    love:
      "In love, you want connection that feels alive, playful, and emotionally interesting. You dislike cold or boring energy.",
    work:
      "You do well in creative spaces, communication, content, media, design, or anything where your voice matters.",
    money:
      "With money, you may enjoy spending on experiences, appearance, or fun. The key for you is balancing enjoyment with discipline.",
    advice:
      "Your talent grows when you stay consistent. Do not leave your gifts unfinished.",
    color: "Yellow",
    luckyDay: "Thursday",
    energyWord: "Expression",
    compatibility: "You usually connect best with people who laugh with you, support your creativity, and do not make life feel too heavy.",
    deeperMeaning: "Your deeper path is about expression. You are meant to use your voice, ideas, humor, or creativity instead of hiding them.",
    hiddenLesson: "Your hidden lesson is consistency. Your gift becomes stronger when you finish what you start.",
    bestEnvironment: "You grow best around creative, social, and open-minded people who give you space to express yourself.",
    peopleFeel: "People may feel that you bring humor, life, and expressive energy into the room.",
    shadowSide: "When pressure builds, you may avoid serious feelings or jump from one thing to another too quickly.",
    luckyDayMeaning: "Thursday energy supports creativity, communication, confidence, visibility, and social movement."
  },
  4: {
    title: "The Builder",
    personality:
      "You like structure, stability, and knowing where things are going. You are practical and often more grounded than the people around you.",
    strengths:
      "You are disciplined, reliable, hardworking, and strong when life gets serious.",
    challenges:
      "You may become too rigid, too controlling, or too uncomfortable with change. Sometimes you can carry stress quietly.",
    love:
      "In love, you show care through loyalty, effort, and consistency. You may not always be dramatic, but you are serious when you care.",
    work:
      "You do well in systems, management, operations, finance, planning, or anything that rewards discipline.",
    money:
      "With money, you usually prefer security, planning, and practical choices. You often do better when you build slowly and steadily.",
    advice:
      "Keep your structure, but leave some room for flexibility. Not everything valuable is predictable.",
    color: "Green",
    luckyDay: "Saturday",
    energyWord: "Stability",
    compatibility: "You usually connect best with reliable people who show love through actions, not only words.",
    deeperMeaning: "Your deeper path is about building something solid. You are here to create stability, structure, and real results over time.",
    hiddenLesson: "Your hidden lesson is flexibility. Life can still work out even when it does not follow the exact plan.",
    bestEnvironment: "You grow best in organized spaces where effort, loyalty, and discipline are respected.",
    peopleFeel: "People may feel that you are stable, serious, reliable, and not easily shaken.",
    shadowSide: "When pressure builds, you may become rigid, stressed, or too focused on controlling the plan.",
    luckyDayMeaning: "Saturday energy supports discipline, planning, responsibility, long-term goals, and practical progress."
  },
  5: {
    title: "The Freedom Seeker",
    personality:
      "You are energetic, curious, and naturally drawn to movement, new experiences, and change. Routine can make you feel stuck quickly.",
    strengths:
      "You are adaptable, exciting, confident, and often willing to take risks others avoid.",
    challenges:
      "You may get bored fast, act impulsively, or struggle to stay consistent when life becomes repetitive.",
    love:
      "In love, you need attraction, energy, and space. You want connection, but you do not want to feel trapped.",
    work:
      "You do well in fast-moving environments, sales, media, travel, entrepreneurship, or anything that gives variety.",
    money:
      "With money, you may go through phases of being very smart and then very impulsive. Freedom matters to you, but stability still needs attention.",
    advice:
      "Freedom is powerful, but discipline is what turns potential into real results.",
    color: "Blue",
    luckyDay: "Wednesday",
    energyWord: "Freedom",
    compatibility: "You usually connect best with people who are exciting, open-minded, and secure enough not to control you.",
    deeperMeaning: "Your deeper path is about freedom, experience, and learning through movement. You are not meant to live too small.",
    hiddenLesson: "Your hidden lesson is self-control. Freedom works best when you also have direction.",
    bestEnvironment: "You grow best in active, flexible spaces where there is variety, movement, and new opportunity.",
    peopleFeel: "People may feel that you are exciting, unpredictable, bold, and difficult to keep in one place.",
    shadowSide: "When pressure builds, you may become restless, impulsive, or bored with what still needs consistency.",
    luckyDayMeaning: "Wednesday energy supports movement, communication, new ideas, travel, and flexible decisions."
  },
  6: {
    title: "The Caring One",
    personality:
      "You are naturally warm, protective, and responsible. You often feel a strong urge to take care of people or improve what feels broken.",
    strengths:
      "You are loving, dependable, supportive, and often the person others trust in emotional situations.",
    challenges:
      "You may give too much, worry too much, or carry responsibilities that are not really yours.",
    love:
      "In love, you want a real bond, emotional safety, and someone who values loyalty and effort.",
    work:
      "You do well in support roles, teaching, care, design, guidance, or any path where helping people matters.",
    money:
      "With money, you may spend generously on people you care about or on comfort. The lesson is to care for yourself financially too.",
    advice:
      "Caring for others is beautiful, but not when it costs you your peace.",
    color: "Pink",
    luckyDay: "Friday",
    energyWord: "Care",
    compatibility: "You usually connect best with people who value loyalty, emotional safety, and a serious kind of love.",
    deeperMeaning: "Your deeper path is about love, responsibility, and learning how to care without losing yourself.",
    hiddenLesson: "Your hidden lesson is boundaries. You can be loving without carrying everything for everyone.",
    bestEnvironment: "You grow best in warm spaces where people appreciate loyalty, beauty, comfort, and emotional effort.",
    peopleFeel: "People may feel that you are warm, protective, loyal, and naturally comforting to be around.",
    shadowSide: "When pressure builds, you may give too much, worry too much, or carry problems that are not fully yours.",
    luckyDayMeaning: "Friday energy supports love, beauty, comfort, self-care, attraction, and emotional connection."
  },
  7: {
    title: "The Thinker",
    personality:
      "You are deep, analytical, and more private than most people think. You often need time alone to process your thoughts and feelings properly.",
    strengths:
      "You are intelligent, observant, reflective, and good at seeing beneath the surface.",
    challenges:
      "You may isolate yourself, overanalyze, or become emotionally distant when overwhelmed.",
    love:
      "In love, you want depth, trust, and real understanding. Superficial connections do not satisfy you for long.",
    work:
      "You do well in research, strategy, writing, analysis, psychology, tech, or independent work.",
    money:
      "With money, you are often more thoughtful than impulsive. You may prefer to understand everything before making a move.",
    advice:
      "Not everyone will understand you immediately. Still, do not hide so much that nobody gets close.",
    color: "Purple",
    luckyDay: "Monday",
    energyWord: "Depth",
    compatibility: "You usually connect best with people who are patient, intelligent, honest, and comfortable with silence.",
    deeperMeaning: "Your deeper path is about truth, wisdom, and understanding life beneath the surface. You are here to think deeply, not blindly follow.",
    hiddenLesson: "Your hidden lesson is openness. Being private is natural, but isolation can block real connection.",
    bestEnvironment: "You grow best in calm spaces where you can think, study, question things, and have meaningful conversations.",
    peopleFeel: "People may feel that you are mysterious, intelligent, private, and deeper than you first appear.",
    shadowSide: "When pressure builds, you may isolate yourself, overthink, or emotionally disappear for a while.",
    luckyDayMeaning: "Monday energy supports reflection, silence, study, intuition, and understanding what you really feel."
  },
  8: {
    title: "The Power Number",
    personality:
      "You are ambitious, strong-minded, and naturally drawn toward success, progress, and control over your future. You usually do not like feeling weak or dependent on others.",
    strengths:
      "You are resilient, strategic, disciplined, and capable of pushing through pressure better than many people.",
    challenges:
      "You may become too guarded, too serious, or too focused on results. Sometimes your softer side stays hidden.",
    love:
      "In love, you want loyalty, respect, and someone strong enough to understand you without trying to control you.",
    work:
      "You do well in business, leadership, management, money-related paths, and any environment where performance matters.",
    money:
      "With money, you often think in a big-picture way. You like progress, influence, and the feeling that your effort leads somewhere real.",
    advice:
      "Success suits you, but real strength is not only about control. It is also about balance.",
    color: "Black",
    luckyDay: "Saturday",
    energyWord: "Power",
    compatibility: "You usually connect best with loyal, ambitious, emotionally strong people who respect your standards.",
    deeperMeaning: "Your deeper path is about power, discipline, and learning how to use ambition in a balanced way.",
    hiddenLesson: "Your hidden lesson is vulnerability. You do not always need to look strong to be respected.",
    bestEnvironment: "You grow best in serious spaces where goals, growth, money, leadership, and results matter.",
    peopleFeel: "People may feel that you are powerful, focused, ambitious, and not someone who accepts weakness easily.",
    shadowSide: "When pressure builds, you may become guarded, overly serious, or too attached to control.",
    luckyDayMeaning: "Saturday energy supports ambition, money decisions, discipline, leadership, and long-term results."
  },
  9: {
    title: "The Old Soul",
    personality:
      "You feel things deeply and often understand emotional layers that other people ignore. You may seem calm, but there is usually a lot going on inside.",
    strengths:
      "You are compassionate, wise, intuitive, and often able to see the bigger picture.",
    challenges:
      "You may hold emotional weight for too long, struggle to let go, or care deeply even when people do not deserve it.",
    love:
      "In love, you want emotional depth, meaning, and a bond that feels genuine. Empty connection drains you.",
    work:
      "You do well in helping roles, art, healing, teaching, communication, or work that has purpose behind it.",
    money:
      "With money, you may be less motivated by status and more by meaning. You often want your efforts to connect to something bigger.",
    advice:
      "Protect your heart without closing it. Not everything is yours to carry.",
    color: "Gold",
    luckyDay: "Tuesday",
    energyWord: "Wisdom",
    compatibility: "You usually connect best with people who are emotionally deep, honest, and not afraid of real conversations.",
    deeperMeaning: "Your deeper path is about compassion, release, and seeing the bigger picture. You are here to feel deeply, but not drown in everything.",
    hiddenLesson: "Your hidden lesson is letting go. Some people and situations are not meant to be carried forever.",
    bestEnvironment: "You grow best in meaningful spaces where creativity, emotion, purpose, and human connection matter.",
    peopleFeel: "People may feel that you are wise, emotional, hard to fully read, and carrying more depth than you show.",
    shadowSide: "When pressure builds, you may hold onto old emotions, people, or situations for too long.",
    luckyDayMeaning: "Tuesday energy supports courage, emotional release, honest action, and closing old chapters."
  }
};

const personalYearMeanings: Record<number, string> = {
  1: "This is a year of fresh starts, action, and independence. Good time to begin something new.",
  2: "This is a slower and more emotional year. Focus on patience, relationships, and balance.",
  3: "This year brings expression, creativity, confidence, and social energy. Put yourself out there.",
  4: "This is a work year. Build strong foundations, stay disciplined, and be consistent.",
  5: "This year brings change, movement, and unpredictability. Stay open, but do not become reckless.",
  6: "This is a year of responsibility, love, family matters, and emotional growth.",
  7: "This year is more inward. Reflect, learn, slow down, and listen to yourself more deeply.",
  8: "This is a strong year for ambition, money, status, and serious results if you stay focused.",
  9: "This year is about endings, release, healing, and preparing for a new chapter."
};

const focusDescriptions: Record<FocusType, string> = {
  self: "Personality, behavior, and natural energy.",
  love: "Relationships, attraction, and emotional needs.",
  work: "Career style, ambition, and discipline.",
  money: "Financial habits, success, and stability.",
  future: "Personal year, current chapter, and next steps."
};

function reduceToSingleDigit(num: number) {
  while (num > 9) {
    let newSum = 0;
    const numText = num.toString();

    for (let i = 0; i < numText.length; i++) {
      newSum += Number(numText[i]);
    }

    num = newSum;
  }

  return num;
}

function calculateLifePath(dateString: string) {
  const digitsOnly = dateString.replace(/-/g, "");

  let sum = 0;
  for (let i = 0; i < digitsOnly.length; i++) {
    sum += Number(digitsOnly[i]);
  }

  return reduceToSingleDigit(sum);
}

function calculatePersonalYear(dateString: string) {
  const parts = dateString.split("-");
  const yearNow = new Date().getFullYear().toString();

  const month = parts[1];
  const day = parts[2];
  const combined = month + day + yearNow;

  let sum = 0;
  for (let i = 0; i < combined.length; i++) {
    sum += Number(combined[i]);
  }

  return reduceToSingleDigit(sum);
}

function getFocusLabel(focus: FocusType) {
  if (focus === "self") return "Self";
  if (focus === "love") return "Love";
  if (focus === "work") return "Work";
  if (focus === "money") return "Money";
  return "Future";
}

function getEnergyLevel(personalYear: number) {
  if ([1, 3, 5, 8].includes(personalYear)) return "High Momentum";
  if ([2, 6, 7, 9].includes(personalYear)) return "Inner Growth";
  return "Building Phase";
}

function getTodayMessage(personalYear: number, focus: FocusType) {
  if (focus === "love") return "Today is better for honest energy than mixed signals.";
  if (focus === "work") return "Today supports small disciplined moves more than overthinking.";
  if (focus === "money") return "Today favors calm financial choices and long-term thinking.";
  if (focus === "future") return "Today is good for noticing what chapter is slowly ending or beginning.";

  if ([1, 5, 8].includes(personalYear)) return "Today carries action energy. Move with confidence, but do not rush blindly.";
  if ([2, 6, 9].includes(personalYear)) return "Today carries emotional energy. Protect your peace and choose what feels honest.";
  return "Today carries reflective energy. Slow down enough to understand what you actually need.";
}

function getTimeline(reading: Reading, personalYear: number) {
  if (personalYear === 1) {
    return {
      past: "Leaving old patterns",
      present: "Starting fresh",
      next: "Building confidence"
    };
  }

  if (personalYear === 2) {
    return {
      past: "Moving too fast",
      present: "Learning patience",
      next: "Choosing balance"
    };
  }

  if (personalYear === 3) {
    return {
      past: "Holding back expression",
      present: "Being more visible",
      next: "Creating freely"
    };
  }

  if (personalYear === 4) {
    return {
      past: "Scattered energy",
      present: "Building structure",
      next: "Long-term progress"
    };
  }

  if (personalYear === 5) {
    return {
      past: "Feeling restricted",
      present: "Opening to change",
      next: "Choosing direction"
    };
  }

  if (personalYear === 6) {
    return {
      past: "Emotional lessons",
      present: "Responsibility and care",
      next: "Healthier bonds"
    };
  }

  if (personalYear === 7) {
    return {
      past: "External noise",
      present: "Inner reflection",
      next: "Clearer understanding"
    };
  }

  if (personalYear === 8) {
    return {
      past: "Testing discipline",
      present: "Claiming power",
      next: "Real results"
    };
  }

  return {
    past: "Carrying old weight",
    present: "Releasing what is done",
    next: "New chapter forming"
  };
}

function getColorTheme(color?: string, vibe?: VibeType) {
  if (vibe === "deep") {
    return {
      main: "bg-gradient-to-br from-indigo-950 via-zinc-950 to-black",
      glowOne: "bg-indigo-500/20",
      glowTwo: "bg-cyan-500/10",
      accent: "from-cyan-200 to-indigo-300",
      button: "bg-cyan-100 text-black hover:bg-white",
      ring: "border-cyan-200/30"
    };
  }

  if (vibe === "soft") {
    return {
      main: "bg-gradient-to-br from-rose-950 via-zinc-950 to-black",
      glowOne: "bg-rose-500/20",
      glowTwo: "bg-fuchsia-500/10",
      accent: "from-rose-200 to-fuchsia-300",
      button: "bg-rose-100 text-black hover:bg-white",
      ring: "border-rose-200/30"
    };
  }

  if (color === "Red") {
    return {
      main: "bg-gradient-to-br from-red-950 via-zinc-950 to-black",
      glowOne: "bg-red-500/25",
      glowTwo: "bg-orange-500/10",
      accent: "from-red-200 to-orange-300",
      button: "bg-red-100 text-black hover:bg-white",
      ring: "border-red-200/30"
    };
  }

  if (color === "Silver") {
    return {
      main: "bg-gradient-to-br from-slate-900 via-zinc-950 to-black",
      glowOne: "bg-slate-300/20",
      glowTwo: "bg-white/10",
      accent: "from-slate-100 to-zinc-400",
      button: "bg-slate-100 text-black hover:bg-white",
      ring: "border-slate-200/30"
    };
  }

  if (color === "Yellow" || color === "Gold") {
    return {
      main: "bg-gradient-to-br from-yellow-950 via-zinc-950 to-black",
      glowOne: "bg-yellow-400/20",
      glowTwo: "bg-amber-500/10",
      accent: "from-yellow-200 to-amber-300",
      button: "bg-yellow-100 text-black hover:bg-white",
      ring: "border-yellow-200/30"
    };
  }

  if (color === "Green") {
    return {
      main: "bg-gradient-to-br from-emerald-950 via-zinc-950 to-black",
      glowOne: "bg-emerald-500/20",
      glowTwo: "bg-lime-500/10",
      accent: "from-emerald-200 to-lime-300",
      button: "bg-emerald-100 text-black hover:bg-white",
      ring: "border-emerald-200/30"
    };
  }

  if (color === "Blue") {
    return {
      main: "bg-gradient-to-br from-blue-950 via-zinc-950 to-black",
      glowOne: "bg-blue-500/20",
      glowTwo: "bg-sky-500/10",
      accent: "from-blue-200 to-sky-300",
      button: "bg-blue-100 text-black hover:bg-white",
      ring: "border-blue-200/30"
    };
  }

  if (color === "Pink") {
    return {
      main: "bg-gradient-to-br from-pink-950 via-zinc-950 to-black",
      glowOne: "bg-pink-500/20",
      glowTwo: "bg-rose-500/10",
      accent: "from-pink-200 to-rose-300",
      button: "bg-pink-100 text-black hover:bg-white",
      ring: "border-pink-200/30"
    };
  }

  if (color === "Purple") {
    return {
      main: "bg-gradient-to-br from-purple-950 via-zinc-950 to-black",
      glowOne: "bg-purple-500/20",
      glowTwo: "bg-violet-500/10",
      accent: "from-purple-200 to-violet-300",
      button: "bg-purple-100 text-black hover:bg-white",
      ring: "border-purple-200/30"
    };
  }

  return {
    main: "bg-gradient-to-br from-zinc-950 via-zinc-900 to-black",
    glowOne: "bg-white/10",
    glowTwo: "bg-zinc-500/10",
    accent: "from-white to-zinc-400",
    button: "bg-white text-black hover:bg-zinc-200",
    ring: "border-white/20"
  };
}

export default function Home() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [focus, setFocus] = useState<FocusType>("self");
  const [vibe, setVibe] = useState<VibeType>("classic");
  const [lifePath, setLifePath] = useState<number | null>(null);
  const [personalYear, setPersonalYear] = useState<number | null>(null);
  const [error, setError] = useState("");

  const temporaryReading = lifePath ? readings[lifePath] : null;
  const vibeClasses = getColorTheme(temporaryReading?.color, vibe);
  const reading = temporaryReading;
  const timeline = reading && personalYear ? getTimeline(reading, personalYear) : null;
  const energyLevel = personalYear ? getEnergyLevel(personalYear) : "";
  const todayMessage = personalYear ? getTodayMessage(personalYear, focus) : "";

  const completionScore = useMemo(() => {
    let score = 0;
    if (name.trim()) score += 25;
    if (date.trim()) score += 50;
    if (focus) score += 15;
    if (vibe) score += 10;
    return score;
  }, [name, date, focus, vibe]);

  function handleClick() {
    setError("");

    if (date.trim() === "") {
      setLifePath(null);
      setPersonalYear(null);
      setError("Please enter your birth date.");
      return;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setLifePath(null);
      setPersonalYear(null);
      setError("Use this format: YYYY-MM-DD");
      return;
    }

    const selectedDate = new Date(date);
    if (Number.isNaN(selectedDate.getTime())) {
      setLifePath(null);
      setPersonalYear(null);
      setError("Please enter a real birth date.");
      return;
    }

    const calculatedLifePath = calculateLifePath(date);
    const calculatedPersonalYear = calculatePersonalYear(date);

    setLifePath(calculatedLifePath);
    setPersonalYear(calculatedPersonalYear);
  }

  function handleClear() {
    setName("");
    setDate("");
    setFocus("self");
    setVibe("classic");
    setLifePath(null);
    setPersonalYear(null);
    setError("");
  }

  function getMainSummary() {
    if (!reading) return "";

    const displayName = name ? `${name}, ` : "";

    if (focus === "love") {
      return `${displayName}your number suggests that relationships matter to you in a very specific way. You are likely to look for emotional safety, loyalty, and a connection that matches your natural energy instead of forcing something that feels wrong.`;
    }

    if (focus === "work") {
      return `${displayName}your number suggests a clear work style and way of moving through goals. You are likely to do best when your environment matches your natural strengths instead of constantly fighting against your own energy.`;
    }

    if (focus === "money") {
      return `${displayName}your number suggests certain habits around success, money, and stability. You may naturally approach progress in a way that reflects your deeper personality, whether that means caution, ambition, freedom, or meaning.`;
    }

    if (focus === "future") {
      return `${displayName}your Life Path number shows your deeper nature, while your Personal Year shows the type of chapter you are moving through right now. Together they give a clearer picture of your current energy.`;
    }

    return `${displayName}your Life Path number is ${lifePath}. This points to your natural personality, the way you handle life, and the kind of energy people often feel from you even before they know you well.`;
  }

  function getFocusText() {
    if (!reading || !personalYear) return "";

    if (focus === "love") return reading.love;
    if (focus === "work") return reading.work;
    if (focus === "money") return reading.money;
    if (focus === "future") return personalYearMeanings[personalYear];
    return reading.personality;
  }

  function getCurrentEnergyText() {
    if (!reading || !personalYear) return "";

    if (focus === "love") {
      return `Right now, your energy asks for more honesty in connection. As a ${reading.energyWord} type in a Personal Year ${personalYear}, love works best when you stop forcing the wrong energy and choose what actually feels peaceful.`;
    }

    if (focus === "work") {
      return `Right now, your energy is strongest when you turn your natural ${reading.energyWord.toLowerCase()} into action. Personal Year ${personalYear} adds a clear theme to your work life: focus, adjust, and move with intention.`;
    }

    if (focus === "money") {
      return `Right now, your money energy is connected to self-control and timing. Personal Year ${personalYear} shows that progress comes when your choices match your long-term direction, not only your mood.`;
    }

    if (focus === "future") {
      return `Right now, your Life Path and Personal Year are working together. Your ${reading.energyWord.toLowerCase()} energy shows who you are naturally, while Personal Year ${personalYear} shows what this chapter is trying to teach you.`;
    }

    return `Right now, your energy is centered around understanding yourself more clearly. Your ${reading.energyWord.toLowerCase()} nature becomes stronger when you stop fighting your own rhythm and start using it properly.`;
  }

  return (
    <main className={`relative min-h-screen overflow-hidden px-6 py-10 text-white ${vibeClasses.main}`}>
      <div className={`absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full blur-3xl ${vibeClasses.glowOne}`} />
      <div className={`absolute bottom-[-120px] right-[-120px] h-96 w-96 rounded-full blur-3xl ${vibeClasses.glowTwo}`} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%)]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-zinc-300 shadow-lg backdrop-blur">
            Numerology Reading
          </p>
          <h1 className={`bg-gradient-to-r ${vibeClasses.accent} bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl`}>
            Discover your numbers
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
            Enter your name and birth date to get a cleaner, more personal numerology reading with focus options, current-year energy, and a more polished result page.
          </p>
        </div>

        <div className="grid gap-8 xl:grid-cols-[420px_1fr]">
          <section className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl xl:sticky xl:top-8 xl:self-start">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold">Your details</h2>
                <p className="mt-2 text-sm leading-6 text-zinc-300">
                  Fill this in and choose what you want the reading to focus on.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-center">
                <p className="text-xs text-zinc-400">Ready</p>
                <p className="text-lg font-bold">{completionScore}%</p>
              </div>
            </div>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-white transition-all duration-500"
                style={{ width: `${completionScore}%` }}
              />
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm font-medium text-zinc-200">
                Your name
              </label>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-zinc-300 focus:ring-2 focus:ring-white/20"
              />
            </div>

            <div className="mt-4">
              <label className="mb-2 block text-sm font-medium text-zinc-200">
                Birth date
              </label>
              <input
                type="text"
                placeholder="YYYY-MM-DD"
                value={date}
                maxLength={10}
                onChange={(e) => {
                  let value = e.target.value.replace(/[^0-9]/g, "");

                  if (value.length > 4) {
                    value = value.slice(0, 4) + "-" + value.slice(4);
                  }

                  if (value.length > 7) {
                    value = value.slice(0, 7) + "-" + value.slice(7, 9);
                  }

                  setDate(value);
                }}
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-zinc-300 focus:ring-2 focus:ring-white/20"
              />
            </div>

            <div className="mt-5">
              <label className="mb-3 block text-sm font-medium text-zinc-200">
                Choose a focus
              </label>

              <div className="grid grid-cols-2 gap-3">
                {(["self", "love", "work", "money", "future"] as FocusType[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFocus(item)}
                    className={`rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                      focus === item
                        ? "bg-white text-black shadow-lg"
                        : "border border-white/10 bg-white/5 text-white hover:bg-white/10"
                    } ${item === "future" ? "col-span-2" : ""}`}
                  >
                    <span className="block">{getFocusLabel(item)}</span>
                    <span className={`mt-1 block text-xs font-normal ${focus === item ? "text-black/60" : "text-zinc-400"}`}>
                      {focusDescriptions[item]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-3 block text-sm font-medium text-zinc-200">
                Visual style
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(["classic", "deep", "soft"] as VibeType[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setVibe(item)}
                    className={`rounded-2xl px-3 py-3 text-sm font-semibold capitalize transition ${
                      vibe === item
                        ? "bg-white text-black shadow-lg"
                        : "border border-white/10 bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={handleClick}
                className={`flex-1 rounded-2xl px-4 py-3 font-semibold transition hover:scale-[1.02] active:scale-[0.98] ${vibeClasses.button}`}
              >
                Calculate
              </button>

              <button
                onClick={handleClear}
                className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-white transition hover:scale-[1.02] hover:bg-white/10 active:scale-[0.98]"
              >
                Clear
              </button>
            </div>

            {error && (
              <p className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {error}
              </p>
            )}

            <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-4">
              <h3 className="text-sm font-semibold text-white">
                What this gives you
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li>• Life Path number</li>
                <li>• Personal Year number</li>
                <li>• Focus-based result that changes</li>
                <li>• Love, work, money, and future insight</li>
                <li>• Lucky color and day</li>
                <li>• Compatibility-style message</li>
              </ul>
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-4 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-6">
            {!reading || !personalYear ? (
              <div className="flex min-h-[620px] flex-col items-center justify-center text-center">
                <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">
                  Your result will appear here
                </div>
                <h2 className="mt-6 text-3xl font-semibold text-white">
                  More visual, more personal
                </h2>
                <p className="mt-3 max-w-md text-zinc-300">
                  Choose your focus and visual style, then calculate your reading. The result will turn into a full personal dashboard.
                </p>

                <div className="mt-8 grid w-full max-w-lg gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="text-3xl font-bold">1-9</p>
                    <p className="mt-1 text-sm text-zinc-400">Life Path</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="text-3xl font-bold">5</p>
                    <p className="mt-1 text-sm text-zinc-400">Focuses</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="text-3xl font-bold">3</p>
                    <p className="mt-1 text-sm text-zinc-400">Styles</p>
                  </div>
                </div>
              </div>
            ) : (
              <motion.div
                key={`${lifePath}-${personalYear}-${focus}-${vibe}`}
                initial={{ opacity: 0, y: 18, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <div className={`mb-5 overflow-hidden rounded-[2rem] border bg-black/30 p-6 ${vibeClasses.ring}`}>
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-5">
                      <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-[2rem] bg-white text-5xl font-black text-black shadow-2xl">
                        <span>{lifePath}</span>
                        <div className="absolute inset-[-8px] rounded-[2.25rem] border border-white/20" />
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">
                          Life Path Number
                        </p>
                        <h2 className="mt-2 text-3xl font-bold leading-tight sm:text-5xl">
                          {name ? `${name}` : "Your Reading"}
                        </h2>
                        <p className={`mt-2 bg-gradient-to-r ${vibeClasses.accent} bg-clip-text text-2xl font-bold text-transparent`}>
                          {reading.title}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 lg:w-80">
                      <div className="rounded-2xl border border-white/10 bg-white/10 p-3 text-center">
                        <p className="text-xs text-zinc-400">Year</p>
                        <p className="text-2xl font-bold">{personalYear}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/10 p-3 text-center">
                        <p className="text-xs text-zinc-400">Color</p>
                        <p className="text-lg font-bold">{reading.color}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/10 p-3 text-center">
                        <p className="text-xs text-zinc-400">Energy</p>
                        <p className="text-lg font-bold">{reading.energyWord}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/10 p-3 text-center">
                        <p className="text-xs text-zinc-400">Level</p>
                        <p className="text-lg font-bold">{energyLevel}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4 rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                  <div className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">
                    Current focus: {getFocusLabel(focus)}
                  </div>

                  <h3 className="text-lg font-semibold">Overview</h3>
                  <p className="mt-2 leading-7 text-zinc-300">
                    {getMainSummary()}
                  </p>
                </div>

                <div className="mt-4 grid gap-4">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                    <h3 className="text-lg font-semibold">
                      {getFocusLabel(focus)} Focus
                    </h3>
                    <p className="mt-2 leading-7 text-zinc-300">
                      {getFocusText()}
                    </p>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                      <h3 className="text-lg font-semibold">Strengths</h3>
                      <p className="mt-2 leading-7 text-zinc-300">
                        {reading.strengths}
                      </p>
                    </div>

                    <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                      <h3 className="text-lg font-semibold">Challenges</h3>
                      <p className="mt-2 leading-7 text-zinc-300">
                        {reading.challenges}
                      </p>
                    </div>
                  </div>

                  <div className={`rounded-[1.75rem] border bg-black/20 p-5 ${vibeClasses.ring}`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold">
                        {getFocusLabel(focus)} Reading
                      </h3>
                      <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300">
                        Selected focus
                      </span>
                    </div>
                    <p className="mt-3 leading-7 text-zinc-300">
                      {getFocusText()}
                    </p>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.1 }}
                      className="rounded-[1.75rem] border border-white/10 bg-white/10 p-5 shadow-xl shadow-black/20"
                    >
                      <div className="mb-3 inline-flex rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300">
                        Current Energy
                      </div>
                      <h3 className="text-xl font-semibold">Your energy right now</h3>
                      <p className="mt-3 leading-7 text-zinc-300">
                        {getCurrentEnergyText()}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.16 }}
                      className={`rounded-[1.75rem] border bg-black/20 p-5 ${vibeClasses.ring}`}
                    >
                      <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">Lucky Day</p>
                      <h3 className="mt-2 text-3xl font-bold">{reading.luckyDay}</h3>
                      <p className="mt-3 leading-7 text-zinc-300">
                        {reading.luckyDayMeaning}
                      </p>
                    </motion.div>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                      <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">Strongest Trait</p>
                      <h3 className={`mt-2 bg-gradient-to-r ${vibeClasses.accent} bg-clip-text text-3xl font-black text-transparent`}>
                        {reading.energyWord}
                      </h3>
                      <p className="mt-3 leading-7 text-zinc-300">
                        This is the quality that usually becomes strongest when you stop forcing yourself to be someone else.
                      </p>
                    </div>

                    <div className={`rounded-[1.75rem] border bg-black/20 p-5 ${vibeClasses.ring}`}>
                      <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">Today’s Message</p>
                      <h3 className="mt-2 text-xl font-semibold">Small guidance for today</h3>
                      <p className="mt-3 leading-7 text-zinc-300">
                        {todayMessage}
                      </p>
                    </div>
                  </div>

                  {timeline && (
                    <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <h3 className="text-lg font-semibold">Mini Timeline</h3>
                        <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-zinc-300">
                          Past → Present → Next
                        </span>
                      </div>

                      <div className="grid gap-3 md:grid-cols-3">
                        <div className="rounded-2xl bg-white/10 p-4">
                          <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">Past</p>
                          <p className="mt-2 font-semibold text-zinc-100">{timeline.past}</p>
                        </div>
                        <div className={`rounded-2xl border bg-white/10 p-4 ${vibeClasses.ring}`}>
                          <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">Present</p>
                          <p className="mt-2 font-semibold text-zinc-100">{timeline.present}</p>
                        </div>
                        <div className="rounded-2xl bg-white/10 p-4">
                          <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">Next</p>
                          <p className="mt-2 font-semibold text-zinc-100">{timeline.next}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid gap-4 lg:grid-cols-2">
                    <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                      <h3 className="text-lg font-semibold">What People Feel From You</h3>
                      <p className="mt-2 leading-7 text-zinc-300">
                        {reading.peopleFeel}
                      </p>
                    </div>

                    <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                      <h3 className="text-lg font-semibold">Shadow Side</h3>
                      <p className="mt-2 leading-7 text-zinc-300">
                        {reading.shadowSide}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 xl:grid-cols-3">
                    <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                      <h3 className="text-lg font-semibold">Deeper Meaning</h3>
                      <p className="mt-2 leading-7 text-zinc-300">
                        {reading.deeperMeaning}
                      </p>
                    </div>

                    <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                      <h3 className="text-lg font-semibold">Hidden Lesson</h3>
                      <p className="mt-2 leading-7 text-zinc-300">
                        {reading.hiddenLesson}
                      </p>
                    </div>

                    <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                      <h3 className="text-lg font-semibold">Best Environment</h3>
                      <p className="mt-2 leading-7 text-zinc-300">
                        {reading.bestEnvironment}
                      </p>
                    </div>
                  </div>

                  <div className={`rounded-2xl border bg-black/20 p-5 ${vibeClasses.ring}`}>
                    <h3 className="text-lg font-semibold">Compatibility Energy</h3>
                    <p className="mt-2 leading-7 text-zinc-300">
                      {reading.compatibility}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                    <h3 className="text-lg font-semibold">Advice</h3>
                    <p className="mt-2 leading-7 text-zinc-200">
                      {reading.advice}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
