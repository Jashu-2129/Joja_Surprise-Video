export interface GiftWish {
  icon: string;
  boxIcon: string;
  text: string;
}

export interface TreasureWish {
  icon: string;
  text: string;
}

export interface AchievementDef {
  id: string;
  icon: string;
  name: string;
}

export const TOTAL_STEPS = 10;

export const GIFT_WISHES: GiftWish[] = [
  { icon: "🎀", boxIcon: "🎁", text: "May your 18th year sparkle with moments that make your heart dance with pure happiness, Jojamma!" },
  { icon: "🌸", boxIcon: "🎀", text: "Step boldly into adulthood knowing your kindness, grace, and bright spirit light up every room." },
  { icon: "👑", boxIcon: "🛍️", text: "Here’s to 18 years of you being wonderful—and a future where you wear your confidence like a crown!" },
  { icon: "🌈", boxIcon: "🎊", text: "May every dream you carry bloom into colorful reality with laughter and loyal friends beside you." },
  { icon: "✨", boxIcon: "🪄", text: "Wishing you endless mornings of peace, exciting adventures, and evenings full of warm memories." },
  { icon: "🦋", boxIcon: "💝", text: "Just like a butterfly at 18, may you spread your wings fearlessly and discover how high you can fly." },
  { icon: "🌟", boxIcon: "💐", text: "May success meet your hard work, and may luck always smile warmly upon your path, Jojamma." },
  { icon: "💖", boxIcon: "🎈", text: "Never shrink your light for anyone—your laughter and warmth are gifts to everyone who knows you." },
  { icon: "🎶", boxIcon: "🌟", text: "May your 18th chapter sound like your favorite song: joyful, uplifting, and unforgettable!" },
  { icon: "🌺", boxIcon: "🧁", text: "Sending you radiant health, unshakable strength, and a sky full of golden opportunities ahead!" },
];

export const BUTTERFLY_MESSAGES: string[] = [
  "🦋 You have a sparkle that makes ordinary days feel magical, Jojamma!",
  "🌸 Wishing you fearless confidence as you turn 18!",
  "✨ Your smile can brighten even the cloudiest afternoon!",
  "💖 Keep being wonderfully, authentically you!",
  "🌟 Big dreams look amazing on you—chase every single one!",
  "🎀 May laughter follow you into every new adventure at 18!",
  "🌺 You are stronger, wiser, and brighter than you even realize!",
  "💎 Everything ahead of you is waiting for your special magic!",
  "🌈 Stay curious, stay kind, and stay shining!",
];

export const BALLOON_COMPLIMENTS: string[] = [
  "You're amazing 🌸",
  "Keep smiling ✨",
  "Stay happy 💖",
  "Keep shining 🌟",
  "Never stop dreaming 🌈",
  "Believe in yourself ⭐",
  "Your future is bright ✨",
  "Keep growing 💙",
  "You're one of a kind 🌼",
  "Enjoy every moment 🎉",
  "18 looks radiant on you 👑",
  "You inspire happiness 🦋",
];

export const STAR_MESSAGES: string[] = [
  "⭐ Star 1: May your 18th year bring crystal-clear purpose and unstoppable joy!",
  "🌟 Star 2: May every wish whispered tonight find its way into your life, Jojamma!",
  "💫 Star 3: Shine with courage—your brightest achievements are waiting right ahead!",
  "✨ Star 4: May love, laughter, and genuine peace always surround your heart!",
  "🌠 Star 5: Happy 18th! You are destined for extraordinary memories and bright horizons!",
];

export const TREASURE_WISHES: TreasureWish[] = [
  { icon: "👑", text: "Happy 18th Birthday, Jojamma! Step into this golden milestone knowing how deeply appreciated you are." },
  { icon: "🌸", text: "May your heart stay gentle, your spirit stay brave, and your smile stay radiant all year long." },
  { icon: "✨", text: "Wishing you friendships that uplift you and laughter that leaves your cheeks sore." },
  { icon: "🦋", text: "Embrace every change at 18 with wonder—beautiful transformations are unfolding for you." },
  { icon: "🌟", text: "May your passion turn into achievement and your hopes turn into reality." },
  { icon: "💖", text: "Never forget how capable, smart, and wonderfully unique you are, Jojamma." },
  { icon: "🎀", text: "May every celebration this year feel warm, joyful, and surrounded by love." },
  { icon: "🌈", text: "Even on quiet days, may you discover little rainbows of happiness everywhere you look." },
  { icon: "🎶", text: "Dance freely through your 18th year with music in your soul and confidence in your stride." },
  { icon: "🌺", text: "Wishing you blooming opportunities in your studies, passions, and every new goal you set." },
  { icon: "💎", text: "You deserve treasures of joy, loyalty, and moments that take your breath away." },
  { icon: "🕊️", text: "May peace anchor your mind and excitement fuel every sunrise of your 18th year." },
  { icon: "☀️", text: "Bring your golden warmth wherever you go—the world is brighter with you in it." },
  { icon: "🌙", text: "May your nights be restful and filled with dreams that inspire tomorrow." },
  { icon: "🍓", text: "Here’s to sweet surprises, spontaneous adventures, and cozy memories!" },
  { icon: "🎨", text: "Paint your 18th chapter in bold, joyful colors that reflect your beautiful soul." },
  { icon: "🚀", text: "Aim high, Jojamma! Your potential has no ceiling and your future glows with promise." },
  { icon: "🌷", text: "May good health and vibrant energy accompany you through every season ahead." },
  { icon: "🎁", text: "Each day of being 18 is a fresh gift—unwrap it with curiosity and gratitude." },
  { icon: "💫", text: "May serendipity place the right people and happiest moments along your path." },
  { icon: "🦢", text: "Walk with grace, speak with kindness, and believe in your own voice." },
  { icon: "🧁", text: "Life at 18 deserves extra sweetness, celebratory sprinkles, and endless reasons to cheer!" },
  { icon: "📸", text: "Capture countless joyful memories this year—you’ll treasure them forever." },
  { icon: "🌻", text: "Always turn toward the sunlight of optimism, just like a sunflower." },
  { icon: "🔮", text: "Something wonderful is always right around the corner for someone as special as you." },
  { icon: "💌", text: "You are loved, celebrated, and cheered for today and always." },
  { icon: "🏆", text: "Celebrate your small wins and big milestones alike—every step forward counts!" },
  { icon: "🌊", text: "May courage carry you smoothly over every wave and straight toward sunny shores." },
  { icon: "🎇", text: "Sparkle louder, laugh freer, and love life deeply in this unforgettable 18th year." },
  { icon: "🥂", text: "Cheers to 18 fabulous years of Jojamma—and to an extraordinary future ahead!" },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: "welcome", icon: "🌟", name: "Adventure Starter" },
  { id: "door", icon: "🚪", name: "Portal Opener" },
  { id: "gifts", icon: "🎁", name: "Gift Unwrapper" },
  { id: "butterfly", icon: "🦋", name: "Butterfly Whisperer" },
  { id: "balloon", icon: "🎈", name: "Sky Dreamer" },
  { id: "stars", icon: "⭐", name: "Star Collector" },
  { id: "chest", icon: "💎", name: "Treasure Hunter" },
  { id: "cake", icon: "🎂", name: "Candle Lighter" },
  { id: "letter", icon: "💌", name: "Secret Keeper" },
  { id: "egg", icon: "🐣", name: "Easter Egg Finder" },
];

export const EGG_MESSAGES: Record<string, string> = {
  brand: "👑 Secret Note from Jaswanth: Happy 18th Birthday, Jojamma! You're an absolute star!",
  welcome: "✨ Hidden Sparkle Found! May your 18th year bring extra magic and unexpected smiles!",
  gifts: "💎 Secret Gem! The best gift of all is the joy you bring to everyone around you, Jojamma!",
  stars: "🌠 Shooting Star Secret! Make a secret 18th wish right now—the universe is listening!",
};

export const SECRET_LETTER_TEXT = `Today marks such a radiant milestone—your 18th birthday! Watching you grow into the kind, bright, thoughtful, and inspiring person you are has been truly wonderful.

Eighteen is the doorway to bigger dreams, exciting adventures, and discovering just how extraordinary your voice and spirit are. Keep chasing the things that make your eyes light up, never lose your gentle warmth, and always believe in how capable you are.

May this year bring you endless reasons to smile, loyal people who cherish you, good health, proud achievements, and unforgettable memories at every turn.

Happy 18th Birthday once again, Jojamma! Shine brighter than ever today and always.

With warmth & endless good wishes,
Jaswanth ✨💖`;
