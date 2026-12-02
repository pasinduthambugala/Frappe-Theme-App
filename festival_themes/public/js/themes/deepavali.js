/*
 * Deepavali theme for Festival Themes.
 * Falling marigold petals with gold sparkles, a thin string of tiny marigolds and diyas, a rangoli
 * on the floor, a cluster of clay diyas, a sweet box and a box of fireworks.
 *   Rangoli    -> new colours bloom ring by ring, with a soft plucked melody
 *   Diyas      -> the flames flare up, Deepavali greetings in Tamil, Sinhala and English
 *   Sweet box  -> sweets burst out; open one to see its name, and an akash kandil drifts across
 *   Fireworks  -> rockets whistle up and burst into colourful sparks across the sky
 * All art is inline SVG drawn for this app.
 */
(function () {
	"use strict";
	var FT = window.FestivalThemes;
	if (!FT || !FT.defineTheme) return;
	var kit = FT.kit;
	var rand = kit.rand;
	var pick = kit.pick;

	var GREETINGS = ["இனிய தீபாவளி நல்வாழ்த்துகள்!", "සුබ දීපාවලියක් වේවා!", "Happy Deepavali!"];
	var FESTIVE = ["#ff9800", "#ffd54f", "#e91e63", "#ff5722", "#8e24aa", "#fff59d"];
	var SKY_COLOURS = [
		["#ffd54f", "#ff9800", "#fff8e1"],
		["#ff4081", "#ea80fc", "#ffffff"],
		["#69f0ae", "#18ffff", "#ffffff"],
		["#ff5252", "#ffd740", "#ffab40"],
		["#82b1ff", "#b388ff", "#ffffff"],
	];

	/* ---------- art ---------- */

	function ring(n, rx, ry, dist, cls, rot) {
		var out = "";
		for (var i = 0; i < n; i++) {
			out += '<ellipse class="' + cls + '" cx="0" cy="' + -dist + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + ((360 / n) * i + (rot || 0)) + ')"/>';
		}
		return out;
	}

	function dots(n, dist, r) {
		var out = "";
		for (var i = 0; i < n; i++) {
			var a = ((360 / n) * i * Math.PI) / 180;
			out += '<circle cx="' + (Math.sin(a) * dist).toFixed(1) + '" cy="' + (-Math.cos(a) * dist).toFixed(1) + '" r="' + r + '" fill="#ffffff"/>';
		}
		return out;
	}

	function diya(x, y, s) {
		return (
			'<g class="ft-diya" transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
			'<circle class="ft-dglow" cx="13" cy="-8" r="11"/>' +
			'<ellipse cx="0" cy="9" rx="15" ry="2.4" fill="rgba(0,0,0,.15)"/>' +
			'<path d="M-15 -1 Q-8 10 6 8 Q13 6 17 -2 Q4 -4 -15 -1 Z" fill="#b4532a"/>' +
			'<path d="M-14 -1 Q0 -5 17 -2 Q2 1 -14 -1 Z" fill="#c56237"/>' +
			'<path d="M-11 -1.2 Q0 -3.5 12 -2 Q1 -0.4 -11 -1.2 Z" fill="#f9a825"/>' +
			'<path d="M-9 3 h2 M-4 4.6 h2 M1 4.8 h2 M6 4 h2" stroke="#ffe0b2" stroke-width="1.2" stroke-linecap="round"/>' +
			'<path d="M12 -2.6 L14 -4.5" stroke="#5d4037" stroke-width="1"/>' +
			'<g class="ft-dflame"><path d="M14 -4.5 C11 -8 12 -12 14.5 -16 C17 -12 18 -8 15 -4.5 Z" fill="#ffa000"/>' +
			'<path d="M14.4 -5 C13.6 -7.5 14 -9.5 14.6 -11.5 C15.4 -9.5 15.6 -7.5 15 -5 Z" fill="#fff59d"/></g>' +
			"</g>"
		);
	}

	var ART = {
		rangoli:
			'<svg viewBox="0 0 110 52" class="ft-svg">' +
			'<ellipse cx="55" cy="30" rx="52" ry="20" fill="rgba(120,72,40,.12)"/>' +
			'<g transform="translate(55 29) scale(1 .4)">' +
			'<g class="ft-rg ft-rg-1">' + ring(16, 7, 14, 36, "ft-rg-a") + "</g>" +
			'<g class="ft-rg ft-rg-2">' + ring(12, 6, 11, 22, "ft-rg-b", 15) + "</g>" +
			'<g class="ft-rg ft-rg-3">' + ring(8, 5, 8, 10, "ft-rg-c", 22) + "</g>" +
			'<circle class="ft-rg ft-rg-4 ft-rg-d" r="6"/>' +
			dots(16, 48, 1.8) + dots(12, 30, 1.4) +
			"</g></svg>",

		diyas: '<svg viewBox="0 0 90 40" class="ft-svg">' + diya(16, 28, 0.85) + diya(46, 30, 1.05) + diya(76, 28, 0.85) + "</svg>",

		sweetBox:
			'<svg viewBox="0 0 90 58" class="ft-svg">' +
			'<ellipse cx="45" cy="55" rx="38" ry="3" fill="rgba(0,0,0,.15)"/>' +
			'<path d="M14 18 L76 18 L82 4 L20 4 Z" fill="#c2185b"/><path d="M22 7 L78 7" stroke="#ffd54f" stroke-width="1.4"/>' +
			'<path d="M8 22 L82 22 L78 52 L12 52 Z" fill="#e91e63"/>' +
			'<path d="M8 22 L82 22 L81 28 L9 28 Z" fill="#ad1457"/>' +
			'<path d="M14 40 Q45 34 76 40" stroke="#ffd54f" stroke-width="1.4" fill="none"/>' +
			'<circle cx="45" cy="44" r="4" fill="#ffd54f"/><circle cx="45" cy="44" r="2" fill="#e91e63"/>' +
			'<circle cx="20" cy="20" r="6" fill="#ffa726"/><circle cx="31" cy="18" r="6" fill="#ff9800"/>' +
			'<path d="M38 20 L46 14 L54 20 L46 24 Z" fill="#f5e6c8" stroke="#e0e0e0"/>' +
			'<path d="M52 21 L60 15 L68 21 L60 25 Z" fill="#f5e6c8" stroke="#e0e0e0"/>' +
			'<path d="M70 20 m-6 0 a6 6 0 1 0 12 0 a4 4 0 1 0 -8 0 a2 2 0 1 0 4 0" stroke="#fb8c00" stroke-width="2" fill="none"/>' +
			"</svg>",

		fireworks:
			'<svg viewBox="0 0 64 62" class="ft-svg">' +
			'<ellipse cx="32" cy="59" rx="26" ry="3" fill="rgba(0,0,0,.15)"/>' +
			'<g class="ft-rockets">' +
			'<path d="M18 30 V8 M28 30 V2 M38 30 V6 M48 30 V10" stroke="#8d6e63" stroke-width="1.4"/>' +
			'<rect x="15.5" y="12" width="5" height="12" rx="1" fill="#1e88e5"/><path d="M15.5 12 L18 6 L20.5 12 Z" fill="#ffd54f"/>' +
			'<rect x="25.5" y="6" width="5" height="12" rx="1" fill="#e53935"/><path d="M25.5 6 L28 0 L30.5 6 Z" fill="#ffd54f"/>' +
			'<rect x="35.5" y="10" width="5" height="12" rx="1" fill="#43a047"/><path d="M35.5 10 L38 4 L40.5 10 Z" fill="#ffd54f"/>' +
			'<rect x="45.5" y="14" width="5" height="12" rx="1" fill="#8e24aa"/><path d="M45.5 14 L48 8 L50.5 14 Z" fill="#ffd54f"/>' +
			"</g>" +
			'<path d="M8 28 L56 28 L52 58 L12 58 Z" fill="#d32f2f"/>' +
			'<path d="M8 28 L56 28 L55 34 L9 34 Z" fill="#b71c1c"/>' +
			'<path d="M22 44 l2 4.5 l5 .5 l-4 3 l1.4 5 l-4.4 -2.8 l-4.4 2.8 l1.4 -5 l-4 -3 l5 -.5 Z" fill="#ffd54f"/>' +
			'<path d="M42 41 l1.4 3 l3.2 .3 l-2.4 2 l.8 3.2 l-3 -1.8 l-3 1.8 l.8 -3.2 l-2.4 -2 l3.2 -.3 Z" fill="#ffd54f"/>' +
			"</svg>",

		kandil:
			'<svg viewBox="0 0 54 86" class="ft-svg">' +
			'<path d="M27 0 V8" stroke="#795548" stroke-width="1.2"/>' +
			'<circle cx="27" cy="34" r="22" fill="rgba(255,193,7,.22)"/>' +
			'<polygon points="27,8 33,25 51,27 37,38 41,56 27,46 13,56 17,38 3,27 21,25" fill="#ff7043" stroke="#bf360c" stroke-width="1"/>' +
			'<polygon points="27,16 31,27 42,28 33,35 36,47 27,41 18,47 21,35 12,28 23,27" fill="#ffca28"/>' +
			'<circle cx="27" cy="32" r="5" fill="#fff8e1"/>' +
			'<path class="ft-ktail" d="M20 50 q-2 14 1 30 M27 46 q2 18 0 38 M34 50 q2 14 -1 30" stroke="#e91e63" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
			"</svg>",

		miniMarigold:
			'<svg viewBox="0 0 8 8"><circle cx="4" cy="4" r="3.8" fill="#ff9800"/><circle cx="4" cy="4" r="2.6" fill="#ffb300"/><circle cx="4" cy="4" r="1.1" fill="#e65100"/></svg>',
		miniDiya:
			'<svg viewBox="0 0 10 8"><path d="M5 0.5 C4 2 4.3 3.2 5 4 C5.7 3.2 6 2 5 0.5 Z" fill="#ffb300"/><path d="M0.5 4.5 Q5 9 9.5 4.5 Q5 3.6 0.5 4.5 Z" fill="#c56237"/></svg>',
	};

	var SWEETS = [
		{
			label: "லட்டு · Laddoo",
			svg:
				'<circle cx="20" cy="22" r="15" fill="#ffa726"/><circle cx="15" cy="16" r="5" fill="#ffcc80" opacity=".6"/>' +
				'<g fill="#e65100"><circle cx="12" cy="24" r="1"/><circle cx="18" cy="29" r="1"/><circle cx="25" cy="25" r="1"/><circle cx="28" cy="18" r="1"/><circle cx="21" cy="14" r="1"/><circle cx="14" cy="31" r="1"/><circle cx="29" cy="30" r="1"/></g>',
		},
		{
			label: "ஜிலேபி · Jalebi",
			svg:
				'<path d="M20 20 m-2 0 a2 2 0 1 1 4 0 a5 5 0 1 1 -10 0 a8 8 0 1 1 16 0 a11 11 0 1 1 -22 0 a14 14 0 0 1 14 -14" stroke="#fb8c00" stroke-width="4" fill="none" stroke-linecap="round"/>' +
				'<path d="M20 20 m-2 0 a2 2 0 1 1 4 0 a5 5 0 1 1 -10 0 a8 8 0 1 1 16 0 a11 11 0 1 1 -22 0" stroke="#ffe0b2" stroke-width="1" fill="none" opacity=".7"/>',
		},
		{
			label: "பர்பி · Barfi",
			svg:
				'<rect x="7" y="9" width="26" height="22" rx="2" fill="#fff3e0" stroke="#e8d5b5" stroke-width="1.2"/>' +
				'<rect x="7" y="9" width="26" height="6" rx="2" fill="#eceff1"/>' +
				'<g fill="#7cb342"><circle cx="14" cy="21" r="1.4"/><circle cx="22" cy="25" r="1.2"/><circle cx="27" cy="19" r="1.4"/><circle cx="17" cy="27" r="1"/></g>',
		},
		{
			label: "காஜு கத்லி · Kaju Katli",
			svg: '<path d="M20 5 L35 20 L20 35 L5 20 Z" fill="#f5e6c8" stroke="#d7c3a0" stroke-width="1.2"/><path d="M20 8 L32 20 L20 32 L8 20 Z" fill="#eceff1" opacity=".85"/>',
		},
		{
			label: "முறுக்கு · Murukku",
			svg:
				'<path d="M20 20 m0 -2 a2 2 0 1 1 0 4 a5 5 0 1 1 0 -10 a8 8 0 1 1 0 16 a11 11 0 1 1 0 -22 a14 14 0 1 1 0 28" stroke="#c68642" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
				'<path d="M20 20 m0 -2 a2 2 0 1 1 0 4 a5 5 0 1 1 0 -10 a8 8 0 1 1 0 16 a11 11 0 1 1 0 -22 a14 14 0 1 1 0 28" stroke="#8d5524" stroke-width="4.5" fill="none" stroke-dasharray="1 2.2"/>',
		},
		{
			label: "குலாப் ஜாமூன் · Gulab Jamun",
			svg:
				'<path d="M4 22 Q20 40 36 22 Z" fill="#eceff1" stroke="#b0bec5"/>' +
				'<circle cx="14" cy="20" r="7" fill="#5d2a0c"/><circle cx="26" cy="20" r="7" fill="#6d3410"/>' +
				'<circle cx="12" cy="17.5" r="2" fill="#a1683a" opacity=".7"/><circle cx="24" cy="17.5" r="2" fill="#a1683a" opacity=".7"/>' +
				'<path d="M6 23 Q20 30 34 23" stroke="#ffb74d" stroke-width="1.5" fill="none" opacity=".8"/>',
		},
	];

	function sweetSvg(i) {
		return '<svg viewBox="0 0 40 40" class="ft-svg">' + SWEETS[i].svg + "</svg>";
	}

	/* ---------- sounds (synthesised, click-only) ---------- */

	var SFX = {
		/* Plucked-string arpeggio on a bright pentatonic scale. */
		pluck: function (A, t) {
			var notes = ["D5", "E5", "F#5", "A5", "B5", "D6", "B5", "A5"];
			notes.forEach(function (n, i) {
				var f = A.freq(n);
				A.tone(f, t + i * 0.14, 0.7, { type: "triangle", gain: 0.2, attack: 0.003 });
				A.tone(f * 2, t + i * 0.14, 0.25, { gain: 0.06, attack: 0.003 });
			});
		},
		flare: function (A, t) {
			var f = A.noise(t, 0.6, { filter: "bandpass", freq: 300, q: 1.2, gain: 0.25, attack: 0.08 });
			f.frequency.exponentialRampToValueAtTime(1400, t + 0.5);
			A.bell(A.freq("A5"), t + 0.15, 1.2, 0.12);
		},
		whistle: function (A, t, flight) {
			A.tone(700, t, flight, { to: 2300, glide: flight, gain: 0.09, attack: 0.05 });
		},
		bang: function (A, t) {
			A.noise(t, 0.5, { filter: "lowpass", freq: 800, gain: 0.85, attack: 0.002 });
			A.tone(80, t, 0.45, { to: 34, gain: 0.55, attack: 0.002 });
			for (var i = 0; i < 9; i++) {
				A.noise(t + 0.25 + i * 0.07 + Math.random() * 0.05, 0.03, { filter: "highpass", freq: 3000 + Math.random() * 3000, gain: 0.2 });
			}
		},
		pop: function (A, t) {
			A.tone(500, t, 0.14, { to: 160, gain: 0.3 });
		},
		open: function (A, t) {
			A.bell(A.freq("D6"), t, 0.9, 0.13);
			A.bell(A.freq("A6"), t + 0.1, 1.1, 0.1);
		},
	};

	/* ---------- fireworks ---------- */

	function launchFireworks(s, box) {
		var r = box.getBoundingClientRect();
		var x0 = r.left + r.width * 0.5;
		var y0 = r.top + 6;
		var w = window.innerWidth;
		var h = window.innerHeight;
		var plan = [];
		var n = Math.round(rand(3, 5));
		for (var i = 0; i < n; i++) {
			plan.push({
				delay: i * 380 + rand(0, 120),
				flight: rand(800, 1050),
				tx: rand(w * 0.12, w * 0.88),
				ty: rand(h * 0.1, h * 0.42),
				colors: pick(SKY_COLOURS),
			});
		}
		s.sound(function (A, t) {
			plan.forEach(function (p) {
				SFX.whistle(A, t + p.delay / 1000, p.flight / 1000);
				SFX.bang(A, t + (p.delay + p.flight) / 1000);
			});
		});
		plan.forEach(function (p) {
			s.later(function () {
				rocket(s, x0, y0, p);
			}, p.delay);
		});
	}

	function rocket(s, x0, y0, p) {
		var el = kit.el("span", "ft-rocket");
		s.layer.appendChild(el);
		var elapsed = 0;
		s.loop(function (dt) {
			elapsed += dt * 16.67;
			var t = Math.min(elapsed / p.flight, 1);
			var ease = 1 - (1 - t) * (1 - t);
			var x = x0 + (p.tx - x0) * t;
			var y = y0 + (p.ty - y0) * ease;
			el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
			if (Math.random() < 0.6) s.sparkle(x, y + 4, "#ffcc80");
			if (t >= 1) {
				if (el.parentNode) el.parentNode.removeChild(el);
				explode(s, p.tx, p.ty, p.colors);
				return false;
			}
		});
	}

	function explode(s, x, y, colors) {
		var flash = kit.el("span", "ft-flash");
		flash.style.left = x + "px";
		flash.style.top = y + "px";
		s.layer.appendChild(flash);
		kit.removeLater(flash, 800);
		var n = 40;
		for (var i = 0; i < n + 18; i++) {
			// first an outer ring of coloured stars, then an inner ring of gold glitter
			var glitter = i >= n;
			var spark = kit.el("span", glitter ? "ft-spark ft-glitter" : "ft-spark");
			var a = ((glitter ? i - n : i) / (glitter ? 18 : n)) * Math.PI * 2 + rand(-0.08, 0.08);
			var d = glitter ? rand(30, 70) : rand(70, 150);
			if (glitter) {
				spark.style.animationDelay = "0.18s";
			}
			spark.style.left = x + "px";
			spark.style.top = y + "px";
			var colour = glitter ? pick(["#ffd54f", "#fff8e1", "#ffb300"]) : pick(colors);
			spark.style.background = colour;
			spark.style.color = colour;
			spark.style.setProperty("--dx", (Math.cos(a) * d).toFixed(1) + "px");
			spark.style.setProperty("--dy", (Math.sin(a) * d).toFixed(1) + "px");
			spark.style.animationDuration = rand(1.1, 1.6).toFixed(2) + "s";
			s.layer.appendChild(spark);
			kit.removeLater(spark, 1800);
		}
	}

	/* ---------- particle sprites ---------- */

	function marigoldPetal(fill, edge) {
		return function (c, s) {
			c.translate(s / 2, s / 2);
			c.fillStyle = fill;
			c.strokeStyle = edge;
			c.lineWidth = s * 0.03;
			c.beginPath();
			c.moveTo(0, s * 0.38);
			c.bezierCurveTo(-s * 0.36, s * 0.2, -s * 0.36, -s * 0.3, -s * 0.18, -s * 0.38);
			c.lineTo(-s * 0.06, -s * 0.3);
			c.lineTo(s * 0.06, -s * 0.4);
			c.lineTo(s * 0.18, -s * 0.3);
			c.bezierCurveTo(s * 0.36, -s * 0.3, s * 0.36, s * 0.2, 0, s * 0.38);
			c.fill();
			c.stroke();
		};
	}

	function marigold(c, s) {
		var m = s / 2;
		c.translate(m, m);
		for (var ring = 0; ring < 3; ring++) {
			var count = 10 - ring * 2;
			for (var i = 0; i < count; i++) {
				c.save();
				c.rotate((i / count) * Math.PI * 2 + ring * 0.3);
				c.fillStyle = ring === 0 ? "#ef6c00" : ring === 1 ? "#fb8c00" : "#ffa726";
				c.beginPath();
				c.ellipse(0, -s * (0.3 - ring * 0.08), s * 0.11, s * 0.16, 0, 0, Math.PI * 2);
				c.fill();
				c.restore();
			}
		}
		c.fillStyle = "#e65100";
		c.beginPath();
		c.arc(0, 0, s * 0.07, 0, Math.PI * 2);
		c.fill();
	}

	function goldDust(c, s) {
		var m = s / 2;
		var g = c.createRadialGradient(m, m, 0, m, m, m);
		g.addColorStop(0, "rgba(255,253,231,1)");
		g.addColorStop(0.3, "rgba(255,213,79,0.9)");
		g.addColorStop(1, "rgba(255,160,0,0)");
		c.fillStyle = g;
		c.fillRect(0, 0, s, s);
	}

	FT.defineTheme("deepavali", {
		particles: {
			counts: { low: 28, medium: 55, high: 100 },
			kinds: [
				{ weight: 0.32, size: [7, 12], vy: [0.5, 1.2], spin: [-0.06, 0.06], sway: 1.8, alpha: [0.8, 1], draw: marigoldPetal("#ff9800", "#e65100") },
				{ weight: 0.22, size: [7, 12], vy: [0.5, 1.2], spin: [-0.06, 0.06], sway: 1.8, alpha: [0.8, 1], draw: marigoldPetal("#ffc107", "#f57f17") },
				{ weight: 0.16, size: [13, 20], vy: [0.45, 0.95], spin: [-0.03, 0.03], sway: 1.3, alpha: [0.85, 1], draw: marigold },
				{ weight: 0.3, size: [5, 10], vy: [0.25, 0.7], sway: 1, alpha: [0.6, 1], draw: goldDust },
			],
		},

		build: function (s) {
			s.garland({
				className: "ft-dv-garland",
				tile: 80,
				points: [
					[20, 7],
					[40, 8],
					[60, 7],
				],
				itemClass: function (i) {
					return i % 3 === 1 ? "ft-dv-diya" : "ft-dv-marigold";
				},
				itemHtml: function (i) {
					return i % 3 === 1 ? ART.miniDiya : ART.miniMarigold;
				},
			});
			s.add("ft-dv-glow");

			var palette = 0;
			s.add("ft-deco ft-rangoli ft-pal-0", ART.rangoli, {
				title: "Rangoli",
				onClick: function (n) {
					palette = (palette + 1) % 4;
					n.className = n.className.replace(/ft-pal-\d/, "ft-pal-" + palette);
					this.replay(n, "ft-bloom", 1600);
					this.sparkleBurst(n, 10, pick(FESTIVE));
					this.sound(SFX.pluck);
				},
			});

			var greet = 0;
			s.add("ft-deco ft-diyas", ART.diyas, {
				title: "Diyas",
				onClick: function (n) {
					this.replay(n, "ft-flare", 2200);
					this.say(n, GREETINGS[greet++ % GREETINGS.length], 3000);
					this.sparkleBurst(n, 10, "#ffd54f");
					this.sound(SFX.flare);
				},
			});

			var kandil = s.add("ft-flyer ft-kandil", ART.kandil);
			function flyKandil() {
				return s.fly(kandil, {
					passes: 1,
					duration: 7500,
					top: 0.08,
					bottom: 0.5,
					tilt: 8,
					trail: function (x, y) {
						if (Math.random() < 0.55) this.sparkle(x, y, pick(["#ffd54f", "#ff7043", "#ff4081"]));
					},
				});
			}
			s.flyKandil = flyKandil;

			s.add("ft-deco ft-sweetbox", ART.sweetBox, {
				title: "Deepavali sweets",
				onClick: function (n) {
					this.replay(n, "ft-jiggle", 600);
					this.sound(SFX.pop);
					this.burst(n, {
						count: [10, 16],
						className: "ft-dv-sweet",
						title: "Taste me!",
						make: function () {
							var k = Math.floor(Math.random() * SWEETS.length);
							return { html: sweetSvg(k), size: 34, kind: k };
						},
						onOpen: function (it, x, y) {
							var k = it.spec.kind;
							this.confetti(x, y, FESTIVE, 16);
							this.reveal(x, y, sweetSvg(k), SWEETS[k].label);
							this.sound(SFX.open);
							flyKandil();
						},
					});
				},
			});

			var launching = false;
			s.add("ft-deco ft-fwbox", ART.fireworks, {
				title: "Light the fireworks",
				onClick: function (n) {
					if (launching) return;
					launching = true;
					this.replay(n, "ft-launch", 2400);
					launchFireworks(this, n);
					this.later(function () {
						launching = false;
					}, 2600);
				},
			});
		},

		idle: {
			every: [3.5 * 60 * 1000, 6 * 60 * 1000],
			run: function () {
				this.flyKandil();
			},
		},
	});
})();
