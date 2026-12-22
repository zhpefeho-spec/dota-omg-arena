(() => {
  "use strict";

  const R = window.OMGRender;
  const HEROES = [
    { id: "jugg", name: "主宰", title: "剑圣", attr: "敏捷", hp: 1980, mp: 780, dmg: 148, armor: 14, ms: 318, range: 128 },
    { id: "sf", name: "影魔", title: "灵魂守卫", attr: "敏捷", hp: 1760, mp: 860, dmg: 156, armor: 11, ms: 315, range: 500 },
    { id: "pudge", name: "屠夫", title: "帕吉", attr: "力量", hp: 2460, mp: 720, dmg: 142, armor: 10, ms: 300, range: 128 },
    { id: "cm", name: "水晶室女", title: "冰女", attr: "智力", hp: 1620, mp: 1480, dmg: 128, armor: 8, ms: 300, range: 600 },
    { id: "lina", name: "莉娜", title: "火女", attr: "智力", hp: 1640, mp: 1420, dmg: 132, armor: 8, ms: 305, range: 670 },
    { id: "axe", name: "斧王", title: "红斧", attr: "力量", hp: 2520, mp: 700, dmg: 150, armor: 13, ms: 310, range: 128 },
    { id: "am", name: "敌法师", title: "魔法破坏者", attr: "敏捷", hp: 1820, mp: 820, dmg: 152, armor: 15, ms: 325, range: 128 },
    { id: "sven", name: "斯温", title: "流浪剑客", attr: "力量", hp: 2380, mp: 740, dmg: 154, armor: 14, ms: 310, range: 128 },
    { id: "zeus", name: "宙斯", title: "众神之王", attr: "智力", hp: 1680, mp: 1500, dmg: 130, armor: 8, ms: 305, range: 380 },
    { id: "void", name: "虚空假面", title: "暗夜行者", attr: "敏捷", hp: 1880, mp: 800, dmg: 150, armor: 14, ms: 320, range: 128 },
  ];
  const BASICS = [
    { id: "blink", name: "闪烁", glyph: "闪", color: "#7ad0ff", mana: 0, range: 1150, cast: "point", desc: "瞬间传送至目标地点，最远 1150。" },
    { id: "hook", name: "肉钩", glyph: "钩", color: "#c8b48a", mana: 110, range: 1100, cast: "point", desc: "掷出肉钩，命中的第一个敌人将被拖回并受到伤害。" },
    { id: "hammer", name: "风暴之锤", glyph: "锤", color: "#9ec4ff", mana: 100, range: 780, cast: "point", desc: "掷出魔法锤，眩晕并伤害命中的敌人。" },
    { id: "nova", name: "冰霜新星", glyph: "霜", color: "#8ee0ff", mana: 105, range: 0, cast: "self", desc: "以自身为中心爆发冰霜，伤害并减速周围敌人。" },
    { id: "raze", name: "阴影压制", glyph: "影", color: "#b07cff", mana: 75, range: 700, cast: "point", desc: "在指向方向连续引发三道暗影爆破。" },
    { id: "strike", name: "幻影突袭", glyph: "袭", color: "#d8a0ff", mana: 50, range: 700, cast: "unit", desc: "闪现至目标敌人身后并立刻发动一次攻击。" },
    { id: "laser", name: "激光", glyph: "光", color: "#ffe08a", mana: 95, range: 650, cast: "unit", desc: "射出高能激光，造成伤害并使目标致盲。" },
    { id: "flame", name: "烈火破", glyph: "火", color: "#ff7a3a", mana: 110, range: 750, cast: "point", desc: "在目标区域召唤烈焰，短暂延迟后爆炸。" },
    { id: "slave", name: "龙破斩", glyph: "龙", color: "#ff9a4a", mana: 100, range: 800, cast: "point", desc: "释放一道火焰波，灼烧直线上的敌人。" },
    { id: "chain", name: "闪电链", glyph: "链", color: "#9ad0ff", mana: 120, range: 700, cast: "unit", desc: "闪电在附近敌人之间跳跃，最多弹射 4 次。" },
    { id: "impale", name: "穿刺", glyph: "刺", color: "#c8a070", mana: 100, range: 700, cast: "point", desc: "尖刺沿直线破土而出，眩晕并伤害敌人。" },
    { id: "walk", name: "时间漫游", glyph: "跃", color: "#d0c8ff", mana: 40, range: 650, cast: "point", desc: "回溯时间向前跳跃，并恢复少量生命。" },
    { id: "stomp", name: "战争践踏", glyph: "踏", color: "#d0a060", mana: 90, range: 0, cast: "self", desc: "践踏地面，眩晕并伤害周围敌人。" },
    { id: "coil", name: "死亡缠绕", glyph: "绕", color: "#7dcea0", mana: 100, range: 600, cast: "unit", desc: "对敌方英雄造成伤害；也可治疗友方。" },
    { id: "shock", name: "冲击波", glyph: "波", color: "#e8d090", mana: 100, range: 850, cast: "point", desc: "释放震荡波，伤害直线上的敌人。" },
    { id: "frost", name: "霜冻之箭", glyph: "箭", color: "#a8e4ff", mana: 40, range: 700, cast: "unit", desc: "射出霜冻箭矢，伤害并大幅减速目标。" },
  ];
  const ULTS = [
    { id: "laguna", name: "神灭斩", glyph: "灭", color: "#ffef9a", mana: 280, range: 700, cast: "unit", desc: "引导神灭之光，对单一目标造成巨额魔法伤害。" },
    { id: "blackhole", name: "黑洞", glyph: "洞", color: "#6a4cff", mana: 250, range: 400, cast: "point", desc: "创造黑洞，牵引并持续伤害范围内的敌人。" },
    { id: "omni", name: "无敌斩", glyph: "斩", color: "#ffe08a", mana: 200, range: 450, cast: "self", desc: "在附近敌人之间连续跳跃斩击。" },
    { id: "sun", name: "阳炎冲击", glyph: "阳", color: "#ffd24a", mana: 175, range: 1200, cast: "point", desc: "短暂延迟后，阳炎从天而降轰击目标区域。" },
    { id: "frostbite", name: "连环霜冻", glyph: "冻", color: "#b8f0ff", mana: 200, range: 750, cast: "unit", desc: "霜冻在敌人之间弹跳，造成伤害并减速。" },
    { id: "finger", name: "死亡一指", glyph: "指", color: "#d070ff", mana: 260, range: 700, cast: "unit", desc: "死亡能量贯穿目标，造成巨额伤害。" },
    { id: "echo", name: "超震声波", glyph: "震", color: "#e0b070", mana: 180, range: 0, cast: "self", desc: "释放震荡波，周围敌人越多伤害越高。" },
    { id: "requiem", name: "魂之挽歌", glyph: "魂", color: "#c090ff", mana: 200, range: 0, cast: "self", desc: "释放灵魂能量，向四周射出毁灭波。" },
    { id: "freezing", name: "冰封领域", glyph: "域", color: "#9ad8ff", mana: 220, range: 0, cast: "self", desc: "在自身周围持续降下冰爆，伤害并减速。" },
    { id: "ghost", name: "幽灵船", glyph: "船", color: "#7ad0c8", mana: 150, range: 1000, cast: "point", desc: "召唤幽灵船冲向目标方向，撞击后眩晕敌人。" },
  ];
  const ITEMS = [
    { id: "blink", name: "跳刀", glyph: "跳", color: "#7ad0ff", rarity: "rare", active: true, cd: 2.2, target: "point", desc: "主动：闪烁至目标地点。" },
    { id: "bkb", name: "黑皇杖", glyph: "皇", color: "#f0c040", rarity: "epic", active: true, cd: 8, target: "none", desc: "主动：获得 5 秒魔法免疫。" },
    { id: "rapier", name: "圣剑", glyph: "圣", color: "#ffef9a", rarity: "legendary", active: false, cd: 0, target: "none", desc: "攻击力 +220。死亡时掉落！", dmg: 220 },
    { id: "heart", name: "龙心", glyph: "心", color: "#e05050", rarity: "epic", active: false, cd: 0, target: "none", desc: "生命上限 +500，生命恢复大幅提升。", hp: 500, hpr: 28 },
    { id: "daedalus", name: "大炮", glyph: "炮", color: "#e8c070", rarity: "epic", active: false, cd: 0, target: "none", desc: "攻击力 +70，攻击有 30% 概率造成 2.2 倍暴击。", dmg: 70, crit: 0.3 },
    { id: "sheep", name: "羊刀", glyph: "羊", color: "#d8b0ff", rarity: "epic", active: true, cd: 3.2, target: "unit", desc: "主动：将目标变成小羊，无法行动。" },
    { id: "dagon", name: "红杖", glyph: "红", color: "#ff5a6a", rarity: "rare", active: true, cd: 2.4, target: "unit", desc: "主动：对目标造成高额魔法爆发。" },
    { id: "butterfly", name: "蝴蝶", glyph: "蝶", color: "#b8f0c8", rarity: "epic", active: false, cd: 0, target: "none", desc: "攻击力 +30，闪避 +35%。", dmg: 30, evasion: 0.35 },
    { id: "blademail", name: "刃甲", glyph: "刃", color: "#d0d4dc", rarity: "rare", active: true, cd: 4, target: "none", desc: "主动：短时间内反弹所受伤害。" },
    { id: "travel", name: "飞鞋", glyph: "飞", color: "#c8e8ff", rarity: "rare", active: true, cd: 6, target: "point", desc: "主动：传送至目标地点。被动：移动速度 +90。", ms: 90 },
    { id: "force", name: "原力法杖", glyph: "原", color: "#9ad0ff", rarity: "rare", active: true, cd: 3, target: "none", desc: "主动：将自己向前推开一段距离。", ms: 10 },
    { id: "shiva", name: "希瓦的守护", glyph: "希", color: "#8ec8ff", rarity: "epic", active: true, cd: 5, target: "none", desc: "主动：冰霜冲击周围敌人。被动：护甲 +12。", armor: 12 },
  ];
  const SKILL = Object.fromEntries([...BASICS, ...ULTS].map((s) => [s.id, s]));
  const ITEM = Object.fromEntries(ITEMS.map((s) => [s.id, s]));
  const RARITY = { common: "#c8c0b0", rare: "#5aa0ff", epic: "#c070ff", legendary: "#ffb040" };
  const RARITY_RANK = { common: 1, rare: 2, epic: 3, legendary: 4 };
  const AI_NAMES = ["敌法余党", "夜魇先锋", "近卫叛将", "肉山信徒", "河道游侠", "高地猎手", "远古守卫", "野店商人"];

  const WORLD = 3600;
  const HERO_R = 22;
  const PICKUP_R = 46;
  const CAST_LOCK = 0.08;
  const ITEM_LOCK = 0.08;

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dist = (x1, y1, x2, y2) => Math.hypot(x1 - x2, y1 - y2);
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  const ang = (x1, y1, x2, y2) => Math.atan2(y2 - y1, x2 - x1);
  const armorFactor = (armor) => {
    const e = Math.max(0, armor);
    return 1 - (0.06 * e) / (1 + 0.06 * e);
  };
  const $ = (id) => document.getElementById(id);

  class AudioBus {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.master = null;
    }
    ensure() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.22;
      this.master.connect(this.ctx.destination);
    }
    resume() {
      this.ensure();
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    }
    setMuted(v) {
      this.muted = v;
      if (this.master) this.master.gain.value = v ? 0 : 0.22;
    }
    tone(freq, dur, type = "square", vol = 0.2, slide = 0) {
      if (this.muted) return;
      this.ensure();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g);
      g.connect(this.master);
      o.start(t);
      o.stop(t + dur + 0.02);
    }
    noise(dur, vol = 0.12, hp = 800) {
      if (this.muted) return;
      this.ensure();
      if (!this.ctx) return;
      const n = Math.floor(this.ctx.sampleRate * dur);
      const buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const f = this.ctx.createBiquadFilter();
      f.type = "highpass";
      f.frequency.value = hp;
      const g = this.ctx.createGain();
      g.gain.value = vol;
      src.connect(f);
      f.connect(g);
      g.connect(this.master);
      src.start();
    }
    cast(kind) {
      if (kind === "ult") {
        this.tone(180, 0.28, "sawtooth", 0.16, 220);
        this.tone(420, 0.22, "triangle", 0.1, 80);
      } else if (kind === "blink") this.tone(720, 0.12, "sine", 0.12, 400);
      else {
        this.tone(340, 0.1, "square", 0.08, 120);
        this.noise(0.06, 0.05, 1200);
      }
    }
    hit(crit) {
      if (crit) {
        this.tone(220, 0.16, "sawtooth", 0.16, -80);
        this.noise(0.1, 0.12, 400);
      } else {
        this.tone(160, 0.07, "square", 0.07, -40);
        this.noise(0.04, 0.05, 600);
      }
    }
    pickup() {
      this.tone(520, 0.08, "triangle", 0.1, 180);
      this.tone(780, 0.12, "sine", 0.08, 80);
    }
    death() {
      this.tone(140, 0.35, "sawtooth", 0.14, -80);
      this.noise(0.2, 0.08, 200);
    }
    announce(n) {
      const t = 280 + n * 40;
      this.tone(t, 0.18, "triangle", 0.12, 60);
      this.tone(t * 1.5, 0.28, "sine", 0.1, 40);
    }
  }

  class Game {
    constructor(canvas, minimap, audio) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.minimap = minimap;
      this.mctx = minimap.getContext("2d");
      this.audio = audio;
      this.running = false;
      this.raf = 0;
      this.last = 0;
      this.dpr = 1;
      this.viewW = 1280;
      this.viewH = 720;
      this.zoom = 1.18;
      this.cam = { x: 1800, y: 1800, follow: true };
      this.mouse = { x: 640, y: 360, wx: 1800, wy: 1800, down: false, right: false, seen: false };
      this.keys = new Set();
      this.config = null;
      this.bound = false;
      this.selectedItem = -1;
      this.hoverGround = null;
      this.hoverUnit = null;
      this.fps = 60;
      this.fpsAcc = 0;
      this.fpsN = 0;
      this.onHud = null;
      this.markers = [];
      this.iconCache = {};
    }

    resize() {
      this.dpr = Math.min(2, window.devicePixelRatio || 1);
      this.viewW = window.innerWidth;
      this.viewH = window.innerHeight;
      this.canvas.width = Math.floor(this.viewW * this.dpr);
      this.canvas.height = Math.floor(this.viewH * this.dpr);
      this.canvas.style.width = this.viewW + "px";
      this.canvas.style.height = this.viewH + "px";
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.syncMouseWorld();
    }

    bind() {
      if (this.bound) return;
      this.bound = true;
      window.addEventListener("resize", () => this.resize());
      window.addEventListener("keydown", (e) => this.onKey(e, true));
      window.addEventListener("keyup", (e) => this.onKey(e, false));
      this.canvas.addEventListener("contextmenu", (e) => e.preventDefault());
      this.canvas.addEventListener("mousemove", (e) => this.onMouse(e));
      this.canvas.addEventListener("mousedown", (e) => this.onMouseDown(e));
      window.addEventListener("mouseup", (e) => {
        if (e.button === 0) this.mouse.down = false;
        if (e.button === 2) this.mouse.right = false;
      });
      this.canvas.addEventListener("wheel", (e) => {
        e.preventDefault();
        this.zoom = clamp(this.zoom + (e.deltaY > 0 ? -0.08 : 0.08), 0.68, 1.42);
        this.syncMouseWorld();
      }, { passive: false });
      this.minimap.addEventListener("mousedown", (e) => this.onMinimap(e));
      this.resize();
    }

    start(config) {
      this.bind();
      this.config = config;
      this.resetWorld();
      this.running = true;
      this.last = performance.now();
      cancelAnimationFrame(this.raf);
      const loop = (now) => {
        if (!this.running) return;
        const dt = clamp((now - this.last) / 1000, 0, 0.05);
        this.last = now;
        this.update(dt);
        this.draw();
        this.fpsAcc += dt;
        this.fpsN++;
        if (this.fpsAcc >= 0.5) {
          this.fps = Math.round(this.fpsN / this.fpsAcc);
          this.fpsAcc = 0;
          this.fpsN = 0;
        }
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    }

    stop() {
      this.running = false;
      cancelAnimationFrame(this.raf);
    }

    riverY(x) {
      const t = clamp((x - 200) / 3200, 0, 1);
      return 1500 + Math.sin(t * Math.PI) * 180 + t * 500;
    }
    inRiver(x, y) {
      return Math.abs(y - this.riverY(x)) < 78;
    }
    inHighland(h, x, y) {
      const sx = (x - h.x) / h.rx;
      const sy = (y - h.y) / h.ry;
      return sx * sx + sy * sy <= 1;
    }
    onHighland(x, y) {
      return this.highlands.some((h) => this.inHighland(h, x, y));
    }

    resetWorld() {
      this.time = 0;
      this.itemTimer = 2;
      this.creepTimer = 0;
      this.bossTimer = 28;
      this.ended = false;
      this.winner = "";
      this.announceT = 0;
      this.firstBlood = false;
      this.particles = [];
      this.projectiles = [];
      this.floaters = [];
      this.effects = [];
      this.ground = [];
      this.creeps = [];
      this.killfeed = [];
      this.obstacles = [];
      this.trees = [];
      this.pillars = [];
      this.markers = [];
      this.highlands = [
        { x: 780, y: 780, rx: 340, ry: 240 },
        { x: 2820, y: 2820, rx: 340, ry: 240 },
      ];
      this.buildTerrain();
      this.spawnHeroes();
      this.spawnCampWave(true);
      for (let i = 0; i < 8; i++) this.spawnGroundItem();
      const p = this.player();
      this.spawnGroundItem(null, p.x + 160, p.y + 40);
      this.spawnGroundItem(null, p.x + 80, p.y + 180);
      this.cam.x = p.x;
      this.cam.y = p.y;
      this.cam.follow = true;
      this.zoom = 1.18;
      this.mouse.seen = false;
      this.selectedItem = -1;
      this.announceT = 0;
      const a = $("announce");
      if (a) {
        a.classList.remove("show");
        a.textContent = "";
      }
      this.pushFeed("战斗开始！满级 25 级，技能冷却 0 秒。");
    }

    buildTerrain() {
      const placed = [];
      for (let i = 0; i < 96; i++) {
        const x = rand(90, WORLD - 90);
        const y = rand(90, WORLD - 90);
        if (this.inRiver(x, y) || this.highlands.some((h) => this.inHighland(h, x, y))) continue;
        if (dist(x, y, 1800, 1800) < 340) continue;
        if (placed.some((p) => dist(p.x, p.y, x, y) < 92)) continue;
        const r = rand(24, 36);
        this.trees.push({ x, y, r, kind: "tree" });
        this.obstacles.push({ x, y, r: r * 0.52 });
        placed.push({ x, y });
      }
      const spots = [
        [1200, 900], [2400, 900], [900, 1800], [2700, 1800], [1200, 2700], [2400, 2700],
        [1500, 1500], [2100, 2100], [1500, 2100], [2100, 1500],
      ];
      for (const [x, y] of spots) {
        if (this.inRiver(x, y)) continue;
        this.pillars.push({ x, y, r: 28 });
        this.obstacles.push({ x, y, r: 26 });
      }
      this.terrain = R.buildTerrain(WORLD, (x) => this.riverY(x), this.highlands);
    }

    spawnHeroes() {
      this.heroes = [];
      const cfg = this.config;
      const team = cfg.mode === "team";
      const ffaSpots = [[400, 400], [3200, 400], [400, 3200], [3200, 3200], [1800, 360], [1800, 3240]];
      const radiant = [[420, 3000], [560, 3180], [300, 3180]];
      const dire = [[3180, 600], [3040, 420], [3300, 420]];
      const used = new Set([cfg.heroId]);
      const randomSkills = () => {
        const pool = BASICS.map((s) => s.id);
        for (let i = pool.length - 1; i > 0; i--) {
          const j = (Math.random() * (i + 1)) | 0;
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        return [pool[0], pool[1], pool[2], pick(ULTS).id];
      };
      const add = (spec) => {
        const hero = HEROES.find((h) => h.id === spec.heroId) || pick(HEROES);
        const unit = {
          id: this.heroes.length,
          isPlayer: !!spec.isPlayer,
          team: spec.team,
          hero,
          name: spec.name,
          x: spec.x,
          y: spec.y,
          facing: 0,
          hp: hero.hp,
          maxHp: hero.hp,
          mp: hero.mp,
          maxMp: hero.mp,
          baseDmg: hero.dmg,
          armor: hero.armor,
          ms: hero.ms,
          range: hero.range,
          skills: spec.skills,
          items: [null, null, null, null, null, null],
          order: { type: "idle" },
          castLock: 0,
          itemLock: 0,
          attackCd: 0,
          attackAnim: 0,
          castAnim: 0,
          walk: 0,
          moving: false,
          hitFlash: 0,
          statuses: { stun: 0, hex: 0, slow: 0, bkb: 0, mail: 0, blind: 0 },
          channel: null,
          kills: 0,
          deaths: 0,
          assists: 0,
          streak: 0,
          respawn: 0,
          alive: true,
          recent: [],
          aiThink: rand(0.1, 0.4),
          aiTarget: -1,
          invuln: 2.4,
        };
        this.recalc(unit);
        unit.hp = unit.maxHp;
        unit.mp = unit.maxMp;
        this.heroes.push(unit);
      };
      if (team) {
        add({ isPlayer: true, team: 0, heroId: cfg.heroId, name: "你", x: radiant[0][0], y: radiant[0][1], skills: cfg.skills });
        for (let i = 1; i < 3; i++) {
          const id = pick(HEROES.filter((h) => !used.has(h.id))).id;
          used.add(id);
          add({ team: 0, heroId: id, name: AI_NAMES[i], x: radiant[i][0], y: radiant[i][1], skills: randomSkills() });
        }
        for (let i = 0; i < 3; i++) {
          const id = pick(HEROES.filter((h) => !used.has(h.id))).id;
          used.add(id);
          add({ team: 1, heroId: id, name: AI_NAMES[i + 3], x: dire[i][0], y: dire[i][1], skills: randomSkills() });
        }
      } else {
        add({ isPlayer: true, team: 0, heroId: cfg.heroId, name: "你", x: ffaSpots[0][0], y: ffaSpots[0][1], skills: cfg.skills });
        for (let i = 1; i < 6; i++) {
          const left = HEROES.filter((h) => !used.has(h.id));
          const id = pick(left.length ? left : HEROES).id;
          used.add(id);
          add({ team: i, heroId: id, name: AI_NAMES[i - 1], x: ffaSpots[i][0], y: ffaSpots[i][1], skills: randomSkills() });
        }
      }
    }

    player() {
      return this.heroes[0];
    }

    recalc(u) {
      const h = u.hero;
      let dmg = h.dmg, armor = h.armor, ms = h.ms, hp = h.hp, hpr = 4, crit = 0, evasion = 0;
      for (const id of u.items) {
        if (!id) continue;
        const it = ITEM[id];
        if (!it) continue;
        dmg += it.dmg || 0;
        armor += it.armor || 0;
        ms += it.ms || 0;
        hp += it.hp || 0;
        hpr += it.hpr || 0;
        crit += it.crit || 0;
        evasion += it.evasion || 0;
      }
      const ratio = u.maxHp ? u.hp / u.maxHp : 1;
      u.dmg = dmg;
      u.armor = armor;
      u.ms = ms;
      u.maxHp = hp;
      u.hpr = hpr;
      u.crit = Math.min(0.75, crit);
      u.evasion = Math.min(0.7, evasion);
      u.hp = clamp(ratio * hp, 1, hp);
      u.maxMp = h.mp;
    }

    spawnCampWave() {
      const camps = [[700, 1600], [2900, 2000], [1600, 700], [2000, 2900], [1100, 2500], [2500, 1100]];
      for (const [x, y] of camps) {
        if (this.creeps.some((c) => c.alive && dist(c.x, c.y, x, y) < 180)) continue;
        for (let i = 0; i < 3; i++) {
          this.creeps.push({
            id: "c" + Math.random().toString(36).slice(2, 7),
            kind: "creep",
            name: pick(["豺狼人", "萨特", "熊怪", "狗头人"]),
            x: x + rand(-40, 40),
            y: y + rand(-40, 40),
            hp: 520,
            maxHp: 520,
            dmg: 38,
            armor: 3,
            ms: 180,
            range: 90,
            r: 16,
            alive: true,
            attackCd: 0,
            homeX: x,
            homeY: y,
            facing: 0,
            team: 99,
          });
        }
      }
    }

    spawnBoss() {
      if (this.creeps.some((c) => c.kind === "boss" && c.alive)) return;
      this.creeps.push({
        id: "boss", kind: "boss", name: "肉山", x: 1800, y: 1800, hp: 4200, maxHp: 4200,
        dmg: 110, armor: 12, ms: 150, range: 140, r: 34, alive: true, attackCd: 0,
        homeX: 1800, homeY: 1800, facing: 0, team: 99,
      });
      this.pushFeed("肉山出现在河道中央！");
      this.showAnnounce("肉山降临");
    }

    spawnGroundItem(id, x, y) {
      if (this.ground.length >= 16 && !id) return;
      let itemId = id;
      if (!itemId) {
        const hasRapier = this.ground.some((g) => g.itemId === "rapier") || this.heroes.some((h) => h.items.includes("rapier"));
        const pool = ITEMS.filter((it) => it.id !== "rapier" || !hasRapier);
        const weights = pool.map((it) => (it.rarity === "legendary" ? 1 : it.rarity === "epic" ? 3 : 6));
        let roll = Math.random() * weights.reduce((a, b) => a + b, 0);
        itemId = pool[0].id;
        for (let i = 0; i < pool.length; i++) {
          roll -= weights[i];
          if (roll <= 0) {
            itemId = pool[i].id;
            break;
          }
        }
      }
      let gx = x, gy = y;
      if (gx == null) {
        for (let i = 0; i < 24; i++) {
          gx = rand(180, WORLD - 180);
          gy = rand(180, WORLD - 180);
          if (!this.blocked(gx, gy, 16)) break;
        }
      }
      this.ground.push({ itemId, x: gx, y: gy, bob: Math.random() * 6 });
    }

    blocked(x, y, r) {
      if (x < r + 8 || y < r + 8 || x > WORLD - r - 8 || y > WORLD - r - 8) return true;
      for (const o of this.obstacles) if (dist(x, y, o.x, o.y) < o.r + r) return true;
      return false;
    }

    tryMove(u, dx, dy) {
      const r = u.r || HERO_R;
      const nx = u.x + dx;
      const ny = u.y + dy;
      if (!this.blocked(nx, ny, r)) {
        u.x = nx;
        u.y = ny;
        return true;
      }
      if (!this.blocked(nx, u.y, r)) {
        u.x = nx;
        return true;
      }
      if (!this.blocked(u.x, ny, r)) {
        u.y = ny;
        return true;
      }
      const side = Math.atan2(dy, dx) + Math.PI / 2;
      const sx = u.x + Math.cos(side) * Math.hypot(dx, dy);
      const sy = u.y + Math.sin(side) * Math.hypot(dx, dy);
      if (!this.blocked(sx, sy, r)) {
        u.x = sx;
        u.y = sy;
        return true;
      }
      return false;
    }

    speedOf(u) {
      let s = u.ms;
      if (u.statuses.slow > 0) s *= 0.55;
      if (this.inRiver(u.x, u.y)) s *= 0.9;
      if (u.channel) s = 0;
      if (u.statuses.stun > 0 || u.statuses.hex > 0) s = 0;
      return s;
    }

    syncMouseWorld() {
      this.mouse.wx = this.cam.x + (this.mouse.x - this.viewW / 2) / this.zoom;
      this.mouse.wy = this.cam.y + (this.mouse.y - this.viewH / 2) / this.zoom;
    }

    onKey(e, down) {
      if (!this.running) return;
      const k = e.key.toLowerCase();
      if ([" ", "tab", "q", "w", "e", "r", "x", "f", "1", "2", "3", "4", "5", "6"].includes(k) || k.startsWith("arrow")) e.preventDefault();
      if (down) this.keys.add(k);
      else this.keys.delete(k);
      if (!down) return;
      if (k === " ") this.cam.follow = true;
      if (k === "tab") $("scoreboard")?.classList.toggle("hidden");
      if (k === "x") this.player().order = { type: "idle" };
      if (k === "f") this.replaceWeakest(this.player());
      const slots = { q: 0, w: 1, e: 2, r: 3 };
      if (k in slots) this.castSkill(this.player(), slots[k], this.mouse.wx, this.mouse.wy);
      if (k >= "1" && k <= "6") this.useItem(this.player(), Number(k) - 1, this.mouse.wx, this.mouse.wy);
    }

    onMouse(e) {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
      this.mouse.seen = true;
      this.syncMouseWorld();
      this.hoverGround = this.ground.find((g) => dist(g.x, g.y, this.mouse.wx, this.mouse.wy) < 30) || null;
      this.hoverUnit = this.unitAt(this.mouse.wx, this.mouse.wy, this.player());
      if (this.mouse.right && this.running) this.issueRightClick(this.player(), this.mouse.wx, this.mouse.wy, true);
    }

    onMouseDown(e) {
      this.audio.resume();
      this.onMouse(e);
      if (e.button === 2) {
        this.mouse.right = true;
        this.issueRightClick(this.player(), this.mouse.wx, this.mouse.wy, false);
      }
      if (e.button === 0) {
        this.mouse.down = true;
        const t = this.heroAt(this.mouse.wx, this.mouse.wy, this.player());
        if (t && this.isEnemy(this.player(), t)) this.player().order = { type: "attack", target: t };
      }
    }

    onMinimap(e) {
      const rect = this.minimap.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * WORLD;
      const y = ((e.clientY - rect.top) / rect.height) * WORLD;
      if (e.button === 2) {
        this.issueRightClick(this.player(), x, y, false);
        return;
      }
      this.cam.follow = false;
      this.cam.x = x;
      this.cam.y = y;
    }

    issueRightClick(u, x, y, held) {
      if (!u.alive) return;
      const item = this.ground.find((g) => dist(g.x, g.y, x, y) < 34);
      if (item && !held) {
        u.order = { type: "pickup", item };
        this.markers.push({ x: item.x, y: item.y, t: 0.35, color: "#f0d9a0" });
        return;
      }
      const unit = this.unitAt(x, y, u);
      if (unit && this.isEnemy(u, unit) && !held) {
        u.order = { type: "attack", target: unit };
        this.markers.push({ x: unit.x, y: unit.y, t: 0.35, color: "#ff8060" });
        return;
      }
      u.order = { type: "move", x, y };
      if (!held) this.markers.push({ x, y, t: 0.4, color: "#7dff9b" });
    }

    heroAt(x, y, skip) {
      return this.heroes.find((h) => h.alive && h !== skip && dist(h.x, h.y, x, y) < 36) || null;
    }
    unitAt(x, y, skip) {
      return this.heroAt(x, y, skip) || this.creeps.find((c) => c.alive && dist(c.x, c.y, x, y) < c.r + 14) || null;
    }
    isEnemy(a, b) {
      if (!b) return false;
      if (b.kind === "creep" || b.kind === "boss") return true;
      return this.config.mode === "ffa" ? a !== b : a.team !== b.team;
    }
    isAlly(a, b) {
      if (!b || b.kind) return false;
      if (a === b) return true;
      return this.config.mode === "ffa" ? false : a.team === b.team;
    }
    enemiesOf(u) {
      const out = [];
      for (const h of this.heroes) if (h.alive && this.isEnemy(u, h)) out.push(h);
      for (const c of this.creeps) if (c.alive) out.push(c);
      return out;
    }
    nearestEnemy(u, range = 9999, heroesOnly = false) {
      let best = null, bestD = range;
      for (const e of this.enemiesOf(u)) {
        if (heroesOnly && !e.hero) continue;
        const d = dist(u.x, u.y, e.x, e.y);
        if (d < bestD) {
          bestD = d;
          best = e;
        }
      }
      if (!best && heroesOnly) return this.nearestEnemy(u, range, false);
      return best;
    }
    pickUnitTarget(caster, x, y, range, allowAlly) {
      let hit = this.unitAt(x, y, caster);
      if (hit && (this.isEnemy(caster, hit) || (allowAlly && this.isAlly(caster, hit))) && dist(caster.x, caster.y, hit.x, hit.y) <= range + 28) return hit;
      let near = null, nearD = 110;
      for (const e of this.enemiesOf(caster)) {
        const d = dist(e.x, e.y, x, y);
        if (d < nearD && dist(caster.x, caster.y, e.x, e.y) <= range + 28) {
          nearD = d;
          near = e;
        }
      }
      if (near) return near;
      return this.nearestEnemy(caster, range);
    }

    castSkill(u, slot, x, y) {
      if (!u.alive || this.ended || u.castLock > 0 || u.channel || u.statuses.stun > 0 || u.statuses.hex > 0) return false;
      const skill = SKILL[u.skills[slot]];
      if (!skill) return false;
      if (!this.config.infiniteMana && u.mp < skill.mana) {
        if (u.isPlayer) this.float(u.x, u.y - 36, "魔法不足", "#7ab0ff");
        return false;
      }
      if (!this.resolveSkill(u, skill, x, y)) return false;
      if (!this.config.infiniteMana) u.mp -= skill.mana;
      u.castLock = CAST_LOCK;
      u.castAnim = 0.22;
      this.audio.cast(slot === 3 ? "ult" : skill.id === "blink" || skill.id === "walk" ? "blink" : "basic");
      if (u.isPlayer) {
        const el = $("skills")?.children[slot];
        if (el) {
          el.classList.add("flash");
          setTimeout(() => el.classList.remove("flash"), 120);
        }
      }
      return true;
    }

    resolveSkill(u, skill, x, y) {
      const a = ang(u.x, u.y, x, y);
      u.facing = a;
      if (skill.cast === "unit") {
        if (skill.id === "coil") {
          const ally = this.heroes.find((h) => h.alive && this.isAlly(u, h) && h !== u && dist(h.x, h.y, x, y) < 48);
          if (ally) {
            this.heal(ally, 220);
            this.beam(u.x, u.y, ally.x, ally.y, "#7dcea0", 6);
            return true;
          }
        }
        const target = this.pickUnitTarget(u, x, y, skill.range, false);
        if (!target) {
          if (u.isPlayer) this.float(u.x, u.y - 34, "附近无目标", "#ddd");
          return false;
        }
        return this.applyUnitSkill(u, skill, target);
      }
      if (skill.cast === "self") return this.applySelfSkill(u, skill);
      return this.applyPointSkill(u, skill, x, y, a);
    }

    applyUnitSkill(u, skill, t) {
      if (skill.id === "strike") {
        const a = ang(t.x, t.y, u.x, u.y);
        this.blinkTo(u, t.x + Math.cos(a) * 36, t.y + Math.sin(a) * 36);
        this.dealAttack(u, t, true);
        this.burst(t.x, t.y, "#d8a0ff", 14);
        this.slash(t.x, t.y, u.facing, "#d8a0ff");
        return true;
      }
      if (skill.id === "laser") {
        this.beam(u.x, u.y, t.x, t.y, "#ffe08a", 7);
        this.magic(u, t, 210);
        if (t.statuses) t.statuses.blind = Math.max(t.statuses.blind, 2.2);
        this.float(t.x, t.y - 28, "致盲", "#ffe08a");
        return true;
      }
      if (skill.id === "chain" || skill.id === "frostbite") {
        this.chainSpell(u, t, skill.id === "frostbite" ? 240 : 170, skill.id === "frostbite");
        return true;
      }
      if (skill.id === "coil") {
        this.beam(u.x, u.y, t.x, t.y, "#7dcea0", 6);
        this.magic(u, t, 230);
        this.heal(u, 80);
        return true;
      }
      if (skill.id === "frost") {
        this.spawnProj({ kind: "bolt", x: u.x, y: u.y, tx: t.x, ty: t.y, speed: 980, owner: u, dmg: 120, slow: 2.4, color: "#a8e4ff", r: 7, target: t });
        return true;
      }
      if (skill.id === "laguna") {
        this.beam(u.x, u.y, t.x, t.y, "#ffef9a", 12);
        this.magic(u, t, 680);
        this.burst(t.x, t.y, "#fff2b0", 26);
        this.camShake = 10;
        return true;
      }
      if (skill.id === "finger") {
        this.beam(u.x, u.y, t.x, t.y, "#d070ff", 10);
        this.magic(u, t, 620);
        this.burst(t.x, t.y, "#d070ff", 22);
        this.camShake = 8;
        return true;
      }
      return false;
    }

    applySelfSkill(u, skill) {
      if (skill.id === "nova") {
        this.ring(u.x, u.y, 260, "#8ee0ff");
        for (const e of this.enemiesOf(u)) if (dist(u.x, u.y, e.x, e.y) < 260) {
          this.magic(u, e, 190);
          if (e.statuses) e.statuses.slow = Math.max(e.statuses.slow, 2.4);
        }
        return true;
      }
      if (skill.id === "stomp") {
        this.ring(u.x, u.y, 230, "#d0a060");
        this.burst(u.x, u.y, "#d0a060", 16);
        for (const e of this.enemiesOf(u)) if (dist(u.x, u.y, e.x, e.y) < 230) {
          this.magic(u, e, 160);
          this.stun(e, 1.05);
        }
        this.camShake = 6;
        return true;
      }
      if (skill.id === "omni") {
        u.channel = { type: "omni", t: 1.7, tick: 0 };
        u.statuses.bkb = Math.max(u.statuses.bkb, 1.7);
        return true;
      }
      if (skill.id === "echo") {
        const hits = this.enemiesOf(u).filter((e) => dist(u.x, u.y, e.x, e.y) < 420);
        const dmg = 180 + hits.length * 70;
        this.ring(u.x, u.y, 420, "#e0b070");
        for (const e of hits) this.magic(u, e, dmg);
        this.camShake = 8;
        return true;
      }
      if (skill.id === "requiem") {
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + u.facing;
          this.spawnProj({ kind: "wave", x: u.x, y: u.y, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, life: 0.7, owner: u, dmg: 210, color: "#c090ff", r: 16, hit: new Set() });
        }
        return true;
      }
      if (skill.id === "freezing") {
        u.channel = { type: "freeze", t: 2.4, tick: 0 };
        return true;
      }
      return false;
    }

    applyPointSkill(u, skill, x, y, a) {
      if (skill.id === "blink" || skill.id === "walk") {
        let dx = x - u.x, dy = y - u.y;
        const len = Math.hypot(dx, dy) || 1;
        if (len > skill.range) {
          dx = (dx / len) * skill.range;
          dy = (dy / len) * skill.range;
        }
        this.blinkTo(u, u.x + dx, u.y + dy);
        if (skill.id === "walk") this.heal(u, 140);
        this.burst(u.x, u.y, "#7ad0ff", 16);
        return true;
      }
      if (skill.id === "hook") {
        this.spawnProj({ kind: "hook", x: u.x, y: u.y, vx: Math.cos(a) * 1450, vy: Math.sin(a) * 1450, life: 0.78, owner: u, dmg: 180, color: "#c8b48a", r: 14, hit: new Set(), ox: u.x, oy: u.y });
        return true;
      }
      if (skill.id === "hammer") {
        this.spawnProj({ kind: "hammer", x: u.x, y: u.y, vx: Math.cos(a) * 980, vy: Math.sin(a) * 980, life: 0.85, owner: u, dmg: 170, color: "#9ec4ff", r: 12, hit: new Set(), stun: 1.15 });
        return true;
      }
      if (skill.id === "raze") {
        for (let i = 1; i <= 3; i++) {
          this.effects.push({ type: "delay", t: 0.08 * i, x: u.x + Math.cos(a) * (140 * i), y: u.y + Math.sin(a) * (140 * i), r: 110, dmg: 150, owner: u, color: "#b07cff" });
        }
        return true;
      }
      if (skill.id === "flame") {
        this.effects.push({ type: "delay", t: 0.55, x, y, r: 180, dmg: 260, owner: u, color: "#ff7a3a", warn: true });
        return true;
      }
      if (skill.id === "slave" || skill.id === "shock" || skill.id === "impale") {
        const spd = skill.id === "impale" ? 1600 : 1100;
        this.spawnProj({ kind: skill.id, x: u.x, y: u.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: skill.range / spd, owner: u, dmg: skill.id === "impale" ? 180 : 200, color: skill.color, r: skill.id === "slave" ? 22 : 16, hit: new Set(), stun: skill.id === "impale" ? 1.2 : 0 });
        return true;
      }
      if (skill.id === "blackhole") {
        u.channel = { type: "hole", t: 2.2, tick: 0, x, y };
        this.effects.push({ type: "hole", t: 2.2, x, y, r: 280, owner: u });
        return true;
      }
      if (skill.id === "sun") {
        this.effects.push({ type: "delay", t: 1.15, x, y, r: 175, dmg: 540, owner: u, color: "#ffd24a", warn: true, ult: true });
        return true;
      }
      if (skill.id === "ghost") {
        this.effects.push({ type: "ship", t: 1.05, x: u.x, y: u.y, tx: x, ty: y, owner: u });
        return true;
      }
      return false;
    }

    chainSpell(u, first, dmg, frost) {
      let cur = first;
      const seen = new Set();
      let x = u.x, y = u.y;
      for (let i = 0; i < 4 && cur; i++) {
        seen.add(cur);
        this.jaggedBeam(x, y, cur.x, cur.y, frost ? "#b8f0ff" : "#9ad0ff");
        this.magic(u, cur, dmg - i * 20);
        if (frost && cur.statuses) cur.statuses.slow = Math.max(cur.statuses.slow, 2);
        x = cur.x;
        y = cur.y;
        let next = null, nd = 320;
        for (const e of this.enemiesOf(u)) {
          if (seen.has(e) || !e.alive) continue;
          const d = dist(cur.x, cur.y, e.x, e.y);
          if (d < nd) {
            nd = d;
            next = e;
          }
        }
        cur = next;
      }
    }

    blinkTo(u, x, y) {
      let nx = clamp(x, 30, WORLD - 30);
      let ny = clamp(y, 30, WORLD - 30);
      if (this.blocked(nx, ny, HERO_R)) {
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          const hx = nx + Math.cos(a) * 28;
          const hy = ny + Math.sin(a) * 28;
          if (!this.blocked(hx, hy, HERO_R)) {
            nx = hx;
            ny = hy;
            break;
          }
        }
      }
      this.burst(u.x, u.y, "#9ad8ff", 10);
      u.x = nx;
      u.y = ny;
    }

    useItem(u, slot, x, y) {
      if (!u.alive || this.ended || u.itemLock > 0 || u.statuses.stun > 0 || u.statuses.hex > 0) return false;
      const id = u.items[slot];
      if (!id) return false;
      const it = ITEM[id];
      if (!it.active || (u.itemCds?.[slot] || 0) > 0) return false;
      let ok = true;
      if (it.id === "blink" || it.id === "travel") {
        const range = it.id === "blink" ? 1200 : 2200;
        let dx = x - u.x, dy = y - u.y;
        const len = Math.hypot(dx, dy) || 1;
        if (len > range) {
          dx = (dx / len) * range;
          dy = (dy / len) * range;
        }
        this.blinkTo(u, u.x + dx, u.y + dy);
        this.audio.cast("blink");
      } else if (it.id === "bkb") {
        u.statuses.bkb = 5;
        this.float(u.x, u.y - 34, "魔免", "#ffe08a");
        this.ring(u.x, u.y, 50, "#ffe08a");
        this.audio.cast("ult");
      } else if (it.id === "blademail") {
        u.statuses.mail = 3.5;
        this.float(u.x, u.y - 34, "刃甲", "#d0d4dc");
        this.audio.cast("basic");
      } else if (it.id === "force") {
        this.blinkTo(u, u.x + Math.cos(u.facing) * 420, u.y + Math.sin(u.facing) * 420);
        this.audio.cast("blink");
      } else if (it.id === "shiva") {
        this.ring(u.x, u.y, 300, "#8ec8ff");
        for (const e of this.enemiesOf(u)) if (dist(u.x, u.y, e.x, e.y) < 300) {
          this.magic(u, e, 180);
          if (e.statuses) e.statuses.slow = Math.max(e.statuses.slow, 2.5);
        }
        this.audio.cast("basic");
      } else if (it.id === "sheep" || it.id === "dagon") {
        const t = this.pickUnitTarget(u, x, y, 700, false);
        if (!t) ok = false;
        else if (it.id === "sheep") {
          if (t.statuses && t.statuses.bkb > 0) this.float(t.x, t.y - 28, "魔免", "#ffe08a");
          else if (t.statuses) {
            t.statuses.hex = 2.1;
            this.float(t.x, t.y - 28, "变羊", "#d8b0ff");
          }
          this.beam(u.x, u.y, t.x, t.y, "#d8b0ff", 6);
          this.audio.cast("basic");
        } else {
          this.beam(u.x, u.y, t.x, t.y, "#ff5a6a", 8);
          this.magic(u, t, 360);
          this.audio.cast("ult");
        }
      }
      if (!ok) return false;
      u.itemLock = ITEM_LOCK;
      u.itemCds = u.itemCds || [0, 0, 0, 0, 0, 0];
      u.itemCds[slot] = this.config.itemZero ? 0 : it.cd;
      return true;
    }

    itemScore(id) {
      const it = ITEM[id];
      if (!it) return 0;
      return (RARITY_RANK[it.rarity] || 1) * 10 + (it.dmg || 0) * 0.05 + (it.hp || 0) * 0.01 + (it.active ? 2 : 0);
    }

    nearbyFullItem(u) {
      if (u.items.every(Boolean)) {
        return this.ground.find((g) => dist(u.x, u.y, g.x, g.y) < PICKUP_R + 8) || null;
      }
      return null;
    }

    replaceWeakest(u) {
      const item = this.nearbyFullItem(u) || (u.order.type === "pickup" ? u.order.item : null);
      if (!item || !this.ground.includes(item)) return false;
      if (u.items.some((s) => !s)) {
        this.pickup(u, item);
        return true;
      }
      let worst = 0;
      for (let i = 1; i < 6; i++) if (this.itemScore(u.items[i]) < this.itemScore(u.items[worst])) worst = i;
      const dropped = u.items[worst];
      u.items[worst] = item.itemId;
      const idx = this.ground.indexOf(item);
      if (idx >= 0) this.ground.splice(idx, 1);
      this.recalc(u);
      if (dropped) this.spawnGroundItem(dropped, u.x + rand(-18, 18), u.y + rand(-18, 18));
      if (u.isPlayer) this.audio.pickup();
      this.float(u.x, u.y - 30, "替换 " + ITEM[item.itemId].name, RARITY[ITEM[item.itemId].rarity]);
      return true;
    }

    pickup(u, item) {
      const idx = this.ground.indexOf(item);
      if (idx < 0) return false;
      const slot = u.items.findIndex((s) => !s);
      if (slot < 0) {
        if (u.isPlayer) this.float(u.x, u.y - 32, "物品栏已满 · 按 F 替换", "#ddd");
        return false;
      }
      u.items[slot] = item.itemId;
      this.ground.splice(idx, 1);
      this.recalc(u);
      if (u.isPlayer) this.audio.pickup();
      this.float(u.x, u.y - 30, ITEM[item.itemId].name, RARITY[ITEM[item.itemId].rarity]);
      this.burst(item.x, item.y, RARITY[ITEM[item.itemId].rarity], 8);
      return true;
    }

    dropItem(u, slot) {
      const id = u.items[slot];
      if (!id) return;
      u.items[slot] = null;
      this.recalc(u);
      this.spawnGroundItem(id, u.x + rand(-20, 20), u.y + rand(-20, 20));
    }
    swapItems(u, a, b) {
      const t = u.items[a];
      u.items[a] = u.items[b];
      u.items[b] = t;
    }

    magic(src, dst, amount) {
      if (!dst.alive || dst.invuln > 0) return;
      if (dst.statuses && dst.statuses.bkb > 0) {
        this.float(dst.x, dst.y - 24, "魔免", "#ffe08a");
        return;
      }
      this.applyDamage(src, dst, amount, "magical");
    }
    physical(src, dst, amount, crit) {
      if (!dst.alive || dst.invuln > 0) return;
      if (dst.evasion && Math.random() < dst.evasion) {
        this.float(dst.x, dst.y - 22, "闪避", "#b8f0c8");
        return;
      }
      this.applyDamage(src, dst, amount * armorFactor(dst.armor || 0), "physical", crit);
    }
    applyDamage(src, dst, amount, type, crit) {
      if (!dst.alive || dst.invuln > 0) return;
      let dmg = amount;
      if (this.onHighland(src?.x || 0, src?.y || 0) && !this.onHighland(dst.x, dst.y) && type === "physical") dmg *= 1.08;
      dst.hp -= dmg;
      dst.hitFlash = 0.12;
      if (dst.recent && src && src.hero) {
        dst.recent = dst.recent.filter((r) => this.time - r.t < 8);
        dst.recent.push({ id: src.id, t: this.time });
      }
      const col = crit ? "#ffef7a" : type === "magical" ? "#9ec4ff" : "#f0e0c0";
      this.float(dst.x + rand(-8, 8), dst.y - 28, (crit ? "暴击 " : "") + Math.round(dmg), col);
      if (src?.isPlayer || dst.isPlayer) this.audio.hit(!!crit);
      this.burst(dst.x, dst.y, col, crit ? 10 : 4);
      if (dst.statuses && dst.statuses.mail > 0 && src && src.hp != null && src !== dst) {
        src.hp -= dmg * 0.7;
        this.float(src.x, src.y - 22, "反弹 " + Math.round(dmg * 0.7), "#d0d4dc");
        if (src.hp <= 0) this.kill(dst, src);
      }
      if (dst.hp <= 0) this.kill(src, dst);
    }
    heal(u, amount) {
      if (!u.alive) return;
      u.hp = Math.min(u.maxHp, u.hp + amount);
      this.float(u.x, u.y - 26, "+" + Math.round(amount), "#7dcea0");
    }
    stun(u, t) {
      if (!u.statuses) return;
      if (u.statuses.bkb > 0) {
        this.float(u.x, u.y - 26, "魔免", "#ffe08a");
        return;
      }
      u.statuses.stun = Math.max(u.statuses.stun, t);
      u.channel = null;
      this.float(u.x, u.y - 26, "眩晕", "#ffe08a");
    }

    kill(src, dst) {
      if (!dst.alive) return;
      dst.alive = false;
      dst.hp = 0;
      dst.channel = null;
      this.burst(dst.x, dst.y, "#ff8060", 18);
      if (dst.kind) {
        this.audio.death();
        if (Math.random() < (dst.kind === "boss" ? 1 : 0.28)) {
          this.spawnGroundItem(dst.kind === "boss" ? pick(["rapier", "heart", "daedalus", "sheep", "bkb"]) : null, dst.x, dst.y);
          if (dst.kind === "boss") this.spawnGroundItem(null, dst.x + 30, dst.y + 10);
        }
        if (src && src.hero) this.float(src.x, src.y - 40, "击杀 " + dst.name, "#f0d9a0");
        return;
      }
      dst.deaths++;
      dst.streak = 0;
      dst.respawn = 4.2;
      this.audio.death();
      if (dst.items.includes("rapier")) {
        const i = dst.items.indexOf("rapier");
        dst.items[i] = null;
        this.spawnGroundItem("rapier", dst.x, dst.y);
        this.pushFeed(dst.name + " 掉落了 圣剑！");
      } else if (Math.random() < 0.35) {
        const owned = dst.items.filter(Boolean);
        if (owned.length) {
          const drop = pick(owned);
          dst.items[dst.items.indexOf(drop)] = null;
          this.spawnGroundItem(drop, dst.x + 16, dst.y);
        }
      }
      this.recalc(dst);
      if (src && src.hero && src !== dst) {
        src.kills++;
        src.streak++;
        const helpers = (dst.recent || []).map((r) => this.heroes[r.id]).filter((h) => h && h !== src);
        for (const h of helpers) if (h !== src) h.assists++;
        this.pushFeed(src.name + " 击杀了 " + dst.name);
        if (!this.firstBlood) {
          this.firstBlood = true;
          this.showAnnounce("第一滴血");
          this.audio.announce(1);
        } else if (src.streak === 2) {
          this.showAnnounce("双杀");
          this.audio.announce(2);
        } else if (src.streak === 3) {
          this.showAnnounce("三杀");
          this.audio.announce(3);
        } else if (src.streak === 4) {
          this.showAnnounce("疯狂杀戮");
          this.audio.announce(4);
        } else if (src.streak >= 5) {
          this.showAnnounce("暴走");
          this.audio.announce(5);
        }
        this.checkWin();
      } else this.pushFeed(dst.name + " 被击杀");
    }

    checkWin() {
      if (this.ended) return;
      if (this.config.mode === "ffa") {
        const top = [...this.heroes].sort((a, b) => b.kills - a.kills)[0];
        if (top.kills >= 12) {
          this.ended = true;
          this.winner = top.isPlayer ? "你获得了大乱斗胜利！" : top.name + " 获得了胜利";
          this.showAnnounce(this.winner);
        }
      } else {
        const a = this.heroes.filter((h) => h.team === 0).reduce((s, h) => s + h.kills, 0);
        const b = this.heroes.filter((h) => h.team === 1).reduce((s, h) => s + h.kills, 0);
        if (a >= 18 || b >= 18) {
          this.ended = true;
          this.winner = a >= 18 ? "近卫军团获胜！" : "天灾军团获胜！";
          this.showAnnounce(this.winner);
        }
      }
    }

    dealAttack(u, t, skillHit) {
      if (!t.alive) return;
      if (u.statuses.blind > 0 && Math.random() < 0.45) {
        this.float(u.x, u.y - 22, "未命中", "#ccc");
        return;
      }
      const crit = Math.random() < (u.crit || 0);
      const dmg = u.dmg * (crit ? 2.2 : 1) * rand(0.92, 1.08);
      if (u.range > 200 && !skillHit) {
        this.spawnProj({ kind: "atk", x: u.x, y: u.y - 18, tx: t.x, ty: t.y, speed: 980, owner: u, dmg, crit, color: "#f0d9a0", r: 5, target: t, physical: true });
      } else {
        this.physical(u, t, dmg, crit);
        this.slash(t.x, t.y, u.facing, "#ffe08a");
      }
      u.attackAnim = 0.2;
    }

    spawnProj(p) {
      if (this.projectiles.length >= 96) this.projectiles.shift();
      this.projectiles.push(p);
    }
    burst(x, y, color, n) {
      for (let i = 0; i < n; i++) {
        if (this.particles.length >= 480) this.particles.shift();
        const a = Math.random() * Math.PI * 2;
        const sp = rand(50, 210);
        this.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: rand(0.28, 0.62), max: 0.62, color, r: rand(2, 4.5) });
      }
    }
    ring(x, y, r, color) {
      this.effects.push({ type: "ring", t: 0.42, max: 0.42, x, y, r, color });
      this.burst(x, y, color, 14);
    }
    beam(x1, y1, x2, y2, color, w = 4) {
      this.effects.push({ type: "beam", t: 0.22, max: 0.22, x1, y1, x2, y2, color, w });
    }
    jaggedBeam(x1, y1, x2, y2, color) {
      this.effects.push({ type: "jagged", t: 0.2, max: 0.2, x1, y1, x2, y2, color });
    }
    slash(x, y, facing, color) {
      this.effects.push({ type: "slash", t: 0.18, max: 0.18, x, y, facing, color });
    }
    float(x, y, text, color) {
      if (this.floaters.length >= 70) this.floaters.shift();
      let lift = 0;
      for (const f of this.floaters) if (Math.abs(f.x - x) < 36 && Math.abs(f.y - (y - lift)) < 16) lift += 16;
      this.floaters.push({ x: x + rand(-8, 8), y: y - lift, text, color, life: 1.05 });
    }
    pushFeed(text) {
      this.killfeed.unshift({ text, t: 5 });
      if (this.killfeed.length > 6) this.killfeed.pop();
    }
    showAnnounce(text) {
      const el = $("announce");
      if (!el) return;
      el.textContent = text;
      el.classList.add("show");
      this.announceT = 2.2;
    }

    update(dt) {
      this.time += dt;
      if (this.announceT > 0) {
        this.announceT -= dt;
        if (this.announceT <= 0) $("announce")?.classList.remove("show");
      }
      if (this.ended) {
        this.updateCamera(dt);
        this.onHud && this.onHud(this);
        return;
      }
      this.camShake = Math.max(0, (this.camShake || 0) - dt * 18);
      this.itemTimer -= dt;
      if (this.itemTimer <= 0) {
        this.itemTimer = 5.5;
        this.spawnGroundItem();
        if (Math.random() < 0.45) this.spawnGroundItem();
      }
      this.creepTimer -= dt;
      if (this.creepTimer <= 0) {
        this.creepTimer = 16;
        this.spawnCampWave();
      }
      this.bossTimer -= dt;
      if (this.bossTimer <= 0) {
        this.bossTimer = 70;
        this.spawnBoss();
      }
      for (const h of this.heroes) this.updateHero(h, dt);
      for (const c of this.creeps) this.updateCreep(c, dt);
      this.creeps = this.creeps.filter((c) => c.alive);
      this.updateProjectiles(dt);
      this.updateEffects(dt);
      this.updateParticles(dt);
      this.updateCamera(dt);
      this.tryAutoPickup(this.player());
      for (const h of this.heroes) if (!h.isPlayer) this.tryAutoPickup(h);
      if (this.hoverGround && !this.ground.includes(this.hoverGround)) this.hoverGround = null;
      this.onHud && this.onHud(this);
    }

    updateHero(u, dt) {
      u.invuln = Math.max(0, (u.invuln || 0) - dt);
      u.castLock = Math.max(0, u.castLock - dt);
      u.itemLock = Math.max(0, u.itemLock - dt);
      u.attackCd = Math.max(0, u.attackCd - dt);
      u.attackAnim = Math.max(0, u.attackAnim - dt);
      u.castAnim = Math.max(0, (u.castAnim || 0) - dt);
      u.hitFlash = Math.max(0, (u.hitFlash || 0) - dt);
      if (u.itemCds) for (let i = 0; i < 6; i++) u.itemCds[i] = Math.max(0, (u.itemCds[i] || 0) - dt);
      for (const k of Object.keys(u.statuses)) u.statuses[k] = Math.max(0, u.statuses[k] - dt);
      if (!u.alive) {
        u.respawn -= dt;
        if (u.respawn <= 0) this.revive(u);
        return;
      }
      const regen = this.config.infiniteMana ? 999 : 48;
      u.mp = Math.min(u.maxMp, u.mp + regen * dt);
      u.hp = Math.min(u.maxHp, u.hp + u.hpr * dt);
      if (u.channel) this.updateChannel(u, dt);
      u.moving = false;
      if (u.isPlayer) this.updatePlayerControl(u, dt);
      else this.updateAI(u, dt);
      this.followOrder(u, dt);
      if (u.moving) u.walk += dt * 11;
    }

    revive(u) {
      const spot = this.config.mode === "team" ? (u.team === 0 ? [420, 3080] : [3180, 520]) : [rand(300, 3300), rand(300, 3300)];
      u.x = spot[0] + rand(-40, 40);
      u.y = spot[1] + rand(-40, 40);
      u.alive = true;
      this.recalc(u);
      u.hp = u.maxHp;
      u.mp = u.maxMp;
      u.statuses = { stun: 0, hex: 0, slow: 0, bkb: 0, mail: 0, blind: 0 };
      u.order = { type: "idle" };
      u.channel = null;
      u.invuln = 2.2;
      this.burst(u.x, u.y, "#f0d9a0", 12);
    }

    updatePlayerControl(u, dt) {
      let ix = 0, iy = 0;
      if (this.keys.has("w") || this.keys.has("arrowup")) iy -= 1;
      if (this.keys.has("s") || this.keys.has("arrowdown")) iy += 1;
      if (this.keys.has("a") || this.keys.has("arrowleft")) ix -= 1;
      if (this.keys.has("d") || this.keys.has("arrowright")) ix += 1;
      if (ix || iy) {
        const n = Math.hypot(ix, iy);
        const spd = this.speedOf(u);
        this.tryMove(u, (ix / n) * spd * dt, (iy / n) * spd * dt);
        u.facing = Math.atan2(iy, ix);
        u.order = { type: "idle" };
        u.moving = spd > 0;
      }
    }

    followOrder(u, dt) {
      if (!u.alive || u.statuses.stun > 0 || u.statuses.hex > 0 || u.channel) return;
      const o = u.order;
      if (o.type === "move") {
        if (dist(u.x, u.y, o.x, o.y) < 8) {
          u.order = { type: "idle" };
          return;
        }
        const a = ang(u.x, u.y, o.x, o.y);
        u.facing = a;
        const spd = this.speedOf(u);
        this.tryMove(u, Math.cos(a) * spd * dt, Math.sin(a) * spd * dt);
        u.moving = spd > 0;
      } else if (o.type === "pickup") {
        const item = o.item;
        if (!item || !this.ground.includes(item)) {
          u.order = { type: "idle" };
          return;
        }
        if (dist(u.x, u.y, item.x, item.y) < PICKUP_R) {
          this.pickup(u, item);
          u.order = { type: "idle" };
          return;
        }
        const a = ang(u.x, u.y, item.x, item.y);
        u.facing = a;
        const spd = this.speedOf(u);
        this.tryMove(u, Math.cos(a) * spd * dt, Math.sin(a) * spd * dt);
        u.moving = spd > 0;
      } else if (o.type === "attack") {
        const t = o.target;
        if (!t || !t.alive) {
          u.order = { type: "idle" };
          return;
        }
        const d = dist(u.x, u.y, t.x, t.y);
        u.facing = ang(u.x, u.y, t.x, t.y);
        if (d > u.range) {
          const spd = this.speedOf(u);
          this.tryMove(u, Math.cos(u.facing) * spd * dt, Math.sin(u.facing) * spd * dt);
          u.moving = spd > 0;
        } else if (u.attackCd <= 0) {
          this.dealAttack(u, t, false);
          u.attackCd = 1.05;
        }
      }
    }

    updateChannel(u, dt) {
      const ch = u.channel;
      ch.t -= dt;
      ch.tick -= dt;
      if (ch.type === "omni") {
        if (ch.tick <= 0) {
          ch.tick = 0.22;
          const t = this.nearestEnemy(u, 420);
          if (t) {
            u.x = t.x + rand(-20, 20);
            u.y = t.y + rand(-20, 20);
            this.dealAttack(u, t, true);
            this.burst(t.x, t.y, "#ffe08a", 8);
            this.slash(t.x, t.y, u.facing, "#ffe08a");
          }
        }
      } else if (ch.type === "freeze") {
        if (ch.tick <= 0) {
          ch.tick = 0.4;
          const x = u.x + rand(-160, 160);
          const y = u.y + rand(-160, 160);
          this.ring(x, y, 90, "#9ad8ff");
          for (const e of this.enemiesOf(u)) if (dist(x, y, e.x, e.y) < 90) {
            this.magic(u, e, 90);
            if (e.statuses) e.statuses.slow = Math.max(e.statuses.slow, 1.2);
          }
        }
      } else if (ch.type === "hole" && ch.tick <= 0) {
        ch.tick = 0.25;
        for (const e of this.enemiesOf(u)) if (dist(ch.x, ch.y, e.x, e.y) < 280) {
          const a = ang(e.x, e.y, ch.x, ch.y);
          if (e.hero) this.tryMove(e, Math.cos(a) * 80 * 0.25, Math.sin(a) * 80 * 0.25);
          this.magic(u, e, 55);
          this.stun(e, 0.3);
        }
      }
      if (ch.t <= 0) u.channel = null;
    }

    updateAI(u, dt) {
      u.aiThink -= dt;
      if (u.aiThink > 0) return;
      u.aiThink = rand(0.28, 0.55);
      if (u.statuses.stun > 0 || u.statuses.hex > 0 || u.channel) return;
      if (u.items.some((s) => !s)) {
        let best = null, bd = 720;
        for (const g of this.ground) {
          const d = dist(u.x, u.y, g.x, g.y);
          if (d < bd) {
            bd = d;
            best = g;
          }
        }
        if (best && (u.hp > u.maxHp * 0.4 || bd < 180 || this.time < 6)) {
          u.order = { type: "pickup", item: best };
          return;
        }
      }
      if (u.hp < u.maxHp * 0.32) {
        if (u.items.includes("bkb") && u.statuses.bkb <= 0) this.useItem(u, u.items.indexOf("bkb"), u.x, u.y);
        const n = this.nearestEnemy(u, 500);
        if (n && u.skills.includes("blink")) {
          const a = ang(n.x, n.y, u.x, u.y);
          this.castSkill(u, u.skills.indexOf("blink"), u.x + Math.cos(a) * 700, u.y + Math.sin(a) * 700);
        }
      }
      let target = this.heroes.find((h) => h.id === u.aiTarget && h.alive && this.isEnemy(u, h));
      if (!target) target = this.nearestEnemy(u, 1400, true);
      if (!target) {
        u.order = { type: "move", x: u.x + rand(-200, 200), y: u.y + rand(-200, 200) };
        return;
      }
      u.aiTarget = target.id ?? -1;
      u.order = { type: "attack", target };
      if (Math.random() < 0.42) {
        const slot = (Math.random() * 4) | 0;
        const skill = SKILL[u.skills[slot]];
        if (skill) {
          const d = dist(u.x, u.y, target.x, target.y);
          const reach = skill.cast === "self" ? 280 : skill.range || 500;
          if (d < reach + 40) this.castSkill(u, slot, target.x + rand(-24, 24), target.y + rand(-24, 24));
        }
      }
      if (Math.random() < 0.28) {
        for (let i = 0; i < 6; i++) {
          const id = u.items[i];
          if (!id || !ITEM[id].active || (u.itemCds?.[i] || 0) > 0) continue;
          if (id === "bkb" && u.hp < u.maxHp * 0.55) this.useItem(u, i, u.x, u.y);
          else if (id === "sheep" || id === "dagon") this.useItem(u, i, target.x, target.y);
          else if (id === "blink" && dist(u.x, u.y, target.x, target.y) > 500) this.useItem(u, i, target.x, target.y);
          else if (id === "shiva" || id === "blademail") this.useItem(u, i, u.x, u.y);
          break;
        }
      }
    }

    updateCreep(c, dt) {
      if (!c.alive) return;
      c.attackCd = Math.max(0, c.attackCd - dt);
      let target = null;
      let best = c.kind === "boss" ? 520 : 280;
      for (const h of this.heroes) {
        if (!h.alive) continue;
        const d = dist(c.x, c.y, h.x, h.y);
        if (d < best) {
          best = d;
          target = h;
        }
      }
      if (!target) {
        if (dist(c.x, c.y, c.homeX, c.homeY) > 20) {
          const a = ang(c.x, c.y, c.homeX, c.homeY);
          c.facing = a;
          this.tryMove(c, Math.cos(a) * c.ms * dt, Math.sin(a) * c.ms * dt);
        }
        return;
      }
      c.facing = ang(c.x, c.y, target.x, target.y);
      if (best > c.range) this.tryMove(c, Math.cos(c.facing) * c.ms * dt, Math.sin(c.facing) * c.ms * dt);
      else if (c.attackCd <= 0) {
        this.physical(c, target, c.dmg * rand(0.9, 1.1), false);
        c.attackCd = c.kind === "boss" ? 1.1 : 1.35;
      }
    }

    tryAutoPickup(u) {
      if (!u.alive) return;
      for (const item of [...this.ground]) {
        if (dist(u.x, u.y, item.x, item.y) < PICKUP_R) this.pickup(u, item);
      }
    }

    updateProjectiles(dt) {
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const p = this.projectiles[i];
        if (p.kind === "atk" || p.kind === "bolt") {
          const t = p.target;
          if (!t || !t.alive) {
            this.projectiles.splice(i, 1);
            continue;
          }
          const a = ang(p.x, p.y, t.x, t.y);
          p.x += Math.cos(a) * p.speed * dt;
          p.y += Math.sin(a) * p.speed * dt;
          if (dist(p.x, p.y, t.x, t.y) < 20) {
            if (p.physical) this.physical(p.owner, t, p.dmg, p.crit);
            else {
              this.magic(p.owner, t, p.dmg);
              if (p.slow && t.statuses) t.statuses.slow = Math.max(t.statuses.slow, p.slow);
            }
            this.burst(t.x, t.y, p.color, 6);
            this.projectiles.splice(i, 1);
          }
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        let done = p.life <= 0;
        for (const e of this.enemiesOf(p.owner)) {
          if (!e.alive || p.hit.has(e) || dist(p.x, p.y, e.x, e.y) >= p.r + (e.r || HERO_R)) continue;
          p.hit.add(e);
          this.magic(p.owner, e, p.dmg);
          if (p.stun) this.stun(e, p.stun);
          this.burst(e.x, e.y, p.color, 8);
          if (p.kind === "hook" && e.hero) {
            e.x = p.owner.x + Math.cos(p.owner.facing) * 40;
            e.y = p.owner.y + Math.sin(p.owner.facing) * 40;
            this.stun(e, 0.4);
            done = true;
          }
          if (p.kind === "hammer") done = true;
        }
        if (done) this.projectiles.splice(i, 1);
      }
    }

    updateEffects(dt) {
      for (let i = this.effects.length - 1; i >= 0; i--) {
        const fx = this.effects[i];
        fx.t -= dt;
        if (fx.type === "delay" && fx.t <= 0) {
          this.ring(fx.x, fx.y, fx.r, fx.color);
          for (const e of this.enemiesOf(fx.owner)) if (dist(fx.x, fx.y, e.x, e.y) < fx.r) this.magic(fx.owner, e, fx.dmg);
          if (fx.ult) this.camShake = 12;
          this.effects.splice(i, 1);
          continue;
        }
        if (fx.type === "ship" && fx.t <= 0) {
          const a = ang(fx.x, fx.y, fx.tx, fx.ty);
          for (let n = 0; n < 8; n++) {
            const x = fx.x + Math.cos(a) * n * 110;
            const y = fx.y + Math.sin(a) * n * 110;
            this.burst(x, y, "#7ad0c8", 6);
            for (const e of this.enemiesOf(fx.owner)) if (dist(x, y, e.x, e.y) < 120) {
              this.magic(fx.owner, e, 200);
              this.stun(e, 1.2);
            }
          }
          this.effects.splice(i, 1);
          continue;
        }
        if (fx.t <= 0) this.effects.splice(i, 1);
      }
      for (let i = this.markers.length - 1; i >= 0; i--) {
        this.markers[i].t -= dt;
        if (this.markers[i].t <= 0) this.markers.splice(i, 1);
      }
    }

    updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.96;
        p.vy *= 0.96;
        if (p.life <= 0) this.particles.splice(i, 1);
      }
      for (let i = this.floaters.length - 1; i >= 0; i--) {
        const f = this.floaters[i];
        f.life -= dt;
        f.y -= 32 * dt;
        if (f.life <= 0) this.floaters.splice(i, 1);
      }
      for (const k of this.killfeed) k.t -= dt;
      this.killfeed = this.killfeed.filter((k) => k.t > 0);
    }

    updateCamera(dt) {
      const p = this.player();
      if (this.cam.follow && p) {
        const k = 1 - Math.pow(0.0008, dt);
        this.cam.x = lerp(this.cam.x, p.x, k);
        this.cam.y = lerp(this.cam.y, p.y, k);
      }
      const halfW = this.viewW / (2 * this.zoom);
      const halfH = this.viewH / (2 * this.zoom);
      this.cam.x = clamp(this.cam.x, halfW, WORLD - halfW);
      this.cam.y = clamp(this.cam.y, halfH, WORLD - halfH);
      this.syncMouseWorld();
    }

    draw() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.viewW, this.viewH);
      ctx.fillStyle = "#0f160d";
      ctx.fillRect(0, 0, this.viewW, this.viewH);
      ctx.save();
      const shake = this.camShake || 0;
      ctx.translate(this.viewW / 2 + rand(-shake, shake), this.viewH / 2 + rand(-shake, shake));
      ctx.scale(this.zoom, this.zoom);
      ctx.translate(-this.cam.x, -this.cam.y);
      ctx.drawImage(this.terrain, 0, 0);

      const left = this.cam.x - this.viewW / this.zoom;
      const right = this.cam.x + this.viewW / this.zoom;
      ctx.strokeStyle = "rgba(190, 230, 245, 0.28)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        let drawing = false;
        for (let x = left; x <= right; x += 18) {
          const y = this.riverY(x) + Math.sin(this.time * 2.2 + x * 0.02 + i) * 5 + (i - 1) * 14;
          const inArena = dist(x, y, 1800, 1800) < 308;
          if (!this.inRiver(x, y) || inArena) {
            drawing = false;
            continue;
          }
          if (!drawing) {
            ctx.moveTo(x, y);
            drawing = true;
          } else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      for (const m of this.markers) {
        ctx.globalAlpha = clamp(m.t / 0.4, 0, 1);
        ctx.strokeStyle = m.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 16 + (0.4 - m.t) * 28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      for (const g of this.ground) R.drawGroundItem(ctx, g, ITEM[g.itemId], RARITY, this.time, this.hoverGround === g);

      const drawables = [];
      for (const t of this.trees) drawables.push({ y: t.y, kind: "tree", ref: t });
      for (const p of this.pillars) drawables.push({ y: p.y, kind: "pillar", ref: p });
      for (const c of this.creeps) if (c.alive) drawables.push({ y: c.y, kind: "creep", ref: c });
      for (const h of this.heroes) if (h.alive) drawables.push({ y: h.y, kind: "hero", ref: h });
      drawables.sort((a, b) => a.y - b.y);
      for (const d of drawables) {
        if (d.kind === "tree") R.drawTree(ctx, d.ref);
        else if (d.kind === "pillar") R.drawPillar(ctx, d.ref);
        else if (d.kind === "creep") this.drawCreep(ctx, d.ref);
        else this.drawHero(ctx, d.ref);
      }

      for (const p of this.projectiles) this.drawProj(ctx, p);
      for (const fx of this.effects) this.drawEffect(ctx, fx);
      for (const p of this.particles) {
        ctx.globalAlpha = clamp(p.life / p.max, 0, 1);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      for (const f of this.floaters) {
        ctx.globalAlpha = clamp(f.life / 0.9, 0, 1);
        ctx.font = 'bold 18px "Microsoft YaHei", sans-serif';
        ctx.lineWidth = 3;
        ctx.strokeStyle = "rgba(0,0,0,0.75)";
        ctx.textAlign = "center";
        ctx.strokeText(f.text, f.x, f.y);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.globalAlpha = 1;

      const me = this.player();
      if (me && me.alive && me.order.type === "attack" && me.order.target?.alive) {
        const t = me.order.target;
        ctx.strokeStyle = "#ff8060";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(t.x, t.y + 8, 24, 10, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      this.drawMinimap();
    }

    drawHero(ctx, u) {
      const teamColor = this.config.mode === "team" ? (u.team === 0 ? "#4caf50" : "#d05050") : u.isPlayer ? "#7dff9b" : "#e07070";
      ctx.save();
      ctx.translate(u.x, u.y);
      ctx.strokeStyle = teamColor;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 10, 22, 9, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (u.statuses.bkb > 0) {
        ctx.strokeStyle = "#ffe08a";
        ctx.beginPath();
        ctx.ellipse(0, 10, 26, 11, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (u.statuses.hex > 0) {
        ctx.fillStyle = "#e8d8b0";
        ctx.beginPath();
        ctx.ellipse(0, 0, 16, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#c8b080";
        ctx.beginPath();
        ctx.arc(-8, -6, 4, 0, Math.PI * 2);
        ctx.arc(8, -6, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const facingLeft = Math.cos(u.facing) < -0.05;
        ctx.scale(facingLeft ? -1.22 : 1.22, 1.22);
        R.drawHeroModel(ctx, u.hero.id, {
          walk: u.walk,
          moving: u.moving,
          swing: u.attackAnim > 0 ? 1 - u.attackAnim / 0.2 : 0,
          cast: u.castAnim > 0 ? 1 - u.castAnim / 0.22 : 0,
          time: this.time,
          flash: u.hitFlash > 0,
        });
      }
      if (u.invuln > 0) {
        ctx.strokeStyle = "rgba(240, 217, 160, 0.8)";
        ctx.beginPath();
        ctx.arc(0, -18, 28, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      const bw = 66, bh = 8;
      const bx = u.x - bw / 2;
      const by = u.y - 92;
      ctx.fillStyle = "#14110c";
      ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
      const ally = this.config.mode === "team" && u.team === this.player().team;
      ctx.fillStyle = u.isPlayer || ally ? "#3dbe4a" : "#d05050";
      ctx.fillRect(bx, by, bw * clamp(u.hp / u.maxHp, 0, 1), bh);
      ctx.strokeStyle = "rgba(255,230,170,0.35)";
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = u.isPlayer ? "#9dffb0" : "#f0e6d0";
      ctx.font = '12px "Microsoft YaHei", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText(u.name, u.x, by - 4);
      if (u.statuses.stun > 0) this.tag(ctx, u, "眩晕");
      else if (u.statuses.hex > 0) this.tag(ctx, u, "变羊");
      else if (u.statuses.bkb > 0) this.tag(ctx, u, "魔免");
    }

    tag(ctx, u, text) {
      ctx.fillStyle = "#ffe08a";
      ctx.font = 'bold 11px "Microsoft YaHei", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText(text, u.x, u.y + 28);
    }

    drawCreep(ctx, c) {
      ctx.save();
      ctx.translate(c.x, c.y);
      R.drawCreepModel(ctx, c, this.time);
      ctx.restore();
      const w = c.kind === "boss" ? 64 : 34;
      ctx.fillStyle = "#1a100c";
      ctx.fillRect(c.x - w / 2, c.y - (c.kind === "boss" ? 52 : 34), w, 5);
      ctx.fillStyle = "#c07040";
      ctx.fillRect(c.x - w / 2, c.y - (c.kind === "boss" ? 52 : 34), w * clamp(c.hp / c.maxHp, 0, 1), 5);
    }

    drawProj(ctx, p) {
      ctx.save();
      if (p.kind === "hook") {
        ctx.strokeStyle = "#c8b48a";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(p.ox, p.oy);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.strokeStyle = "#efe2b0";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 8, 0.2, Math.PI * 1.4);
        ctx.stroke();
      } else if (p.kind === "hammer") {
        ctx.translate(p.x, p.y);
        ctx.rotate(this.time * 14);
        ctx.fillStyle = "#9ec4ff";
        ctx.fillRect(-8, -5, 16, 10);
        ctx.fillStyle = "#d8e8ff";
        ctx.fillRect(-3, -10, 6, 20);
      } else if (p.kind === "slave" || p.kind === "shock" || p.kind === "impale" || p.kind === "wave") {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.r, p.r * 0.55, Math.atan2(p.vy, p.vx), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = p.color || "#fff";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r || 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.arc(p.x, p.y, (p.r || 5) + 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }

    drawEffect(ctx, fx) {
      if (fx.type === "ring") {
        const k = 1 - fx.t / (fx.max || 0.42);
        ctx.globalAlpha = clamp(fx.t / (fx.max || 0.42), 0, 1);
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, fx.r * (0.35 + k * 0.75), 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha *= 0.22;
        ctx.fillStyle = fx.color;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, fx.r * (0.35 + k * 0.75), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (fx.type === "beam") {
        ctx.globalAlpha = clamp(fx.t / (fx.max || 0.22), 0, 1);
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = Math.max(5, fx.w);
        ctx.shadowColor = fx.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(fx.x1, fx.y1 - 16);
        ctx.lineTo(fx.x2, fx.y2 - 16);
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      } else if (fx.type === "jagged") {
        ctx.globalAlpha = clamp(fx.t / 0.2, 0, 1);
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(fx.x1, fx.y1 - 16);
        const segs = 6;
        for (let i = 1; i < segs; i++) {
          const t = i / segs;
          ctx.lineTo(lerp(fx.x1, fx.x2, t) + rand(-10, 10), lerp(fx.y1, fx.y2, t) - 16 + rand(-10, 10));
        }
        ctx.lineTo(fx.x2, fx.y2 - 16);
        ctx.stroke();
        ctx.globalAlpha = 1;
      } else if (fx.type === "slash") {
        ctx.globalAlpha = clamp(fx.t / 0.18, 0, 1);
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y - 12, 22, fx.facing - 0.9, fx.facing + 0.7);
        ctx.stroke();
        ctx.globalAlpha = 1;
      } else if (fx.type === "delay") {
        ctx.strokeStyle = fx.color;
        ctx.globalAlpha = 0.75;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, fx.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = fx.color;
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (fx.type === "hole") {
        const g = ctx.createRadialGradient(fx.x, fx.y, 10, fx.x, fx.y, fx.r);
        g.addColorStop(0, "rgba(10,0,20,0.85)");
        g.addColorStop(0.6, "rgba(60,20,110,0.45)");
        g.addColorStop(1, "rgba(80,40,160,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, fx.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (fx.type === "ship") {
        ctx.strokeStyle = "rgba(122, 208, 200, 0.75)";
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(fx.x, fx.y);
        ctx.lineTo(fx.tx, fx.ty);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    drawMinimap() {
      const ctx = this.mctx;
      const s = 148 / WORLD;
      ctx.fillStyle = "#10160e";
      ctx.fillRect(0, 0, 148, 148);
      ctx.drawImage(this.terrain, 0, 0, WORLD, WORLD, 0, 0, 148, 148);
      for (const g of this.ground) {
        ctx.fillStyle = RARITY[ITEM[g.itemId].rarity];
        ctx.fillRect(g.x * s - 1.5, g.y * s - 1.5, 3, 3);
      }
      for (const h of this.heroes) {
        if (!h.alive) continue;
        ctx.fillStyle = h.isPlayer ? "#f0d9a0" : this.config.mode === "team" && h.team === 0 ? "#5dbe4a" : "#e06060";
        ctx.beginPath();
        ctx.arc(h.x * s, h.y * s, h.isPlayer ? 3.2 : 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      const vw = (this.viewW / this.zoom) * s;
      const vh = (this.viewH / this.zoom) * s;
      ctx.strokeStyle = "#f0d9a0";
      ctx.strokeRect(this.cam.x * s - vw / 2, this.cam.y * s - vh / 2, vw, vh);
    }

    swapHero() {
      const p = this.player();
      const idx = HEROES.findIndex((h) => h.id === p.hero.id);
      const next = HEROES[(idx + 1) % HEROES.length];
      p.hero = next;
      this.recalc(p);
      p.hp = Math.min(p.hp, p.maxHp);
      this.showAnnounce("切换英雄：" + next.name);
    }
  }

  const audio = new AudioBus();
  const lobby = $("lobby");
  const gameEl = $("game");
  const view = $("view");
  const minimap = $("minimap");
  const state = { heroId: HEROES[0].id, skills: [null, null, null, null], mode: "ffa", mana: "inf", itemcd: "zero", move: "mouse" };
  let game = null;
  let lastWinner = "";

  function paintIcon(skillOrItem, size) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    if (skillOrItem.mana != null) R.drawSkillIcon(c, skillOrItem);
    else R.drawItemIcon(c, skillOrItem);
    return c;
  }

  function renderHeroRow() {
    const row = $("hero-row");
    row.innerHTML = "";
    for (const h of HEROES) {
      const card = document.createElement("div");
      card.className = "hero-card" + (h.id === state.heroId ? " sel" : "");
      const canvas = document.createElement("canvas");
      canvas.width = 88;
      canvas.height = 88;
      R.drawPortrait(canvas, h.id);
      card.appendChild(canvas);
      const nm = document.createElement("div");
      nm.className = "nm";
      nm.textContent = h.name;
      const at = document.createElement("div");
      at.className = "at";
      at.textContent = h.attr + " · " + h.title;
      card.appendChild(nm);
      card.appendChild(at);
      card.onclick = () => {
        state.heroId = h.id;
        renderHeroRow();
      };
      row.appendChild(card);
    }
  }

  function renderLoadout() {
    const box = $("loadout");
    box.innerHTML = "";
    const keys = ["Q", "W", "E", "R"];
    state.skills.forEach((id, i) => {
      const slot = document.createElement("div");
      slot.className = "slot" + (id ? " filled" : "") + (i === 3 ? " ult" : "");
      const skill = id ? SKILL[id] : null;
      slot.innerHTML = `<div class="k">${keys[i]}${i === 3 ? " · 终极技能" : " · 基础技能"}</div>
        <div class="n">${skill ? skill.name : "空槽"}</div>
        <div class="d">${skill ? skill.desc : "点击下方技能填入"}</div>`;
      slot.onclick = () => {
        state.skills[i] = null;
        renderLoadout();
        renderPools();
        refreshStart();
      };
      box.appendChild(slot);
    });
  }

  function fillSkill(id) {
    if (!SKILL[id] || state.skills.includes(id)) return;
    if (ULTS.some((s) => s.id === id)) state.skills[3] = id;
    else {
      const empty = state.skills.slice(0, 3).findIndex((s) => !s);
      if (empty >= 0) state.skills[empty] = id;
      else state.skills[2] = id;
    }
    renderLoadout();
    renderPools();
    refreshStart();
  }

  function renderPools() {
    const fill = (el, list) => {
      el.innerHTML = "";
      for (const skill of list) {
        const card = document.createElement("div");
        card.className = "skill-card" + (state.skills.includes(skill.id) ? " on" : "");
        const top = document.createElement("div");
        top.className = "top";
        const glyph = document.createElement("div");
        glyph.className = "glyph";
        glyph.appendChild(paintIcon(skill, 32));
        const nm = document.createElement("div");
        nm.className = "nm";
        nm.textContent = skill.name;
        top.appendChild(glyph);
        top.appendChild(nm);
        const ds = document.createElement("div");
        ds.className = "ds";
        ds.textContent = skill.desc;
        card.appendChild(top);
        card.appendChild(ds);
        card.onclick = () => fillSkill(skill.id);
        el.appendChild(card);
      }
    };
    fill($("basic-pool"), BASICS);
    fill($("ult-pool"), ULTS);
  }

  function randomSkills() {
    const pool = BASICS.map((s) => s.id);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    state.skills = [pool[0], pool[1], pool[2], pick(ULTS).id];
    renderLoadout();
    renderPools();
    refreshStart();
  }
  function refreshStart() {
    $("btn-start").disabled = state.skills.some((s) => !s);
  }
  function readOptions() {
    state.mode = $("opt-mode").value;
    state.mana = $("opt-mana").value;
    state.itemcd = $("opt-itemcd").value;
    state.move = $("opt-move").value;
  }

  function startMatch(reroll) {
    audio.resume();
    readOptions();
    if (reroll || state.skills.some((s) => !s)) randomSkills();
    if (state.skills.some((s) => !s)) return;
    lobby.classList.add("hidden");
    gameEl.classList.remove("hidden");
    $("scoreboard").classList.add("hidden");
    $("endscreen").classList.add("hidden");
    lastWinner = "";
    $("mode-label").textContent = state.mode === "team" ? "3v3 团战" : "大乱斗";
    if (!game) {
      game = new Game(view, minimap, audio);
      game.onHud = updateHud;
    }
    game.start({
      heroId: state.heroId,
      skills: state.skills.slice(),
      mode: state.mode,
      infiniteMana: state.mana === "inf",
      itemZero: state.itemcd === "zero",
      wasd: true,
    });
    buildHudSlots();
    window.__OMG = {
      game,
      state,
      cast: (i) => game.castSkill(game.player(), i, game.player().x + 80, game.player().y),
      give: (id) => {
        const p = game.player();
        const i = p.items.findIndex((s) => !s);
        if (i >= 0) {
          p.items[i] = id;
          game.recalc(p);
        }
      },
    };
  }

  function buildHudSlots() {
    const skills = $("skills");
    skills.innerHTML = "";
    ["Q", "W", "E", "R"].forEach((key, i) => {
      const el = document.createElement("div");
      el.className = "sk" + (i === 3 ? " ult" : "");
      el.innerHTML = `<span class="hk">${key}</span><canvas class="icon" width="34" height="34"></canvas><span class="nm"></span><span class="cd">0s</span>`;
      el.onmouseenter = (e) => showSkillTip(e, i);
      el.onmouseleave = hideTip;
      el.onclick = () => game && game.castSkill(game.player(), i, game.mouse.wx, game.mouse.wy);
      skills.appendChild(el);
    });
    const items = $("items");
    items.innerHTML = "";
    for (let i = 0; i < 6; i++) {
      const el = document.createElement("div");
      el.className = "it empty";
      el.innerHTML = `<span class="hk">${i + 1}</span><canvas class="icon" width="28" height="28"></canvas><span class="cd"></span>`;
      el.onmouseenter = (e) => showItemTip(e, i);
      el.onmouseleave = hideTip;
      el.onclick = () => {
        if (!game) return;
        const p = game.player();
        if (game.selectedItem >= 0 && game.selectedItem !== i) {
          game.swapItems(p, game.selectedItem, i);
          game.selectedItem = -1;
        } else if (p.items[i]) {
          game.selectedItem = i;
          game.useItem(p, i, game.mouse.wx, game.mouse.wy);
        }
      };
      el.oncontextmenu = (e) => {
        e.preventDefault();
        if (game) game.dropItem(game.player(), i);
      };
      items.appendChild(el);
    }
  }

  function showSkillTip(e, i) {
    if (!game) return;
    const skill = SKILL[game.player().skills[i]];
    if (!skill) return;
    const tip = $("tooltip");
    tip.classList.remove("hidden");
    tip.innerHTML = `<b>${skill.name}</b><br>${skill.desc}<br>冷却：0 秒 · 蓝耗：${game.config.infiniteMana ? "无限蓝量" : skill.mana}`;
    tip.style.left = e.clientX + 12 + "px";
    tip.style.top = e.clientY - 70 + "px";
  }
  function showItemTip(e, i) {
    if (!game) return;
    const id = game.player().items[i];
    const it = id ? ITEM[id] : null;
    const tip = $("tooltip");
    tip.classList.remove("hidden");
    tip.innerHTML = it
      ? `<b>${it.name}</b><br>${it.desc}<br>${it.active ? "主动物品 · 按 " + (i + 1) + " 使用" : "被动物品"}<br>右键丢弃，点击后可与其他格子交换`
      : "空物品栏";
    tip.style.left = e.clientX + 12 + "px";
    tip.style.top = e.clientY - 80 + "px";
  }
  function hideTip() {
    $("tooltip").classList.add("hidden");
  }

  function updateHud(g) {
    const p = g.player();
    $("hero-name").textContent = p.hero.name;
    $("hp-fill").style.width = Math.max(0, (p.hp / p.maxHp) * 100) + "%";
    $("mp-fill").style.width = Math.max(0, (p.mp / p.maxMp) * 100) + "%";
    $("hp-text").textContent = `${Math.max(0, Math.round(p.hp))} / ${Math.round(p.maxHp)}`;
    $("mp-text").textContent = g.config.infiniteMana ? "无限蓝量" : `${Math.round(p.mp)} / ${Math.round(p.maxMp)}`;
    $("st-dmg").textContent = Math.round(p.dmg);
    $("st-armor").textContent = Math.round(p.armor);
    $("st-ms").textContent = Math.round(p.ms);
    const flags = [];
    if (!p.alive) flags.push("复活 " + p.respawn.toFixed(1));
    if (p.statuses.stun > 0) flags.push("眩晕");
    if (p.statuses.hex > 0) flags.push("变羊");
    if (p.statuses.bkb > 0) flags.push("魔免");
    if (p.statuses.mail > 0) flags.push("刃甲");
    if (p.statuses.slow > 0) flags.push("减速");
    $("st-status").textContent = flags.join(" · ");
    $("k-k").textContent = p.kills;
    $("k-d").textContent = p.deaths;
    $("k-a").textContent = p.assists;
    const m = Math.floor(g.time / 60);
    const s = Math.floor(g.time % 60);
    $("clock").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")} · ${g.fps} FPS`;

    const skillEls = $("skills").children;
    for (let i = 0; i < 4; i++) {
      const skill = SKILL[p.skills[i]];
      const el = skillEls[i];
      if (!skill || !el) continue;
      const canvas = el.querySelector("canvas");
      if (canvas.dataset.id !== skill.id) {
        canvas.dataset.id = skill.id;
        R.drawSkillIcon(canvas, skill);
      }
      el.querySelector(".nm").textContent = skill.name;
      el.querySelector(".cd").textContent = p.castLock > 0.02 ? p.castLock.toFixed(2) : "0s";
    }
    const itemEls = $("items").children;
    for (let i = 0; i < 6; i++) {
      const el = itemEls[i];
      const id = p.items[i];
      const it = id ? ITEM[id] : null;
      el.classList.toggle("empty", !it);
      el.classList.toggle("r-rare", it?.rarity === "rare");
      el.classList.toggle("r-epic", it?.rarity === "epic");
      el.classList.toggle("r-legendary", it?.rarity === "legendary");
      const canvas = el.querySelector("canvas");
      if ((canvas.dataset.id || "") !== (id || "")) {
        canvas.dataset.id = id || "";
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (it) R.drawItemIcon(canvas, it);
      }
      const cd = p.itemCds?.[i] || 0;
      el.querySelector(".cd").textContent = it && it.active ? (cd > 0.05 ? cd.toFixed(1) : g.config.itemZero ? "0s" : "") : "";
      el.style.outline = g.selectedItem === i ? "1px solid #f0d9a0" : "none";
    }

    const feed = $("killfeed");
    const html = g.killfeed.map((k) => `<div class="kf">${k.text}</div>`).join("");
    if (feed.innerHTML !== html) feed.innerHTML = html;

    const board = $("scoreboard");
    if (!board.classList.contains("hidden")) {
      const rows = [...g.heroes].sort((a, b) => b.kills - a.kills).map((h) => {
        const names = h.skills.map((id) => SKILL[id].name).join(" / ");
        return `<tr class="${h.isPlayer ? "me" : ""}"><td>${h.name}</td><td>${h.hero.name}</td><td>${h.kills}</td><td>${h.deaths}</td><td>${h.assists}</td><td>${names}</td></tr>`;
      }).join("");
      board.innerHTML = `<table><thead><tr><th>玩家</th><th>英雄</th><th>击杀</th><th>死亡</th><th>助攻</th><th>OMG 技能</th></tr></thead><tbody>${rows}</tbody></table>`;
    }

    const tip = $("tooltip");
    if (g.hoverGround) {
      const it = ITEM[g.hoverGround.itemId];
      tip.classList.remove("hidden");
      tip.innerHTML = `<b style="color:${RARITY[it.rarity]}">${it.name}</b><br>${it.desc}<br>走近自动拾取，满栏按 F 替换`;
      tip.style.left = g.mouse.x + 16 + "px";
      tip.style.top = g.mouse.y + 16 + "px";
    } else if (tip.innerHTML.includes("走近自动拾取")) tip.classList.add("hidden");

    const prompt = $("swap-prompt");
    const nearFull = g.nearbyFullItem(p);
    if (nearFull) {
      prompt.classList.remove("hidden");
      prompt.textContent = "物品栏已满 · 按 F 替换最弱装备为 " + ITEM[nearFull.itemId].name;
    } else prompt.classList.add("hidden");

    const portrait = $("portrait");
    if (portrait.dataset.hero !== p.hero.id) {
      portrait.dataset.hero = p.hero.id;
      R.drawPortrait(portrait, p.hero.id);
    }

    const end = $("endscreen");
    if (g.ended) {
      end.classList.remove("hidden");
      $("end-title").textContent = g.winner;
      if (lastWinner !== g.winner) {
        lastWinner = g.winner;
        g.pushFeed(g.winner);
      }
    } else end.classList.add("hidden");
  }

  function backToLobby() {
    if (game) game.stop();
    gameEl.classList.add("hidden");
    lobby.classList.remove("hidden");
    hideTip();
  }

  $("btn-random").onclick = () => {
    audio.resume();
    randomSkills();
  };
  $("btn-clear").onclick = () => {
    state.skills = [null, null, null, null];
    renderLoadout();
    renderPools();
    refreshStart();
  };
  $("btn-start").onclick = () => startMatch(false);
  $("btn-reroll").onclick = () => startMatch(true);
  $("btn-restart").onclick = () => startMatch(false);
  $("btn-lobby").onclick = backToLobby;
  $("btn-end-reroll").onclick = () => startMatch(true);
  $("btn-end-restart").onclick = () => startMatch(false);
  $("btn-end-lobby").onclick = backToLobby;
  $("btn-hero").onclick = () => game && game.swapHero();
  $("btn-mute").onclick = () => {
    audio.setMuted(!audio.muted);
    $("btn-mute").textContent = audio.muted ? "音效：关" : "音效：开";
  };

  renderHeroRow();
  renderLoadout();
  renderPools();
  refreshStart();
  randomSkills();
})();
