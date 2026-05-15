// ============================================================
// CHRONO QUEST - Game Engine
// ============================================================

// ---- CONSTANTS ----
const TILE = 32;
const COLS = 20;
const ROWS = 12;
const W = COLS * TILE; // 640
const H = ROWS * TILE; // 384 (canvas is 400, slight padding)

// Tile types
const T = {
  GRASS: 0, WATER: 1, TREE: 2, MOUNTAIN: 3, PATH: 4,
  WALL: 5, FLOOR: 6, DOOR: 7, CHEST: 8, STAIRS: 9,
  TOWN: 10, PORTAL: 11, BRIDGE: 12, SAND: 13, FLOWER: 14,
  DARK_FLOOR: 15, PILLAR: 16
};

// ---- MAPS ----
const MAPS = {
  world: {
    name: 'OVERWORLD',
    era: '1000 A.D.',
    music: 'overworld',
    data: [
      [1,1,1,1,1,1,4,4,4,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,4,4,13,4,1,1,0,0,0,0,0,0,0,0,1],
      [1,0,14,0,4,4,13,13,4,1,0,0,10,0,0,0,0,0,0,1],
      [1,0,0,0,4,13,13,0,4,4,4,4,4,4,4,0,0,0,0,1],
      [1,0,0,4,4,13,0,0,0,0,0,0,0,4,4,4,0,0,0,1],
      [1,2,2,4,0,0,0,0,0,0,0,0,0,0,0,4,0,0,0,1],
      [1,2,2,4,0,0,2,2,2,0,3,3,0,0,0,4,0,0,0,1],
      [1,0,0,4,4,0,2,0,2,0,3,3,0,0,4,4,0,0,0,1],
      [1,0,0,0,4,4,4,4,4,4,4,4,4,4,4,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    ],
    npcs: [
      { x: 14, y: 2, name: 'Elder', portrait: '🧙', dialog: ['The ancient portals are awakening...', 'Strange energy flows from the ruins to the east.', 'Be careful, young traveler.'] },
      { x: 6, y: 5, name: 'Guard', portrait: '⚔️', dialog: ['The forest path is dangerous at night.', 'Many have gone in... few return.'] },
    ],
    portals: [
      { x: 12, y: 2, dest: 'town', destX: 5, destY: 8 },
      { x: 3, y: 7, dest: 'dungeon', destX: 8, destY: 1 },
    ],
    enemies: [
      { type: 'slime', minLv: 1, maxLv: 3, rate: 0.12 },
      { type: 'wolf', minLv: 2, maxLv: 4, rate: 0.08 },
    ],
    walkable: [T.GRASS, T.PATH, T.SAND, T.FLOWER, T.BRIDGE],
    interactable: [T.TOWN, T.PORTAL, T.CHEST, T.DOOR, T.STAIRS],
  },

  town: {
    name: 'LEENE SQUARE',
    era: '1000 A.D.',
    music: 'town',
    data: [
      [5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],
      [5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,5],
      [5,6,5,5,6,6,5,5,6,6,6,6,5,5,6,6,5,5,6,5],
      [5,6,5,16,6,6,16,5,6,6,6,6,5,16,6,6,16,5,6,5],
      [5,6,5,5,6,6,5,5,6,6,6,6,5,5,6,6,5,5,6,5],
      [5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,5],
      [5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,5],
      [5,6,6,8,6,6,6,6,6,6,6,6,6,6,6,8,6,6,6,5],
      [5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,5],
      [5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,5],
      [5,6,6,6,6,6,6,7,6,6,6,6,6,6,6,6,6,6,6,5],
      [5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],
    ],
    npcs: [
      { x: 10, y: 5, name: 'Merchant', portrait: '🏪', dialog: ['Welcome! I sell the finest wares!', 'An Ether will restore 20 MP.', 'Take a Potion for those wounds!'], shop: true },
      { x: 4, y: 6, name: 'Villager', portrait: '👧', dialog: ['Did you hear? The Gate opened again last night!', 'They say it leads to a different time...'] },
      { x: 15, y: 6, name: 'Soldier', portrait: '🛡️', dialog: ['Stay sharp! Monsters have been sighted nearby.', 'The Queen herself is worried.'] },
    ],
    chests: [
      { x: 3, y: 7, item: 'Potion', opened: false },
      { x: 15, y: 7, item: 'Ether', opened: false },
    ],
    portals: [
      { x: 7, y: 10, dest: 'world', destX: 12, destY: 3 },
    ],
    enemies: [],
    walkable: [T.FLOOR, T.DOOR],
    interactable: [T.CHEST, T.DOOR, T.WALL, T.PILLAR, T.STAIRS],
  },

  dungeon: {
    name: 'RUINS OF ZEAL',
    era: '1000 A.D.',
    music: 'dungeon',
    data: [
      [5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],
      [5,5,5,5,15,15,15,15,15,5,5,5,5,5,5,5,5,5,5,5],
      [5,5,5,5,15,5,5,15,15,5,5,5,5,5,5,5,5,5,5,5],
      [5,5,5,5,15,15,15,15,15,5,5,5,5,5,5,5,5,5,5,5],
      [5,5,5,5,5,5,15,5,5,5,5,5,5,5,5,5,5,5,5,5],
      [5,5,5,5,5,5,15,5,5,5,5,5,5,5,5,5,5,5,5,5],
      [5,5,5,5,5,15,15,15,15,15,15,15,5,5,5,5,5,5,5,5],
      [5,5,5,5,5,15,5,5,5,5,5,15,5,5,5,5,5,5,5,5],
      [5,5,5,5,5,15,5,8,5,8,5,15,5,5,5,5,5,5,5,5],
      [5,5,5,5,5,15,5,5,11,5,5,15,5,5,5,5,5,5,5,5],
      [5,5,5,5,5,15,15,15,15,15,15,15,5,5,5,5,5,5,5,5],
      [5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],
    ],
    npcs: [
      { x: 6, y: 2, name: 'Ancient Tome', portrait: '📜', dialog: ['This inscription reads:', '"When Lavos fell from the sky in 65,000,000 B.C., it began to drain the planet..."', '"...only by traveling through time can its defeat be achieved."'] },
    ],
    chests: [
      { x: 7, y: 8, item: 'MegaPotion', opened: false },
      { x: 9, y: 8, item: 'RubyKnife', opened: false },
    ],
    portals: [
      { x: 8, y: 9, dest: 'world', destX: 3, destY: 6 },
    ],
    enemies: [
      { type: 'skeleton', minLv: 3, maxLv: 5, rate: 0.18 },
      { type: 'specter', minLv: 4, maxLv: 6, rate: 0.14 },
    ],
    walkable: [T.DARK_FLOOR, T.PORTAL, T.CHEST],
    interactable: [T.CHEST, T.PORTAL, T.WALL],
  }
};

// ---- ENEMY TEMPLATES ----
const ENEMY_TEMPLATES = {
  slime: {
    name: 'Slime',
    color: '#44cc44',
    shape: 'blob',
    maxHp: 28, atk: 6, def: 2, speed: 4,
    exp: 12, gold: 5,
    moves: ['attack'],
    loot: [{ item: 'Potion', rate: 0.25 }],
  },
  wolf: {
    name: 'Dark Wolf',
    color: '#884422',
    shape: 'wolf',
    maxHp: 45, atk: 12, def: 4, speed: 8,
    exp: 22, gold: 10,
    moves: ['attack', 'howl'],
    loot: [{ item: 'Potion', rate: 0.3 }],
  },
  skeleton: {
    name: 'Skeleton',
    color: '#ccccaa',
    shape: 'skeleton',
    maxHp: 60, atk: 16, def: 6, speed: 6,
    exp: 35, gold: 18,
    moves: ['attack', 'bonerattle'],
    loot: [{ item: 'Ether', rate: 0.2 }],
  },
  specter: {
    name: 'Specter',
    color: '#8888ff',
    shape: 'ghost',
    maxHp: 55, atk: 18, def: 3, speed: 10,
    exp: 40, gold: 22,
    moves: ['attack', 'drain'],
    loot: [{ item: 'Ether', rate: 0.3 }],
  },
};

// ---- ITEMS ----
const ITEMS = {
  Potion:     { name: 'Potion',     type: 'heal',  healHp: 50,  healMp: 0,  desc: 'Restores 50 HP' },
  Ether:      { name: 'Ether',      type: 'heal',  healHp: 0,   healMp: 20, desc: 'Restores 20 MP' },
  MegaPotion: { name: 'MegaPotion', type: 'heal',  healHp: 150, healMp: 0,  desc: 'Restores 150 HP' },
  RubyKnife:  { name: 'RubyKnife',  type: 'equip', atk: 8,              desc: 'ATK +8' },
};

// ---- TECHS ----
const TECHS = {
  cyclone:    { name: 'Cyclone',    mpCost: 4,  power: 1.8,  type: 'physical', target: 'all',    anim: 'spin',   desc: 'Strike all enemies' },
  lightning:  { name: 'Lightning',  mpCost: 8,  power: 2.2,  type: 'magic',    target: 'single', anim: 'bolt',   desc: 'Lightning bolt' },
  fire:       { name: 'Fire',       mpCost: 6,  power: 2.0,  type: 'magic',    target: 'single', anim: 'flame',  desc: 'Fire blast' },
  icepick:    { name: 'Ice Pick',   mpCost: 6,  power: 1.9,  type: 'magic',    target: 'single', anim: 'ice',    desc: 'Ice shard attack' },
  heal:       { name: 'Heal',       mpCost: 6,  power: 0,    type: 'heal',     target: 'all',    anim: 'heal',   desc: 'Restore 80 HP to all' },
  shadowedge: { name: 'Shadow Edge',mpCost: 10, power: 2.5,  type: 'magic',    target: 'single', anim: 'dark',   desc: 'Dark energy blade' },
};

// ---- PARTY TEMPLATES ----
const HEROES = {
  chrono: {
    name: 'Chrono', color: '#ffdd44', portrait: '⚔️',
    baseHp: 110, baseMp: 30, baseAtk: 18, baseDef: 10, baseMagic: 12,
    growHp: 22, growMp: 6, growAtk: 4, growDef: 2, growMagic: 3,
    techs: ['cyclone', 'lightning'],
  },
  marle: {
    name: 'Marle', color: '#88ddff', portrait: '🏹',
    baseHp: 90, baseMp: 50, baseAtk: 12, baseDef: 8, baseMagic: 18,
    growHp: 18, growMp: 8, growAtk: 2, growDef: 2, growMagic: 5,
    techs: ['heal', 'icepick'],
  },
  lucca: {
    name: 'Lucca', color: '#ff8844', portrait: '🔭',
    baseHp: 85, baseMp: 55, baseAtk: 10, baseDef: 7, baseMagic: 22,
    growHp: 16, growMp: 10, growAtk: 2, growDef: 2, growMagic: 6,
    techs: ['fire', 'shadowedge'],
  },
};

// ---- GAME STATE ----
const state = {
  screen: 'title',
  mapId: 'world',
  player: { x: 7, y: 3, facing: 'down', moving: false, stepFrame: 0 },
  party: [],
  inventory: { Potion: 3, Ether: 2 },
  gold: 100,
  steps: 0,
  dialogQueue: [],
  dialogCallback: null,
  chestStates: {},
  battle: null,
  inputLocked: false,
  animFrame: 0,
  particles: [],
  floatingTexts: [],
};

function makeHero(key, level = 1) {
  const t = HEROES[key];
  const lv = level;
  return {
    key,
    name: t.name,
    color: t.color,
    portrait: t.portrait,
    level: lv,
    exp: 0,
    expNext: expForLevel(lv + 1),
    hp: t.baseHp + t.growHp * (lv - 1),
    maxHp: t.baseHp + t.growHp * (lv - 1),
    mp: t.baseMp + t.growMp * (lv - 1),
    maxMp: t.baseMp + t.growMp * (lv - 1),
    atk: t.baseAtk + t.growAtk * (lv - 1),
    def: t.baseDef + t.growDef * (lv - 1),
    magic: t.baseMagic + t.growMagic * (lv - 1),
    techs: [...t.techs],
  };
}

function expForLevel(lv) {
  return Math.floor(50 * Math.pow(lv, 1.6));
}

function makeEnemy(type, level) {
  const t = ENEMY_TEMPLATES[type];
  const scale = 1 + (level - 1) * 0.15;
  return {
    type, name: t.name, color: t.color, shape: t.shape,
    level,
    hp: Math.floor(t.maxHp * scale),
    maxHp: Math.floor(t.maxHp * scale),
    atk: Math.floor(t.atk * scale),
    def: Math.floor(t.def * scale),
    exp: Math.floor(t.exp * scale),
    gold: Math.floor(t.gold * scale),
    moves: t.moves,
    loot: t.loot,
    animX: 0, animY: 0, shake: 0, flash: 0,
  };
}

// ---- CANVAS SETUP ----
const worldCanvas = document.getElementById('world-canvas');
const wCtx = worldCanvas.getContext('2d');
const battleCanvas = document.getElementById('battle-canvas');
const bCtx = battleCanvas.getContext('2d');

// ---- TILE RENDERER ----
const TILE_COLORS = {
  [T.GRASS]:      ['#2d6a2d', '#3a8c3a', '#22552a'],
  [T.WATER]:      ['#1a3aaa', '#2255cc', '#1a2d88'],
  [T.TREE]:       ['#1a5020', '#2d7030', null],
  [T.MOUNTAIN]:   ['#886644', '#aa8855', null],
  [T.PATH]:       ['#aa8855', '#bbaa77', '#997744'],
  [T.WALL]:       ['#334466', '#445588', '#223355'],
  [T.FLOOR]:      ['#8877aa', '#9988bb', '#776699'],
  [T.DOOR]:       ['#aa6633', '#cc8844', null],
  [T.CHEST]:      ['#cc9900', '#ffcc00', '#aa7700'],
  [T.STAIRS]:     ['#666688', '#8888aa', null],
  [T.TOWN]:       ['#aa8855', '#bbaa77', null],
  [T.PORTAL]:     ['#6633cc', '#9955ff', '#4422aa'],
  [T.BRIDGE]:     ['#996633', '#bb8844', null],
  [T.SAND]:       ['#cc9944', '#ddbb66', '#bb8833'],
  [T.FLOWER]:     ['#3a8c3a', '#ff4488', null],
  [T.DARK_FLOOR]: ['#221133', '#332244', '#110022'],
  [T.PILLAR]:     ['#445566', '#556677', null],
};

function drawTile(ctx, tileType, px, py, frame) {
  const colors = TILE_COLORS[tileType] || ['#333333', '#444444', null];
  const c1 = colors[0], c2 = colors[1], c3 = colors[2];

  // Base fill
  ctx.fillStyle = c1;
  ctx.fillRect(px, py, TILE, TILE);

  // Highlight strip
  ctx.fillStyle = c2;
  ctx.fillRect(px + 2, py + 2, TILE - 4, 4);

  // Special rendering per tile
  if (tileType === T.WATER) {
    const wave = Math.sin(frame * 0.05 + px * 0.1) * 2;
    ctx.fillStyle = '#4477ee44';
    ctx.fillRect(px, py + 8 + wave, TILE, 4);
    ctx.fillStyle = '#6699ff33';
    ctx.fillRect(px, py + 18 - wave, TILE, 3);
  }
  if (tileType === T.TREE) {
    // Trunk
    ctx.fillStyle = '#5c3a1e';
    ctx.fillRect(px + 12, py + 18, 8, 14);
    // Canopy
    ctx.fillStyle = '#228822';
    ctx.beginPath();
    ctx.arc(px + 16, py + 14, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#33aa33';
    ctx.beginPath();
    ctx.arc(px + 13, py + 10, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  if (tileType === T.MOUNTAIN) {
    ctx.fillStyle = '#775533';
    ctx.beginPath();
    ctx.moveTo(px + 16, py + 2);
    ctx.lineTo(px + TILE - 2, py + TILE - 2);
    ctx.lineTo(px + 2, py + TILE - 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff88';
    ctx.beginPath();
    ctx.moveTo(px + 16, py + 2);
    ctx.lineTo(px + 22, py + 10);
    ctx.lineTo(px + 10, py + 10);
    ctx.closePath();
    ctx.fill();
  }
  if (tileType === T.PORTAL) {
    const pulse = Math.sin(frame * 0.08) * 0.5 + 0.5;
    const grad = ctx.createRadialGradient(px + 16, py + 16, 2, px + 16, py + 16, 14);
    grad.addColorStop(0, `rgba(200,100,255,${0.6 + pulse * 0.4})`);
    grad.addColorStop(1, 'rgba(80,0,160,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(px + 16, py + 16, 12, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    // Spinning particles
    for (let i = 0; i < 4; i++) {
      const a = (frame * 0.06 + i * Math.PI / 2);
      const ox = Math.cos(a) * 10, oy = Math.sin(a) * 7;
      ctx.fillStyle = '#cc88ff';
      ctx.fillRect(px + 16 + ox - 1, py + 16 + oy - 1, 3, 3);
    }
  }
  if (tileType === T.CHEST) {
    ctx.fillStyle = '#aa7700';
    ctx.fillRect(px + 6, py + 12, 20, 14);
    ctx.fillStyle = '#ffcc00';
    ctx.fillRect(px + 6, py + 10, 20, 5);
    ctx.fillStyle = '#885500';
    ctx.fillRect(px + 14, py + 13, 4, 4);
    ctx.strokeStyle = '#665500';
    ctx.lineWidth = 1;
    ctx.strokeRect(px + 6, py + 10, 20, 16);
  }
  if (tileType === T.FLOWER) {
    ctx.fillStyle = '#ff4488';
    ctx.beginPath();
    ctx.arc(px + 10, py + 22, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff88cc';
    ctx.beginPath();
    ctx.arc(px + 22, py + 18, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffff44';
    ctx.beginPath();
    ctx.arc(px + 16, py + 26, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  if (tileType === T.PILLAR) {
    ctx.fillStyle = '#556677';
    ctx.fillRect(px + 10, py + 2, 12, TILE - 4);
    ctx.fillStyle = '#667788';
    ctx.fillRect(px + 8, py + 2, 16, 4);
    ctx.fillRect(px + 8, py + TILE - 6, 16, 4);
  }
  if (tileType === T.DOOR) {
    ctx.fillStyle = '#994422';
    ctx.fillRect(px + 8, py + 8, 16, 22);
    ctx.fillStyle = '#cc6633';
    ctx.fillRect(px + 10, py + 10, 12, 18);
    ctx.fillStyle = '#ffaa44';
    ctx.fillRect(px + 20, py + 17, 3, 3);
  }
  if (tileType === T.PATH) {
    if (c3) {
      // Add dirt variation
      ctx.fillStyle = c3;
      ctx.fillRect(px + 4, py + 6, 3, 3);
      ctx.fillRect(px + 20, py + 18, 4, 4);
    }
  }
  if (tileType === T.DARK_FLOOR) {
    // Subtle pattern
    ctx.strokeStyle = '#332244';
    ctx.lineWidth = 1;
    ctx.strokeRect(px + 4, py + 4, TILE - 8, TILE - 8);
  }
}

// ---- PLAYER RENDERER ----
function drawPlayer(ctx, x, y, facing, stepFrame, frame) {
  const px = x * TILE + 4;
  const py = y * TILE + 2;
  const bob = Math.sin(stepFrame * 0.3) * 1.5;

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(px + 12, py + 29, 8, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body (torso)
  ctx.fillStyle = '#336699';
  ctx.fillRect(px + 7, py + 13 + bob, 10, 12);

  // Legs
  const legOff = Math.sin(stepFrame * 0.3) * 3;
  ctx.fillStyle = '#223355';
  ctx.fillRect(px + 7, py + 23 + bob, 4, 7 - legOff);
  ctx.fillRect(px + 11, py + 23 + bob, 4, 7 + legOff);

  // Arms
  ctx.fillStyle = '#336699';
  const armSwing = Math.sin(stepFrame * 0.3) * 4;
  if (facing === 'left' || facing === 'right') {
    ctx.fillRect(px + 3, py + 14 + bob + armSwing, 4, 8);
    ctx.fillRect(px + 17, py + 14 + bob - armSwing, 4, 8);
  } else {
    ctx.fillRect(px + 3, py + 14 + bob, 4, 8);
    ctx.fillRect(px + 17, py + 14 + bob, 4, 8);
  }

  // Head
  ctx.fillStyle = '#ffcc88';
  ctx.fillRect(px + 6, py + 3 + bob, 12, 11);

  // Hair
  ctx.fillStyle = '#cc6622';
  ctx.fillRect(px + 6, py + 1 + bob, 12, 5);
  ctx.fillRect(px + 4, py + 3 + bob, 3, 4);
  ctx.fillRect(px + 17, py + 3 + bob, 3, 4);

  // Eyes
  ctx.fillStyle = '#000000';
  if (facing === 'down' || facing === 'up') {
    ctx.fillRect(px + 8, py + 7 + bob, 2, 2);
    ctx.fillRect(px + 14, py + 7 + bob, 2, 2);
  }

  // Sword (visible when facing right)
  if (facing === 'right') {
    ctx.fillStyle = '#aabbcc';
    ctx.fillRect(px + 18, py + 10 + bob, 3, 10);
    ctx.fillStyle = '#886644';
    ctx.fillRect(px + 16, py + 16 + bob, 7, 3);
  }
}

// ---- NPC RENDERER ----
function drawNPC(ctx, npc, frame) {
  const px = npc.x * TILE + 4;
  const py = npc.y * TILE + 2;
  const bob = Math.sin(frame * 0.04 + npc.x) * 1;

  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(px + 12, py + 29, 7, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Robe/body
  ctx.fillStyle = npc.color || '#886644';
  ctx.fillRect(px + 7, py + 12 + bob, 10, 14);
  // Head
  ctx.fillStyle = '#ffcc88';
  ctx.fillRect(px + 7, py + 4 + bob, 10, 10);
  // Hair / hat indicator
  ctx.fillStyle = npc.hatColor || '#555544';
  ctx.fillRect(px + 6, py + 2 + bob, 12, 5);

  // Dialog indicator bubble
  const bubblePulse = Math.floor(frame * 0.04) % 2 === 0;
  if (bubblePulse) {
    ctx.fillStyle = '#ffffaa';
    ctx.fillRect(px + 16, py - 4, 8, 7);
    ctx.fillStyle = '#ffffaa';
    ctx.fillRect(px + 18, py + 2, 4, 3);
    ctx.fillStyle = '#885500';
    ctx.font = '7px monospace';
    ctx.fillText('!', px + 18, py + 3);
  }
}

// ---- ENEMY SHAPE RENDERER (battle) ----
function drawEnemy(ctx, enemy, px, py, frame) {
  const { shape, color, hp, maxHp } = enemy;
  const alive = hp > 0;
  if (!alive) return;

  const shake = enemy.shake > 0 ? (Math.random() * 6 - 3) : 0;
  const flash = enemy.flash > 0;
  ctx.save();
  ctx.translate(px + shake + enemy.animX, py + enemy.animY);
  if (flash) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.7;
  }

  const breathe = Math.sin(frame * 0.05) * 3;

  if (shape === 'blob') {
    ctx.fillStyle = flash ? '#ffffff' : color;
    ctx.beginPath();
    ctx.ellipse(0, breathe, 28, 22 + breathe, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.fillRect(-10, -4 + breathe, 5, 5);
    ctx.fillRect(5, -4 + breathe, 5, 5);
    ctx.fillStyle = '#fff';
    ctx.fillRect(-9, -3 + breathe, 3, 3);
    ctx.fillRect(6, -3 + breathe, 3, 3);
    // Mouth
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 6 + breathe, 10, 0, Math.PI);
    ctx.stroke();
  } else if (shape === 'wolf') {
    ctx.fillStyle = flash ? '#ffffff' : color;
    // Body
    ctx.fillRect(-22, -10, 44, 28);
    // Head
    ctx.fillRect(-14, -26, 28, 22);
    // Ears
    ctx.beginPath();
    ctx.moveTo(-14, -26); ctx.lineTo(-22, -40); ctx.lineTo(-6, -26);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(14, -26); ctx.lineTo(22, -40); ctx.lineTo(6, -26);
    ctx.fill();
    // Snout
    ctx.fillStyle = flash ? '#ffffff' : '#aa6633';
    ctx.fillRect(-8, -16, 16, 10);
    // Eyes
    ctx.fillStyle = '#ff4400';
    ctx.fillRect(-10, -22, 5, 4);
    ctx.fillRect(5, -22, 5, 4);
    // Legs
    ctx.fillStyle = flash ? '#ffffff' : color;
    for (let i = 0; i < 4; i++) {
      const lx = -18 + i * 12;
      const ly = 18 + (i % 2 === 0 ? breathe : -breathe);
      ctx.fillRect(lx, ly, 8, 16);
    }
    // Tail
    ctx.beginPath();
    ctx.moveTo(22, -5);
    ctx.quadraticCurveTo(40, -20 + breathe, 35, -35 + breathe);
    ctx.lineWidth = 6;
    ctx.strokeStyle = flash ? '#ffffff' : color;
    ctx.stroke();
  } else if (shape === 'skeleton') {
    ctx.fillStyle = flash ? '#ffffff' : color;
    // Skull
    ctx.beginPath();
    ctx.ellipse(0, -30, 15, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    // Eye sockets
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(-6, -32, 5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(6, -32, 5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    // Jaw
    ctx.fillStyle = flash ? '#ffffff' : color;
    ctx.fillRect(-10, -15, 20, 8);
    // Teeth
    ctx.fillStyle = '#000';
    for (let i = 0; i < 4; i++) ctx.fillRect(-8 + i * 5, -15, 3, 4);
    // Spine
    ctx.fillStyle = flash ? '#ffffff' : color;
    ctx.fillRect(-4, -8, 8, 30);
    // Ribs
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(-18, -6 + i * 7, 14, 3);
      ctx.fillRect(4, -6 + i * 7, 14, 3);
    }
    // Arms
    const armSway = Math.sin(frame * 0.05) * 8;
    ctx.fillRect(-22, -8 + armSway, 8, 28);
    ctx.fillRect(14, -8 - armSway, 8, 28);
    // Legs
    ctx.fillRect(-14, 22, 8, 22 + breathe);
    ctx.fillRect(6, 22, 8, 22 - breathe);
  } else if (shape === 'ghost') {
    ctx.globalAlpha = flash ? 0.9 : 0.75;
    ctx.fillStyle = flash ? '#ffffff' : color;
    // Main body
    ctx.beginPath();
    ctx.ellipse(0, -10 + breathe, 22, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    // Wavy bottom
    ctx.beginPath();
    ctx.moveTo(-22, 18 + breathe);
    for (let i = 0; i < 5; i++) {
      ctx.quadraticCurveTo(-22 + i * 11 + 5, 28 + breathe, -22 + (i + 1) * 11, 18 + breathe);
    }
    ctx.closePath();
    ctx.fill();
    // Eyes
    ctx.fillStyle = '#000033';
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.ellipse(-8, -14 + breathe, 5, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(8, -14 + breathe, 5, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff4444';
    ctx.fillRect(-6, -5 + breathe, 12, 4);
  }

  ctx.restore();

  // HP bar above enemy
  const barW = 60, barH = 6;
  const bx = px - barW / 2, by = py - 70;
  ctx.fillStyle = '#111122';
  ctx.fillRect(bx, by, barW, barH);
  const hpPct = hp / maxHp;
  const hpColor = hpPct > 0.5 ? '#00cc44' : hpPct > 0.25 ? '#ffaa00' : '#ff3300';
  ctx.fillStyle = hpColor;
  ctx.fillRect(bx, by, barW * hpPct, barH);
  ctx.strokeStyle = '#334455';
  ctx.lineWidth = 1;
  ctx.strokeRect(bx, by, barW, barH);

  // Name
  ctx.fillStyle = '#aaccff';
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${enemy.name} Lv${enemy.level}`, px, by - 3);
  ctx.textAlign = 'left';
}

// ---- PARTICLE SYSTEM ----
function spawnParticles(x, y, color, count = 12, type = 'burst') {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 / count) * i + Math.random() * 0.3;
    const speed = 2 + Math.random() * 3;
    state.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (type === 'burst' ? 2 : 0),
      life: 1.0,
      decay: 0.03 + Math.random() * 0.02,
      color,
      size: 3 + Math.random() * 3,
      type,
    });
  }
}

function spawnFloatingText(x, y, text, color = '#ffffff') {
  state.floatingTexts.push({ x, y, text, color, life: 1.0, vy: -1.5 });
}

function updateParticles() {
  state.particles = state.particles.filter(p => {
    p.x += p.vx; p.y += p.vy;
    p.vy += 0.1;
    p.life -= p.decay;
    return p.life > 0;
  });
  state.floatingTexts = state.floatingTexts.filter(f => {
    f.y += f.vy;
    f.vy *= 0.96;
    f.life -= 0.018;
    return f.life > 0;
  });
}

function drawParticles(ctx) {
  for (const p of state.particles) {
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
  }
  for (const f of state.floatingTexts) {
    ctx.globalAlpha = f.life;
    ctx.fillStyle = f.color;
    ctx.font = 'bold 16px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(f.text, f.x, f.y);
    ctx.textAlign = 'left';
  }
  ctx.globalAlpha = 1;
}

// ---- WORLD RENDERING ----
function renderWorld() {
  const map = MAPS[state.mapId];
  wCtx.clearRect(0, 0, W, 400);

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const tile = map.data[row][col];
      drawTile(wCtx, tile, col * TILE, row * TILE, state.animFrame);
    }
  }

  // Draw NPCs
  for (const npc of (map.npcs || [])) {
    const npcColors = ['#886644', '#6644aa', '#884422', '#228844', '#aa4422'];
    npc.color = npc.color || npcColors[npc.name.charCodeAt(0) % npcColors.length];
    drawNPC(wCtx, npc, state.animFrame);
  }

  // Draw portals overlay
  for (const portal of (map.portals || [])) {
    const tile = map.data[portal.y]?.[portal.x];
    if (tile !== T.PORTAL && tile !== T.DOOR && tile !== T.TOWN) {
      const pulse = Math.sin(state.animFrame * 0.07) * 0.4 + 0.6;
      wCtx.fillStyle = `rgba(150, 80, 255, ${pulse * 0.3})`;
      wCtx.fillRect(portal.x * TILE, portal.y * TILE, TILE, TILE);
    }
  }

  // Draw player
  const p = state.player;
  drawPlayer(wCtx, p.x, p.y, p.facing, p.moving ? state.animFrame : 0, state.animFrame);

  // Draw particles
  drawParticles(wCtx);
}

// ---- BATTLE RENDERING ----
function renderBattle() {
  const b = state.battle;
  if (!b) return;

  bCtx.fillStyle = '#050520';
  bCtx.fillRect(0, 0, 640, 300);

  // Background - stylized dungeon/field
  const bgColors = b.bgType === 'dungeon'
    ? ['#0a0020', '#0d0030', '#100040']
    : ['#001020', '#002040', '#003060'];
  const bgGrad = bCtx.createLinearGradient(0, 0, 0, 300);
  bgGrad.addColorStop(0, bgColors[0]);
  bgGrad.addColorStop(0.5, bgColors[1]);
  bgGrad.addColorStop(1, bgColors[2]);
  bCtx.fillStyle = bgGrad;
  bCtx.fillRect(0, 0, 640, 300);

  // Ground line
  bCtx.fillStyle = b.bgType === 'dungeon' ? '#221133' : '#001833';
  bCtx.fillRect(0, 220, 640, 80);
  bCtx.fillStyle = b.bgType === 'dungeon' ? '#331144' : '#002244';
  bCtx.fillRect(0, 220, 640, 8);

  // Stars / atmosphere
  for (let i = 0; i < 30; i++) {
    const sx = (i * 137 + 50) % 640;
    const sy = (i * 97 + 30) % 200;
    const blink = Math.sin(state.animFrame * 0.03 + i) > 0 ? 0.8 : 0.4;
    bCtx.globalAlpha = blink;
    bCtx.fillStyle = '#ffffff';
    bCtx.fillRect(sx, sy, 2, 2);
  }
  bCtx.globalAlpha = 1;

  // Draw enemies
  b.enemies.forEach((enemy, idx) => {
    if (enemy.hp <= 0) return;
    const ex = 160 + idx * 160;
    const ey = 190;
    drawEnemy(bCtx, enemy, ex, ey, state.animFrame);
    if (enemy.shake > 0) enemy.shake--;
    if (enemy.flash > 0) enemy.flash--;
  });

  // Draw party heroes (small sprites on right)
  b.party.forEach((hero, idx) => {
    const hx = 530 + (idx % 2 === 0 ? 0 : 30);
    const hy = 140 + idx * 35;
    drawHeroBattleSprite(bCtx, hero, hx, hy, state.animFrame);
  });

  // Active hero indicator
  if (b.state === 'player_turn' && b.activeHeroIdx < b.party.length) {
    const ah = b.party[b.activeHeroIdx];
    const hx = 530 + (b.activeHeroIdx % 2 === 0 ? 0 : 30);
    const hy = 140 + b.activeHeroIdx * 35;
    const pulse = Math.sin(state.animFrame * 0.1) * 3;
    bCtx.strokeStyle = '#ffe000';
    bCtx.lineWidth = 2;
    bCtx.strokeRect(hx - 18 - pulse, hy - 30 - pulse, 36 + pulse * 2, 36 + pulse * 2);
  }

  // Draw tech animation
  if (b.techAnim) {
    renderTechAnim(bCtx, b.techAnim, state.animFrame);
  }

  drawParticles(bCtx);
}

function drawHeroBattleSprite(ctx, hero, cx, cy, frame) {
  const alive = hero.hp > 0;
  ctx.globalAlpha = alive ? 1.0 : 0.4;
  ctx.save();
  ctx.translate(cx, cy);

  const bob = alive ? Math.sin(frame * 0.04) * 2 : 0;

  ctx.fillStyle = '#336699';
  ctx.fillRect(-7, -8 + bob, 14, 18);
  ctx.fillStyle = '#ffcc88';
  ctx.fillRect(-6, -22 + bob, 12, 14);
  ctx.fillStyle = '#cc6622';
  ctx.fillRect(-6, -25 + bob, 12, 7);
  ctx.fillStyle = '#000';
  ctx.fillRect(-3, -16 + bob, 2, 2);
  ctx.fillRect(1, -16 + bob, 2, 2);
  ctx.fillStyle = '#aabbcc';
  ctx.fillRect(7, -14 + bob, 3, 12);
  ctx.fillStyle = '#886644';
  ctx.fillRect(5, -6 + bob, 7, 3);

  ctx.restore();
  ctx.globalAlpha = 1;

  ctx.fillStyle = alive ? '#aaddff' : '#554444';
  ctx.font = '9px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(hero.name, cx, cy + 14);
  ctx.textAlign = 'left';
}

function renderTechAnim(ctx, anim, frame) {
  const elapsed = frame - anim.startFrame;
  const progress = elapsed / anim.duration;
  if (progress >= 1) {
    state.battle.techAnim = null;
    return;
  }

  const tx = anim.targetX, ty = anim.targetY;

  if (anim.type === 'bolt') {
    // Lightning zigzag
    ctx.strokeStyle = `rgba(180, 220, 255, ${1 - progress})`;
    ctx.lineWidth = 3;
    ctx.shadowColor = '#aaccff';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(550, 150);
    for (let i = 0; i < 8; i++) {
      const ix = 550 + (tx - 550) * (i / 8);
      const iy = 150 + (ty - 150) * (i / 8) + (Math.random() * 30 - 15);
      ctx.lineTo(ix, iy);
    }
    ctx.lineTo(tx, ty);
    ctx.stroke();
    ctx.shadowBlur = 0;
    if (elapsed % 3 === 0) spawnParticles(tx, ty, '#aaccff', 5, 'burst');
  } else if (anim.type === 'flame') {
    for (let i = 0; i < 8; i++) {
      const fp = (progress + i * 0.1) % 1;
      const fx = 550 + (tx - 550) * fp + (Math.random() * 20 - 10);
      const fy = 150 + (ty - 150) * fp;
      ctx.globalAlpha = (1 - fp) * 0.8;
      ctx.fillStyle = `hsl(${20 + fp * 30}, 100%, ${50 + fp * 20}%)`;
      ctx.beginPath();
      ctx.arc(fx, fy, 12 * (1 - fp * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (anim.type === 'ice') {
    for (let i = 0; i < 6; i++) {
      const cx2 = tx + Math.cos((i / 6) * Math.PI * 2 + frame * 0.15) * 20 * (1 - progress);
      const cy2 = ty + Math.sin((i / 6) * Math.PI * 2 + frame * 0.15) * 20 * (1 - progress) - 30;
      ctx.fillStyle = `rgba(150, 200, 255, ${1 - progress})`;
      ctx.fillRect(cx2 - 4, cy2 - 16, 8, 32);
    }
  } else if (anim.type === 'spin') {
    const angle = progress * Math.PI * 6;
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(angle);
    ctx.globalAlpha = 1 - progress;
    ctx.fillStyle = '#ffdd44';
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate((Math.PI / 2) * i);
      ctx.fillRect(-30, -3, 60, 6);
      ctx.restore();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  } else if (anim.type === 'heal') {
    const numPts = 8;
    for (let i = 0; i < numPts; i++) {
      const a = (i / numPts) * Math.PI * 2;
      const r = 30 + progress * 40;
      const hx = tx + Math.cos(a) * r;
      const hy = ty + Math.sin(a) * r;
      ctx.globalAlpha = (1 - progress) * 0.8;
      ctx.fillStyle = '#44ffaa';
      ctx.beginPath();
      ctx.arc(hx, hy, 5 * (1 - progress), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (anim.type === 'dark') {
    ctx.globalAlpha = 1 - progress;
    const dGrad = ctx.createRadialGradient(tx, ty, 0, tx, ty, 50 * progress);
    dGrad.addColorStop(0, '#cc44ff');
    dGrad.addColorStop(0.5, '#660099');
    dGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = dGrad;
    ctx.fillRect(tx - 60, ty - 60, 120, 120);
    ctx.globalAlpha = 1;
  }
}

// ---- HUD UPDATE ----
function updateHUD() {
  const hudEl = document.getElementById('hud');
  const partyEl = document.getElementById('hud-party');
  partyEl.innerHTML = '';
  for (const hero of state.party) {
    const hpPct = Math.max(0, hero.hp / hero.maxHp * 100).toFixed(0);
    const mpPct = Math.max(0, hero.mp / hero.maxMp * 100).toFixed(0);
    partyEl.innerHTML += `
      <div class="hud-char">
        <div class="hud-char-name">${hero.portrait} ${hero.name} Lv${hero.level}</div>
        <div class="hud-bar-row">
          <span class="hud-bar-label">HP</span>
          <div class="hud-bar-bg"><div class="hud-bar-fill hp-bar" style="width:${hpPct}%"></div></div>
          <span class="hud-bar-val">${hero.hp}/${hero.maxHp}</span>
        </div>
        <div class="hud-bar-row">
          <span class="hud-bar-label">MP</span>
          <div class="hud-bar-bg"><div class="hud-bar-fill mp-bar" style="width:${mpPct}%"></div></div>
          <span class="hud-bar-val">${hero.mp}/${hero.maxMp}</span>
        </div>
      </div>`;
  }
  const map = MAPS[state.mapId];
  document.getElementById('hud-location-name').textContent = map.name;
  document.getElementById('hud-time').textContent = map.era;
  hudEl.style.display = 'flex';
}

// ---- BATTLE HUD ----
function updateBattleHUD() {
  const b = state.battle;
  const container = document.getElementById('battle-party-status');
  container.innerHTML = '';
  for (const hero of b.party) {
    const hpPct = Math.max(0, (hero.hp / hero.maxHp) * 100).toFixed(0);
    const mpPct = Math.max(0, (hero.mp / hero.maxMp) * 100).toFixed(0);
    container.innerHTML += `
      <div class="battle-char-status">
        <div class="bcs-name">${hero.portrait} ${hero.name} Lv${hero.level}</div>
        <div class="bcs-hp">HP
          <div class="bcs-bar-bg"><div class="bcs-bar-fill" style="width:${hpPct}%;background:${hpPct > 50 ? '#00cc44' : hpPct > 25 ? '#ffaa00' : '#ff3300'}"></div></div>
          ${hero.hp}/${hero.maxHp}
        </div>
        <div class="bcs-mp">MP
          <div class="bcs-bar-bg"><div class="bcs-bar-fill" style="width:${mpPct}%;background:#4466ff"></div></div>
          ${hero.mp}/${hero.maxMp}
        </div>
      </div>`;
  }
}

// ---- BATTLE COMMANDS ----
function renderBattleCommands() {
  const b = state.battle;
  const hero = b.party[b.activeHeroIdx];
  const attackBtns = document.getElementById('attack-btns');
  const techBtns = document.getElementById('tech-btns');
  const itemBtns = document.getElementById('item-btns');

  attackBtns.innerHTML = '';
  techBtns.innerHTML = '';
  itemBtns.innerHTML = '';

  const isActive = b.state === 'player_turn' && hero && hero.hp > 0;

  // Attack button per alive enemy
  b.enemies.forEach((enemy, idx) => {
    if (enemy.hp <= 0) return;
    const btn = document.createElement('button');
    btn.className = 'battle-btn';
    btn.textContent = `▶ ATK ${enemy.name}`;
    btn.disabled = !isActive;
    btn.onclick = () => playerAttack(idx);
    attackBtns.appendChild(btn);
  });

  // Tech buttons
  for (const techKey of (hero ? hero.techs : [])) {
    const tech = TECHS[techKey];
    const btn = document.createElement('button');
    btn.className = 'battle-btn mp-cost';
    btn.dataset.mp = tech.mpCost;
    btn.textContent = `✦ ${tech.name}`;
    btn.disabled = !isActive || (hero && hero.mp < tech.mpCost);
    btn.onclick = () => playerTech(techKey);
    techBtns.appendChild(btn);
  }

  // Item buttons
  let hasItems = false;
  for (const [itemKey, count] of Object.entries(state.inventory)) {
    if (count <= 0) continue;
    hasItems = true;
    const item = ITEMS[itemKey];
    const btn = document.createElement('button');
    btn.className = 'battle-btn';
    btn.textContent = `◆ ${item.name} ×${count}`;
    btn.disabled = !isActive;
    btn.onclick = () => playerItem(itemKey);
    itemBtns.appendChild(btn);
  }
  if (!hasItems) {
    const noItem = document.createElement('div');
    noItem.style.cssText = 'padding:4px 8px;font-size:11px;color:#445566';
    noItem.textContent = 'No items';
    itemBtns.appendChild(noItem);
  }
}

// ---- BATTLE LOGIC ----
function startBattle(enemyTypes) {
  const map = MAPS[state.mapId];
  const enemies = enemyTypes.map(({ type, level }) => makeEnemy(type, level));

  state.battle = {
    enemies,
    party: state.party.map(h => ({ ...h })),
    state: 'player_turn',
    activeHeroIdx: 0,
    bgType: state.mapId === 'dungeon' ? 'dungeon' : 'field',
    techAnim: null,
    log: [],
  };

  showScreen('battle');
  setBattleMessage(`A wild ${enemies.map(e => e.name).join(' and ')} appeared!`);
  updateBattleHUD();
  renderBattleCommands();
}

function setBattleMessage(text) {
  document.getElementById('battle-message').textContent = text;
}

function lockBattleInput(locked) {
  document.querySelectorAll('.battle-btn').forEach(b => b.disabled = locked);
}

async function playerAttack(enemyIdx) {
  const b = state.battle;
  if (b.state !== 'player_turn') return;
  const hero = b.party[b.activeHeroIdx];
  const enemy = b.enemies[enemyIdx];
  if (!enemy || enemy.hp <= 0) return;

  lockBattleInput(true);
  b.state = 'animating';

  const dmg = Math.max(1, hero.atk - enemy.def + Math.floor(Math.random() * 6) - 2);
  enemy.hp = Math.max(0, enemy.hp - dmg);
  enemy.shake = 8;
  enemy.flash = 6;

  const ex = 160 + enemyIdx * 160;
  spawnParticles(ex, 190, '#ffaa44', 10);
  spawnFloatingText(ex, 160, `-${dmg}`, '#ffdd44');

  setBattleMessage(`${hero.name} attacks ${enemy.name} for ${dmg} damage!`);

  await wait(600);
  await checkEnemyDeath(enemy, enemyIdx);
  if (!checkBattleEnd()) {
    await enemyTurn();
    nextHeroTurn();
  }
}

async function playerTech(techKey) {
  const b = state.battle;
  if (b.state !== 'player_turn') return;
  const hero = b.party[b.activeHeroIdx];
  const tech = TECHS[techKey];
  if (!tech || hero.mp < tech.mpCost) return;

  lockBattleInput(true);
  b.state = 'animating';
  hero.mp -= tech.mpCost;

  const targets = tech.target === 'all'
    ? b.enemies.filter(e => e.hp > 0)
    : [b.enemies.find(e => e.hp > 0)].filter(Boolean);

  // Play anim on first target
  if (targets.length > 0) {
    const tgt = targets[0];
    const idx = b.enemies.indexOf(tgt);
    const tx = 160 + idx * 160;
    const ty = 190;

    b.techAnim = {
      type: tech.anim,
      targetX: tx,
      targetY: ty,
      startFrame: state.animFrame,
      duration: 40,
    };
    await wait(700);
  }

  if (tech.type === 'heal') {
    const healAmt = 80;
    for (const hero2 of b.party) {
      if (hero2.hp > 0) {
        hero2.hp = Math.min(hero2.maxHp, hero2.hp + healAmt);
      }
    }
    setBattleMessage(`${hero.name} uses ${tech.name}! Party restored ${healAmt} HP!`);
    spawnParticles(320, 260, '#44ffaa', 20);
    spawnFloatingText(320, 240, `+${healAmt} HP`, '#44ffaa');
  } else {
    for (const enemy of targets) {
      const baseDmg = tech.type === 'magic'
        ? Math.floor(hero.magic * tech.power) + Math.floor(Math.random() * 10)
        : Math.floor(hero.atk * tech.power) + Math.floor(Math.random() * 8);
      const dmg = Math.max(1, baseDmg - Math.floor(enemy.def * 0.5));
      enemy.hp = Math.max(0, enemy.hp - dmg);
      enemy.shake = 10;
      enemy.flash = 8;
      const idx = b.enemies.indexOf(enemy);
      const ex = 160 + idx * 160;
      spawnParticles(ex, 190, '#cc88ff', 14);
      spawnFloatingText(ex, 155, `-${dmg}`, '#cc88ff');
    }
    setBattleMessage(`${hero.name} uses ${tech.name}! Hits ${targets.length} target(s)!`);
  }

  await wait(600);
  updateBattleHUD();
  for (const enemy of targets) {
    const idx = b.enemies.indexOf(enemy);
    await checkEnemyDeath(enemy, idx);
  }
  if (!checkBattleEnd()) {
    await enemyTurn();
    nextHeroTurn();
  }
}

async function playerItem(itemKey) {
  const b = state.battle;
  if (b.state !== 'player_turn') return;
  const item = ITEMS[itemKey];
  if (!item || !state.inventory[itemKey]) return;

  lockBattleInput(true);
  b.state = 'animating';
  state.inventory[itemKey]--;

  if (item.type === 'heal') {
    const target = b.party.find(h => h.hp > 0 && h.hp < h.maxHp) || b.party[0];
    if (item.healHp > 0) {
      target.hp = Math.min(target.maxHp, target.hp + item.healHp);
      setBattleMessage(`Used ${item.name}! ${target.name} recovered ${item.healHp} HP!`);
      spawnFloatingText(550, 200, `+${item.healHp} HP`, '#44ffaa');
    }
    if (item.healMp > 0) {
      target.mp = Math.min(target.maxMp, target.mp + item.healMp);
      setBattleMessage(`Used ${item.name}! ${target.name} recovered ${item.healMp} MP!`);
      spawnFloatingText(550, 200, `+${item.healMp} MP`, '#88aaff');
    }
  }

  await wait(600);
  updateBattleHUD();
  if (!checkBattleEnd()) {
    await enemyTurn();
    nextHeroTurn();
  }
}

async function enemyTurn() {
  const b = state.battle;
  for (const enemy of b.enemies) {
    if (enemy.hp <= 0) continue;

    const aliveHeroes = b.party.filter(h => h.hp > 0);
    if (aliveHeroes.length === 0) break;

    const target = aliveHeroes[Math.floor(Math.random() * aliveHeroes.length)];
    const move = enemy.moves[Math.floor(Math.random() * enemy.moves.length)];

    let dmg = 0;
    let msg = '';

    if (move === 'attack') {
      const heroIdx = b.party.indexOf(target);
      dmg = Math.max(1, enemy.atk - target.def + Math.floor(Math.random() * 6) - 2);
      target.hp = Math.max(0, target.hp - dmg);
      msg = `${enemy.name} attacks ${target.name} for ${dmg}!`;
      spawnFloatingText(530 + heroIdx * 20, 120, `-${dmg}`, '#ff4444');
    } else if (move === 'howl') {
      msg = `${enemy.name} lets out a terrifying howl! ATK +2!`;
      enemy.atk += 2;
    } else if (move === 'bonerattle') {
      dmg = Math.max(1, Math.floor(enemy.atk * 0.8) - target.def);
      target.hp = Math.max(0, target.hp - dmg);
      msg = `${enemy.name} rattles its bones! ${target.name} is hit for ${dmg}!`;
      const heroIdx = b.party.indexOf(target);
      spawnFloatingText(530 + heroIdx * 20, 120, `-${dmg}`, '#ff6644');
    } else if (move === 'drain') {
      dmg = Math.max(1, Math.floor(enemy.atk * 0.7));
      target.hp = Math.max(0, target.hp - dmg);
      enemy.hp = Math.min(enemy.maxHp, enemy.hp + Math.floor(dmg * 0.5));
      msg = `${enemy.name} drains ${target.name} for ${dmg}! Healed ${Math.floor(dmg * 0.5)}!`;
    }

    setBattleMessage(msg);
    await wait(500);
    updateBattleHUD();
  }
}

async function checkEnemyDeath(enemy, idx) {
  if (enemy.hp <= 0) {
    const ex = 160 + idx * 160;
    spawnParticles(ex, 190, enemy.color, 20);
    spawnFloatingText(ex, 160, 'DEFEAT!', '#ff8844');
    setBattleMessage(`${enemy.name} was defeated!`);
    await wait(800);
  }
}

function checkBattleEnd() {
  const b = state.battle;
  const allEnemiesDead = b.enemies.every(e => e.hp <= 0);
  const allHeroesDead = b.party.every(h => h.hp <= 0);

  if (allEnemiesDead) {
    endBattleVictory();
    return true;
  }
  if (allHeroesDead) {
    endBattleDefeat();
    return true;
  }
  return false;
}

async function endBattleVictory() {
  const b = state.battle;
  let totalExp = 0, totalGold = 0;
  const drops = [];

  for (const enemy of b.enemies) {
    totalExp += enemy.exp;
    totalGold += enemy.gold;
    for (const lootEntry of (ENEMY_TEMPLATES[enemy.type]?.loot || [])) {
      if (Math.random() < lootEntry.rate) {
        drops.push(lootEntry.item);
        state.inventory[lootEntry.item] = (state.inventory[lootEntry.item] || 0) + 1;
      }
    }
  }
  state.gold += totalGold;

  spawnParticles(320, 150, '#ffe000', 30);

  let msg = `Victory! Gained ${totalExp} EXP and ${totalGold} G!`;
  if (drops.length) msg += ` Found: ${drops.join(', ')}!`;
  setBattleMessage(msg);

  // Sync HP/MP back to real party and apply EXP
  for (let i = 0; i < state.party.length; i++) {
    state.party[i].hp = b.party[i].hp;
    state.party[i].mp = b.party[i].mp;
  }

  await wait(800);
  await giveExp(totalExp);

  await wait(600);
  endBattle();
}

async function giveExp(amount) {
  for (const hero of state.party) {
    hero.exp += amount;
    while (hero.exp >= hero.expNext) {
      hero.exp -= hero.expNext;
      hero.level++;
      hero.expNext = expForLevel(hero.level + 1);
      await levelUpHero(hero);
    }
  }
}

async function levelUpHero(hero) {
  const t = HEROES[hero.key];
  const oldMaxHp = hero.maxHp, oldMaxMp = hero.maxMp;
  const oldAtk = hero.atk, oldDef = hero.def;

  hero.maxHp += t.growHp;
  hero.maxMp += t.growMp;
  hero.atk += t.growAtk;
  hero.def += t.growDef;
  hero.magic += t.growMagic;
  hero.hp = hero.maxHp;
  hero.mp = hero.maxMp;

  const ol = document.getElementById('levelup-overlay');
  ol.style.display = 'flex';
  document.getElementById('levelup-stats').innerHTML = `
    <div class="levelup-stat">${hero.portrait} ${hero.name} reached <span>Level ${hero.level}</span>!</div>
    <div class="levelup-stat">HP: ${oldMaxHp} → <span>${hero.maxHp}</span></div>
    <div class="levelup-stat">MP: ${oldMaxMp} → <span>${hero.maxMp}</span></div>
    <div class="levelup-stat">ATK: ${oldAtk} → <span>${hero.atk}</span></div>
    <div class="levelup-stat">DEF: ${oldDef} → <span>${hero.def}</span></div>
  `;

  await new Promise(resolve => {
    document.getElementById('levelup-ok').onclick = () => {
      ol.style.display = 'none';
      resolve();
    };
  });
}

async function endBattleDefeat() {
  setBattleMessage('Your party was defeated... but time flows on. Reviving at last rest point.');
  await wait(2000);
  // Revive with 30% HP
  for (const hero of state.party) {
    hero.hp = Math.max(1, Math.floor(hero.maxHp * 0.3));
    hero.mp = Math.max(0, Math.floor(hero.maxMp * 0.3));
  }
  endBattle();
}

function endBattle() {
  state.battle = null;
  showScreen('world');
  updateHUD();
  showNotif('Battle ended!');
}

function nextHeroTurn() {
  const b = state.battle;
  b.state = 'player_turn';
  // Find next alive hero
  let next = (b.activeHeroIdx + 1) % b.party.length;
  let tries = 0;
  while (b.party[next].hp <= 0 && tries < b.party.length) {
    next = (next + 1) % b.party.length;
    tries++;
  }
  b.activeHeroIdx = next;
  renderBattleCommands();
  updateBattleHUD();
}

// ---- DIALOG SYSTEM ----
function showDialog(speaker, lines, callback) {
  if (!lines || lines.length === 0) { if (callback) callback(); return; }
  state.inputLocked = true;
  state.dialogQueue = [...lines];
  state.dialogCallback = callback || null;
  const box = document.getElementById('dialog-box');
  box.style.display = 'block';
  document.getElementById('dialog-speaker').textContent = speaker;
  advanceDialog();
}

function advanceDialog() {
  const box = document.getElementById('dialog-box');
  if (state.dialogQueue.length === 0) {
    box.style.display = 'none';
    state.inputLocked = false;
    if (state.dialogCallback) {
      const cb = state.dialogCallback;
      state.dialogCallback = null;
      cb();
    }
    return;
  }
  document.getElementById('dialog-text').textContent = state.dialogQueue.shift();
}

// ---- SCREEN MANAGEMENT ----
function showScreen(screen) {
  const titleEl = document.getElementById('title-screen');
  const gameEl = document.getElementById('game-container');
  const worldEl = document.getElementById('game-canvas');
  const battleEl = document.getElementById('battle-screen');
  const hudEl = document.getElementById('hud');

  state.screen = screen;

  if (screen === 'title') {
    titleEl.style.display = 'flex';
    gameEl.style.display = 'none';
  } else {
    titleEl.style.display = 'none';
    gameEl.style.display = 'block';
    worldEl.style.display = screen === 'world' ? 'block' : 'none';
    battleEl.style.display = screen === 'battle' ? 'flex' : 'none';
    hudEl.style.display = screen === 'world' ? 'flex' : 'none';
  }
}

// ---- MAP TRANSITION ----
async function transition(fn) {
  const overlay = document.getElementById('transition-overlay');
  overlay.style.opacity = '1';
  await wait(300);
  fn();
  await wait(300);
  overlay.style.opacity = '0';
}

// ---- INTERACTION ----
function tryInteract() {
  const p = state.player;
  const map = MAPS[state.mapId];

  // Check NPCs
  const npc = (map.npcs || []).find(n => Math.abs(n.x - p.x) <= 1 && Math.abs(n.y - p.y) <= 1 && !(n.x === p.x && n.y === p.y));
  if (npc) {
    if (npc.shop) {
      showDialog(npc.name, npc.dialog);
      return;
    }
    showDialog(npc.name, npc.dialog);
    return;
  }

  // Check facing tile
  const dx = p.facing === 'right' ? 1 : p.facing === 'left' ? -1 : 0;
  const dy = p.facing === 'down' ? 1 : p.facing === 'up' ? -1 : 0;
  const tx = p.x + dx, ty = p.y + dy;
  const tile = map.data[ty]?.[tx];

  // Chest
  const chest = (map.chests || []).find(c => c.x === tx && c.y === ty);
  const chestKey = `${state.mapId}-${tx}-${ty}`;
  if (chest && !state.chestStates[chestKey]) {
    state.chestStates[chestKey] = true;
    state.inventory[chest.item] = (state.inventory[chest.item] || 0) + 1;
    showDialog('CHEST', [`Found ${chest.item}!`, `${chest.item} added to inventory.`]);
    return;
  }

  // Portal / door
  const portal = (map.portals || []).find(port => port.x === p.x && port.y === p.y);
  if (portal) {
    usePortal(portal);
    return;
  }

  showNotif('Nothing here...');
}

function tryPortal() {
  const p = state.player;
  const map = MAPS[state.mapId];
  const portal = (map.portals || []).find(port => port.x === p.x && port.y === p.y);
  if (portal) usePortal(portal);
}

async function usePortal(portal) {
  if (state.inputLocked) return;
  state.inputLocked = true;
  await transition(() => {
    state.mapId = portal.dest;
    state.player.x = portal.destX;
    state.player.y = portal.destY;
  });
  updateHUD();
  state.inputLocked = false;
  showNotif(`Entered: ${MAPS[portal.dest].name}`);
}

// ---- MOVEMENT ----
const keys = {};

function tryMove(dx, dy) {
  if (state.screen !== 'world' || state.inputLocked) return;
  const p = state.player;
  const map = MAPS[state.mapId];
  const nx = p.x + dx, ny = p.y + dy;

  if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) return;

  const tile = map.data[ny][nx];
  const walkable = map.walkable || [T.GRASS, T.PATH, T.SAND, T.FLOWER, T.BRIDGE];

  const alwaysWalkable = [T.PORTAL, T.DOOR, T.STAIRS];
  if (!walkable.includes(tile) && !alwaysWalkable.includes(tile)) {
    return;
  }

  p.x = nx; p.y = ny;
  p.moving = true;
  state.steps++;

  // Check portal on landing
  setTimeout(tryPortal, 100);

  // Random encounter
  const mapEnemies = map.enemies || [];
  if (mapEnemies.length > 0 && !state.inputLocked) {
    for (const enc of mapEnemies) {
      if (Math.random() < enc.rate / 10) {
        const lv = Math.floor(Math.random() * (enc.maxLv - enc.minLv + 1)) + enc.minLv;
        setTimeout(() => {
          if (state.screen === 'world') {
            startBattle([{ type: enc.type, level: lv }]);
          }
        }, 150);
        break;
      }
    }
  }

  setTimeout(() => { p.moving = false; }, 200);
}

// ---- NOTIFICATION ----
function showNotif(text) {
  const el = document.getElementById('notif');
  if (!el) return;
  el.textContent = text;
  el.style.opacity = '1';
  clearTimeout(el._timer);
  el._timer = setTimeout(() => { el.style.opacity = '0'; }, 2500);
}

// ---- INPUT ----
document.addEventListener('keydown', e => {
  keys[e.key] = true;
  const screen = state.screen;

  if (screen === 'title') {
    if (e.key === 'Enter' || e.key === ' ') startNewGame();
    return;
  }

  if (screen === 'world') {
    if (state.inputLocked) {
      if (e.key === 'Enter' || e.key === ' ') advanceDialog();
      return;
    }
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      state.player.facing = 'up'; tryMove(0, -1);
    } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
      state.player.facing = 'down'; tryMove(0, 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      state.player.facing = 'left'; tryMove(-1, 0);
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      state.player.facing = 'right'; tryMove(1, 0);
    } else if (e.key === 'Enter' || e.key === ' ' || e.key === 'z' || e.key === 'Z') {
      tryInteract();
    }
  }

  if (screen === 'battle') {
    // handled by buttons
  }
});

document.addEventListener('keyup', e => { delete keys[e.key]; });

// ---- TITLE SCREEN ----
document.getElementById('btn-new-game').addEventListener('click', startNewGame);
document.getElementById('btn-controls').addEventListener('click', () => {
  document.getElementById('btn-controls').textContent = 'WASD/ARROWS: Move  |  Z/ENTER: Interact';
  setTimeout(() => { document.getElementById('btn-controls').textContent = 'CONTROLS'; }, 3000);
});

// ---- STAR GENERATION ----
function generateStars() {
  const container = document.getElementById('stars');
  for (let i = 0; i < 80; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    star.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      animation-delay: ${Math.random() * 2}s;
      animation-duration: ${1.5 + Math.random() * 2}s;
    `;
    container.appendChild(star);
  }
}

// ---- NEW GAME ----
function startNewGame() {
  state.party = [
    makeHero('chrono', 1),
    makeHero('marle', 1),
    makeHero('lucca', 1),
  ];
  state.inventory = { Potion: 3, Ether: 2 };
  state.gold = 100;
  state.mapId = 'world';
  state.player = { x: 7, y: 3, facing: 'down', moving: false, stepFrame: 0 };
  state.chestStates = {};
  state.particles = [];
  state.floatingTexts = [];

  showScreen('world');
  updateHUD();

  showDialog('NARRATOR', [
    'Year 1000 A.D. The Millennial Fair...',
    'Strange temporal anomalies have been detected across time.',
    'The fate of the world rests on a group of brave adventurers.',
    'Your journey begins NOW!',
  ]);
}

// ---- UTILITY ----
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ---- GAME LOOP ----
function gameLoop() {
  state.animFrame++;
  if (state.player.moving) state.player.stepFrame++;
  updateParticles();

  if (state.screen === 'world') {
    renderWorld();
  } else if (state.screen === 'battle') {
    renderBattle();
  }

  requestAnimationFrame(gameLoop);
}

// ---- INIT ----
generateStars();
gameLoop();
