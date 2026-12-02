/*
 * Ramazan theme for Festival Themes.
 * Gently falling stars, a thin string of tiny fanous lanterns and stars, a geometric border,
 * a crescent moon over a mosque silhouette, a large fanous lantern and a plate of Sri Lankan
 * Ramazan treats.
 *   Mosque & moon  -> the moon glows, stars twinkle, greetings in English, Arabic and Tamil
 *   Fanous         -> it glows and small lanterns float out; open one for a greeting and a flock
 *                     of glowing lanterns drifts across the sky
 *   Treats plate   -> dates, watalappan, nombu kanji, samosa and falooda burst out; open one to
 *                     see its name and a shooting star crosses the sky
 * Gentle chime sounds only, synthesised with Web Audio, played only on click. All art is inline SVG.
 */
(function () {
	"use strict";
	var FT = window.FestivalThemes;
	if (!FT || !FT.defineTheme) return;
	var kit = FT.kit;
	var rand = kit.rand;
	var pick = kit.pick;

	var GREETINGS = ["Ramazan Mubarak!", "رمضان مبارك", "ரமழான் வாழ்த்துக்கள்!", "Eid Mubarak!", "عيد مبارك"];
	var GOLD = ["#ffd54f", "#ffe082", "#fff8e1", "#ffb300", "#80cbc4"];
	var GLASS = ["#e53935", "#43a047", "#1e88e5", "#fb8c00", "#8e24aa", "#00897b"];

	var ART = {
		mosque:
			'<svg viewBox="0 0 130 100" class="ft-svg">' +
			'<g class="ft-rz-moon"><circle cx="108" cy="18" r="16" fill="rgba(255,213,79,.18)"/>' +
			'<path d="M112 5 A13 13 0 1 0 112 31 A10.5 10.5 0 1 1 112 5 Z" fill="#ffd54f"/></g>' +
			'<polygon class="ft-rz-star" points="121,12 122.5,16 126.6,16.2 123.4,18.8 124.5,22.8 121,20.5 117.5,22.8 118.6,18.8 115.4,16.2 119.5,16" fill="#fff59d"/>' +
			'<path d="M14 98 V46 L19 38 L24 46 V98 Z" fill="#1f3b57"/><path d="M12 56 H26 V59 H12 Z M12 74 H26 V77 H12 Z" fill="#c9a227"/>' +
			'<path d="M19 38 V30" stroke="#c9a227" stroke-width="1.4"/><circle cx="19" cy="29" r="1.6" fill="#ffd54f"/>' +
			'<path d="M106 98 V54 L111 46 L116 54 V98 Z" fill="#1f3b57"/><path d="M104 64 H118 V67 H104 Z M104 80 H118 V83 H104 Z" fill="#c9a227"/>' +
			'<path d="M28 98 V66 H102 V98 Z" fill="#24476a"/>' +
			'<path d="M38 68 Q38 40 65 32 Q92 40 92 68 Z" fill="#2c5a84"/>' +
			'<path d="M44 66 Q46 46 62 38" stroke="#4f86b8" stroke-width="2" fill="none" opacity=".6"/>' +
			'<path d="M65 32 V22" stroke="#c9a227" stroke-width="1.6"/>' +
			'<path d="M67 15 A5 5 0 1 0 67 25 A4 4 0 1 1 67 15 Z" fill="#ffd54f"/>' +
			'<path d="M28 68 H102" stroke="#c9a227" stroke-width="2"/>' +
			'<path class="ft-rz-window" d="M40 92 V80 Q44 74 48 80 V92 Z"/><path class="ft-rz-window" d="M56 92 V78 Q60 72 64 78 V92 Z"/>' +
			'<path class="ft-rz-window" d="M66 92 V78 Q70 72 74 78 V92 Z"/><path class="ft-rz-window" d="M82 92 V80 Q86 74 90 80 V92 Z"/>' +
			'<path class="ft-rz-window" d="M17 52 V48 Q19 45 21 48 V52 Z"/><path class="ft-rz-window" d="M109 60 V56 Q111 53 113 56 V60 Z"/>' +
			'<path d="M4 98 H126" stroke="#16304a" stroke-width="3"/>' +
			"</svg>",

		fanous:
			'<svg viewBox="0 0 50 100" class="ft-svg">' +
			'<ellipse cx="25" cy="97" rx="14" ry="2.5" fill="rgba(0,0,0,.15)"/>' +
			'<circle class="ft-rz-halo" cx="25" cy="48" r="24" fill="rgba(255,193,7,.22)"/>' +
			'<circle cx="25" cy="6" r="4" fill="none" stroke="#b8860b" stroke-width="2"/>' +
			'<path d="M12 22 Q25 6 38 22 Z" fill="#c9962b"/>' +
			'<circle cx="19" cy="17" r="1.1" fill="#7a5a12"/><circle cx="25" cy="14" r="1.1" fill="#7a5a12"/><circle cx="31" cy="17" r="1.1" fill="#7a5a12"/>' +
			'<rect x="9" y="22" width="32" height="5" rx="1" fill="#b8860b"/>' +
			'<path d="M10 27 L18 27 L16 70 L10 70 L6 44 Z" fill="rgba(229,57,53,.75)"/>' +
			'<path d="M18 27 L32 27 L34 70 L16 70 Z" fill="rgba(255,193,7,.85)"/>' +
			'<path d="M32 27 L40 27 L44 44 L40 70 L34 70 Z" fill="rgba(67,160,71,.75)"/>' +
			'<circle class="ft-rz-flame" cx="25" cy="50" r="5" fill="#fff8e1"/>' +
			'<path d="M10 27 L40 27 L44 44 L40 70 L10 70 L6 44 Z" fill="none" stroke="#8d6e1a" stroke-width="1.8"/>' +
			'<path d="M18 27 L16 70 M32 27 L34 70 M6 44 H44" stroke="#8d6e1a" stroke-width="1.2"/>' +
			'<path d="M20 36 l5 -4 l5 4 l-5 4 Z M20 58 l5 -4 l5 4 l-5 4 Z" fill="none" stroke="#fff3c4" stroke-width=".9" opacity=".8"/>' +
			'<path d="M10 70 L40 70 L34 80 L16 80 Z" fill="#c9962b"/>' +
			'<path d="M22 80 L28 80 L25 90 Z" fill="#b8860b"/>' +
			"</svg>",

		plate:
			'<svg viewBox="0 0 120 72" class="ft-svg">' +
			'<ellipse cx="60" cy="69" rx="50" ry="3" fill="rgba(0,0,0,.15)"/>' +
			'<ellipse cx="60" cy="58" rx="56" ry="10" fill="#b8860b"/><ellipse cx="60" cy="55" rx="52" ry="8" fill="#d4a017"/>' +
			'<ellipse cx="60" cy="55" rx="46" ry="6" fill="none" stroke="#a87b0a" stroke-width="1" stroke-dasharray="2 3"/>' +
			'<path d="M84 54 L86 22 L100 22 L102 54 Z" fill="rgba(225,245,254,.7)" stroke="#b0bec5" stroke-width="1"/>' +
			'<path d="M85 50 L85.6 40 L100.4 40 L101 50 Z" fill="#f48fb1"/><path d="M85.6 40 L86 30 L100 30 L100.4 40 Z" fill="#f8bbd0"/>' +
			'<path d="M86 30 L86.2 26 L99.8 26 L100 30 Z" fill="#fff"/><path d="M96 26 L102 8" stroke="#e53935" stroke-width="2.2"/>' +
			'<path d="M14 50 Q14 38 28 38 Q42 38 42 50 Z" fill="#fafafa" stroke="#cfd8dc"/><ellipse cx="28" cy="40" rx="12" ry="3" fill="#f3e5c0"/>' +
			'<circle cx="25" cy="39.5" r="1" fill="#8d6e63"/><circle cx="31" cy="40" r=".9" fill="#4caf50"/>' +
			'<path d="M44 52 L54 36 L64 52 Z" fill="#e0a43a" stroke="#b77b1f" stroke-width="1"/><path d="M49 46 L59 46" stroke="#b77b1f" stroke-width=".8"/>' +
			'<path d="M64 52 Q64 42 74 42 Q84 42 84 52 Z" fill="#a1683a"/><ellipse cx="74" cy="43" rx="9" ry="2.4" fill="#7b4a22"/>' +
			'<ellipse cx="32" cy="54" rx="5" ry="3" fill="#5d2e0e"/><ellipse cx="40" cy="55" rx="5" ry="3" fill="#6d3815"/><ellipse cx="36" cy="51" rx="5" ry="3" fill="#4e260b"/>' +
			"</svg>",

		miniLantern: function (color) {
			return (
				'<svg viewBox="0 0 30 46" class="ft-svg">' +
				'<circle cx="15" cy="3.5" r="2.5" fill="none" stroke="#b8860b" stroke-width="1.4"/>' +
				'<path d="M7 14 Q15 4 23 14 Z" fill="#c9962b"/><rect x="6" y="14" width="18" height="3" fill="#b8860b"/>' +
				'<path d="M6 17 L24 17 L27 27 L24 37 L6 37 L3 27 Z" fill="' + color + '" opacity=".85"/>' +
				'<circle cx="15" cy="27" r="4" fill="#fff8e1" opacity=".9"/>' +
				'<path d="M6 17 L24 17 L27 27 L24 37 L6 37 L3 27 Z M11 17 L10 37 M19 17 L20 37" fill="none" stroke="#8d6e1a" stroke-width="1"/>' +
				'<path d="M6 37 L24 37 L20 42 L10 42 Z" fill="#c9962b"/><path d="M13 42 L17 42 L15 46 Z" fill="#b8860b"/>' +
				"</svg>"
			);
		},

		shootingStar:
			'<svg viewBox="0 0 170 34" class="ft-svg"><defs><linearGradient id="ftRzTail" x1="0" x2="1">' +
			'<stop offset="0" stop-color="#fff8e1" stop-opacity="0"/><stop offset="1" stop-color="#ffe082" stop-opacity=".95"/></linearGradient></defs>' +
			'<path d="M0 17 L146 11 L146 23 Z" fill="url(#ftRzTail)"/>' +
			'<circle cx="150" cy="17" r="10" fill="rgba(255,224,130,.35)"/>' +
			'<polygon points="150,5 153.5,13.5 162.5,14 155.5,19.5 158,28.5 150,23.5 142,28.5 144.5,19.5 137.5,14 146.5,13.5" fill="#ffd54f" stroke="#fff8e1" stroke-width="1"/>' +
			"</svg>",

		miniMoon:
			'<svg viewBox="0 0 12 12"><path d="M8 1 A5 5 0 1 0 8 11 A4 4 0 1 1 8 1 Z" fill="#ffd54f"/></svg>',
		miniStar:
			'<svg viewBox="0 0 10 10"><polygon points="5,0 6.2,3.6 10,3.8 7,6.1 8,9.8 5,7.6 2,9.8 3,6.1 0,3.8 3.8,3.6" fill="#fff59d"/></svg>',
		miniFanous: function (color) {
			return (
				'<svg viewBox="0 0 8 12"><path d="M2 3 Q4 0 6 3 Z" fill="#c9962b"/><path d="M1.5 3 H6.5 L7.5 6.5 L6.5 10 H1.5 L0.5 6.5 Z" fill="' + color + '"/>' +
				'<circle cx="4" cy="6.5" r="1.4" fill="#fff8e1"/><path d="M3 10 H5 L4 12 Z" fill="#b8860b"/></svg>'
			);
		},
	};

	/* Greetings that come out of an opened lantern. */
	var BLESSINGS = [
		{ label: "Ramazan Mubarak!", svg: '<svg viewBox="0 0 60 60" class="ft-svg"><path d="M38 6 A24 24 0 1 0 38 54 A19 19 0 1 1 38 6 Z" fill="#ffd54f"/><polygon points="44,22 46.5,28 53,28.4 48,32.4 49.8,38.8 44,35.2 38.2,38.8 40,32.4 35,28.4 41.5,28" fill="#fff59d"/></svg>' },
		{ label: "رمضان مبارك", svg: null },
		{ label: "Eid Mubarak!", svg: '<svg viewBox="0 0 60 60" class="ft-svg"><polygon points="30,4 37,22 56,23 41,35 46,54 30,43 14,54 19,35 4,23 23,22" fill="#ffd54f" stroke="#ffb300" stroke-width="2"/><circle cx="30" cy="30" r="6" fill="#fff8e1"/></svg>' },
		{ label: "ரமழான் வாழ்த்துக்கள்!", svg: null },
	];

	/* Treats from the plate. */
	var TREATS = [
		{
			label: "Dates!",
			svg:
				'<ellipse cx="14" cy="22" rx="8" ry="5" fill="#5d2e0e" transform="rotate(-25 14 22)"/><ellipse cx="26" cy="26" rx="8" ry="5" fill="#6d3815" transform="rotate(15 26 26)"/>' +
				'<ellipse cx="20" cy="15" rx="8" ry="5" fill="#4e260b" transform="rotate(-5 20 15)"/><ellipse cx="18" cy="13" rx="4" ry="1.5" fill="#8d5524" opacity=".7"/>',
		},
		{
			label: "Watalappan!",
			svg:
				'<path d="M6 18 Q6 36 20 36 Q34 36 34 18 Z" fill="#b4532a"/><ellipse cx="20" cy="18" rx="14" ry="4" fill="#c56237"/>' +
				'<ellipse cx="20" cy="18" rx="11" ry="3" fill="#7b4a22"/><circle cx="17" cy="17.5" r="1.2" fill="#e0a43a"/><circle cx="23" cy="18" r="1" fill="#e0a43a"/>',
		},
		{
			label: "Nombu kanji!",
			svg:
				'<path d="M4 20 Q4 36 20 36 Q36 36 36 20 Z" fill="#fafafa" stroke="#cfd8dc" stroke-width="1.2"/><ellipse cx="20" cy="20" rx="16" ry="4" fill="#f3e5c0"/>' +
				'<circle cx="15" cy="19.5" r="1.2" fill="#8d6e63"/><circle cx="23" cy="20" r="1" fill="#4caf50"/><circle cx="27" cy="19" r=".9" fill="#ff7043"/>' +
				'<path d="M15 12 q-2 -4 0 -7 M22 12 q2 -4 0 -7" stroke="rgba(150,150,165,.6)" stroke-width="1.4" fill="none" stroke-linecap="round"/>',
		},
		{
			label: "Samosa!",
			svg: '<path d="M4 32 L20 6 L36 32 Z" fill="#e0a43a" stroke="#b77b1f" stroke-width="1.5"/><path d="M12 24 L28 24 M16 17 L24 17" stroke="#b77b1f" stroke-width="1"/>',
		},
		{
			label: "Falooda!",
			svg:
				'<path d="M11 36 L9 8 L31 8 L29 36 Z" fill="rgba(225,245,254,.8)" stroke="#b0bec5" stroke-width="1"/>' +
				'<path d="M10.5 30 L10 20 L30 20 L29.5 30 Z" fill="#f48fb1"/><path d="M10 20 L9.6 14 L30.4 14 L30 20 Z" fill="#f8bbd0"/>' +
				'<path d="M9.6 14 L9.4 10 L30.6 10 L30.4 14 Z" fill="#fff"/><path d="M24 10 L30 0" stroke="#e53935" stroke-width="2"/>',
		},
	];

	function treatSvg(i) {
		return '<svg viewBox="0 0 40 40" class="ft-svg">' + TREATS[i].svg + "</svg>";
	}

	/* ---------- sounds: gentle chimes only, click-only ---------- */

	var SFX = {
		chime: function (A, t) {
			["D6", "F#6", "A6", "D7"].forEach(function (n, i) {
				A.bell(A.freq(n), t + i * 0.16, 1.2, 0.1);
			});
		},
		glass: function (A, t) {
			["A6", "E7", "C#7"].forEach(function (n, i) {
				A.tone(A.freq(n), t + i * 0.1, 0.9, { type: "triangle", gain: 0.06, attack: 0.01 });
			});
		},
		soft: function (A, t) {
			A.tone(520, t, 0.16, { to: 260, gain: 0.16 });
		},
		bell: function (A, t) {
			A.bell(A.freq("E6"), t, 1, 0.12);
			A.bell(A.freq("B6"), t + 0.12, 1, 0.08);
		},
		shimmer: function (A, t) {
			["E7", "D7", "B6", "A6", "F#6", "E6", "D6", "B5"].forEach(function (n, i) {
				A.bell(A.freq(n), t + 0.2 + i * 0.07, 0.6, 0.05);
			});
		},
	};

	/* ---------- particle sprites ---------- */

	function starSprite(core, glow) {
		return function (c, s) {
			var m = s / 2;
			var g = c.createRadialGradient(m, m, 0, m, m, m);
			g.addColorStop(0, core);
			g.addColorStop(0.35, glow);
			g.addColorStop(1, "rgba(255,213,79,0)");
			c.fillStyle = g;
			c.beginPath();
			c.moveTo(m, 0);
			c.quadraticCurveTo(m * 1.12, m * 0.88, s, m);
			c.quadraticCurveTo(m * 1.12, m * 1.12, m, s);
			c.quadraticCurveTo(m * 0.88, m * 1.12, 0, m);
			c.quadraticCurveTo(m * 0.88, m * 0.88, m, 0);
			c.fill();
		};
	}

	function glowDot(c, s) {
		var m = s / 2;
		var g = c.createRadialGradient(m, m, 0, m, m, m);
		g.addColorStop(0, "rgba(255,248,225,1)");
		g.addColorStop(0.4, "rgba(255,213,79,0.7)");
		g.addColorStop(1, "rgba(255,213,79,0)");
		c.fillStyle = g;
		c.fillRect(0, 0, s, s);
	}

	FT.defineTheme("ramazan", {
		particles: {
			counts: { low: 24, medium: 48, high: 90 },
			kinds: [
				{ weight: 0.45, size: [9, 18], vy: [0.2, 0.55], spin: [-0.02, 0.02], sway: 0.8, alpha: [0.7, 1], draw: starSprite("rgba(255,253,231,1)", "rgba(255,213,79,.95)") },
				{ weight: 0.25, size: [8, 14], vy: [0.2, 0.5], spin: [-0.02, 0.02], sway: 0.8, alpha: [0.6, 0.95], draw: starSprite("rgba(255,255,255,1)", "rgba(128,203,196,.9)") },
				{ weight: 0.3, size: [4, 8], vy: [0.15, 0.45], sway: 1, alpha: [0.5, 0.9], draw: glowDot },
			],
		},

		build: function (s) {
			s.garland({
				className: "ft-rz-garland",
				tile: 80,
				points: [
					[20, 7],
					[40, 8],
					[60, 7],
				],
				itemClass: function (i) {
					return i % 3 === 1 ? (i % 2 ? "ft-rz-mini-moon" : "ft-rz-mini-star") : "ft-rz-mini-fanous";
				},
				itemHtml: function (i) {
					if (i % 3 === 1) return i % 2 ? ART.miniMoon : ART.miniStar;
					return ART.miniFanous(GLASS[i % GLASS.length]);
				},
			});
			s.add("ft-rz-ground");

			var greet = 0;
			s.add("ft-deco ft-rz-mosque", ART.mosque, {
				title: "Ramazan Mubarak",
				onClick: function (n) {
					this.replay(n, "ft-glow", 2600);
					this.say(n, GREETINGS[greet++ % GREETINGS.length], 3000);
					var moon = n.querySelector(".ft-rz-moon");
					this.sparkleBurst(moon, 10, "#fff59d");
					this.sparkleBurst(n, 8, "#ffd54f");
					this.sound(SFX.chime);
				},
			});

			s.add("ft-deco ft-rz-fanous", ART.fanous, {
				title: "Light the fanous",
				onClick: function (n) {
					this.replay(n, "ft-glow", 2000);
					this.sound(SFX.glass);
					this.burst(n, {
						count: [10, 14],
						className: "ft-rz-lantern-item",
						title: "Open me!",
						make: function () {
							return { html: ART.miniLantern(pick(GLASS)), size: 32 };
						},
						onOpen: function (it, x, y) {
							var b = pick(BLESSINGS);
							this.confetti(x, y, GOLD, 16);
							this.reveal(x, y, b.svg || ART.miniLantern(pick(GLASS)), b.label);
							this.sound(SFX.bell);
							lanternsAcross();
						},
					});
				},
			});

			var star = s.add("ft-flyer ft-rz-shooting", ART.shootingStar);

			s.add("ft-deco ft-rz-plate", ART.plate, {
				title: "Iftar treats",
				onClick: function (n) {
					this.replay(n, "ft-jiggle", 600);
					this.sound(SFX.soft);
					this.burst(n, {
						count: [10, 14],
						className: "ft-rz-treat",
						title: "Taste me!",
						make: function () {
							var k = Math.floor(Math.random() * TREATS.length);
							return { html: treatSvg(k), size: 34, kind: k };
						},
						onOpen: function (it, x, y) {
							var k = it.spec.kind;
							this.confetti(x, y, GOLD, 16);
							this.reveal(x, y, treatSvg(k), TREATS[k].label);
							this.sound(SFX.bell);
							if (shootingStar()) this.sound(SFX.shimmer);
						},
					});
				},
			});

			function shootingStar() {
				return s.fly(star, {
					passes: 1,
					top: 0.05,
					bottom: 0.4,
					tilt: 14,
					duration: Math.max(2600, Math.min(4200, window.innerWidth * 2.6)),
					trail: function (x, y) {
						if (Math.random() < 0.6) this.sparkle(x, y - 10, "#fff59d");
					},
				});
			}

			function lanternsAcross() {
				s.flock(ART.miniLantern(pick(GLASS)), Math.round(rand(5, 8)), {
					className: "ft-rz-flock",
					size: [20, 30],
					ratio: 1.5,
					top: 0.08,
					bottom: 0.5,
				});
			}

			s.shootingStar = shootingStar;
			s.lanternsAcross = lanternsAcross;
		},

		idle: {
			every: [3.5 * 60 * 1000, 6 * 60 * 1000],
			run: function () {
				if (Math.random() < 0.6) this.shootingStar();
				else this.lanternsAcross();
			},
		},
	});
})();
