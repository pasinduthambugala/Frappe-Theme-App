/*
 * Aluth Avurudu (Sinhala & Tamil New Year) theme for Festival Themes.
 * Falling Erabadu flowers and petals with golden sparkles, a thin gok kola string with bells,
 * a liya-pata border, the milk pot on the hearth, a rabana, an Erabadu branch with a Koha bird,
 * a kavili tray and a clay lamp (pahana).
 *   Milk pot   -> milk boils over (bubbling sound), greetings in Sinhala and Tamil
 *   Rathinna   -> the firecracker string pops from the bottom up, with crackling sound and smoke
 *   Rabana     -> a raban pada (two players, speeding up to a roll) with ripples and music notes
 *   Kavili     -> traditional sweets burst out; open one and the Koha flies across the sky
 *   Koha       -> sings "Ku-oo!" and flies around
 *   Pahana     -> the flame glows brighter
 * All art is inline SVG drawn for this app.
 */
(function () {
	"use strict";
	var FT = window.FestivalThemes;
	if (!FT || !FT.defineTheme) return;
	var kit = FT.kit;
	var rand = kit.rand;
	var pick = kit.pick;

	var GREETINGS = ["සුබ අලුත් අවුරුද්දක් වේවා!", "இனிய புத்தாண்டு நல்வாழ்த்துகள்!", "Happy Sinhala & Tamil New Year!"];
	var FESTIVE = ["#e53935", "#ffca28", "#43a047", "#ff7043", "#fff8e1", "#c62828", "#fdd835"];

	function erabaduCluster(x, y, scale) {
		var out = '<g transform="translate(' + x + " " + y + ") scale(" + (scale || 1) + ')">';
		for (var a = -70; a <= 70; a += 23) {
			out += '<ellipse cx="0" cy="-7" rx="1.8" ry="7" fill="' + (a % 2 ? "#e53935" : "#d32f2f") + '" transform="rotate(' + a + ')"/>';
		}
		return out + '<circle r="2.4" fill="#8e1b1b"/></g>';
	}

	function trifoliate(x, y, rot) {
		return (
			'<g transform="translate(' + x + " " + y + ") rotate(" + rot + ')">' +
			'<ellipse cy="-8" rx="4.5" ry="8" fill="#66bb6a"/><ellipse cy="-8" rx="4.5" ry="8" fill="#4caf50" transform="rotate(-55)"/>' +
			'<ellipse cy="-8" rx="4.5" ry="8" fill="#43a047" transform="rotate(55)"/></g>'
		);
	}

	var ART = {
		pot:
			'<svg viewBox="0 -12 100 122" class="ft-svg">' +
			'<ellipse cx="50" cy="106" rx="44" ry="4" fill="rgba(0,0,0,.18)"/>' +
			'<path d="M14 104 L60 90 M86 104 L40 90" stroke="#6d4c41" stroke-width="6" stroke-linecap="round"/>' +
			'<g class="ft-flame"><path d="M30 99 C26 87 34 81 36 73 C40 81 46 85 42 99 Z" fill="#ff7043"/><path d="M47 101 C41 85 51 77 50 65 C58 75 64 85 57 101 Z" fill="#ffa726"/>' +
			'<path d="M62 99 C60 89 66 83 68 77 C72 85 76 91 70 99 Z" fill="#ff7043"/><path d="M49 99 C46 91 51 85 52 79 C56 85 57 93 54 99 Z" fill="#ffee58"/></g>' +
			'<ellipse cx="18" cy="97" rx="10" ry="8" fill="#8d8d8d"/><ellipse cx="82" cy="97" rx="10" ry="8" fill="#7a7a7a"/><ellipse cx="50" cy="101" rx="9" ry="6" fill="#9e9e9e"/>' +
			'<ellipse cx="50" cy="60" rx="32" ry="27" fill="#b4532a"/>' +
			'<path d="M22 52 Q50 64 78 52" stroke="#f4e3c1" stroke-width="2.4" fill="none"/>' +
			'<path d="M25 58 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4" stroke="#7b1f12" stroke-width="1.6" fill="none"/>' +
			'<path d="M30 72 Q50 82 70 72" stroke="#8e3b1d" stroke-width="2" fill="none" opacity=".6"/>' +
			'<ellipse cx="37" cy="52" rx="5" ry="10" fill="#fff" opacity=".12"/>' +
			'<path d="M34 36 L66 36 L62 44 Q50 48 38 44 Z" fill="#9c4423"/>' +
			'<ellipse cx="50" cy="35" rx="19" ry="5" fill="#c56237"/>' +
			'<ellipse cx="50" cy="35" rx="15" ry="3.6" fill="#fffdf5"/>' +
			'<g class="ft-overflow"><path d="M33 35 Q34 25 42 27 Q46 18 55 24 Q64 21 67 33 Z" fill="#fffdf5"/>' +
			'<circle cx="40" cy="25" r="3" fill="#fffdf5"/><circle cx="58" cy="22" r="3.4" fill="#fffdf5"/>' +
			'<path d="M62 32 Q71 34 71 42 Q73 54 70 60 Q67 56 67 46 Q65 40 60 38 Z" fill="#fffdf5"/>' +
			'<path d="M56 36 Q59 48 57 54 Q54 50 54 42 Z" fill="#fffdf5"/></g>' +
			'<g class="ft-steam" stroke="rgba(150,150,165,.55)" stroke-width="2.2" fill="none" stroke-linecap="round">' +
			'<path d="M42 24 q-5 -6 0 -12 q5 -6 0 -12"/><path d="M54 22 q5 -6 0 -12 q-5 -6 0 -12"/></g>' +
			"</svg>",

		rabana:
			'<svg viewBox="0 0 100 64" class="ft-svg">' +
			'<ellipse cx="50" cy="60" rx="44" ry="4" fill="rgba(0,0,0,.15)"/>' +
			'<path d="M6 26 L6 40 A44 14 0 0 0 94 40 L94 26 Z" fill="#8b2c1a"/>' +
			'<path d="M8 33 A44 14 0 0 0 92 33" stroke="#ffca28" stroke-width="2" fill="none" stroke-dasharray="6 4"/>' +
			'<path d="M10 40 A44 14 0 0 0 90 40" stroke="#5d1a0e" stroke-width="1.5" fill="none"/>' +
			'<g class="ft-skin"><ellipse cx="50" cy="26" rx="44" ry="14" fill="#f3dfb6" stroke="#6d1f12" stroke-width="2.5"/>' +
			'<ellipse cx="50" cy="26" rx="34" ry="10" fill="none" stroke="#c9a46a" stroke-width="1"/>' +
			'<ellipse cx="50" cy="26" rx="20" ry="6" fill="none" stroke="#d8b77e" stroke-width="1" stroke-dasharray="2 3"/>' +
			'<circle cx="50" cy="26" r="3" fill="#b5651d"/></g>' +
			"</svg>",

		branch:
			'<svg viewBox="0 0 120 130" class="ft-svg">' +
			'<path d="M122 40 C96 44 80 52 64 70 C52 84 46 100 40 130" stroke="#5d4037" stroke-width="6" fill="none" stroke-linecap="round"/>' +
			'<path d="M88 48 C84 34 90 24 100 16" stroke="#5d4037" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
			'<path d="M62 74 C50 70 40 74 30 66" stroke="#5d4037" stroke-width="3" fill="none" stroke-linecap="round"/>' +
			'<path d="M50 92 C58 96 66 94 74 100" stroke="#5d4037" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
			trifoliate(76, 58, 30) + trifoliate(44, 82, -40) + trifoliate(108, 42, 70) +
			'<g class="ft-blooms">' +
			erabaduCluster(100, 16, 1.1) + erabaduCluster(30, 66, 1) + erabaduCluster(74, 100, 0.9) + erabaduCluster(118, 34, 0.8) + erabaduCluster(56, 86, 0.7) +
			"</g></svg>",

		kohaPerched:
			'<svg viewBox="0 0 60 50" class="ft-svg">' +
			'<path d="M34 26 L58 40 L56 45 L31 32 Z" fill="#0d1440"/>' +
			'<ellipse cx="28" cy="26" rx="14" ry="9" fill="#111a4d"/>' +
			'<path d="M21 22 Q34 17 45 28 Q32 31 21 28 Z" fill="#1a237e"/>' +
			'<path d="M18 22 Q26 18 34 22" stroke="#3f51b5" stroke-width="1.4" fill="none"/>' +
			'<g class="ft-koha-head"><circle cx="15" cy="18" r="7" fill="#111a4d"/>' +
			'<path class="ft-beak" d="M8.5 16.5 L1 18.6 L8.5 20.6 Z" fill="#c5e1a5"/>' +
			'<circle cx="13" cy="16.5" r="2" fill="#e53935"/><circle cx="13" cy="16.5" r=".8" fill="#111"/></g>' +
			'<path d="M26 34 L25 40 M31 34 L31 40" stroke="#78909c" stroke-width="1.6"/>' +
			"</svg>",

		kohaFlying:
			'<svg viewBox="0 0 120 60" class="ft-svg">' +
			'<path d="M44 30 L4 22 L7 30 L4 38 Z" fill="#0d1440"/>' +
			'<ellipse cx="64" cy="30" rx="22" ry="10" fill="#111a4d"/>' +
			'<circle cx="88" cy="26" r="9" fill="#111a4d"/>' +
			'<path d="M96 24.5 L107 27 L96 29.5 Z" fill="#c5e1a5"/>' +
			'<circle cx="91" cy="23.5" r="2.4" fill="#e53935"/><circle cx="91" cy="23.5" r="1" fill="#111"/>' +
			'<g class="ft-koha-wing"><path d="M72 26 C62 6 46 0 30 2 C44 10 52 20 58 28 Z" fill="#1a237e"/>' +
			'<path d="M68 24 C60 12 50 6 38 5" stroke="#3f51b5" stroke-width="1.2" fill="none"/></g>' +
			"</svg>",

		tray:
			'<svg viewBox="0 0 120 84" class="ft-svg">' +
			'<ellipse cx="60" cy="81" rx="46" ry="3.5" fill="rgba(0,0,0,.15)"/>' +
			'<path d="M48 62 L44 78 H76 L72 62 Z" fill="#c9962b"/><ellipse cx="60" cy="78" rx="18" ry="3.5" fill="#b8860b"/>' +
			'<ellipse cx="60" cy="59" rx="57" ry="10" fill="#c9962b"/><ellipse cx="60" cy="56" rx="53" ry="8" fill="#e8b923"/>' +
			'<ellipse cx="60" cy="56" rx="49" ry="6.5" fill="none" stroke="#b8860b" stroke-width="1" stroke-dasharray="3 3"/>' +
			'<ellipse cx="60" cy="54" rx="44" ry="6" fill="#43a047"/><path d="M18 54 H102" stroke="#2e7d32" stroke-width="1"/>' +
			'<path d="M20 47 Q30 31 48 33 Q34 37 26 49 Z" fill="#fdd835" stroke="#c6a700"/>' +
			'<path d="M28 52 L36 44 L44 52 L36 57 Z" fill="#fffde7" stroke="#e0d8b0"/><circle cx="36" cy="50" r="1.8" fill="#d84315"/>' +
			'<path d="M40 54 L48 46 L56 54 L48 59 Z" fill="#fffde7" stroke="#e0d8b0"/>' +
			'<ellipse cx="64" cy="46" rx="10" ry="6" fill="#6d3b12"/><path d="M61 41 Q64 33 67 41 Z" fill="#6d3b12"/>' +
			'<ellipse cx="77" cy="50" rx="9" ry="5.5" fill="#7b4416"/><path d="M74 46 Q77 39 80 46 Z" fill="#7b4416"/>' +
			'<g transform="translate(52 34)"><circle r="7.5" fill="none" stroke="#e0a030" stroke-width="2.6"/>' +
			'<path d="M0 -7.5 V7.5 M-7.5 0 H7.5 M-5.3 -5.3 L5.3 5.3 M5.3 -5.3 L-5.3 5.3" stroke="#e0a030" stroke-width="1.8"/></g>' +
			'<path d="M86 52 L93 46 L100 52 L93 57 Z" fill="#f2d7a7" stroke="#cfa86a"/>' +
			'<circle cx="92" cy="40" r="6" fill="#4e2a0e"/><circle cx="92" cy="40" r="4" fill="#6b3a17"/>' +
			"</svg>",

		lamp:
			'<svg viewBox="0 0 44 64" class="ft-svg">' +
			'<circle class="ft-lamp-glow" cx="34" cy="30" r="12" fill="rgba(255,193,7,.28)"/>' +
			'<ellipse cx="20" cy="60" rx="16" ry="3" fill="rgba(0,0,0,.15)"/>' +
			'<path d="M14 58 L26 58 L24 50 L16 50 Z" fill="#9c4423"/>' +
			'<path d="M4 44 Q20 60 36 44 Z" fill="#b4532a"/>' +
			'<ellipse cx="20" cy="44" rx="16" ry="4.5" fill="#c56237"/><ellipse cx="20" cy="44" rx="11.5" ry="2.8" fill="#f9a825"/>' +
			'<path d="M30 42 L35 38" stroke="#fff3e0" stroke-width="1.6"/>' +
			'<g class="ft-lamp-flame"><path d="M35 38 C30 31 32 24 35.5 17 C39 24 41 31 36.5 38 Z" fill="#ffb300"/>' +
			'<path d="M35.4 37 C33.6 32 34.4 28.5 35.6 25 C37.2 28.5 37.6 32 36 37 Z" fill="#fff59d"/></g>' +
			"</svg>",

		miniTassel:
			'<svg viewBox="0 0 10 13"><path d="M5 0 L10 8 L5 13 L0 8 Z" fill="#d4e157"/><path d="M5 0 V13 M2 7 L5 13 L8 7" stroke="#9e9d24" stroke-width=".8" fill="none"/></svg>',
		miniBell:
			'<svg viewBox="0 0 10 10"><path d="M5 1 Q8 1 8 6 L9 8 H1 L2 6 Q2 1 5 1 Z" fill="#ffca28" stroke="#c79100" stroke-width=".6"/><circle cx="5" cy="9" r="1.2" fill="#c79100"/></svg>',
	};

	/* Rathinna: a string of red firecrackers hanging from a bamboo pole. */
	var CRACKERS = 12;
	ART.rathinna = (function () {
		var out =
			'<svg viewBox="0 0 64 116" class="ft-svg">' +
			'<ellipse cx="22" cy="113" rx="18" ry="3" fill="rgba(0,0,0,.15)"/>' +
			'<path d="M8 114 Q9 60 44 12" stroke="#c9a66b" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
			'<path d="M7 92 h5 M10 66 h5 M20 42 h5 M32 24 h5" stroke="#8d6e3a" stroke-width="1.6" stroke-linecap="round"/>' +
			'<path d="M44 12 V102" stroke="#795548" stroke-width="1.2"/>' +
			'<rect x="38" y="14" width="12" height="6" rx="1" fill="#ffca28"/><path d="M40 17 h8" stroke="#c62828" stroke-width="1"/>';
		for (var i = 0; i < CRACKERS; i++) {
			var y = 24 + i * 6.4;
			var x = i % 2 ? 45 : 33;
			out +=
				'<g class="ft-cracker" style="--i:' + i + '">' +
				'<rect x="' + x + '" y="' + y + '" width="10" height="4.6" rx="1.2" fill="#d32f2f"/>' +
				'<rect x="' + (x + 4) + '" y="' + y + '" width="2" height="4.6" fill="#ffca28"/>' +
				"</g>";
		}
		return out + '<path class="ft-fuse" d="M44 102 q3 4 0 8" stroke="#5d4037" stroke-width="1.2" fill="none"/></svg>';
	})();

	/* ---------- sounds (synthesised, click-only) ---------- */

	var SFX = {
		/* Asian koel: "ku-OO" calls that climb in pitch, like the real bird at Avurudu time. */
		koha: function (A, t, calls) {
			var f = 620;
			for (var i = 0; i < (calls || 4); i++) {
				A.tone(f, t, 0.16, { gain: 0.32, attack: 0.03 });
				A.tone(f * 1.08, t + 0.22, 0.42, { gain: 0.38, attack: 0.05, to: f * 1.42, glide: 0.3 });
				t += 0.85;
				f *= 1.09;
			}
		},
		/* Rabana: deep "dhoom" strokes and sharp "tha" slaps in a festive rhythm that speeds up. */
		/*
		 * Raban pada: two rabana players, as at an Avurudu game. The lead plays the big rabana
		 * (open "dhom" bass, rim "tha", light "ki"); the second player answers with fast fills on a
		 * smaller, higher rabana. The pada goes slow, then the main pattern, then speeds up into a
		 * roll and one big hit together. Returns the end time.
		 */
		rabana: function (A, t) {
			var c = A.ctx;
			function bus(pan) {
				var g = c.createGain();
				g.connect(A.master);
				if (!c.createStereoPanner) return g;
				var p = c.createStereoPanner();
				p.pan.value = pan;
				p.connect(g);
				return p;
			}
			var lead = bus(-0.35);
			var second = bus(0.4);
			function human(at) {
				return at + Math.random() * 0.014; /* only later: the audio clock may be at 0 */
			}
			function vel(v) {
				return v * (0.85 + Math.random() * 0.3);
			}
			/* size 1 = big rabana, about 1.4 = small rabana */
			function dhom(at, v, size, dest) {
				at = human(at);
				A.tone(118 * size, at, 0.55, { to: 66 * size, glide: 0.35, gain: vel(0.8 * v), attack: 0.002, dest: dest });
				A.tone(176 * size, at, 0.22, { to: 120 * size, glide: 0.2, gain: vel(0.3 * v), attack: 0.002, dest: dest });
				A.noise(at, 0.05, { filter: "lowpass", freq: 650, gain: vel(0.45 * v), dest: dest });
			}
			function tha(at, v, size, dest) {
				at = human(at);
				A.noise(at, 0.07, { filter: "bandpass", freq: 2100 * size, q: 1.6, gain: vel(0.55 * v), dest: dest });
				A.tone(410 * size, at, 0.07, { to: 360 * size, gain: vel(0.2 * v), attack: 0.001, dest: dest });
			}
			function ki(at, v, size, dest) {
				at = human(at);
				A.noise(at, 0.035, { filter: "highpass", freq: 2800 * size, gain: vel(0.28 * v), dest: dest });
			}
			function gum(at, v, size, dest) {
				at = human(at);
				A.tone(150 * size, at, 0.12, { to: 120 * size, gain: vel(0.45 * v), attack: 0.002, dest: dest });
			}
			var STROKE = { D: dhom, T: tha, k: ki, G: gum };
			/* 16 steps per bar; "." is a rest. */
			var LEAD = {
				intro: "D...T...D.T.T...",
				a: "D.Tk D.Tk TkD. TkTk",
				b: "D.Tk DTkT D.D. TkTk",
				run: "DkTk DkTk TkTk DTDT",
			};
			var FILL = {
				a: "..k.k.k...k.k.kk",
				b: ".k.k..kk.k.k..kk",
				run: "kkkkkkkkkkkkkkkk",
			};
			function play(pattern, dest, size, v, step) {
				pattern = pattern.replace(/ /g, "");
				for (var i = 0; i < pattern.length; i++) {
					var fn = STROKE[pattern[i]];
					if (fn) fn(t + i * step, i % 4 === 0 ? v : v * 0.8, size, dest);
				}
			}
			function bar(leadPattern, fillPattern, step) {
				play(leadPattern, lead, 1, 1, step);
				if (fillPattern) play(fillPattern, second, 1.4, 0.7, step);
				t += 16 * step;
			}
			bar(LEAD.intro, null, 0.12);
			bar(LEAD.a, FILL.a, 0.105);
			bar(LEAD.b, FILL.b, 0.095);
			bar(LEAD.run, FILL.run, 0.075);
			/* Roll: rim strokes from both players, faster and louder, then one hit together. */
			var gap = 0.06;
			for (var r = 0; r < 18; r++) {
				tha(t, 0.5 + r * 0.03, r % 2 ? 1.4 : 1, r % 2 ? second : lead);
				t += gap;
				gap = Math.max(0.032, gap * 0.95);
			}
			t += 0.04;
			dhom(t, 1.3, 1, lead);
			dhom(t + 0.005, 1, 1.4, second);
			tha(t, 0.9, 1, lead);
			return t + 0.6;
		},
		/* Rathinna: a crackling run of pops with a few louder bangs. Returns the pop times. */
		rathinna: function (A, t, times) {
			times.forEach(function (ms, i) {
				var at = t + ms / 1000;
				var big = i % 9 === 4;
				A.noise(at, big ? 0.16 : 0.045 + Math.random() * 0.03, {
					filter: big ? "lowpass" : "bandpass",
					freq: big ? 900 : 1400 + Math.random() * 2400,
					q: 0.8,
					gain: big ? 0.9 : 0.35 + Math.random() * 0.35,
				});
				if (big) A.tone(90, at, 0.22, { to: 40, gain: 0.6, attack: 0.002 });
			});
		},
		bubble: function (A, t) {
			for (var i = 0; i < 16; i++) A.tone(180 + Math.random() * 260, t + i * 0.12 + Math.random() * 0.05, 0.09, { gain: 0.16, to: 520, glide: 0.08 });
		},
		chime: function (A, t) {
			["E6", "B6", "E7"].forEach(function (n, i) {
				A.bell(A.freq(n), t + i * 0.12, 0.9, 0.12);
			});
		},
		pop: function (A, t) {
			A.tone(480, t, 0.14, { to: 150, gain: 0.32 });
		},
	};

	/* Pop schedule for the firecracker string, in ms from the start. */
	function crackerTimes() {
		var times = [];
		var t = 0;
		for (var i = 0; i < 44; i++) {
			times.push(Math.round(t));
			t += 35 + Math.random() * 85;
		}
		return times;
	}

	/* Traditional Avurudu sweets thrown from the kavili tray. */
	var SWEETS = [
		{
			label: "කොකිස් · Kokis",
			svg:
				'<g transform="translate(20 20)"><circle r="13" fill="none" stroke="#e8a838" stroke-width="4"/><circle r="6" fill="none" stroke="#e8a838" stroke-width="3"/>' +
				'<path d="M0 -13 V13 M-13 0 H13 M-9.2 -9.2 L9.2 9.2 M9.2 -9.2 L-9.2 9.2" stroke="#e8a838" stroke-width="2.6"/><circle r="15" fill="none" stroke="#b97a1e" stroke-width="1"/></g>',
		},
		{
			label: "කැවුම් · Kevum",
			svg: '<ellipse cx="20" cy="25" rx="16" ry="10" fill="#6d3b12"/><ellipse cx="18" cy="22" rx="9" ry="4" fill="#8d5524" opacity=".7"/><path d="M16 17 Q20 4 24 17 Z" fill="#6d3b12"/>',
		},
		{
			label: "කිරිබත් · Kiribath",
			svg:
				'<path d="M20 4 L36 20 L20 36 L4 20 Z" fill="#fffef2" stroke="#e5dcb5" stroke-width="1.5"/><path d="M12 20 H28 M20 12 V28" stroke="#efe6c4" stroke-width="1"/>' +
				'<circle cx="20" cy="20" r="3.2" fill="#d84315"/>',
		},
		{
			label: "අලුවා · Aluwa",
			svg:
				'<path d="M20 6 L34 20 L20 34 L6 20 Z" fill="#f2d7a7" stroke="#cfa86a" stroke-width="1.5"/><circle cx="16" cy="18" r="1.3" fill="#b8864e"/>' +
				'<circle cx="23" cy="23" r="1.3" fill="#b8864e"/><circle cx="21" cy="14" r="1" fill="#b8864e"/>',
		},
		{
			label: "මුං කැවුම් · Mun Kavum",
			svg: '<path d="M20 5 L35 20 L20 35 L5 20 Z" fill="#a0522d"/><path d="M20 10 L30 20 L20 30 L10 20 Z" fill="#c8a165"/>',
		},
		{
			label: "අතිරස · Athirasa",
			svg: '<circle cx="20" cy="20" r="15" fill="#4e2a0e"/><circle cx="20" cy="20" r="11" fill="#6b3a17"/><circle cx="16" cy="16" r="3" fill="#8a5a2b" opacity=".6"/>',
		},
		{
			label: "කෙසෙල් · Banana",
			svg: '<path d="M6 30 Q12 6 36 8 Q20 15 12 34 Z" fill="#fdd835" stroke="#c6a700" stroke-width="1.5"/><path d="M34 8 l4 -4" stroke="#6d4c41" stroke-width="2.5"/>',
		},
	];

	function sweetSvg(i) {
		return '<svg viewBox="0 0 40 40" class="ft-svg">' + SWEETS[i].svg + "</svg>";
	}

	/* ---------- particle sprites ---------- */

	function erabaduSprite(c, s) {
		c.translate(s / 2, s * 0.62);
		for (var a = -70; a <= 70; a += 20) {
			c.save();
			c.rotate((a * Math.PI) / 180);
			c.fillStyle = a % 40 ? "#e53935" : "#c62828";
			c.beginPath();
			c.ellipse(0, -s * 0.24, s * 0.05, s * 0.22, 0, 0, Math.PI * 2);
			c.fill();
			c.restore();
		}
		c.fillStyle = "#7f1d1d";
		c.beginPath();
		c.arc(0, 0, s * 0.06, 0, Math.PI * 2);
		c.fill();
	}

	function petalSprite(c, s) {
		c.translate(s / 2, s / 2);
		c.fillStyle = "#e53935";
		c.beginPath();
		c.ellipse(0, 0, s * 0.13, s * 0.42, 0, 0, Math.PI * 2);
		c.fill();
		c.strokeStyle = "rgba(255,205,210,.7)";
		c.lineWidth = s * 0.03;
		c.beginPath();
		c.moveTo(0, -s * 0.35);
		c.lineTo(0, s * 0.35);
		c.stroke();
	}

	function goldSprite(c, s) {
		var m = s / 2;
		var g = c.createRadialGradient(m, m, 0, m, m, m);
		g.addColorStop(0, "rgba(255,253,231,1)");
		g.addColorStop(0.3, "rgba(255,202,40,0.95)");
		g.addColorStop(1, "rgba(255,160,0,0)");
		c.fillStyle = g;
		c.beginPath();
		c.moveTo(m, 0);
		c.quadraticCurveTo(m * 1.12, m * 0.88, s, m);
		c.quadraticCurveTo(m * 1.12, m * 1.12, m, s);
		c.quadraticCurveTo(m * 0.88, m * 1.12, 0, m);
		c.quadraticCurveTo(m * 0.88, m * 0.88, m, 0);
		c.fill();
	}

	/* Recorded Asian koel (Koha) call. */
	var KOHA_CLIP = "Music/koel-bird-sound.mp3";

	FT.defineTheme("aluth_avurudu", {
		particles: {
			counts: { low: 28, medium: 55, high: 100 },
			kinds: [
				{ weight: 0.32, size: [14, 24], vy: [0.45, 1.0], spin: [-0.025, 0.025], sway: 1.4, alpha: [0.85, 1], draw: erabaduSprite },
				{ weight: 0.45, size: [7, 13], vy: [0.5, 1.2], spin: [-0.06, 0.06], sway: 1.8, alpha: [0.75, 1], draw: petalSprite },
				{ weight: 0.23, size: [6, 12], vy: [0.3, 0.8], spin: [-0.03, 0.03], sway: 1, alpha: [0.6, 1], draw: goldSprite },
			],
		},

		build: function (s) {
			s.garland({
				className: "ft-av-garland",
				tile: 80,
				points: [
					[20, 7],
					[40, 8],
					[60, 7],
				],
				itemClass: function (i) {
					return i % 3 === 1 ? "ft-av-bell" : "ft-av-tassel";
				},
				itemHtml: function (i) {
					return i % 3 === 1 ? ART.miniBell : ART.miniTassel;
				},
			});
			s.add("ft-liyapata");

			var greet = 0;
			s.add("ft-deco ft-pot", ART.pot, {
				title: "Kiri ithirawima: boil the milk",
				onClick: function (n) {
					this.replay(n, "ft-boil", 4200);
					this.say(n, GREETINGS[greet++ % GREETINGS.length], 3200);
					this.sparkleBurst(n, 12, "#ffca28");
					this.sound(SFX.bubble);
				},
			});

			var lighting = false;
			s.add("ft-deco ft-rathinna", ART.rathinna, {
				title: "Light the rathinna (firecrackers)",
				onClick: function (n) {
					if (lighting) return;
					lighting = true;
					var self = this;
					var times = crackerTimes();
					this.sound(function (A, t) {
						SFX.rathinna(A, t + 0.35, times);
					});
					n.classList.add("ft-lit");
					var crackers = n.querySelectorAll(".ft-cracker");
					/* Burns from the bottom up, in step with the sound. */
					for (var k = 0; k < crackers.length; k++) {
						(function (k) {
							var cracker = crackers[crackers.length - 1 - k];
							var at = 350 + times[Math.round((k * (times.length - 1)) / (crackers.length - 1))];
							self.later(function () {
								var r = cracker.getBoundingClientRect();
								var x = r.left + r.width / 2;
								var y = r.top + r.height / 2;
								cracker.classList.add("ft-popped");
								self.sparkle(x, y, "#fff59d");
								self.sparkle(x + rand(-8, 8), y + rand(-8, 8), "#ff7043");
								self.confetti(x, y, ["#d32f2f", "#c62828", "#ffca28"], 5);
								self.smoke(x, y);
							}, at);
						})(k);
					}
					this.later(function () {
						n.classList.remove("ft-lit");
					}, times[times.length - 1] + 600);
					this.later(function () {
						for (var i = 0; i < crackers.length; i++) crackers[i].classList.remove("ft-popped");
						lighting = false;
					}, times[times.length - 1] + 6000);
				},
			});

			/* One raban pada at a time: clicks while it plays are ignored. */
			var rabanaUntil = 0;
			function rabanaPlaying() {
				return Date.now() < rabanaUntil;
			}

			s.add("ft-deco ft-rabana", ART.rabana, {
				title: "Play the rabana",
				onClick: function (n) {
					if (rabanaPlaying(this)) return;
					var c = this.centerOf(n);
					var end = this.sound(SFX.rabana);
					var seconds = end && FT.audio.ctx ? end - FT.audio.now() : 1;
					rabanaUntil = Date.now() + seconds * 1000;
					/* Keep the drum bouncing for as long as the rhythm plays. */
					var beats = Math.max(3, Math.round(seconds / 0.3));
					n.style.setProperty("--beats", beats);
					this.replay(n, "ft-beat", beats * 300 + 50);
					for (var i = 0; i < Math.min(beats, 12); i++) this.ripple(c.x, c.y - 6, "#ffca28", i * 300);
					this.notes(c.x, c.top, 6, "#c62828");
				},
			});

			var flyer = s.add("ft-flyer ft-koha-flyer", ART.kohaFlying);
			var branch = s.add("ft-deco ft-branch", ART.branch);
			var koha = s.add("ft-koha", ART.kohaPerched, {
				parent: branch,
				title: "The Koha is singing",
				onClick: function (n) {
					this.replay(n, "ft-sing", 1200);
					this.say(branch, "කූ... ඕ! Ku-oo!", 1800);
					var c = this.centerOf(n);
					this.notes(c.x, c.top, 4, "#1a237e");
					kohaCall(this, 6);
					s.later(function () {
						flyKoha();
					}, 900);
				},
			});

			/* The recorded koel call, cut to `seconds`; the synthesised call if the file cannot play. */
			function kohaCall(scene, seconds) {
				if (!FT.audio || !FT.audio.clip) return scene.sound(SFX.koha);
				FT.audio.clip(KOHA_CLIP, { maxSeconds: seconds }).then(function (played) {
					if (!played && FT.audio.enabled()) scene.sound(SFX.koha);
				});
			}

			s.add("ft-deco ft-tray", ART.tray, {
				title: "Kavili: Avurudu sweets",
				onClick: function (n) {
					this.replay(n, "ft-jiggle", 600);
					this.sound(SFX.pop);
					this.burst(n, {
						count: [10, 16],
						className: "ft-sweet",
						title: "Taste me!",
						make: function (i) {
							var k = Math.floor(Math.random() * SWEETS.length);
							return { html: sweetSvg(k), size: 34, kind: k };
						},
						onOpen: function (it, x, y) {
							var k = it.spec.kind;
							this.confetti(x, y, FESTIVE);
							this.reveal(x, y, sweetSvg(k), SWEETS[k].label);
							if (flyKoha()) kohaCall(this, 4);
						},
					});
				},
			});

			s.add("ft-deco ft-lamp", ART.lamp, {
				title: "Light the pahana",
				onClick: function (n) {
					this.replay(n, "ft-glow", 1800);
					this.sparkleBurst(n, 8, "#ffca28");
					this.sound(SFX.chime);
				},
			});

			function flyKoha() {
				return s.fly(flyer, {
					passes: 2,
					top: 0.08,
					bottom: 0.55,
					tilt: 12,
					onStart: function () {
						koha.classList.add("ft-away");
					},
					onDone: function () {
						koha.classList.remove("ft-away");
						s.replay(koha, "ft-back", 700);
					},
					trail: function (x, y) {
						if (Math.random() < 0.55) this.sparkle(x + rand(-6, 6), y + rand(-6, 6), pick(["#e53935", "#ffca28"]));
					},
				});
			}
			s.flyKoha = flyKoha;
		},

		idle: {
			every: [3 * 60 * 1000, 5 * 60 * 1000],
			run: function () {
				this.flyKoha();
			},
		},
	});
})();
