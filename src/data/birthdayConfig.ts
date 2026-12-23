export interface StoryChapter {
  id: string;
  whisper: string;
  headline: string;
  reflection: string;
  accentNote: string;
}

export interface MemoryItem {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  story: string;
  imageUrl?: string;
  artVariant: "golden-arch" | "botanical" | "starlight" | "morning-tea" | "coastline" | "ribbon";
  tilt: number;
}

export interface KeepsakeNote {
  id: string;
  tag: string;
  title: string;
  message: string;
}

export const birthdayConfig = {
  recipient: {
    name: "Vaishnavi",
    petName: "Princess",
    fullTitle: "Happy 19th Birthday, Vaishnavi",
    dateLabel: "29 December",
    milestone: "Turning 19 · 29 December",
    monogram: "V",
  },

  hero: {
    eyebrow: "29 December",
    lineOne: "Happy 19th,",
    lineTwo: "Princess",
    subtitle: "Made slowly and lovingly for Vaishnavi — scroll gently through every memory.",
    scrollHint: "Scroll slowly",
  },

  story: {
    introWhisper: "Things I Never Want You to Forget",
    chapters: [
      {
        id: "warmth",
        whisper: "Your warmth",
        headline: "You make every room feel softer simply by walking in.",
        reflection: "You notice the quiet details everyone else rushes past.",
        accentNote: "Unmistakably yours",
      },
      {
        id: "laughter",
        whisper: "Your light",
        headline: "Your laugh still turns any heavy day around.",
        reflection: "Everything feels lighter when you are there.",
        accentNote: "My favorite sound",
      },
      {
        id: "strength",
        whisper: "Your strength",
        headline: "You carry softness and courage without losing either.",
        reflection: "Never shrink yourself for a world lucky to have your heart.",
        accentNote: "Always proud of you",
      },
      {
        id: "loved",
        whisper: "Always cherished",
        headline: "You are deeply loved — on 29 December and every day after.",
        reflection: "Someone is always cheering for you from the front row.",
        accentNote: "Today and always",
      },
    ] as StoryChapter[],
  },

  gallery: {
    whisper: "The Memory Museum",
    heading: "Frames worth keeping",
    subheading: "Tap any frame to read the note behind it.",
    memories: [
      {
        id: "m1",
        title: "Golden Hour Smile",
        caption: "The sunset never stood a chance next to your smile",
        dateLabel: "Evening Glow",
        story:
          "Soft amber clouds stretching across the evening sky, and you turning back with the warmest, most effortless smile that makes everything else fade into the background.",
        imageUrl: "/photos/memory-02.jpg",
        artVariant: "golden-arch",
        tilt: -1.8,
      },
      {
        id: "m2",
        title: "Us Under the Floral Arch",
        caption: "The first time we spent time together outside class",
        dateLabel: "Golden Memory",
        story:
          "The very first time we spent time together outside class, standing beside Hello Kitty and glowing fairy lights — one of those days you wish you could press pause on and live inside forever.",
        imageUrl: "/photos/memory-11.jpg",
        artVariant: "ribbon",
        tilt: 1.5,
      },
      {
        id: "m3",
        title: "Sunlit Laugh",
        caption: "Eyes crinkling with pure joy in the afternoon breeze",
        dateLabel: "Brightest Moment",
        story:
          "Sunlight catching your hair, wrapped in your pink scarf, laughing so genuinely that it instantly turns any ordinary road into a favorite memory.",
        imageUrl: "/photos/memory-10.jpg",
        artVariant: "morning-tea",
        tilt: -1.4,
      },
      {
        id: "m4",
        title: "Quiet Focus",
        caption: "Lost in thought with your notebooks open",
        dateLabel: "Study Days",
        story:
          "Resting your chin in your hand at the desk — even in the middle of a quiet lecture, there is a grace and determination about you that is impossible not to admire.",
        imageUrl: "/photos/memory-01.jpg",
        artVariant: "botanical",
        tilt: 1.7,
      },
      {
        id: "m5",
        title: "Warmth in Pink",
        caption: "Soft afternoon light and the sweetest smile",
        dateLabel: "Sunny Walk",
        story:
          "An unhurried walk under a clear sky, pink scarf draped around your shoulders, and that comforting closeness that makes every simple outing feel special.",
        imageUrl: "/photos/memory-05.jpg",
        artVariant: "coastline",
        tilt: -1.6,
      },
      {
        id: "m6",
        title: "Caught Daydreaming",
        caption: "That adorable look between classes",
        dateLabel: "Candid Frame",
        story:
          "Leaning back with your eyes wandering up mid-thought — the kind of unposed candid moment that somehow captures your personality better than any planned photo ever could.",
        imageUrl: "/photos/memory-04.jpg",
        artVariant: "starlight",
        tilt: 1.4,
      },
      {
        id: "m7",
        title: "Three Frames Under the Trees",
        caption: "Three effortless moods in your white jacket under the trees",
        dateLabel: "Polaroid Strip",
        story:
          "Wrapped in your white jacket beneath a canopy of green leaves, a trio of snapshots holding the quiet laughter and easy peace of that afternoon.",
        imageUrl: "/photos/memory-06.jpg",
        artVariant: "botanical",
        tilt: -1.9,
      },
      {
        id: "m9",
        title: "Between Lectures",
        caption: "A quiet smile in the middle of a busy classroom",
        dateLabel: "Everyday Magic",
        story:
          "Surrounded by desks and textbooks, yet somehow you always manage to make even the busiest classroom feel lighter just by being there.",
        imageUrl: "/photos/memory-03.jpg",
        artVariant: "morning-tea",
        tilt: -1.3,
      },
      {
        id: "m10",
        title: "Grace in Rose & Crimson",
        caption: "Breezy rooftop morning in your pink saree",
        dateLabel: "Effortless Grace",
        story:
          "Soft wind catching your curls under a cloudy morning sky, draped in rose-pink embroidery and crimson — effortlessly timeless without even trying.",
        imageUrl: "/photos/memory-07.jpg",
        artVariant: "coastline",
        tilt: 1.5,
      },
      {
        id: "m11",
        title: "Softest Kind of Peace",
        caption: "Warm afternoon light, gentle hands, and quiet laughter",
        dateLabel: "Home With You",
        story:
          "Playfully covering my eyes while smiling down in warm afternoon light — the exact feeling of safety, affection, and home wrapped into a single frame.",
        imageUrl: "/photos/memory-09.jpg",
        artVariant: "ribbon",
        tilt: -1.5,
      },
      {
        id: "m12",
        title: "Our Sunset Horizon",
        caption: "Golden skies and resting right where you belong",
        dateLabel: "Forever Favorite",
        story:
          "The sun melting into amber behind the skyline while you rest gently against my shoulder — every wish I could ever ask for already right here.",
        imageUrl: "/photos/memory-12.jpg",
        artVariant: "golden-arch",
        tilt: 1.3,
      },
    ] as MemoryItem[],
  },

  keepsake: {
    whisper: "The Secret Treasure Chest",
    heading: "The Secret Treasure Chest",
    subheading: "Tap the chest to lift the lid.",
    openPrompt: "Unlock chest",
    openedStatus: "Treasures unlocked",
    notes: [
      {
        id: "n1",
        tag: "Kindness",
        title: "Quietly caring",
        message: "You remember the tiny details people mention only once.",
      },
      {
        id: "n2",
        tag: "Radiance",
        title: "Effortless warmth",
        message: "Genuine, steady, and magnetic in the softest way.",
      },
      {
        id: "n3",
        tag: "Wit",
        title: "Unmatched timing",
        message: "One quiet remark from you leaves everyone laughing.",
      },
      {
        id: "n4",
        tag: "Heart",
        title: "Deeply faithful",
        message: "Being in your corner feels truly seen and cherished.",
      },
      {
        id: "n5",
        tag: "Dreams",
        title: "Graceful ambition",
        message: "You keep growing and reaching for what matters.",
      },
      {
        id: "n6",
        tag: "Always",
        title: "Simply knowing you",
        message: "The everyday joy of having Vaishnavi in this life.",
      },
    ] as KeepsakeNote[],
  },

  letter: {
    whisper: "A Letter from Your Future",
    heading: "Postmarked 29 December — Five Years Ahead, Age 24",
    envelopePrompt: "Break the seal",
    salutation: "Dearest 19-year-old Vaishnavi,",
    paragraphs: [
      "Take a slow breath — the things you worried about at 19 worked out even more gently than you hoped.",
      "You kept your soft heart as you grew stronger, chose the rooms that celebrate you, and still look up whenever the sky turns gold.",
      "Thank you for never giving up on your smallest dreams. Enjoy turning 19 completely — 29 December only gets sweeter from here.",
    ],
    closing: "With so much love,",
    signature: "Future Vaishnavi",
    postscript: "P.S. You still deserve the extra dessert tonight.",
  },

  wish: {
    whisper: "Make a Wish and Blow the Candle",
    heading: "Make a wish for 19, Vaishnavi",
    subheading: "Hold your wish close, then blow out the candles.",
    buttonLabel: "Blow out the candles",
    relightLabel: "Relight candles",
    celebrationHeading: "May every wish find you",
    celebrationMessage: "Welcome to 19, Princess.",
    candleCount: 5,
  },
};

export const sectionDirectory = [
  { id: "crowning-bubu", label: "Happy Birthday Bubu" },
  { id: "letters-versions", label: "Letters from Different Versions of Me" },
  { id: "seven-letters", label: "Seven Letters For You" },
  { id: "little-universe", label: "Our Little Universe" },
  { id: "message-bottle", label: "Message in a Bottle" },
  { id: "never-forget", label: "Things I Never Want You to Forget" },
  { id: "unsent-pages", label: "The Unsent Pages" },
  { id: "sakura-tree", label: "Make a Wish Under the Sakura Tree" },
  { id: "treasure-chest", label: "The Secret Treasure Chest" },
  { id: "pick-fortune", label: "Pick Your Fortune" },
  { id: "surprise-wheel", label: "Princess's Surprise Wheel" },
  { id: "hidden-photo", label: "Find the Hidden Photograph" },
  { id: "princess-certificate", label: "Official Princess Certificate" },
  { id: "privilege-cards", label: "Princess Privilege Cards" },
  { id: "compliment-rain", label: "Compliment Rain" },
  { id: "vaishnavi-times", label: "The Vaishnavi Times" },
  { id: "candle-wish", label: "Make a Wish and Blow the Candle" },
  { id: "story-film", label: "Our Story as a Film" },
  { id: "december-29", label: "29 December Through the Years" },
  { id: "future-letter", label: "A Letter from Your Future" },
  { id: "memory-museum", label: "The Memory Museum" },
  { id: "love-letter-portrait", label: "Love Letter Portrait" },
  { id: "open-when", label: "Open When... Letters" },
  { id: "soundtrack", label: "Songs I Wrote For You" },
  { id: "handwritten-note", label: "A Digital Handwritten Note" },
  { id: "sakura-bloom", label: "The Final Sakura Bloom" },
  { id: "sky-29-stars", label: "A Sky Full of 29 Stars" },
  { id: "birthday-choices", label: "Pick Your Birthday Plans" },
  { id: "last-gift", label: "The Last Gift" },
  { id: "her-letter-back", label: "Your Letter Back to Me" },
];
