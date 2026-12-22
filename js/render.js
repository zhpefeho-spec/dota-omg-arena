/* Original procedural art. No third-party Warcraft/DotA assets. */
(function (global) {
  const HERO_LOOK = {
    jugg: { body: "#b4332a", trim: "#f0c14a", skin: "#c99662", cloth: "#5a1410", bulk: 1.02, weapon: "blades" },
    sf: { body: "#4a2868", trim: "#c8a0ff", skin: "#9a84b0", cloth: "#1a1024", bulk: 0.96, weapon: "claws" },
    pudge: { body: "#7a8a4a", trim: "#8c3b30", skin: "#b3a384", cloth: "#3a2418", bulk: 1.28, weapon: "hook" },
    cm: { body: "#3a78aa", trim: "#d8f4ff", skin: "#f0d8c8", cloth: "#1d4e78", bulk: 0.92, weapon: "staff" },
    lina: { body: "#d05028", trim: "#ffb060", skin: "#f0c8a0", cloth: "#6a1808", bulk: 0.94, weapon: "staff" },
    axe: { body: "#b43a32", trim: "#d0a060", skin: "#c09070", cloth: "#3a1010", bulk: 1.16, weapon: "axe" },
    am: { body: "#4a48c8", trim: "#c0b8ff", skin: "#c8b8e8", cloth: "#1a1840", bulk: 0.98, weapon: "blades" },
    sven: { body: "#3a68a8", trim: "#d8e0ee", skin: "#d0b090", cloth: "#1a2848", bulk: 1.14, weapon: "greatsword" },
    zeus: { body: "#d0b84a", trim: "#fff0a0", skin: "#f0d8b0", cloth: "#3a4a88", bulk: 1.04, weapon: "staff" },
    void: { body: "#5a48a0", trim: "#d8c0ff", skin: "#7a68b8", cloth: "#201838", bulk: 1.0, weapon: "blades" },
  };

  function rr(c, x, y, w, h, r) {
    const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.lineTo(x + w - rad, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad);
    c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad);
    c.quadraticCurveTo(x, y, x + rad, y);
    c.closePath();
  }

  function lookOf(id) {
    return HERO_LOOK[id] || HERO_LOOK.jugg;
  }

  function drawHeroModel(c, heroId, opts) {
    const look = lookOf(heroId);
    const flash = !!opts.flash;
    const main = flash ? "#fff" : look.body;
    const trim = flash ? "#fff" : look.trim;
    const skin = flash ? "#fff" : look.skin;
    const cloth = flash ? "#eee" : look.cloth;
    const walk = opts.walk || 0;
    const swing = opts.swing || 0;
    const cast = opts.cast || 0;
    const t = opts.time || 0;
    const moving = !!opts.moving;
    const stride = moving ? Math.sin(walk) * 5.4 : 0;
    const bob = moving ? Math.abs(Math.sin(walk)) * 2.6 : Math.sin(t * 2.7) * 1.15;
    const arm = swing > 0 ? Math.sin(swing * Math.PI) * 1.35 : cast > 0 ? -0.7 * Math.sin(cast * Math.PI) : moving ? Math.sin(walk) * 0.28 : 0;
    const bulk = look.bulk;

    c.save();
    c.translate(0, 10 - bob);

    if (heroId === "sf") {
      const sway = Math.sin(t * 3.4 + walk) * 4;
      c.fillStyle = flash ? "#fff" : "#2a1840";
      c.beginPath();
      c.moveTo(-6, -28);
      c.quadraticCurveTo(-28 + sway, -18, -26 + sway, 2);
      c.quadraticCurveTo(-12, -8, -4, -16);
      c.closePath();
      c.fill();
      c.beginPath();
      c.moveTo(6, -28);
      c.quadraticCurveTo(26 - sway, -16, 24 - sway, 4);
      c.quadraticCurveTo(12, -6, 4, -16);
      c.closePath();
      c.fill();
    }
    if (heroId === "cm" || heroId === "lina" || heroId === "zeus") {
      const sway = Math.sin(t * 3.2 + walk) * 2.4;
      c.fillStyle = cloth;
      c.beginPath();
      c.moveTo(-8, -26);
      c.quadraticCurveTo(-16 + sway, -8, -14 + sway, 4);
      c.lineTo(12, 4);
      c.quadraticCurveTo(14, -10, 8, -26);
      c.closePath();
      c.fill();
      c.strokeStyle = "#140f0a";
      c.lineWidth = 1.4;
      c.stroke();
    }

    for (const [lx, side] of [[-7.2 * bulk - stride * 0.62, -1], [1.2 + stride * 0.62, 1]]) {
      rr(c, lx, -15, 7.4 * bulk, 13.5, 3);
      c.fillStyle = flash ? "#fff" : "#2c261f";
      c.fill();
      c.strokeStyle = "#120f0b";
      c.lineWidth = 1.5;
      c.stroke();
      rr(c, lx - (side < 0 ? 1 : 0.4), -5.2, 9.4, 5.4, 2);
      c.fillStyle = flash ? "#fff" : "#4a3522";
      c.fill();
      c.stroke();
    }

    const bw = 10.6 * bulk;
    const bh = heroId === "pudge" ? 16 : 18.5;
    rr(c, -bw, -12 - bh, bw * 2, bh + 4, 6);
    c.fillStyle = heroId === "pudge" ? skin : main;
    c.fill();
    c.strokeStyle = "#14100b";
    c.lineWidth = 2;
    c.stroke();

    if (heroId === "pudge") {
      rr(c, -9, -26, 18, 15, 4);
      c.fillStyle = flash ? "#fff" : "#8c3b30";
      c.fill();
      c.stroke();
      c.strokeStyle = flash ? "#fff" : "#d8c8a0";
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(-6, -22);
      c.lineTo(6, -16);
      c.moveTo(5, -23);
      c.lineTo(-5, -15);
      c.stroke();
    } else {
      c.fillStyle = trim;
      c.beginPath();
      c.moveTo(-bw + 3, -12 - bh + 3);
      c.lineTo(bw - 3, -12 - bh + 3);
      c.lineTo(bw - 5, -14);
      c.lineTo(0, -9);
      c.lineTo(-bw + 5, -14);
      c.closePath();
      c.fill();
    }
    c.fillStyle = flash ? "#fff" : "#261b12";
    c.fillRect(-bw, -14, bw * 2, 4);
    c.fillStyle = flash ? "#fff" : "#f2c14e";
    c.fillRect(-3, -14.5, 6, 5);

    const py = -12 - bh + 4;
    for (const s of [-1, 1]) {
      const px = s * (bw + 1.6);
      c.beginPath();
      c.ellipse(px, py, 7.2 * bulk, 6, s * 0.22, 0, Math.PI * 2);
      c.fillStyle = heroId === "pudge" ? skin : main;
      c.fill();
      c.strokeStyle = "#14100b";
      c.lineWidth = 1.6;
      c.stroke();
      c.beginPath();
      c.arc(px, py - 1, 3.4, 0, Math.PI * 2);
      c.fillStyle = trim;
      c.fill();
    }

    const hy = -12 - bh - 8;
    c.fillStyle = skin;
    c.fillRect(-4, hy + 4, 8, 6);
    c.beginPath();
    c.ellipse(1, hy, 8.5, 9.1, 0, 0, Math.PI * 2);
    c.fillStyle = heroId === "void" ? (flash ? "#fff" : "#584499") : skin;
    c.fill();
    c.strokeStyle = "#14100b";
    c.lineWidth = 1.7;
    c.stroke();

    if (heroId === "jugg") {
      c.fillStyle = flash ? "#fff" : "#1a1412";
      c.beginPath();
      c.arc(0, hy - 8, 4.1, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = flash ? "#fff" : "#d93221";
      c.fillRect(-7, hy - 7, 15, 3.4);
      c.fillStyle = flash ? "#fff" : "#f0d9a0";
      c.beginPath();
      c.moveTo(-7, hy + 1);
      c.lineTo(9, hy + 1);
      c.lineTo(6, hy + 8);
      c.lineTo(-4, hy + 8);
      c.closePath();
      c.fill();
    } else if (heroId === "sf") {
      c.fillStyle = flash ? "#fff" : "#1a1024";
      c.beginPath();
      c.moveTo(-8, hy + 2);
      c.lineTo(-2, hy - 14);
      c.lineTo(2, hy - 6);
      c.lineTo(8, hy - 15);
      c.lineTo(9, hy + 3);
      c.closePath();
      c.fill();
      c.fillStyle = flash ? "#fff" : "#ff6ad5";
      c.beginPath();
      c.arc(0.4, hy - 1, 1.7, 0, Math.PI * 2);
      c.arc(5.6, hy - 1, 1.7, 0, Math.PI * 2);
      c.fill();
    } else if (heroId === "pudge") {
      c.fillStyle = flash ? "#fff" : "#6a5a38";
      c.fillRect(-8, hy - 4, 17, 4);
      c.fillStyle = flash ? "#fff" : "#2a2010";
      c.fillRect(-6, hy + 3, 12, 2);
    } else if (heroId === "cm") {
      c.fillStyle = flash ? "#fff" : "#d8f4ff";
      c.beginPath();
      c.moveTo(-8, hy - 1);
      c.lineTo(-6, hy - 12);
      c.lineTo(-1, hy - 6);
      c.lineTo(2, hy - 14);
      c.lineTo(6, hy - 6);
      c.lineTo(10, hy - 11);
      c.lineTo(8, hy - 1);
      c.closePath();
      c.fill();
    } else if (heroId === "lina") {
      c.fillStyle = flash ? "#fff" : "#ff7a28";
      c.beginPath();
      c.moveTo(-8, hy);
      c.quadraticCurveTo(-12, hy - 16, -2, hy - 10);
      c.quadraticCurveTo(2, hy - 20, 8, hy - 8);
      c.quadraticCurveTo(14, hy - 14, 9, hy + 1);
      c.closePath();
      c.fill();
    } else if (heroId === "axe") {
      c.fillStyle = flash ? "#fff" : "#3a1010";
      c.beginPath();
      c.moveTo(-3, hy - 6);
      c.lineTo(0, hy - 18);
      c.lineTo(4, hy - 6);
      c.closePath();
      c.fill();
      c.fillStyle = flash ? "#fff" : "#d0a060";
      c.fillRect(-7, hy + 2, 15, 3);
    } else if (heroId === "am") {
      c.fillStyle = flash ? "#fff" : "#2a2868";
      c.beginPath();
      c.moveTo(-8, hy + 1);
      c.lineTo(-3, hy - 12);
      c.lineTo(8, hy - 4);
      c.lineTo(7, hy + 3);
      c.closePath();
      c.fill();
      c.fillStyle = flash ? "#fff" : "#9ad0ff";
      c.beginPath();
      c.arc(1, hy - 1, 1.6, 0, Math.PI * 2);
      c.arc(5.6, hy - 1, 1.6, 0, Math.PI * 2);
      c.fill();
    } else if (heroId === "sven") {
      c.fillStyle = flash ? "#fff" : "#d8e0ee";
      rr(c, -8, hy - 8, 17, 12, 3);
      c.fill();
      c.stroke();
      c.fillStyle = flash ? "#fff" : "#1a2848";
      c.fillRect(-6, hy - 2, 13, 3.2);
    } else if (heroId === "zeus") {
      c.fillStyle = flash ? "#fff" : "#f4f0e0";
      c.beginPath();
      c.ellipse(1, hy + 6, 8, 6, 0, 0, Math.PI);
      c.fill();
      c.fillStyle = flash ? "#fff" : "#fff0a0";
      c.beginPath();
      c.moveTo(-7, hy - 2);
      c.lineTo(-4, hy - 12);
      c.lineTo(0, hy - 5);
      c.lineTo(4, hy - 13);
      c.lineTo(8, hy - 2);
      c.closePath();
      c.fill();
    } else if (heroId === "void") {
      c.strokeStyle = flash ? "#fff" : "#e4c2ff";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(4, hy - 7);
      c.lineTo(5.4, hy + 6);
      c.stroke();
    }

    if (heroId !== "sf" && heroId !== "am" && heroId !== "void") {
      c.fillStyle = flash ? "#fff" : "#fff8d9";
      c.beginPath();
      c.arc(0.4, hy - 1, 1.7, 0, Math.PI * 2);
      c.arc(5.6, hy - 1, 1.7, 0, Math.PI * 2);
      c.fill();
    }

    c.save();
    c.translate(bw - 1, -20);
    c.rotate(-0.72 + arm);
    c.strokeStyle = "#14100b";
    c.lineWidth = 1.4;
    if (look.weapon === "blades") {
      c.fillStyle = flash ? "#fff" : "#efe2b0";
      c.beginPath();
      c.moveTo(4, -2.4);
      c.lineTo(30, -1.2);
      c.lineTo(26, 3.6);
      c.lineTo(4, 2.4);
      c.closePath();
      c.fill();
      c.stroke();
    } else if (look.weapon === "greatsword") {
      c.fillStyle = flash ? "#fff" : "#cfd6e4";
      c.fillRect(2, -3.2, 34, 6.2);
      c.strokeRect(2, -3.2, 34, 6.2);
      c.fillStyle = flash ? "#fff" : "#8a6a32";
      c.fillRect(0, -6, 5, 12);
    } else if (look.weapon === "axe") {
      c.fillStyle = flash ? "#fff" : "#5c3c1e";
      c.fillRect(-2, -2, 24, 4);
      c.fillStyle = flash ? "#fff" : "#c5d0dc";
      c.beginPath();
      c.moveTo(16, -11);
      c.lineTo(28, -8);
      c.lineTo(28, 8);
      c.lineTo(16, 11);
      c.closePath();
      c.fill();
      c.stroke();
    } else if (look.weapon === "hook") {
      c.strokeStyle = flash ? "#fff" : "#c8b48a";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(18, -2);
      c.stroke();
      c.beginPath();
      c.arc(22, -6, 7, 0.2, Math.PI * 1.35);
      c.stroke();
    } else if (look.weapon === "claws") {
      c.strokeStyle = flash ? "#fff" : "#e0c8ff";
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(4, -6);
      c.lineTo(18, -10);
      c.moveTo(5, 0);
      c.lineTo(20, 0);
      c.moveTo(4, 6);
      c.lineTo(18, 10);
      c.stroke();
    } else {
      c.fillStyle = flash ? "#fff" : "#3b2a1c";
      c.fillRect(-2, -2, 28, 4);
      c.fillStyle = trim;
      c.beginPath();
      c.arc(26, 0, 5.6, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    }
    c.restore();

    if (heroId === "jugg" || heroId === "am" || heroId === "void") {
      c.save();
      c.translate(-bw + 1, -19);
      c.rotate(0.7 - arm * 0.5);
      c.fillStyle = flash ? "#fff" : "#efe2b0";
      c.beginPath();
      c.moveTo(-2, -2);
      c.lineTo(-22, -1);
      c.lineTo(-18, 3.4);
      c.lineTo(-2, 2.2);
      c.closePath();
      c.fill();
      c.strokeStyle = "#14100b";
      c.stroke();
      c.restore();
    }
    if (heroId === "axe") {
      c.save();
      c.translate(-bw + 1, -18);
      c.fillStyle = flash ? "#fff" : "#2f65bd";
      c.strokeStyle = flash ? "#fff" : "#f2c14e";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(0, -8);
      c.lineTo(7, -5);
      c.lineTo(6, 5);
      c.lineTo(0, 10);
      c.lineTo(-6, 5);
      c.lineTo(-7, -5);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();
    }
    c.restore();
  }

  function drawPortrait(canvas, heroId) {
    const ctx = canvas.getContext("2d");
    const look = lookOf(heroId);
    const g = ctx.createRadialGradient(canvas.width * 0.4, canvas.height * 0.32, 6, canvas.width / 2, canvas.height / 2, canvas.width * 0.7);
    g.addColorStop(0, look.body);
    g.addColorStop(1, "#0c100d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(canvas.width * 0.5, canvas.height * 0.92);
    const s = canvas.width / 52;
    ctx.scale(s, s);
    drawHeroModel(ctx, heroId, { walk: 0, swing: 0, time: 0.4 });
    ctx.restore();
  }

  function drawCreepModel(c, creep, time) {
    const boss = creep.kind === "boss";
    const bob = Math.sin(time * 3 + creep.x) * (boss ? 1.6 : 1.1);
    c.save();
    c.translate(0, -bob);
    c.fillStyle = "rgba(0,0,0,0.34)";
    c.beginPath();
    c.ellipse(4, 12, boss ? 28 : 14, boss ? 10 : 5.5, 0, 0, Math.PI * 2);
    c.fill();
    if (boss) {
      c.fillStyle = "#6a2420";
      rr(c, -22, -28, 44, 34, 10);
      c.fill();
      c.strokeStyle = "#1a0c0a";
      c.lineWidth = 2;
      c.stroke();
      c.fillStyle = "#8a3030";
      c.beginPath();
      c.ellipse(0, -30, 16, 13, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "#f0d080";
      c.beginPath();
      c.arc(-6, -32, 2.4, 0, Math.PI * 2);
      c.arc(6, -32, 2.4, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#3a1810";
      c.fillRect(-10, -24, 20, 4);
    } else {
      c.fillStyle = "#6a5430";
      rr(c, -10, -16, 20, 18, 6);
      c.fill();
      c.strokeStyle = "#1a140c";
      c.lineWidth = 1.5;
      c.stroke();
      c.fillStyle = "#c4a070";
      c.beginPath();
      c.ellipse(1, -20, 8, 7, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.fillStyle = "#2a2010";
      c.beginPath();
      c.arc(-2, -21, 1.4, 0, Math.PI * 2);
      c.arc(4, -21, 1.4, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  function drawSkillIcon(canvas, skill) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, skill.color);
    g.addColorStop(1, "#24180c");
    ctx.fillStyle = g;
    rr(ctx, 1, 1, w - 2, h - 2, 6);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,230,170,0.55)";
    ctx.stroke();
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.strokeStyle = "#fff6d8";
    ctx.fillStyle = "#fff6d8";
    ctx.lineWidth = 2.2;
    const id = skill.id;
    if (id === "blink" || id === "walk") {
      ctx.beginPath();
      ctx.arc(-4, 0, 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(8, -6);
      ctx.lineTo(8, 6);
      ctx.closePath();
      ctx.fill();
    } else if (id === "hook") {
      ctx.beginPath();
      ctx.arc(2, 1, 7, 0.2, Math.PI * 1.4);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-8, 6);
      ctx.lineTo(2, 1);
      ctx.stroke();
    } else if (id === "hammer") {
      ctx.fillRect(-2, -8, 4, 16);
      ctx.fillRect(-8, -9, 16, 6);
    } else if (id === "nova" || id === "frost" || id === "frostbite" || id === "freezing") {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 9, Math.sin(a) * 9);
        ctx.stroke();
      }
    } else if (id === "flame" || id === "slave" || id === "sun") {
      ctx.beginPath();
      ctx.moveTo(0, 8);
      ctx.quadraticCurveTo(-8, 0, -2, -8);
      ctx.quadraticCurveTo(0, -2, 3, -9);
      ctx.quadraticCurveTo(10, 0, 0, 8);
      ctx.fill();
    } else if (id === "chain" || id === "laser" || id === "laguna" || id === "finger") {
      ctx.beginPath();
      ctx.moveTo(-8, 6);
      ctx.lineTo(-2, -2);
      ctx.lineTo(1, 2);
      ctx.lineTo(8, -7);
      ctx.stroke();
    } else if (id === "impale" || id === "shock") {
      ctx.beginPath();
      ctx.moveTo(-8, 6);
      ctx.lineTo(-3, -7);
      ctx.lineTo(1, 4);
      ctx.lineTo(6, -8);
      ctx.stroke();
    } else if (id === "blackhole") {
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (id === "omni" || id === "strike") {
      ctx.beginPath();
      ctx.arc(0, 0, 8, -0.4, Math.PI * 1.2);
      ctx.stroke();
    } else {
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(skill.glyph || "技", 0, 1);
    }
    ctx.restore();
  }

  function drawItemIcon(canvas, item) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#16110c";
    rr(ctx, 1, 1, w - 2, h - 2, 5);
    ctx.fill();
    ctx.strokeStyle = item.color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = item.color;
    ctx.font = "bold 13px 'Microsoft YaHei', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(item.glyph, w / 2, h / 2 + 1);
  }

  function mulberry32(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildTerrain(world, riverY, highlands) {
    const canvas = document.createElement("canvas");
    canvas.width = world;
    canvas.height = world;
    const t = canvas.getContext("2d");
    const rand = mulberry32(90210);
    t.fillStyle = "#314626";
    t.fillRect(0, 0, world, world);
    const patches = ["#3d5630", "#2a3c20", "#465c32", "#3a4a26", "#4a4a2c", "#26381c"];
    for (let i = 0; i < 520; i++) {
      t.save();
      t.globalAlpha = 0.22;
      t.fillStyle = patches[(rand() * patches.length) | 0];
      t.beginPath();
      t.ellipse(rand() * world, rand() * world, 40 + rand() * 150, 28 + rand() * 110, rand() * Math.PI, 0, Math.PI * 2);
      t.fill();
      t.restore();
    }
    for (let i = 0; i < 2400; i++) {
      t.fillStyle = `rgba(${30 + rand() * 40},${50 + rand() * 50},${20 + rand() * 24},${0.12 + rand() * 0.2})`;
      t.fillRect(rand() * world, rand() * world, 2 + rand() * 5, 2 + rand() * 4);
    }

    t.strokeStyle = "rgba(118, 96, 62, 0.55)";
    t.lineWidth = 86;
    t.lineCap = "round";
    const lanes = [
      [420, 420, 1800, 1800],
      [3180, 420, 1800, 1800],
      [420, 3180, 1800, 1800],
      [3180, 3180, 1800, 1800],
      [1800, 280, 1800, 3320],
      [280, 1800, 3320, 1800],
    ];
    for (const [x1, y1, x2, y2] of lanes) {
      t.beginPath();
      t.moveTo(x1, y1);
      t.lineTo(x2, y2);
      t.stroke();
    }

    const river = () => {
      t.beginPath();
      t.moveTo(160, riverY(160));
      for (let x = 200; x <= 3440; x += 40) t.lineTo(x, riverY(x));
    };
    river();
    t.strokeStyle = "rgba(92, 76, 52, 0.82)";
    t.lineWidth = 228;
    t.stroke();
    river();
    t.strokeStyle = "rgba(58, 92, 58, 0.55)";
    t.lineWidth = 188;
    t.stroke();
    river();
    t.strokeStyle = "#1d5a74";
    t.lineWidth = 150;
    t.stroke();
    river();
    t.strokeStyle = "rgba(86, 168, 196, 0.42)";
    t.lineWidth = 78;
    t.stroke();
    river();
    t.strokeStyle = "rgba(190, 230, 240, 0.18)";
    t.lineWidth = 18;
    t.stroke();

    for (const h of highlands) {
      const g = t.createRadialGradient(h.x - 30, h.y - 24, 20, h.x, h.y, h.rx);
      g.addColorStop(0, "#4a5a34");
      g.addColorStop(1, "#2a3820");
      t.fillStyle = g;
      t.beginPath();
      t.ellipse(h.x, h.y, h.rx, h.ry, 0, 0, Math.PI * 2);
      t.fill();
      t.strokeStyle = "#1a2214";
      t.lineWidth = 14;
      t.stroke();
      t.strokeStyle = "rgba(190, 210, 140, 0.22)";
      t.lineWidth = 4;
      t.stroke();
    }

    const cx = 1800;
    const cy = 1800;
    const pg = t.createRadialGradient(cx - 28, cy - 24, 30, cx, cy, 310);
    pg.addColorStop(0, "#6e634c");
    pg.addColorStop(0.65, "#4d4636");
    pg.addColorStop(1, "#302b20");
    t.beginPath();
    t.arc(cx, cy, 300, 0, Math.PI * 2);
    t.fillStyle = pg;
    t.fill();
    t.strokeStyle = "#8b7a58";
    t.lineWidth = 10;
    t.stroke();
    t.strokeStyle = "rgba(20,16,10,0.4)";
    t.lineWidth = 2;
    for (const r of [110, 175, 235, 296]) {
      t.beginPath();
      t.arc(cx, cy, r, 0, Math.PI * 2);
      t.stroke();
    }

    t.strokeStyle = "#2b2419";
    t.lineWidth = 36;
    t.strokeRect(10, 10, world - 20, world - 20);
    t.strokeStyle = "#6e5c3e";
    t.lineWidth = 14;
    t.strokeRect(18, 18, world - 36, world - 36);
    return canvas;
  }

  function drawTree(c, tree) {
    c.save();
    c.translate(tree.x, tree.y);
    c.fillStyle = "rgba(0,0,0,0.38)";
    c.beginPath();
    c.ellipse(8, 12, tree.r * 0.95, tree.r * 0.38, 0.1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#4a3218";
    c.fillRect(-5, -8, 10, 22);
    c.fillStyle = "#3a2814";
    c.fillRect(-3, -8, 3, 22);
    const g = c.createRadialGradient(-8, -22, 4, 0, -14, tree.r + 2);
    g.addColorStop(0, "#5d8a40");
    g.addColorStop(0.5, "#2f5a2a");
    g.addColorStop(1, "#173016");
    c.fillStyle = g;
    c.beginPath();
    c.arc(0, -16, tree.r, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#3f7034";
    c.beginPath();
    c.arc(-tree.r * 0.32, -22, tree.r * 0.58, 0, Math.PI * 2);
    c.arc(tree.r * 0.34, -18, tree.r * 0.52, 0, Math.PI * 2);
    c.arc(0, -28, tree.r * 0.46, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "rgba(170, 210, 110, 0.22)";
    c.beginPath();
    c.arc(-tree.r * 0.18, -26, tree.r * 0.28, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawPillar(c, p) {
    c.save();
    c.translate(p.x, p.y);
    c.fillStyle = "rgba(0,0,0,0.36)";
    c.beginPath();
    c.ellipse(6, 16, 24, 9, 0, 0, Math.PI * 2);
    c.fill();
    const g = c.createLinearGradient(-14, -30, 14, 16);
    g.addColorStop(0, "#9a9284");
    g.addColorStop(1, "#5a5448");
    c.fillStyle = g;
    c.fillRect(-13, -30, 26, 46);
    c.fillStyle = "#b0a898";
    c.fillRect(-17, -36, 34, 10);
    c.fillStyle = "#4a463e";
    c.fillRect(-17, 12, 34, 8);
    c.restore();
  }

  function drawGroundItem(c, item, meta, rarityColor, time, hover) {
    const bob = Math.sin(time * 3.4 + item.bob) * 4;
    const col = rarityColor[meta.rarity];
    const beam = meta.rarity === "legendary" ? 128 : meta.rarity === "epic" ? 92 : 64;
    const grad = c.createLinearGradient(item.x, item.y - beam, item.x, item.y);
    grad.addColorStop(0, "rgba(255,255,255,0)");
    grad.addColorStop(1, col);
    c.fillStyle = grad;
    c.globalAlpha = 0.55;
    c.fillRect(item.x - 7, item.y - beam + bob, 14, beam);
    c.globalAlpha = 1;
    c.fillStyle = "rgba(0,0,0,0.38)";
    c.beginPath();
    c.ellipse(item.x, item.y + 12, 18, 7, 0, 0, Math.PI * 2);
    c.fill();
    c.save();
    c.shadowColor = col;
    c.shadowBlur = hover ? 16 : 10;
    c.strokeStyle = col;
    c.lineWidth = 2.4;
    c.beginPath();
    c.arc(item.x, item.y + bob, 17, 0, Math.PI * 2);
    c.stroke();
    c.restore();
    c.fillStyle = "#16110c";
    c.beginPath();
    c.arc(item.x, item.y + bob, 13.5, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = col;
    c.font = 'bold 14px "Microsoft YaHei", sans-serif';
    c.textAlign = "center";
    c.fillText(meta.glyph, item.x, item.y + 5 + bob);
    c.fillStyle = hover ? "#fff4c8" : "#f0e6c8";
    c.font = '12px "Microsoft YaHei", sans-serif';
    c.fillText(meta.name, item.x, item.y - 24 + bob);
  }

  global.OMGRender = {
    HERO_LOOK,
    rr,
    drawHeroModel,
    drawPortrait,
    drawCreepModel,
    drawSkillIcon,
    drawItemIcon,
    buildTerrain,
    drawTree,
    drawPillar,
    drawGroundItem,
  };
})(window);
