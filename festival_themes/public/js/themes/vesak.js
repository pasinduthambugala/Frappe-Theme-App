/*
 * Vesak theme for Festival Themes.
 * Falling lotus petals with soft rising lights, a thin string of tiny Vesak lanterns, a lotus pond,
 * a row of clay pahan lamps and a large octagonal Vesak kuduwa with paper tails.
 *   Lotus pond   -> the lotus blooms, ripples spread, a temple bell rings, Vesak greeting
 *   Pahan lamps  -> the lamps light one after another, each with a soft chime
 *   Vesak kuduwa -> colours change, tails flutter, small lanterns and flowers burst out;
 *                   open one to see its name, and a sky lantern drifts up with white doves
 * Respectful by design: no sacred figures are drawn. All art is inline SVG drawn for this app.
 */
(function () {
	"use strict";
	var FT = window.FestivalThemes;
	if (!FT || !FT.defineTheme) return;
	var kit = FT.kit;
	var rand = kit.rand;
	var pick = kit.pick;

	var GREETINGS = ["සුබ වෙසක් මංගල්‍යයක් වේවා!", "Happy Vesak!"];
	var GLOW = ["#ffd54f", "#fff8e1", "#ffb74d", "#f48fb1", "#ffffff"];

	/* ---------- art helpers ---------- */

	function pt(cx, cy, r, deg) {
		var a = (deg * Math.PI) / 180;
		return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
	}

	function poly(points) {
		return points
			.map(function (p) {
				return p[0].toFixed(1) + "," + p[1].toFixed(1);
			})
			.join(" ");
	}

	/* Octagonal star lantern ("atapattam kuduwa") centred at cx, cy. */
	function kuduwa(cx, cy, R, r, withTails) {
		var out = "";
		var v = [];
		for (var k = 0; k < 8; k++) v.push(pt(cx, cy, r, k * 45 - 112.5));
		for (var i = 0; i < 8; i++) {
			var p = pt(cx, cy, R, i * 45 - 90);
			out += '<polygon class="' + (i % 2 ? "ft-pb" : "ft-pa") + '" points="' + poly([v[i], p, v[(i + 1) % 8]]) + '"/>';
		}
		out += '<polygon class="ft-pc" points="' + poly(v) + '"/>';
		var inner = [];
		for (var j = 0; j < 8; j++) inner.push(pt(cx, cy, r * 0.62, j * 45 - 112.5));
		out += '<polygon class="ft-pd" points="' + poly(inner) + '"/>';
		out += '<circle class="ft-kglow" cx="' + cx + '" cy="' + cy + '" r="' + r * 0.5 + '"/>';
		// bamboo frame
		var frame = "";
		for (var f = 0; f < 8; f++) {
			var q = pt(cx, cy, R, f * 45 - 90);
			frame += "M" + v[f][0].toFixed(1) + " " + v[f][1].toFixed(1) + " L" + q[0].toFixed(1) + " " + q[1].toFixed(1) + " L" + v[(f + 1) % 8][0].toFixed(1) + " " + v[(f + 1) % 8][1].toFixed(1) + " ";
		}
		out += '<path d="' + frame + '" stroke="#6d4c41" stroke-width="' + (R > 20 ? 1 : 0.6) + '" fill="none" stroke-linejoin="round"/>';
		out += '<polygon points="' + poly(v) + '" stroke="#6d4c41" stroke-width="' + (R > 20 ? 0.9 : 0.5) + '" fill="none"/>';
		if (withTails) {
			var tails = [-14, -7, 0, 7, 14];
			tails.forEach(function (dx, n) {
				var x = cx + dx;
				var y0 = cy + R * 0.55;
				out +=
					'<path class="ft-tail ft-tail-' + (n % 3) + '" style="--i:' + n + '" d="M' + x + " " + y0 +
					" C" + (x - 4) + " " + (y0 + 18) + " " + (x + 4) + " " + (y0 + 36) + " " + x + " " + (y0 + 56 - Math.abs(dx)) +
					'" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
			});
			[pt(cx, cy, R, 180), pt(cx, cy, R, 0)].forEach(function (p, n) {
				out += '<path class="ft-tail ft-tail-' + (n + 1) + '" style="--i:' + (n + 5) + '" d="M' + p[0].toFixed(1) + " " + p[1].toFixed(1) + " q" + (n ? 3 : -3) + ' 10 0 20" stroke-width="2" fill="none" stroke-linecap="round"/>';
			});
		}
		return out;
	}

	function lotusPetals(bigScale) {
		var petals = [
			[-64, 0.8], [64, 0.8], [-40, 0.92], [40, 0.92], [-18, 1], [18, 1], [0, 1.05],
		];
		var out = "";
		petals.forEach(function (p, i) {
			var s = p[1] * bigScale;
			out +=
				'<path class="ft-petal" style="--r:' + p[0] + 'deg;--i:' + i + '" d="M0 0 C' + (-6 * s) + " " + (-6 * s) + " " + (-5 * s) + " " + (-17 * s) + " 0 " + (-24 * s) +
				" C" + 5 * s + " " + -17 * s + " " + 6 * s + " " + -6 * s + ' 0 0 Z"/>';
		});
		return out + '<circle class="ft-seed" cx="0" cy="-5" r="' + 3.4 * bigScale + '"/>';
	}

	var ART = {
		pond:
			'<svg viewBox="0 0 110 66" class="ft-svg">' +
			'<ellipse cx="55" cy="50" rx="53" ry="14" fill="#4fa3d1" opacity=".55"/>' +
			'<ellipse cx="55" cy="51" rx="44" ry="10" fill="#2f7fb5" opacity=".45"/>' +
			'<path d="M18 52 q8 -2 16 0 M70 56 q10 -2 18 0 M40 58 q6 -1.5 12 0" stroke="#bfe6fb" stroke-width="1.2" fill="none" opacity=".9"/>' +
			'<path d="M14 49 a11 4.2 0 1 0 0.1 0 Z" fill="#43a047"/><path d="M14 49 L24 47 L23 50 Z" fill="#4fa3d1"/>' +
			'<path d="M90 52 a10 3.8 0 1 0 0.1 0 Z" fill="#388e3c"/><path d="M90 52 L99 50.5 L98.5 53 Z" fill="#4fa3d1"/>' +
			'<path d="M66 58 a7 2.6 0 1 0 0.1 0 Z" fill="#66bb6a"/>' +
			'<path d="M56 47 V36 M82 49 V42" stroke="#558b2f" stroke-width="1.6"/>' +
			'<g class="ft-lotus" transform="translate(56 38)">' + lotusPetals(1) + "</g>" +
			'<g class="ft-lotus ft-lotus-small" transform="translate(82 43)">' + lotusPetals(0.6) + "</g>" +
			"</svg>",

		lamps: (function () {
			var out = '<svg viewBox="0 0 100 40" class="ft-svg">';
			for (var i = 0; i < 5; i++) {
				var x = 10 + i * 20;
				out +=
					'<g class="ft-plamp" transform="translate(' + x + ' 0)">' +
					'<circle class="ft-pglow" cx="3" cy="22" r="7"/>' +
					'<ellipse cx="0" cy="37.5" rx="8" ry="1.8" fill="rgba(0,0,0,.15)"/>' +
					'<path d="M-8 30 Q0 39 8 30 Z" fill="#b4532a"/>' +
					'<ellipse cx="0" cy="30" rx="8" ry="2.3" fill="#c56237"/><ellipse cx="0" cy="30" rx="5.6" ry="1.4" fill="#f9a825"/>' +
					'<path d="M3 29.5 L5 27.5" stroke="#5d4037" stroke-width="1"/>' +
					'<g class="ft-pflame"><path d="M5 27.5 C3 24.5 4 21 5.4 18 C7 21 7.6 24.5 5.6 27.5 Z" fill="#ffb300"/>' +
					'<path d="M5.2 27 C4.6 25 5 23.5 5.5 22 C6.1 23.5 6.3 25 5.7 27 Z" fill="#fff59d"/></g>' +
					"</g>";
			}
			return out + "</svg>";
		})(),

		kuduwa:
			'<svg viewBox="0 0 80 142" class="ft-svg">' +
			'<path d="M40 0 V16" stroke="#795548" stroke-width="1.2"/>' +
			'<circle cx="40" cy="16" r="1.6" fill="#795548"/>' +
			kuduwa(40, 46, 30, 18, true) +
			"</svg>",

		miniKudu:
			'<svg viewBox="0 0 10 13"><path d="M5 0 L9.5 4.5 L5 9 L0.5 4.5 Z" fill="#ffd54f" stroke="#e65100" stroke-width=".7"/>' +
			'<path d="M5 2 L7.5 4.5 L5 7 L2.5 4.5 Z" fill="#ff7043"/><path d="M3.5 8 V13 M5 9 V12.5 M6.5 8 V13" stroke="#e53935" stroke-width=".8"/></svg>',

		miniLight: '<svg viewBox="0 0 6 6"><circle cx="3" cy="3" r="2.6" fill="#fff59d"/></svg>',

		skyLantern:
			'<svg viewBox="0 0 50 66" class="ft-svg">' +
			'<circle class="ft-sky-glow" cx="25" cy="34" r="24" fill="rgba(255,200,100,.25)"/>' +
			'<path d="M10 8 Q25 0 40 8 L36 50 Q25 54 14 50 Z" fill="#ffcc80"/>' +
			'<path d="M14 10 Q25 4 36 10 L33 48 Q25 51 17 48 Z" fill="#ffe0b2" opacity=".75"/>' +
			'<path d="M25 4 V52 M17 7 L18 50 M33 7 L32 50" stroke="#ffb74d" stroke-width=".8" opacity=".7"/>' +
			'<ellipse cx="25" cy="51" rx="11" ry="2.6" fill="#a1887f"/>' +
			'<path class="ft-sky-flame" d="M25 58 C22 55 23 52 25 49 C27 52 28 55 25 58 Z" fill="#ff9800"/>' +
			"</svg>",

		dove:
			'<svg viewBox="0 0 60 30" class="ft-svg">' +
			'<g class="ft-dove-wings"><path d="M28 14 C22 2 12 0 4 4 C12 8 18 12 24 17 Z M32 14 C38 2 48 0 56 4 C48 8 42 12 36 17 Z" fill="#fafafa" stroke="#cfd8dc" stroke-width=".8"/></g>' +
			'<ellipse cx="30" cy="17" rx="10" ry="4.6" fill="#ffffff" stroke="#cfd8dc" stroke-width=".8"/>' +
			'<circle cx="40" cy="14.5" r="3.6" fill="#ffffff" stroke="#cfd8dc" stroke-width=".8"/>' +
			'<path d="M43.4 14 L47 15 L43.4 16 Z" fill="#ff8a65"/><circle cx="41" cy="13.6" r=".7" fill="#263238"/>' +
			'<path d="M20 17 L12 14 L13 18 L11 21 Z" fill="#ffffff" stroke="#cfd8dc" stroke-width=".8"/>' +
			"</svg>",
	};

	/* Small things that burst out of the kuduwa. */
	var GIFTS = [
		{
			label: "නෙළුම් · Lotus",
			svg:
				'<g transform="translate(20 30)">' +
				'<path d="M0 0 C-12 -2 -16 -8 -17 -12 C-10 -11 -5 -7 0 0 Z M0 0 C12 -2 16 -8 17 -12 C10 -11 5 -7 0 0 Z" fill="#f8bbd0" stroke="#ec407a" stroke-width=".8"/>' +
				'<path d="M0 0 C-8 -6 -9 -16 -6 -22 C-2 -16 -1 -8 0 0 Z M0 0 C8 -6 9 -16 6 -22 C2 -16 1 -8 0 0 Z" fill="#f48fb1" stroke="#ec407a" stroke-width=".8"/>' +
				'<path d="M0 0 C-4 -8 -4 -18 0 -26 C4 -18 4 -8 0 0 Z" fill="#fce4ec" stroke="#ec407a" stroke-width=".8"/>' +
				'<ellipse cx="0" cy="2" rx="13" ry="2.4" fill="#66bb6a"/></g>',
		},
		{
			label: "වෙසක් කූඩුව · Vesak lantern",
			svg: '<g class="ft-mini-kudu">' + kuduwa(20, 18, 15, 9, false) + '<path d="M16 26 V39 M20 27 V38 M24 26 V39" stroke="#e53935" stroke-width="1.6" stroke-linecap="round"/></g>',
		},
		{
			label: "පහන · Oil lamp",
			svg:
				'<circle cx="25" cy="16" r="9" fill="rgba(255,193,7,.3)"/><path d="M6 26 Q20 40 34 26 Z" fill="#b4532a"/>' +
				'<ellipse cx="20" cy="26" rx="14" ry="4" fill="#c56237"/><ellipse cx="20" cy="26" rx="10" ry="2.4" fill="#f9a825"/>' +
				'<path d="M25 24.5 C22 20 23 15 25.5 10 C28 15 29 20 26 24.5 Z" fill="#ffb300"/><path d="M25.5 23.5 C24.5 21 25 18.5 25.6 16.5 C26.4 18.5 26.6 21 25.9 23.5 Z" fill="#fff59d"/>',
		},
		{
			label: "අරලිය · Araliya",
			svg: (function () {
				var out = '<g transform="translate(20 20)">';
				for (var i = 0; i < 5; i++) {
					out += '<ellipse cx="0" cy="-9" rx="5.6" ry="10" fill="#fffde7" stroke="#f0e6b0" stroke-width=".8" transform="rotate(' + (i * 72 + 12) + ') skewX(12)"/>';
				}
				return out + '<circle r="4.6" fill="#ffca28"/><circle r="2" fill="#ffb300"/></g>';
			})(),
		},
		{
			label: "බකට් කූඩුව · Bucket lantern",
			svg:
				'<path d="M20 2 V7" stroke="#795548" stroke-width="1"/><ellipse cx="20" cy="8" rx="10" ry="3" fill="#ef6c00"/>' +
				'<path d="M10 8 L12 30 Q20 33 28 30 L30 8 Q20 11 10 8 Z" fill="#ffca28"/>' +
				'<path d="M13 14 Q20 17 27 14 M13.5 20 Q20 23 26.5 20 M14 26 Q20 29 26 26" stroke="#e53935" stroke-width="1.6" fill="none"/>' +
				'<path d="M14 31 V39 M20 32 V38 M26 31 V39" stroke="#7b1fa2" stroke-width="1.4"/>',
		},
	];

	function giftSvg(i) {
		return '<svg viewBox="0 0 40 40" class="ft-svg">' + GIFTS[i].svg + "</svg>";
	}

	/* ---------- sounds (synthesised, click-only) ---------- */

	var SFX = {
		/* Temple bell: a low strike with inharmonic partials and a long, fading hum. */
		templeBell: function (A, t) {
			var f = 196;
			[[1, 0.5, 3.6], [2.0, 0.22, 2.4], [2.76, 0.16, 1.8], [5.4, 0.07, 0.9], [0.5, 0.12, 3.8]].forEach(function (p) {
				A.tone(f * p[0], t, p[2], { gain: p[1], attack: 0.004 });
			});
		},
		lampChime: function (A, t, i) {
			A.bell(A.freq(["C6", "D6", "E6", "G6", "A6"][i % 5]), t, 1.2, 0.14);
		},
		windChimes: function (A, t) {
			var notes = ["C6", "D6", "E6", "G6", "A6", "C7", "D7"];
			for (var i = 0; i < 9; i++) A.bell(A.freq(pick(notes)), t + i * 0.16 + Math.random() * 0.08, 1.4, 0.09);
		},
		open: function (A, t) {
			A.bell(A.freq("E6"), t, 1, 0.14);
			A.bell(A.freq("B6"), t + 0.12, 1.2, 0.11);
		},
	};

	/* ---------- particle sprites ---------- */

	function petal(fill, edge) {
		return function (c, s) {
			c.translate(s / 2, s / 2);
			c.fillStyle = fill;
			c.strokeStyle = edge;
			c.lineWidth = s * 0.03;
			c.beginPath();
			c.moveTo(0, s * 0.42);
			c.bezierCurveTo(-s * 0.32, s * 0.2, -s * 0.22, -s * 0.28, 0, -s * 0.44);
			c.bezierCurveTo(s * 0.22, -s * 0.28, s * 0.32, s * 0.2, 0, s * 0.42);
			c.fill();
			c.stroke();
		};
	}

	function mote(c, s) {
		var m = s / 2;
		var g = c.createRadialGradient(m, m, 0, m, m, m);
		g.addColorStop(0, "rgba(255,250,225,1)");
		g.addColorStop(0.35, "rgba(255,213,79,0.8)");
		g.addColorStop(1, "rgba(255,183,77,0)");
		c.fillStyle = g;
		c.fillRect(0, 0, s, s);
	}

	FT.defineTheme("vesak", {
		particles: {
			counts: { low: 26, medium: 52, high: 95 },
			kinds: [
				{ weight: 0.32, size: [9, 16], vy: [0.4, 0.95], spin: [-0.03, 0.03], sway: 1.6, alpha: [0.8, 1], draw: petal("#f8bbd0", "#ec407a") },
				{ weight: 0.22, size: [9, 15], vy: [0.4, 0.95], spin: [-0.03, 0.03], sway: 1.6, alpha: [0.8, 1], draw: petal("#fffaf3", "#e8c7d4") },
				{ weight: 0.46, size: [6, 13], vy: [-0.45, -0.12], sway: 1.1, alpha: [0.45, 0.9], draw: mote },
			],
		},

		build: function (s) {
			s.garland({
				className: "ft-vs-garland",
				tile: 80,
				points: [
					[20, 7],
					[40, 8],
					[60, 7],
				],
				itemClass: function (i) {
					return i % 3 === 1 ? "ft-vs-kudu" : "ft-vs-light";
				},
				itemHtml: function (i) {
					return i % 3 === 1 ? ART.miniKudu : ART.miniLight;
				},
			});
			s.add("ft-vs-water");

			var greet = 0;
			s.add("ft-deco ft-pond", ART.pond, {
				title: "Lotus pond",
				onClick: function (n) {
					this.replay(n, "ft-bloom", 4200);
					this.say(n, GREETINGS[greet++ % GREETINGS.length], 3000);
					var c = this.centerOf(n);
					for (var i = 0; i < 4; i++) this.ripple(c.x, c.y + 12, "#81d4fa", i * 320);
					this.sparkleBurst(n, 8, "#fff59d");
					this.sound(SFX.templeBell);
				},
			});

			var lighting = false;
			s.add("ft-deco ft-lamps", ART.lamps, {
				title: "Light the pahan",
				onClick: function (n) {
					if (lighting) return;
					lighting = true;
					var lamps = n.querySelectorAll(".ft-plamp");
					var self = this;
					this.sound(function (A, t) {
						for (var i = 0; i < lamps.length; i++) SFX.lampChime(A, t + i * 0.42, i);
					});
					for (var i = 0; i < lamps.length; i++) {
						(function (lamp, k) {
							self.later(function () {
								lamp.classList.add("ft-on");
								var r = lamp.getBoundingClientRect();
								self.sparkle(r.left + r.width * 0.7, r.top + r.height * 0.45, "#ffd54f");
							}, k * 420);
						})(lamps[i], i);
					}
					this.later(function () {
						for (var i = 0; i < lamps.length; i++) lamps[i].classList.remove("ft-on");
						lighting = false;
					}, 14000);
				},
			});

			var sky = s.add("ft-flyer ft-sky", ART.skyLantern);

			function release(withDoves) {
				var started = s.fly(sky, {
					passes: 1,
					duration: 8000,
					top: 0.06,
					bottom: 0.5,
					tilt: 6,
					trail: function (x, y) {
						if (Math.random() < 0.5) this.sparkle(x, y, pick(["#ffd54f", "#ffb74d"]));
					},
				});
				if (withDoves) s.flock(ART.dove, Math.round(rand(4, 6)), { className: "ft-dove", size: [42, 60], ratio: 0.5, top: 0.08, bottom: 0.45 });
				return started;
			}
			s.release = release;

			var palette = 0;
			s.add("ft-deco ft-kuduwa ft-pal-0", ART.kuduwa, {
				title: "Vesak kuduwa",
				onClick: function (n) {
					palette = (palette + 1) % 4;
					n.className = n.className.replace(/ft-pal-\d/, "ft-pal-" + palette);
					this.replay(n, "ft-flutter", 1600);
					this.sound(SFX.windChimes);
					this.sparkleBurst(n, 10, pick(GLOW));
					this.burst(n, {
						count: [10, 15],
						className: "ft-vs-item",
						title: "Open me!",
						make: function () {
							var k = Math.floor(Math.random() * GIFTS.length);
							return { html: giftSvg(k), size: 36, kind: k };
						},
						onOpen: function (it, x, y) {
							var k = it.spec.kind;
							this.confetti(x, y, GLOW, 16);
							this.reveal(x, y, giftSvg(k), GIFTS[k].label);
							this.sound(SFX.open);
							release(true);
						},
					});
				},
			});
		},

		idle: {
			every: [3.5 * 60 * 1000, 6 * 60 * 1000],
			run: function () {
				this.release(Math.random() < 0.5);
			},
		},
	});
})();
