/*
 * New Year theme for Festival Themes.
 * Falling confetti and gold glitter, a thin string of gold and silver bulbs with tiny stars,
 * an alarm clock, a champagne bottle, a party popper, a bunch of balloons and a firework launcher.
 *   Clock      -> hands sweep to midnight, chimes, "Happy New Year <year>!"
 *   Champagne  -> the cork pops and flies, bubbles fizz out
 *   Popper     -> a big confetti burst
 *   Balloons   -> balloons float out; pop one for a surprise and a plane tows a banner across
 *   Fireworks  -> rockets whistle up and burst into colourful sparks
 * Sounds are synthesised with Web Audio and play only on click. All art is inline SVG.
 */
(function () {
	"use strict";
	var FT = window.FestivalThemes;
	if (!FT || !FT.defineTheme) return;
	var kit = FT.kit;
	var rand = kit.rand;
	var pick = kit.pick;

	/* In December we are counting down to next year. */
	var NOW = new Date();
	var YEAR = NOW.getMonth() === 11 ? NOW.getFullYear() + 1 : NOW.getFullYear();
	var GREETING = "Happy New Year " + YEAR + "!";

	var PARTY = ["#ffd54f", "#ff4081", "#40c4ff", "#69f0ae", "#e040fb", "#ff6e40", "#ffffff"];
	var BALLOON_COLORS = ["#e53935", "#1e88e5", "#fdd835", "#8e24aa", "#43a047", "#fb8c00", "#ec407a", "#00acc1"];
	var SPARK_PALETTES = [
		["#ffd54f", "#fff8e1", "#ffab00"],
		["#ff4081", "#ff80ab", "#ffffff"],
		["#40c4ff", "#80d8ff", "#e1f5fe"],
		["#69f0ae", "#b9f6ca", "#ffffff"],
		["#e040fb", "#ea80fc", "#ffd54f"],
		["#ff6e40", "#ffd180", "#ffffff"],
	];

	function ticks() {
		var out = "";
		for (var i = 0; i < 12; i++) {
			var a = (i * Math.PI) / 6;
			var r1 = i % 3 === 0 ? 20 : 22.5;
			out +=
				'<line x1="' + (40 + Math.sin(a) * r1).toFixed(1) + '" y1="' + (58 - Math.cos(a) * r1).toFixed(1) +
				'" x2="' + (40 + Math.sin(a) * 25).toFixed(1) + '" y2="' + (58 - Math.cos(a) * 25).toFixed(1) +
				'" stroke="#5d4037" stroke-width="' + (i % 3 === 0 ? 2.2 : 1.2) + '" stroke-linecap="round"/>';
		}
		return out;
	}

	var ART = {
		clock:
			'<svg viewBox="0 0 80 104" class="ft-svg">' +
			'<ellipse cx="40" cy="101" rx="28" ry="3" fill="rgba(0,0,0,.15)"/>' +
			'<path d="M20 84 L12 98 M60 84 L68 98" stroke="#b8860b" stroke-width="4" stroke-linecap="round"/>' +
			'<g class="ft-ny-bells"><path d="M14 30 Q10 14 26 12 Q30 22 22 32 Z" fill="#fbc02d" stroke="#c49000" stroke-width="1.2"/>' +
			'<path d="M66 30 Q70 14 54 12 Q50 22 58 32 Z" fill="#fbc02d" stroke="#c49000" stroke-width="1.2"/>' +
			'<path d="M40 22 V30" stroke="#b8860b" stroke-width="2.4"/><circle cx="40" cy="20" r="3" fill="#fbc02d"/></g>' +
			'<circle cx="40" cy="58" r="31" fill="#f9a825" stroke="#c49000" stroke-width="2"/>' +
			'<circle cx="40" cy="58" r="26" fill="#fffdf5"/>' +
			ticks() +
			'<text x="40" y="44" text-anchor="middle" font-family="Georgia,serif" font-size="7" font-weight="700" fill="#5d4037">12</text>' +
			'<g class="ft-ny-hour"><path d="M40 58 L40 43" stroke="#3e2723" stroke-width="3" stroke-linecap="round"/></g>' +
			'<g class="ft-ny-min"><path d="M40 58 L40 37" stroke="#3e2723" stroke-width="2" stroke-linecap="round"/></g>' +
			'<path d="M40 62 L40 68" stroke="#e53935" stroke-width="1"/>' +
			'<circle cx="40" cy="58" r="2.6" fill="#e53935"/>' +
			'<ellipse cx="30" cy="44" rx="8" ry="4" fill="#fff" opacity=".5" transform="rotate(-30 30 44)"/>' +
			"</svg>",

		bottle:
			'<svg viewBox="0 0 40 112" class="ft-svg">' +
			'<ellipse cx="20" cy="109" rx="15" ry="2.5" fill="rgba(0,0,0,.15)"/>' +
			'<g class="ft-ny-cork"><rect x="15.5" y="3" width="9" height="12" rx="3" fill="#d7b98e"/><path d="M15.5 10 h9 M17 3 v12 M23 3 v12" stroke="#a1887f" stroke-width=".8"/></g>' +
			'<path d="M15 16 L15 38 Q15 44 9 50 Q6 54 6 60 L6 104 Q6 108 10 108 L30 108 Q34 108 34 104 L34 60 Q34 54 31 50 Q25 44 25 38 L25 16 Z" fill="#1b5e20"/>' +
			'<path d="M14.5 13 L25.5 13 L25.5 32 Q20 35 14.5 32 Z" fill="#fbc02d"/>' +
			'<path d="M14.5 22 Q20 25 25.5 22 M14.5 27 Q20 30 25.5 27" stroke="#c49000" stroke-width="1" fill="none"/>' +
			'<rect x="8" y="66" width="24" height="22" rx="2" fill="#fff8e1" stroke="#fbc02d" stroke-width="1.5"/>' +
			'<text x="20" y="76" text-anchor="middle" font-family="Georgia,serif" font-size="5.5" font-weight="700" fill="#5d4037">CHEERS</text>' +
			'<text x="20" y="84" text-anchor="middle" font-family="Georgia,serif" font-size="6" font-weight="700" fill="#c49000">' + YEAR + "</text>" +
			'<path d="M10 56 Q9 80 10 100" stroke="#fff" stroke-width="2" opacity=".25" fill="none" stroke-linecap="round"/>' +
			"</svg>",

		popper:
			'<svg viewBox="0 0 50 66" class="ft-svg">' +
			'<ellipse cx="25" cy="63" rx="12" ry="2.4" fill="rgba(0,0,0,.15)"/>' +
			'<path d="M25 62 L9 16 L41 16 Z" fill="#7c4dff"/>' +
			'<path d="M23 56 L13 26 L19 26 L26 50 Z M28 46 L23 20 L30 20 L32 38 Z" fill="#ffd54f" opacity=".95"/>' +
			'<ellipse cx="25" cy="16" rx="16" ry="5" fill="#b388ff" stroke="#651fff" stroke-width="1"/>' +
			'<g class="ft-ny-streamers"><path d="M16 14 q-4 -8 2 -10 q5 -1 2 -4" stroke="#ff4081" stroke-width="2" fill="none" stroke-linecap="round"/>' +
			'<path d="M26 12 q2 -7 -2 -9" stroke="#40c4ff" stroke-width="2" fill="none" stroke-linecap="round"/>' +
			'<path d="M34 14 q5 -6 1 -10" stroke="#69f0ae" stroke-width="2" fill="none" stroke-linecap="round"/>' +
			'<circle cx="21" cy="6" r="1.6" fill="#ffd54f"/><circle cx="31" cy="4" r="1.4" fill="#ff6e40"/></g>' +
			"</svg>",

		balloons: (function () {
			var b = [
				[22, 26, "#e53935", -10],
				[44, 18, "#1e88e5", 0],
				[62, 30, "#fdd835", 10],
				[32, 46, "#8e24aa", -5],
				[54, 50, "#43a047", 6],
			];
			var out = '<svg viewBox="0 0 80 124" class="ft-svg"><ellipse cx="40" cy="121" rx="14" ry="2.5" fill="rgba(0,0,0,.15)"/>';
			b.forEach(function (p) {
				out += '<path d="M' + p[0] + " " + (p[1] + 17) + " Q" + (p[0] + p[3] * 0.6) + " " + (p[1] + 50) + ' 40 108" stroke="#9e9e9e" stroke-width=".9" fill="none"/>';
			});
			b.forEach(function (p, i) {
				out +=
					'<g class="ft-ny-balloon" style="--i:' + i + '"><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="11" ry="14" fill="' + p[2] + '"/>' +
					'<ellipse cx="' + (p[0] - 4) + '" cy="' + (p[1] - 5) + '" rx="3" ry="5" fill="#fff" opacity=".4"/>' +
					'<path d="M' + (p[0] - 2) + " " + (p[1] + 14) + " L" + (p[0] + 2) + " " + (p[1] + 14) + " L" + p[0] + " " + (p[1] + 17) + ' Z" fill="' + p[2] + '"/></g>';
			});
			return (
				out +
				'<rect x="32" y="106" width="16" height="13" rx="1.5" fill="#ff4081"/><rect x="38.5" y="106" width="3" height="13" fill="#ffd54f"/>' +
				'<path d="M40 106 q-5 -5 -8 -1 q3 3 8 1 q5 -5 8 -1 q-3 3 -8 1" fill="#ffd54f"/></svg>'
			);
		})(),

		launcher:
			'<svg viewBox="0 0 72 60" class="ft-svg">' +
			'<ellipse cx="36" cy="57" rx="30" ry="3" fill="rgba(0,0,0,.15)"/>' +
			'<g class="ft-ny-tubes">' +
			'<rect x="12" y="10" width="11" height="30" rx="2" fill="#e53935" transform="rotate(-10 17 40)"/><rect x="12" y="10" width="11" height="4" fill="#ffd54f" transform="rotate(-10 17 40)"/>' +
			'<rect x="30" y="4" width="12" height="36" rx="2" fill="#1e88e5"/><rect x="30" y="4" width="12" height="4" fill="#ffd54f"/>' +
			'<rect x="49" y="10" width="11" height="30" rx="2" fill="#43a047" transform="rotate(10 54 40)"/><rect x="49" y="10" width="11" height="4" fill="#ffd54f" transform="rotate(10 54 40)"/>' +
			'<path d="M36 4 V0" stroke="#5d4037" stroke-width="1.2"/></g>' +
			'<path d="M6 38 H66 L62 56 H10 Z" fill="#6d4c41"/><path d="M6 38 H66 V43 H6 Z" fill="#8d6e63"/>' +
			'<path d="M18 47 l3 -3 l3 3 l-3 3 Z M33 47 l3 -3 l3 3 l-3 3 Z M48 47 l3 -3 l3 3 l-3 3 Z" fill="#ffd54f"/>' +
			"</svg>",

		balloon: function (color) {
			return (
				'<svg viewBox="0 0 40 52" class="ft-svg">' +
				'<path d="M20 35 Q24 42 18 47 Q14 51 20 52" stroke="#9e9e9e" stroke-width="1" fill="none"/>' +
				'<ellipse cx="20" cy="18" rx="14" ry="17" fill="' + color + '"/>' +
				'<ellipse cx="14" cy="11" rx="3.6" ry="6" fill="#fff" opacity=".45" transform="rotate(-20 14 11)"/>' +
				'<path d="M17.5 34.5 L22.5 34.5 L20 38 Z" fill="' + color + '"/>' +
				"</svg>"
			);
		},

		plane: function () {
			return (
				'<svg viewBox="0 0 390 70" class="ft-svg">' +
				'<path d="M4 16 Q60 10 120 16 T240 16 L240 52 Q180 58 120 52 T4 52 Z" fill="#c62828"/>' +
				'<path d="M4 16 Q60 10 120 16 T240 16" stroke="#ffd54f" stroke-width="2" fill="none"/>' +
				'<path d="M4 52 Q60 58 120 52 T240 52" stroke="#ffd54f" stroke-width="2" fill="none"/>' +
				'<text x="122" y="40" text-anchor="middle" font-family="system-ui,Segoe UI,sans-serif" font-size="17" font-weight="800" fill="#fff">' + GREETING.replace("!", "") + "</text>" +
				'<path d="M240 20 L300 34 M240 48 L300 34" stroke="#757575" stroke-width="1.2"/>' +
				'<path d="M300 34 Q306 24 334 24 L366 26 Q380 28 382 34 Q380 40 366 42 L334 44 Q306 44 300 34 Z" fill="#eceff1" stroke="#90a4ae" stroke-width="1"/>' +
				'<path d="M340 30 L328 6 L340 6 L356 30 Z" fill="#1e88e5"/><path d="M340 38 L330 60 L342 60 L356 38 Z" fill="#1565c0"/>' +
				'<path d="M304 32 L296 16 L306 16 L314 30 Z" fill="#1e88e5"/>' +
				'<path d="M358 28 h12 l-2 6 h-10 Z" fill="#90caf9"/>' +
				'<circle cx="384" cy="34" r="3" fill="#455a64"/>' +
				'<g class="ft-ny-prop"><rect x="383" y="18" width="3" height="32" rx="1.5" fill="#455a64"/></g>' +
				"</svg>"
			);
		},

		miniBulb: function (gold) {
			return '<svg viewBox="0 0 8 10"><rect x="2.5" y="0" width="3" height="2.5" fill="#9e9e9e"/><ellipse cx="4" cy="6" rx="3" ry="3.6" fill="' + (gold ? "#ffd54f" : "#eceff1") + '"/></svg>';
		},
		miniStar:
			'<svg viewBox="0 0 10 10"><polygon points="5,0 6.2,3.6 10,3.8 7,6.1 8,9.8 5,7.6 2,9.8 3,6.1 0,3.8 3.8,3.6" fill="#ffd54f"/></svg>',
	};

	/* Surprises that come out of a popped balloon. */
	var SURPRISES = [
		{
			label: "Party hat!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg"><path d="M30 6 L48 52 L12 52 Z" fill="#7c4dff"/>' +
				'<path d="M24 22 L36 22 L39 30 L21 30 Z M18 38 L42 38 L45 46 L15 46 Z" fill="#ffd54f"/>' +
				'<ellipse cx="30" cy="52" rx="19" ry="4" fill="#651fff"/><circle cx="30" cy="6" r="5" fill="#ff4081"/></svg>',
		},
		{
			label: "Party horn!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg"><path d="M8 40 L40 26 L46 40 L14 48 Z" fill="#ff4081"/>' +
				'<path d="M16 40 L20 46 M24 37 L28 44 M32 34 L36 42" stroke="#fff" stroke-width="2"/>' +
				'<path d="M40 26 Q56 18 54 34 Q52 42 46 40" fill="#40c4ff" stroke="#0091ea" stroke-width="1"/>' +
				'<path d="M50 14 l4 -6 M56 22 l6 -2 M44 12 l0 -7" stroke="#ffd54f" stroke-width="2" stroke-linecap="round"/></svg>',
		},
		{
			label: "Lucky star!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg"><polygon points="30,4 37,22 56,23 41,35 46,54 30,43 14,54 19,35 4,23 23,22" fill="#ffd54f" stroke="#ffab00" stroke-width="2"/>' +
				'<circle cx="25" cy="29" r="2" fill="#5d4037"/><circle cx="35" cy="29" r="2" fill="#5d4037"/><path d="M25 35 Q30 39 35 35" stroke="#5d4037" stroke-width="1.6" fill="none"/></svg>',
		},
		{
			label: "Cake!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg"><rect x="10" y="34" width="40" height="18" rx="3" fill="#f8bbd0"/><rect x="14" y="22" width="32" height="14" rx="3" fill="#fff3e0"/>' +
				'<path d="M10 40 q5 4 10 0 q5 4 10 0 q5 4 10 0 q5 4 10 0" stroke="#ec407a" stroke-width="2" fill="none"/>' +
				'<rect x="21" y="12" width="3" height="10" fill="#40c4ff"/><rect x="29" y="10" width="3" height="12" fill="#69f0ae"/><rect x="37" y="12" width="3" height="10" fill="#ff6e40"/>' +
				'<path d="M22.5 8 q2 2 0 4 q-2 -2 0 -4 M30.5 6 q2 2 0 4 q-2 -2 0 -4 M38.5 8 q2 2 0 4 q-2 -2 0 -4" fill="#ffab00"/>' +
				'<ellipse cx="30" cy="53" rx="24" ry="3" fill="#e0e0e0"/></svg>',
		},
		{
			label: "A gift!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg"><rect x="10" y="24" width="40" height="30" rx="2" fill="#1e88e5"/><rect x="7" y="16" width="46" height="10" rx="2" fill="#42a5f5"/>' +
				'<rect x="27" y="16" width="6" height="38" fill="#ffd54f"/><ellipse cx="22" cy="12" rx="8" ry="5" fill="#ffd54f" transform="rotate(-20 22 12)"/>' +
				'<ellipse cx="38" cy="12" rx="8" ry="5" fill="#ffd54f" transform="rotate(20 38 12)"/></svg>',
		},
		{
			label: "Sparkler!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg"><path d="M18 54 L36 24" stroke="#9e9e9e" stroke-width="2.5" stroke-linecap="round"/>' +
				'<circle cx="38" cy="20" r="6" fill="#fff8e1"/><g stroke="#ffd54f" stroke-width="1.8" stroke-linecap="round">' +
				'<path d="M38 20 L38 6 M38 20 L52 20 M38 20 L48 10 M38 20 L28 10 M38 20 L48 30 M38 20 L30 4 M38 20 L54 12"/></g></svg>',
		},
	];

	/* ---------- sounds (synthesised, click-only) ---------- */

	var SFX = {
		/* The Westminster quarters (public domain), then midnight bongs. */
		chimes: function (A, t) {
			[["E5", 0], ["C5", 0.45], ["D5", 0.9], ["G4", 1.35], ["G4", 2.1], ["D5", 2.55], ["E5", 3], ["C5", 3.45]].forEach(function (n) {
				A.bell(A.freq(n[0]), t + n[1], 1.2, 0.2);
			});
			for (var i = 0; i < 3; i++) A.bell(A.freq("C4"), t + 4.4 + i * 0.9, 1.6, 0.25);
		},
		cork: function (A, t) {
			A.tone(820, t, 0.12, { to: 180, gain: 0.45 });
			A.noise(t, 0.05, { filter: "highpass", freq: 2000, gain: 0.3 });
			A.noise(t + 0.08, 1.4, { filter: "highpass", freq: 5500, gain: 0.07, attack: 0.05 });
		},
		popper: function (A, t) {
			A.noise(t, 0.12, { filter: "bandpass", freq: 1200, q: 0.6, gain: 0.7 });
			A.tone(240, t, 0.1, { to: 90, gain: 0.35 });
			for (var i = 0; i < 6; i++) A.noise(t + 0.1 + i * 0.06, 0.05, { filter: "highpass", freq: 3500, gain: 0.08 });
		},
		release: function (A, t) {
			[0, 0.12, 0.24].forEach(function (d, i) {
				A.tone(300 + i * 80, t + d, 0.25, { to: 900 + i * 120, gain: 0.08, type: "triangle" });
			});
		},
		balloonPop: function (A, t) {
			A.noise(t, 0.07, { filter: "bandpass", freq: 2200, q: 0.7, gain: 0.7 });
			A.tone(180, t, 0.08, { to: 70, gain: 0.3 });
		},
		fanfare: function (A, t) {
			["C6", "E6", "G6", "C7"].forEach(function (n, i) {
				A.bell(A.freq(n), t + 0.1 + i * 0.08, 0.6, 0.12);
			});
		},
		whistle: function (A, t, dur) {
			A.tone(700, t, dur, { to: 2300, glide: dur, gain: 0.07 });
			A.noise(t, dur, { filter: "highpass", freq: 4500, gain: 0.04, attack: 0.05 });
		},
		bang: function (A, t) {
			A.noise(t, 0.55, { filter: "lowpass", freq: 800, gain: 0.8, attack: 0.003 });
			A.tone(85, t, 0.45, { to: 40, gain: 0.55, attack: 0.002 });
			for (var i = 0; i < 12; i++) A.noise(t + 0.15 + Math.random() * 0.7, 0.03, { filter: "highpass", freq: 4000, gain: 0.12 });
		},
	};

	/* ---------- particle sprites ---------- */

	function confettiSprite(color) {
		return function (c, s) {
			c.translate(s / 2, s / 2);
			c.fillStyle = color;
			c.fillRect(-s * 0.18, -s * 0.36, s * 0.36, s * 0.72);
			c.fillStyle = "rgba(255,255,255,.35)";
			c.fillRect(-s * 0.18, -s * 0.36, s * 0.12, s * 0.72);
		};
	}

	function glitterSprite(c, s) {
		var m = s / 2;
		var g = c.createRadialGradient(m, m, 0, m, m, m);
		g.addColorStop(0, "rgba(255,253,231,1)");
		g.addColorStop(0.3, "rgba(255,213,79,0.95)");
		g.addColorStop(1, "rgba(255,171,0,0)");
		c.fillStyle = g;
		c.beginPath();
		c.moveTo(m, 0);
		c.quadraticCurveTo(m * 1.1, m * 0.9, s, m);
		c.quadraticCurveTo(m * 1.1, m * 1.1, m, s);
		c.quadraticCurveTo(m * 0.9, m * 1.1, 0, m);
		c.quadraticCurveTo(m * 0.9, m * 0.9, m, 0);
		c.fill();
	}

	function confettiKind(color) {
		return { weight: 0.14, size: [7, 12], vy: [0.6, 1.3], spin: [-0.09, 0.09], sway: 1.6, alpha: [0.75, 1], draw: confettiSprite(color) };
	}

	/* ---------- fireworks ---------- */

	function launchRocket(s, launcher, delay) {
		s.later(function () {
			var r = launcher.getBoundingClientRect();
			var sx = r.left + rand(r.width * 0.3, r.width * 0.7);
			var sy = r.top + 4;
			var tx = sx + rand(-window.innerWidth * 0.35, -40);
			var ty = rand(window.innerHeight * 0.12, window.innerHeight * 0.45);
			var dur = rand(900, 1300);
			var rocket = kit.el("span", "ft-ny-rocket");
			s.layer.appendChild(rocket);
			s.sound(function (A, t) {
				SFX.whistle(A, t, dur / 1000);
				SFX.bang(A, t + dur / 1000);
			});
			var elapsed = 0;
			s.loop(function (dt) {
				elapsed += dt * 16.67;
				var p = Math.min(elapsed / dur, 1);
				var e = 1 - (1 - p) * (1 - p);
				var x = sx + (tx - sx) * p;
				var y = sy + (ty - sy) * e;
				rocket.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
				if (Math.random() < 0.7) s.sparkle(x, y + 6, "#ffd180");
				if (p >= 1) {
					if (rocket.parentNode) rocket.parentNode.removeChild(rocket);
					explode(s, x, y);
					return false;
				}
			});
		}, delay);
	}

	function explode(s, x, y) {
		var palette = pick(SPARK_PALETTES);
		var n = 40;
		for (var i = 0; i < n; i++) {
			var a = (i / n) * Math.PI * 2 + rand(-0.05, 0.05);
			var d = rand(70, 120);
			var spark = kit.el("span", "ft-ny-spark");
			spark.style.left = x + "px";
			spark.style.top = y + "px";
			spark.style.color = palette[i % palette.length];
			spark.style.setProperty("--dx", (Math.cos(a) * d).toFixed(1) + "px");
			spark.style.setProperty("--dy", (Math.sin(a) * d).toFixed(1) + "px");
			s.layer.appendChild(spark);
			kit.removeLater(spark, 1600);
		}
		var flash = kit.el("span", "ft-ny-flash");
		flash.style.left = x + "px";
		flash.style.top = y + "px";
		flash.style.color = palette[0];
		s.layer.appendChild(flash);
		kit.removeLater(flash, 700);
	}

	FT.defineTheme("new_year", {
		particles: {
			counts: { low: 30, medium: 60, high: 110 },
			kinds: [
				confettiKind("#ff4081"),
				confettiKind("#40c4ff"),
				confettiKind("#69f0ae"),
				confettiKind("#ffd54f"),
				confettiKind("#e040fb"),
				{ weight: 0.3, size: [6, 12], vy: [0.3, 0.8], spin: [-0.03, 0.03], sway: 1, alpha: [0.6, 1], draw: glitterSprite },
			],
		},

		build: function (s) {
			s.garland({
				className: "ft-ny-garland",
				tile: 80,
				points: [
					[20, 7],
					[40, 8],
					[60, 7],
				],
				itemClass: function (i) {
					return i % 3 === 1 ? "ft-ny-star-mini" : "ft-ny-bulb " + (i % 2 ? "ft-ny-gold" : "ft-ny-silver");
				},
				itemHtml: function (i) {
					return i % 3 === 1 ? ART.miniStar : ART.miniBulb(i % 2 === 1);
				},
			});
			s.add("ft-ny-ground");

			s.add("ft-deco ft-ny-clock", ART.clock, {
				title: "Count down to midnight",
				onClick: function (n) {
					this.replay(n, "ft-strike", 4200);
					this.say(n, GREETING, 3200);
					var c = this.centerOf(n);
					this.confetti(c.x, c.top, PARTY, 26);
					this.sound(SFX.chimes);
				},
			});

			s.add("ft-deco ft-ny-bottle", ART.bottle, {
				title: "Pop the champagne",
				onClick: function (n) {
					if (n.classList.contains("ft-popped")) return;
					this.replay(n, "ft-popped", 3000);
					this.sound(SFX.cork);
					var self = this;
					var r = n.getBoundingClientRect();
					var x = r.left + r.width / 2;
					var y = r.top + r.height * 0.1;
					for (var i = 0; i < 22; i++) {
						this.later(function () {
							self.sparkle(x + rand(-6, 6), y - rand(0, 30), pick(["#ffffff", "#fff8e1", "#ffd54f"]));
						}, i * 45);
					}
				},
			});

			s.add("ft-deco ft-ny-popper", ART.popper, {
				title: "Pull the party popper",
				onClick: function (n) {
					this.replay(n, "ft-recoil", 500);
					var r = n.getBoundingClientRect();
					this.confetti(r.left + r.width / 2, r.top + 6, PARTY, 44);
					this.sound(SFX.popper);
				},
			});

			var plane = s.add("ft-flyer ft-ny-plane", ART.plane());

			s.add("ft-deco ft-ny-balloons", ART.balloons, {
				title: "Let the balloons go",
				onClick: function (n) {
					this.replay(n, "ft-tug", 600);
					this.sound(SFX.release);
					this.burst(n, {
						count: [10, 14],
						className: "ft-ny-balloon-item",
						title: "Pop me!",
						make: function () {
							return { html: ART.balloon(pick(BALLOON_COLORS)), size: 40 };
						},
						onOpen: function (it, x, y) {
							var sur = pick(SURPRISES);
							this.confetti(x, y, PARTY, 18);
							this.reveal(x, y, sur.svg, sur.label);
							this.sound(SFX.balloonPop);
							this.sound(SFX.fanfare);
							flyPlane();
						},
					});
				},
			});

			var launcher = s.add("ft-deco ft-ny-launcher", ART.launcher, {
				title: "Light the fireworks",
				onClick: function (n) {
					this.replay(n, "ft-launch", 500);
					var count = Math.round(rand(3, 5));
					for (var i = 0; i < count; i++) launchRocket(this, n, i * rand(250, 450));
				},
			});

			function flyPlane() {
				return s.fly(plane, {
					passes: 1,
					leftToRight: true,
					top: 0.1,
					bottom: 0.35,
					tilt: 6,
					duration: Math.max(6000, Math.min(9000, window.innerWidth * 5.5)),
					trail: function (x, y) {
						if (Math.random() < 0.3) this.sparkle(x, y, "#ffd54f");
					},
				});
			}
			s.flyPlane = flyPlane;
			s.launcherDeco = launcher;
		},

		idle: {
			every: [4 * 60 * 1000, 7 * 60 * 1000],
			run: function () {
				this.flyPlane();
			},
		},
	});
})();
