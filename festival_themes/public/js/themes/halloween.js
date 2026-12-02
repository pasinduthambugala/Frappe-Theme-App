/*
 * Halloween theme for Festival Themes.
 * Drifting autumn leaves and glowing embers, a thin string of jack-o'-lantern lights and bats,
 * purple fog, a glowing pumpkin, a black cat, a ghost behind a tombstone, a haunted house and a
 * dangling spider.
 *   Pumpkin  -> lid pops and candy bursts out; open a candy for a treat (or a trick!) and the witch flies by
 *   Cat      -> arches, eyes flash, "Meow!"
 *   Ghost    -> "Boo!" and swoops around the screen
 *   House    -> windows flash and a flock of bats pours out
 *   Spider   -> drops down on its thread and climbs back
 * All art is inline SVG drawn for this app.
 */
(function () {
	"use strict";
	var FT = window.FestivalThemes;
	if (!FT || !FT.defineTheme) return;
	var kit = FT.kit;
	var rand = kit.rand;
	var pick = kit.pick;

	var CANDY_COLORS = ["#e53935", "#8e24aa", "#43a047", "#fb8c00", "#1e88e5", "#ec407a", "#fdd835"];
	var SPOOKY = ["#ff9100", "#b388ff", "#76ff03", "#ffd600", "#ffffff", "#7c4dff"];

	var ART = {
		pumpkin:
			'<svg viewBox="0 0 110 100" class="ft-svg">' +
			'<ellipse cx="55" cy="96" rx="44" ry="4" fill="rgba(0,0,0,.2)"/>' +
			'<g class="ft-pk-lid"><path d="M51 28 C50 18 54 9 62 6 L65 10 C60 13 58 19 59 28 Z" fill="#4e7a2a"/>' +
			'<path d="M61 10 q10 -7 15 2" stroke="#558b2f" stroke-width="2" fill="none"/><path d="M73 10 q4 -1 5 3 q-4 1 -5 -3z" fill="#7cb342"/></g>' +
			'<ellipse cx="55" cy="61" rx="50" ry="35" fill="#d9600f"/>' +
			'<ellipse cx="33" cy="61" rx="24" ry="34" fill="#ec7a1c"/>' +
			'<ellipse cx="77" cy="61" rx="24" ry="34" fill="#ec7a1c"/>' +
			'<ellipse cx="55" cy="61" rx="20" ry="35" fill="#f78f2e"/>' +
			'<path d="M30 31 Q22 61 30 93 M80 31 Q88 61 80 93 M55 26 V96" stroke="#c4540b" stroke-width="1.6" fill="none" opacity=".55"/>' +
			'<g class="ft-pk-face">' +
			'<path d="M27 52 L42 42 L45 60 Z"/><path d="M83 52 L68 42 L65 60 Z"/>' +
			'<path d="M55 57 L49 68 L61 68 Z"/>' +
			'<path d="M24 70 Q55 100 86 70 Q80 76 73 74 L71 80 L64 76 Q55 80 46 76 L39 80 L37 74 Q30 76 24 70 Z"/>' +
			"</g>" +
			'<ellipse cx="38" cy="42" rx="5" ry="9" fill="#fff" opacity=".12" transform="rotate(20 38 42)"/>' +
			"</svg>",

		cat:
			'<svg viewBox="0 0 80 100" class="ft-svg">' +
			'<ellipse cx="40" cy="97" rx="28" ry="3" fill="rgba(0,0,0,.2)"/>' +
			'<g class="ft-cat-tail"><path d="M56 92 C78 90 80 66 70 56 C66 50 72 44 77 48" stroke="#1b1622" stroke-width="7" stroke-linecap="round" fill="none"/></g>' +
			'<g class="ft-cat-body">' +
			'<path d="M18 96 C14 74 20 54 30 46 L50 46 C60 54 66 74 62 96 Z" fill="#1b1622"/>' +
			'<circle cx="40" cy="36" r="17" fill="#1b1622"/>' +
			'<path d="M25 28 L22 7 L37 21 Z M55 28 L58 7 L43 21 Z" fill="#1b1622"/>' +
			'<path d="M26 24 L24 13 L32 21 Z M54 24 L56 13 L48 21 Z" fill="#5b3a55"/>' +
			'<g class="ft-cat-eyes"><ellipse cx="33" cy="35" rx="4.6" ry="5.2" fill="#c6f432"/><ellipse cx="47" cy="35" rx="4.6" ry="5.2" fill="#c6f432"/>' +
			'<ellipse class="ft-pupil" cx="33" cy="35" rx="1.2" ry="4.2" fill="#111"/><ellipse class="ft-pupil" cx="47" cy="35" rx="1.2" ry="4.2" fill="#111"/></g>' +
			'<path d="M38 42 L42 42 L40 44.5 Z" fill="#f48fb1"/>' +
			'<path d="M21 41 L33 43 M21 46 L33 45 M59 41 L47 43 M59 46 L47 45" stroke="#9d93a6" stroke-width=".9"/>' +
			'<path d="M36 47 Q40 50 44 47" stroke="#9d93a6" stroke-width="1" fill="none"/>' +
			'<path d="M30 53 Q40 58 50 53" stroke="#8e24aa" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="58" r="2.6" fill="#ffca28"/>' +
			'<path d="M28 96 Q30 88 34 96 M46 96 Q50 88 52 96" stroke="#3a3044" stroke-width="2" fill="none"/>' +
			"</g></svg>",

		ghost:
			'<svg viewBox="0 0 80 100" class="ft-svg">' +
			'<path class="ft-ghost-arm-l" d="M14 56 Q4 52 5 40" stroke="#f8f7ff" stroke-width="9" stroke-linecap="round" fill="none"/>' +
			'<path class="ft-ghost-arm-r" d="M66 56 Q76 52 75 40" stroke="#f8f7ff" stroke-width="9" stroke-linecap="round" fill="none"/>' +
			'<path d="M10 52 Q10 8 40 8 Q70 8 70 52 L70 86 Q65 78 59 86 Q53 94 47 86 Q41 78 35 86 Q29 94 23 86 Q17 78 10 86 Z" fill="#f8f7ff" stroke="#d6cdf2" stroke-width="1.5"/>' +
			'<ellipse cx="30" cy="40" rx="4.5" ry="6.5" fill="#2d2440"/><ellipse cx="50" cy="40" rx="4.5" ry="6.5" fill="#2d2440"/>' +
			'<circle cx="31.5" cy="37.5" r="1.5" fill="#fff"/><circle cx="51.5" cy="37.5" r="1.5" fill="#fff"/>' +
			'<ellipse class="ft-ghost-mouth" cx="40" cy="56" rx="5" ry="6.5" fill="#2d2440"/>' +
			'<ellipse cx="22" cy="50" rx="4" ry="2.4" fill="#f8bbd0" opacity=".75"/><ellipse cx="58" cy="50" rx="4" ry="2.4" fill="#f8bbd0" opacity=".75"/>' +
			"</svg>",

		tombstone:
			'<svg viewBox="0 0 80 72" class="ft-svg">' +
			'<path d="M14 68 V26 Q14 6 40 6 Q66 6 66 26 V68 Z" fill="#8d8f9e" stroke="#5f6170" stroke-width="2"/>' +
			'<path d="M19 62 V28 Q19 11 40 11" stroke="#a9abb8" stroke-width="2" fill="none"/>' +
			'<text x="40" y="38" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="14" fill="#4a4c5a">RIP</text>' +
			'<path d="M30 46 h20 M34 52 h12" stroke="#6d6f7e" stroke-width="2" stroke-linecap="round"/>' +
			'<path d="M53 17 l-4 7 l3 3 l-3 6" stroke="#5f6170" stroke-width="1.2" fill="none"/>' +
			'<path d="M2 72 Q8 60 11 72 Q14 62 19 72 H61 Q65 60 68 72 Q72 62 78 72 Z" fill="#3e5b2a"/>' +
			'<ellipse cx="66" cy="66" rx="7" ry="5.5" fill="#f57c00"/><path d="M66 61 q0 -3 2 -4" stroke="#4e7a2a" stroke-width="1.6" fill="none"/>' +
			"</svg>",

		house:
			'<svg viewBox="0 0 120 120" class="ft-svg">' +
			'<circle class="ft-moon" cx="94" cy="20" r="15" fill="#fff4c2"/>' +
			'<circle cx="88" cy="16" r="3" fill="#efe1a0"/><circle cx="99" cy="26" r="2" fill="#efe1a0"/><circle cx="97" cy="13" r="1.5" fill="#efe1a0"/>' +
			'<path d="M80 34 q3 -3 6 0 q3 -3 6 0 q-3 1 -6 3 q-3 -2 -6 -3z M100 42 q2 -2 4 0 q2 -2 4 0 q-2 1 -4 2 q-2 -1 -4 -2z" fill="#2b2238"/>' +
			'<path d="M2 118 V68 L30 44 L58 68 V118 Z" fill="#2b2238"/>' +
			'<path d="M-3 72 L30 38 L63 72 Z" fill="#1f1830"/>' +
			'<path d="M46 118 V54 H82 V118 Z" fill="#33284a"/>' +
			'<path d="M41 57 L64 12 L87 57 Z" fill="#1f1830"/>' +
			'<path d="M64 12 Q60 6 66 2" stroke="#1f1830" stroke-width="2" fill="none"/>' +
			'<path d="M78 118 V76 L99 60 L120 76 V118 Z" fill="#2b2238"/>' +
			'<path d="M72 78 L99 54 L124 78 Z" fill="#1f1830"/>' +
			'<rect class="ft-window" x="12" y="78" width="10" height="12" rx="1"/><rect class="ft-window" x="35" y="78" width="10" height="12" rx="1"/>' +
			'<rect class="ft-window" x="58" y="40" width="12" height="13" rx="6"/><rect class="ft-window" x="58" y="68" width="12" height="12" rx="1"/>' +
			'<rect class="ft-window" x="92" y="82" width="10" height="12" rx="1"/>' +
			'<path d="M17 78 V90 M12 84 H22 M40 78 V90 M35 84 H45 M97 82 V94 M92 88 H102" stroke="#1f1830" stroke-width="1.2"/>' +
			'<path d="M57 118 V102 Q64 93 71 102 V118 Z" fill="#150f20"/>' +
			'<path d="M0 118 H120" stroke="#150f20" stroke-width="3"/>' +
			"</svg>",

		spider:
			'<svg viewBox="0 0 40 40" class="ft-svg">' +
			'<g class="ft-spider-legs" stroke="#1a1420" stroke-width="2" fill="none" stroke-linecap="round">' +
			'<path d="M15 18 Q7 11 2 15 M14 21 Q5 20 1 25 M15 24 Q7 28 4 34 M16 27 Q12 32 10 38"/>' +
			'<path d="M25 18 Q33 11 38 15 M26 21 Q35 20 39 25 M25 24 Q33 28 36 34 M24 27 Q28 32 30 38"/></g>' +
			'<ellipse cx="20" cy="26" rx="8" ry="9" fill="#1a1420"/><circle cx="20" cy="16" r="5.5" fill="#1a1420"/>' +
			'<path d="M18 24 L22 24 L20 27 L22 30 L18 30 L20 27 Z" fill="#e53935"/>' +
			'<circle cx="17.8" cy="15" r="1.7" fill="#fff"/><circle cx="22.2" cy="15" r="1.7" fill="#fff"/>' +
			'<circle cx="18" cy="15.4" r=".8" fill="#111"/><circle cx="22" cy="15.4" r=".8" fill="#111"/>' +
			"</svg>",

		witch:
			'<svg viewBox="0 -22 220 132" class="ft-svg">' +
			'<path d="M28 78 L196 60" stroke="#7a4a24" stroke-width="5" stroke-linecap="round"/>' +
			'<path d="M34 76 C20 66 6 62 0 66 C8 72 6 80 0 88 C8 92 22 90 34 82 Z" fill="#d4a24c"/>' +
			'<path d="M30 72 L6 69 M30 77 L4 78 M30 82 L6 87" stroke="#a87b2c" stroke-width="1.4"/>' +
			'<path d="M31 72 L35 84" stroke="#6a1b9a" stroke-width="4"/>' +
			'<g class="ft-broom-cat"><path d="M50 74 C48 64 52 58 58 58 C64 58 66 64 64 72 Z" fill="#111"/><circle cx="60" cy="53" r="6" fill="#111"/>' +
			'<path d="M55 50 L55 43 L59 48 Z M63 49 L66 43 L66 51 Z" fill="#111"/><circle cx="58.3" cy="53" r="1.3" fill="#ffeb3b"/><circle cx="62.5" cy="53" r="1.3" fill="#ffeb3b"/>' +
			'<path d="M50 72 Q38 70 41 58" stroke="#111" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>' +
			'<g class="ft-cape"><path d="M106 44 C88 42 72 50 56 66 C68 63 76 68 84 72 C92 63 100 60 112 62 Z" fill="#4a148c"/></g>' +
			'<path d="M118 68 L126 92" stroke="#2b2238" stroke-width="7" stroke-linecap="round"/>' +
			'<path d="M118 68 L126 92" stroke="#8e24aa" stroke-width="7" stroke-dasharray="4 4"/>' +
			'<path d="M122 90 L138 93 Q142 89 139 86 L126 87 Z" fill="#111"/>' +
			'<path d="M100 66 C100 46 108 34 118 32 C128 34 134 46 132 66 Z" fill="#1d1428"/>' +
			'<path d="M96 70 Q116 60 140 66 L134 78 Q114 74 100 80 Z" fill="#1d1428"/>' +
			'<path d="M124 44 Q140 52 150 62" stroke="#1d1428" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="152" cy="63" r="4" fill="#8bc34a"/>' +
			'<path d="M112 20 C98 24 92 36 86 44 C94 42 100 38 104 36 C100 44 98 50 90 54 C104 52 110 44 115 33 Z" fill="#ff7043"/>' +
			'<circle cx="120" cy="24" r="10" fill="#9ccc65"/>' +
			'<path d="M129 23 L141 28 L129 29 Z" fill="#8bc34a"/>' +
			'<circle cx="124" cy="21" r="1.7" fill="#111"/><path d="M121 30 q4 3 7 0" stroke="#33691e" stroke-width="1.3" fill="none"/>' +
			'<path d="M102 16 Q120 9 140 16 Q121 21 102 16 Z" fill="#1d1428"/>' +
			'<path d="M110 15 L113 -6 Q115 -16 98 -19 Q118 -21 121 -8 L131 15 Z" fill="#1d1428"/>' +
			'<path d="M110.5 11 L130 11 L131 15 L110 15 Z" fill="#8e24aa"/><rect x="117" y="10.5" width="5" height="5" fill="none" stroke="#ffca28" stroke-width="1.2"/>' +
			"</svg>",

		bat:
			'<svg viewBox="0 0 60 30" class="ft-svg">' +
			'<g class="ft-bat-wings"><path d="M30 14 C24 4 14 2 2 8 C8 10 10 14 8 18 C14 15 18 16 20 20 C22 16 26 15 30 16 Z M30 14 C36 4 46 2 58 8 C52 10 50 14 52 18 C46 15 42 16 40 20 C38 16 34 15 30 16 Z" fill="#1a1222"/></g>' +
			'<ellipse cx="30" cy="16" rx="5" ry="6" fill="#1a1222"/>' +
			'<path d="M26 11 L27 5 L29 10 Z M34 11 L33 5 L31 10 Z" fill="#1a1222"/>' +
			'<circle cx="28" cy="14" r="1.1" fill="#ff5252"/><circle cx="32" cy="14" r="1.1" fill="#ff5252"/>' +
			"</svg>",

		miniPumpkin:
			'<svg viewBox="0 0 12 11"><ellipse cx="6" cy="6.5" rx="5.5" ry="4.3" fill="#ff8f00"/><path d="M6 2.2 q0 -1.5 1.2 -2" stroke="#558b2f" stroke-width="1.2" fill="none"/>' +
			'<path d="M3.5 5.5 L4.6 4.6 L5 6 Z M8.5 5.5 L7.4 4.6 L7 6 Z M3.6 7.6 Q6 9.6 8.4 7.6 Z" fill="#fff59d"/></svg>',
	};

	ART.miniBat = ART.bat.replace('class="ft-svg"', "");

	function candy(i) {
		var c1 = pick(CANDY_COLORS);
		var c2 = pick(CANDY_COLORS);
		var kinds = [
			'<path d="M9 20 L0 12 L2 20 L0 28 Z" fill="' + c2 + '"/><path d="M31 20 L40 12 L38 20 L40 28 Z" fill="' + c2 + '"/>' +
				'<circle cx="20" cy="20" r="11" fill="' + c1 + '"/><path d="M13 13 L27 27 M11 21 L19 29 M21 11 L29 19" stroke="rgba(255,255,255,.6)" stroke-width="2.4"/>',
			'<rect x="18.5" y="22" width="3" height="18" rx="1.5" fill="#f5f5f5"/><circle cx="20" cy="15" r="13" fill="' + c1 + '"/>' +
				'<path d="M20 15 m0 -9 a9 9 0 1 1 -8 5 M20 15 m0 -5 a5 5 0 1 0 4 3" stroke="#fff" stroke-width="2.6" fill="none"/>',
			'<path d="M20 3 L35 34 Q20 40 5 34 Z" fill="#ffc107"/><path d="M20 3 L31.6 27 Q20 30 8.4 27 Z" fill="#ff9800"/><path d="M20 3 L27.3 18 Q20 19.5 12.7 18 Z" fill="#fff8e1"/>',
			'<rect x="6" y="4" width="28" height="32" rx="2" fill="#5d3a1a"/><path d="M6 12 H34 M20 4 V20" stroke="#3e2410" stroke-width="1.5"/>' +
				'<path d="M5 19 H35 V37 H5 Z" fill="' + c1 + '"/><text x="20" y="32" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="sans-serif">BOO</text>',
			'<circle cx="20" cy="20" r="15" fill="#fafafa" stroke="#e0e0e0"/><path d="M6 16 q5 2 7 0 M34 24 q-5 -1 -7 2 M10 30 q4 -3 7 -2" stroke="#e53935" stroke-width="1" fill="none"/>' +
				'<circle cx="22" cy="18" r="7" fill="' + c1 + '"/><circle cx="22" cy="18" r="3.4" fill="#111"/><circle cx="20" cy="16" r="1.4" fill="#fff"/>',
			'<ellipse cx="20" cy="24" rx="15" ry="12" fill="#f57c00"/><ellipse cx="20" cy="24" rx="6" ry="12" fill="#fb8c00"/><path d="M19 12 q0 -6 4 -8" stroke="#558b2f" stroke-width="3" fill="none"/>' +
				'<path d="M13 22 l3 -2 l1 3 Z M27 22 l-3 -2 l-1 3 Z M13 28 Q20 33 27 28 Z" fill="#3e2723"/>',
		];
		return { html: '<svg viewBox="0 0 40 40" class="ft-svg">' + kinds[i % kinds.length] + "</svg>", size: 34 };
	}

	/* What comes out when a candy is opened: mostly treats, sometimes a trick. */
	var SURPRISES = [
		{ label: "Boo!", svg: ART.ghost },
		{ label: "Trick!", svg: ART.bat.replace('viewBox="0 0 60 30"', 'viewBox="0 -15 60 60"') },
		{ label: "Eek!", svg: ART.spider },
		{
			label: "Treat!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg"><path d="M14 22 Q30 2 46 22" stroke="#424242" stroke-width="2.4" fill="none"/>' +
				'<circle cx="22" cy="20" r="5" fill="#e53935"/><circle cx="31" cy="17" r="5" fill="#8e24aa"/><circle cx="39" cy="21" r="5" fill="#43a047"/><rect x="27" y="10" width="2" height="10" fill="#fff"/><circle cx="28" cy="9" r="4" fill="#fdd835"/>' +
				'<ellipse cx="30" cy="38" rx="22" ry="18" fill="#f57c00"/><ellipse cx="30" cy="38" rx="9" ry="18" fill="#fb8c00"/>' +
				'<path d="M18 33 l5 -4 l2 6 Z M42 33 l-5 -4 l-2 6 Z M17 43 Q30 54 43 43 L38 45 L35 42 L30 46 L25 42 L22 45 Z" fill="#3e2723"/></svg>',
		},
		{
			label: "Magic potion!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg"><rect x="25" y="2" width="10" height="7" rx="1.5" fill="#8d6e63"/>' +
				'<path d="M24 9 h12 v11 l12 18 q4 16 -12 18 h-12 q-16 -2 -12 -18 l12 -18 z" fill="#e1f5fe" opacity=".75" stroke="#80deea" stroke-width="1.5"/>' +
				'<path d="M13 38 q17 -6 34 0 q2 15 -11 16 h-12 q-13 -1 -11 -16z" fill="#76ff03"/>' +
				'<circle cx="24" cy="44" r="2.5" fill="#ccff90"/><circle cx="33" cy="48" r="1.8" fill="#ccff90"/><circle cx="35" cy="41" r="1.4" fill="#ccff90"/>' +
				'<path d="M30 0 q4 -2 6 1" stroke="#b388ff" stroke-width="1.4" fill="none"/></svg>',
		},
		{
			label: "Spooky!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg"><path d="M30 6 C16 6 8 16 8 28 C8 36 12 40 16 42 L16 52 L44 52 L44 42 C48 40 52 36 52 28 C52 16 44 6 30 6 Z" fill="#f5f0e6" stroke="#cfc6b4" stroke-width="1.5"/>' +
				'<ellipse cx="21" cy="29" rx="6" ry="7" fill="#2d2440"/><ellipse cx="39" cy="29" rx="6" ry="7" fill="#2d2440"/><path d="M30 35 L27 41 L33 41 Z" fill="#2d2440"/>' +
				'<path d="M22 52 V45 M28 52 V45 M34 52 V45 M40 52 V45" stroke="#cfc6b4" stroke-width="1.4"/>' +
				'<path d="M36 8 l6 -6 l2 8 Z M36 8 l8 0 l-4 6 Z" fill="#ec407a"/></svg>',
		},
	];

	/* ---------- sounds (synthesised, click-only) ---------- */

	var SFX = {
		meow: function (A, t) {
			var c = A.ctx;
			var osc = c.createOscillator();
			var f = c.createBiquadFilter();
			var g = c.createGain();
			osc.type = "sawtooth";
			osc.frequency.setValueAtTime(430, t);
			osc.frequency.exponentialRampToValueAtTime(760, t + 0.18);
			osc.frequency.exponentialRampToValueAtTime(390, t + 0.62);
			f.type = "bandpass";
			f.Q.value = 5;
			f.frequency.setValueAtTime(900, t);
			f.frequency.exponentialRampToValueAtTime(1700, t + 0.2);
			f.frequency.exponentialRampToValueAtTime(800, t + 0.6);
			A.env(g, t, 0.5, 0.06, 0.66);
			osc.connect(f);
			f.connect(g);
			g.connect(A.master);
			osc.start(t);
			osc.stop(t + 0.7);
		},
		ghost: function (A, t) {
			var c = A.ctx;
			var osc = c.createOscillator();
			var lfo = c.createOscillator();
			var depth = c.createGain();
			var g = c.createGain();
			osc.frequency.setValueAtTime(300, t);
			osc.frequency.exponentialRampToValueAtTime(520, t + 0.7);
			osc.frequency.exponentialRampToValueAtTime(260, t + 1.6);
			lfo.frequency.value = 5.5;
			depth.gain.value = 14;
			lfo.connect(depth);
			depth.connect(osc.frequency);
			A.env(g, t, 0.32, 0.35, 1.7);
			osc.connect(g);
			g.connect(A.master);
			osc.start(t);
			lfo.start(t);
			osc.stop(t + 1.8);
			lfo.stop(t + 1.8);
		},
		pop: function (A, t) {
			A.tone(600, t, 0.12, { to: 180, gain: 0.32 });
			A.noise(t, 0.05, { filter: "highpass", freq: 2500, gain: 0.12 });
		},
		squeaks: function (A, t) {
			for (var i = 0; i < 7; i++) A.tone(4200 + Math.random() * 1800, t + i * 0.11 + Math.random() * 0.05, 0.04, { gain: 0.08, to: 6500, glide: 0.03 });
		},
		whoosh: function (A, t) {
			var f = A.noise(t, 1.1, { filter: "bandpass", freq: 400, q: 2, gain: 0.3, attack: 0.25 });
			f.frequency.exponentialRampToValueAtTime(2400, t + 0.9);
		},
		spooky: function (A, t) {
			["E4", "G4", "Bb4", "E5"].forEach(function (n, i) {
				A.tone(A.freq(n), t + i * 0.14, 0.7, { type: "triangle", gain: 0.12, attack: 0.02 });
			});
		},
	};

	/* ---------- particle sprites ---------- */

	function leaf(fill, vein) {
		return function (c, s) {
			c.scale(s / 64, s / 64);
			c.fillStyle = fill;
			c.beginPath();
			var pts = [32, 4, 37, 19, 47, 13, 44, 26, 58, 25, 47, 34, 52, 45, 38, 41, 34, 52, 32, 52, 30, 52, 26, 41, 12, 45, 17, 34, 6, 25, 20, 26, 17, 13, 27, 19];
			c.moveTo(pts[0], pts[1]);
			for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
			c.closePath();
			c.fill();
			c.strokeStyle = vein;
			c.lineWidth = 1.6;
			c.beginPath();
			c.moveTo(32, 60);
			c.lineTo(32, 10);
			c.moveTo(32, 32);
			c.lineTo(46, 20);
			c.moveTo(32, 32);
			c.lineTo(18, 20);
			c.moveTo(32, 38);
			c.lineTo(48, 40);
			c.moveTo(32, 38);
			c.lineTo(16, 40);
			c.stroke();
		};
	}

	function ember(c, s) {
		var g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
		g.addColorStop(0, "rgba(255,245,200,1)");
		g.addColorStop(0.3, "rgba(255,160,40,0.9)");
		g.addColorStop(1, "rgba(255,90,0,0)");
		c.fillStyle = g;
		c.fillRect(0, 0, s, s);
	}

	FT.defineTheme("halloween", {
		particles: {
			counts: { low: 28, medium: 55, high: 100 },
			kinds: [
				{ weight: 0.2, size: [12, 22], vy: [0.5, 1.1], spin: [-0.04, 0.04], sway: 1.8, alpha: [0.8, 1], draw: leaf("#e65100", "#bf360c") },
				{ weight: 0.18, size: [12, 22], vy: [0.5, 1.1], spin: [-0.04, 0.04], sway: 1.8, alpha: [0.8, 1], draw: leaf("#c62828", "#8e1b1b") },
				{ weight: 0.16, size: [12, 22], vy: [0.5, 1.1], spin: [-0.04, 0.04], sway: 1.8, alpha: [0.8, 1], draw: leaf("#8d5524", "#5d3a1a") },
				{ weight: 0.16, size: [12, 22], vy: [0.5, 1.1], spin: [-0.04, 0.04], sway: 1.8, alpha: [0.8, 1], draw: leaf("#f9a825", "#c17900") },
				{ weight: 0.3, size: [5, 10], vy: [-0.6, -0.25], sway: 1.6, alpha: [0.5, 0.9], draw: ember },
			],
		},

		build: function (s) {
			s.garland({
				className: "ft-hw-garland",
				tile: 80,
				points: [
					[20, 7],
					[40, 8],
					[60, 7],
				],
				itemClass: function (i) {
					return i % 3 === 1 ? "ft-hw-mini-bat" : "ft-hw-lantern";
				},
				itemHtml: function (i) {
					return i % 3 === 1 ? ART.miniBat : ART.miniPumpkin;
				},
			});
			s.add("ft-fog", '<div class="ft-fog-a"></div><div class="ft-fog-b"></div>');

			s.add("ft-spider", '<div class="ft-thread"></div><div class="ft-spider-body">' + ART.spider + "</div>", {
				title: "Eek!",
				onClick: function (n) {
					this.replay(n, "ft-drop", 3200);
				},
			});

			var witch = s.add("ft-flyer ft-witch", ART.witch);
			var ghostFlyer = s.add("ft-flyer ft-ghost-flyer", ART.ghost);

			function flyWitch() {
				var started = s.fly(witch, {
					passes: Math.random() < 0.5 ? 2 : 3,
					trail: function (x, y) {
						this.sparkle(x + rand(-6, 6), y + rand(-8, 4), pick(["#b388ff", "#76ff03", "#ff9100"]));
					},
				});
				if (started) s.later(function () { batsAcross(); }, 600);
				return started;
			}

			function batsAcross() {
				s.flock(ART.bat, Math.round(rand(4, 7)), { className: "ft-bat", size: [26, 46], ratio: 0.5, top: 0.06, bottom: 0.45 });
			}

			var pumpkin = s.add("ft-deco ft-pumpkin", ART.pumpkin, {
				title: "Trick or treat!",
				onClick: function (n) {
					this.replay(n, "ft-lit", 1800);
					this.say(n, "Trick or treat!");
					this.sound(SFX.pop);
					this.sound(SFX.spooky);
					this.burst(n, {
						count: [10, 16],
						className: "ft-candy",
						title: "Open me!",
						make: candy,
						onOpen: function (it, x, y) {
							var sur = pick(SURPRISES);
							this.confetti(x, y, SPOOKY);
							this.reveal(x, y, sur.svg, sur.label);
							this.sound(SFX.pop);
							if (flyWitch()) this.sound(SFX.whoosh);
						},
					});
				},
			});

			s.add("ft-deco ft-cat", ART.cat, {
				title: "Pet the cat",
				onClick: function (n) {
					this.replay(n, "ft-hiss", 1300);
					this.say(n, "Meow!", 1600);
					this.sound(SFX.meow);
					this.sparkleBurst(n.querySelector(".ft-cat-eyes"), 6, "#c6f432");
				},
			});

			var grave = s.add("ft-deco ft-grave");
			var ghost = s.add("ft-ghost", ART.ghost, {
				parent: grave,
				title: "Boo!",
				onClick: function (n) {
					this.say(grave, "Boo!", 1400);
					this.sound(SFX.ghost);
					this.fly(ghostFlyer, {
						passes: 2,
						from: this.centerOf(n),
						top: 0.1,
						bottom: 0.7,
						tilt: 10,
						onStart: function () {
							n.classList.add("ft-away");
						},
						onDone: function () {
							n.classList.remove("ft-away");
							s.replay(n, "ft-back", 700);
						},
						trail: function (x, y) {
							this.sparkle(x, y, "#e1d5ff");
						},
					});
				},
			});
			s.add("ft-stone", ART.tombstone, { parent: grave });

			s.add("ft-deco ft-house", ART.house, {
				title: "Who lives here?",
				onClick: function (n) {
					this.replay(n, "ft-flash", 1500);
					this.sound(SFX.squeaks);
					var c = this.centerOf(n);
					s.flock(ART.bat, Math.round(rand(6, 9)), { className: "ft-bat", size: [24, 44], ratio: 0.5, from: { x: c.x, y: c.top + 30 }, top: 0.05, bottom: 0.5 });
				},
			});

			s.flyWitch = flyWitch;
			s.batsAcross = batsAcross;
			s.ghostDeco = ghost;
		},

		idle: {
			every: [3.5 * 60 * 1000, 6 * 60 * 1000],
			run: function () {
				if (Math.random() < 0.6) this.flyWitch();
				else this.batsAcross();
			},
		},
	});
})();
