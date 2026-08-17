export interface CrosswordLevel {
  id: number
  theme: string
  words: string[]
}

// 50 levels, each a themed set of interlocking words. No coordinates are
// stored here — the grid layout is generated at runtime by crossword-generator.ts.
// Word count ramps up: 1-10 -> 2 words, 11-25 -> 3 words, 26-40 -> 4 words, 41-50 -> 5-6 words.
export const LEVELS: CrosswordLevel[] = [
  { id: 1, theme: "Pets", words: ["CAT", "CAR"] },
  { id: 2, theme: "Farm", words: ["PIG", "PEN"] },
  { id: 3, theme: "Weather", words: ["SUN", "RUN"] },
  { id: 4, theme: "Body", words: ["ARM", "EAR"] },
  { id: 5, theme: "Kitchen", words: ["POT", "TOP"] },
  { id: 6, theme: "Nature", words: ["TREE", "REEF"] },
  { id: 7, theme: "Space", words: ["STAR", "TARP"] },
  { id: 8, theme: "Ocean", words: ["FISH", "SHIP"] },
  { id: 9, theme: "School", words: ["BOOK", "OKAY"] },
  { id: 10, theme: "Sports", words: ["TEAM", "MATE"] },
  { id: 11, theme: "Garden", words: ["ROSE", "SOIL", "LOSE"] },
  { id: 12, theme: "Kitchen", words: ["SPOON", "ONION", "SOUP"] },
  { id: 13, theme: "Travel", words: ["TRAIN", "RIVER", "TIRE"] },
  { id: 14, theme: "Music", words: ["PIANO", "NOTE", "TONE"] },
  { id: 15, theme: "Weather", words: ["CLOUD", "COLD", "LOUD"] },
  { id: 16, theme: "Animals", words: ["TIGER", "EAGLE", "RAGE"] },
  { id: 17, theme: "House", words: ["WINDOW", "DOOR", "WIDE"] },
  { id: 18, theme: "Beach", words: ["OCEAN", "CANOE", "COAST"] },
  { id: 19, theme: "Colors", words: ["ORANGE", "GREEN", "RANGE"] },
  { id: 20, theme: "Space", words: ["PLANET", "COMET", "PLANE"] },
  { id: 21, theme: "Cooking", words: ["RECIPE", "SPICE", "RICE"] },
  { id: 22, theme: "Fruit", words: ["ORANGE", "GRAPE", "PEAR"] },
  { id: 23, theme: "City", words: ["BRIDGE", "STREET", "RIDE"] },
  { id: 24, theme: "Winter", words: ["FROZEN", "SNOW", "FROST"] },
  { id: 25, theme: "Ocean", words: ["DOLPHIN", "SHARK", "SHORE"] },
  { id: 26, theme: "Forest", words: ["FOREST", "STREAM", "NEST", "REST"] },
  { id: 27, theme: "Desert", words: ["CAMEL", "SAND", "OASIS", "SNAKE"] },
  { id: 28, theme: "Kitchen", words: ["KETTLE", "BUTTER", "TEA", "BOWL"] },
  { id: 29, theme: "Space", words: ["ROCKET", "ORBIT", "STAR", "MOON"] },
  { id: 30, theme: "Sports", words: ["SOCCER", "TENNIS", "GOAL", "RACE"] },
  { id: 31, theme: "Music", words: ["GUITAR", "DRUMS", "SONG", "TUNE"] },
  { id: 32, theme: "Weather", words: ["THUNDER", "STORM", "RAIN", "WIND"] },
  { id: 33, theme: "Insects", words: ["SPIDER", "BEETLE", "ANT", "WEB"] },
  { id: 34, theme: "School", words: ["TEACHER", "PENCIL", "DESK", "CLASS"] },
  { id: 35, theme: "Ocean", words: ["CORAL", "TURTLE", "WAVE", "REEF"] },
  { id: 36, theme: "Mountains", words: ["SUMMIT", "GRANITE", "PEAK", "TRAIL"] },
  { id: 37, theme: "Farm", words: ["TRACTOR", "HARVEST", "BARN", "CROP"] },
  { id: 38, theme: "Bakery", words: ["BISCUIT", "CARAMEL", "BREAD", "CAKE"] },
  { id: 39, theme: "Jungle", words: ["PANTHER", "PARROT", "VINE", "LEAF"] },
  { id: 40, theme: "Astronomy", words: ["GALAXY", "METEOR", "ORBIT", "STAR", "MOON"] },
  { id: 41, theme: "Circus", words: ["ACROBAT", "JUGGLER", "TENT", "CLOWN", "ROPE"] },
  { id: 42, theme: "Library", words: ["LIBRARY", "CHAPTER", "NOVEL", "PAGE", "READ"] },
  { id: 43, theme: "Volcano", words: ["VOLCANO", "MAGMA", "CRATER", "ASH", "LAVA"] },
  { id: 44, theme: "Chemistry", words: ["ELEMENT", "MOLECULE", "ATOM", "ACID", "GAS"] },
  { id: 45, theme: "Castle", words: ["DRAGON", "KNIGHT", "TOWER", "MOAT", "KING", "GATE"] },
  { id: 46, theme: "Weather", words: ["HURRICANE", "TORNADO", "CLOUD", "STORM", "RAIN", "WIND"] },
  { id: 47, theme: "Rainforest", words: ["CANOPY", "MONKEY", "TOUCAN", "VINE", "LEAF", "FROG"] },
  { id: 48, theme: "Ancient Egypt", words: ["PYRAMID", "PHARAOH", "DESERT", "TOMB", "SAND", "GOLD"] },
  { id: 49, theme: "Deep Sea", words: ["OCTOPUS", "PLANKTON", "CORAL", "WHALE", "DEEP", "TIDE"] },
  { id: 50, theme: "Solar System", words: ["MERCURY", "SATURN", "URANUS", "COMET", "ORBIT", "STAR"] },
]

export const TOTAL_LEVELS = LEVELS.length
export const STARTING_LIVES = 3
export const HINTS_PER_GAME = 5
export const POINTS_PER_WORD = 100
export const HINT_PENALTY = 20
export const WRONG_ATTEMPT_PENALTY = 10
export const MIN_WORD_SCORE = 20
