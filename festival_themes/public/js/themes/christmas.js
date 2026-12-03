/*
 * Christmas theme for Festival Themes.
 * Snow crystals, a thin garland with blinking bulbs, snow drift, a snowman, a tree and Santa with
 * his sack. Click Santa: gifts burst out. Click a gift: a toy pops out and Santa flies around the
 * screen on his reindeer sleigh. Click the carol singers: they sing a public-domain carol
 * (synthesised with Web Audio, click again to stop). All art is inline SVG drawn for this app.
 */
(function () {
	"use strict";
	var FT = window.FestivalThemes;
	if (!FT || !FT.defineTheme) return;
	var kit = FT.kit;
	var rand = kit.rand;
	var pick = kit.pick;

	var GIFT_COLORS = [
		["#d62828", "#ffd166"],
		["#2a9d8f", "#ffffff"],
		["#1d4ed8", "#facc15"],
		["#7c3aed", "#f9a8d4"],
		["#16a34a", "#ef4444"],
		["#f59e0b", "#b91c1c"],
		["#ec4899", "#ffffff"],
		["#0ea5e9", "#f43f5e"],
	];

	/* ---------- art ---------- */

	var ART = {
		snowman:
			'<svg viewBox="0 -10 100 142" class="ft-svg">' +
			'<ellipse cx="50" cy="128" rx="34" ry="4" fill="rgba(0,0,0,.12)"/>' +
			'<circle cx="50" cy="100" r="28" fill="#fff" stroke="#c7dcef" stroke-width="2"/>' +
			'<circle cx="50" cy="62" r="20" fill="#fff" stroke="#c7dcef" stroke-width="2"/>' +
			'<circle cx="50" cy="32" r="15" fill="#fff" stroke="#c7dcef" stroke-width="2"/>' +
			'<g fill="#263238"><circle cx="44.5" cy="28.5" r="1.9"/><circle cx="55.5" cy="28.5" r="1.9"/>' +
			'<circle cx="43" cy="38" r="1"/><circle cx="46.5" cy="40" r="1"/><circle cx="50.5" cy="40.6" r="1"/><circle cx="54.5" cy="39.6" r="1"/><circle cx="57.5" cy="37.5" r="1"/>' +
			'<circle cx="50" cy="58" r="2"/><circle cx="50" cy="66" r="2"/><circle cx="50" cy="90" r="2.2"/><circle cx="50" cy="100" r="2.2"/></g>' +
			'<path d="M50 32.5 L66 35.5 L50 37 Z" fill="#f57c00"/>' +
			'<circle cx="41" cy="34" r="2.4" fill="#ffb3b3" opacity=".7"/><circle cx="59" cy="34" r="2.4" fill="#ffb3b3" opacity=".7"/>' +
			'<path d="M35 45 Q50 52 65 45 L65 50 Q50 57 35 50 Z" fill="#d62828"/>' +
			'<path d="M58 49 L64 66 L57 66 L54 50 Z" fill="#b71c1c"/>' +
			'<path d="M32 60 L12 46 M18 50 L13 42 M18 50 L9 51" stroke="#6d4c41" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
			'<g class="ft-arm"><path d="M68 60 L89 45 M83 49 L86 40 M83 49 L92 50" stroke="#6d4c41" stroke-width="2.6" stroke-linecap="round" fill="none"/></g>' +
			'<g class="ft-hat"><rect x="34" y="15" width="32" height="4.5" rx="1.5" fill="#212121"/>' +
			'<rect x="39" y="-3" width="22" height="19" rx="2" fill="#212121"/><rect x="39" y="9" width="22" height="4" fill="#d62828"/>' +
			'<circle cx="57" cy="11" r="2.4" fill="#2e7d32"/><circle cx="59.5" cy="9.5" r="1.4" fill="#e53935"/></g>' +
			"</svg>",

		tree:
			'<svg viewBox="0 0 100 142" class="ft-svg">' +
			'<ellipse cx="50" cy="136" rx="40" ry="4" fill="rgba(0,0,0,.12)"/>' +
			'<rect x="43" y="118" width="14" height="17" rx="2" fill="#6d4c41"/>' +
			'<polygon points="50,58 4,123 96,123" fill="#1b5e20"/>' +
			'<polygon points="50,34 11,94 89,94" fill="#2e7d32"/>' +
			'<polygon points="50,12 20,64 80,64" fill="#388e3c"/>' +
			'<path d="M24 60 Q50 72 76 58 M17 90 Q50 104 83 88 M10 118 Q50 132 90 116" stroke="#fdd835" stroke-width="1.6" fill="none" opacity=".85"/>' +
			'<g class="ft-lights">' +
			'<circle class="ft-light" style="--i:0" cx="34" cy="63" r="3"/><circle class="ft-light" style="--i:1" cx="50" cy="66" r="3"/><circle class="ft-light" style="--i:2" cx="66" cy="62" r="3"/>' +
			'<circle class="ft-light" style="--i:3" cx="26" cy="93" r="3.2"/><circle class="ft-light" style="--i:4" cx="42" cy="97" r="3.2"/><circle class="ft-light" style="--i:5" cx="58" cy="97" r="3.2"/><circle class="ft-light" style="--i:6" cx="74" cy="92" r="3.2"/>' +
			'<circle class="ft-light" style="--i:7" cx="20" cy="121" r="3.4"/><circle class="ft-light" style="--i:8" cx="36" cy="125" r="3.4"/><circle class="ft-light" style="--i:9" cx="52" cy="126" r="3.4"/><circle class="ft-light" style="--i:10" cx="68" cy="124" r="3.4"/><circle class="ft-light" style="--i:11" cx="82" cy="119" r="3.4"/>' +
			'<circle class="ft-light" style="--i:12" cx="44" cy="40" r="2.6"/><circle class="ft-light" style="--i:13" cx="57" cy="44" r="2.6"/>' +
			"</g>" +
			'<polygon class="ft-star" points="50,0 53.5,8 62,8.6 55.4,14 57.6,22.4 50,17.8 42.4,22.4 44.6,14 38,8.6 46.5,8" fill="#ffd600" stroke="#ffab00" stroke-width="1"/>' +
			"</svg>",

		santa:
			'<svg viewBox="0 0 130 142" class="ft-svg">' +
			'<ellipse cx="62" cy="137" rx="52" ry="4" fill="rgba(0,0,0,.12)"/>' +
			'<g class="ft-sack">' +
			'<path d="M80 74 C70 92 70 128 86 134 C100 139 118 138 124 128 C132 112 122 86 108 74 Z" fill="#8d3b2f"/>' +
			'<path d="M84 80 C78 96 79 124 90 130" stroke="#6d2a20" stroke-width="2" fill="none"/>' +
			'<path d="M84 74 Q94 66 106 74" stroke="#5d4037" stroke-width="4" fill="none" stroke-linecap="round"/>' +
			'<rect x="86" y="58" width="9" height="14" rx="1" fill="#1d4ed8" transform="rotate(-14 90 65)"/><rect x="96" y="56" width="11" height="14" rx="1" fill="#16a34a" transform="rotate(10 101 63)"/>' +
			'<rect x="90" y="62" width="2" height="12" fill="#facc15" transform="rotate(-14 90 65)"/><rect x="100.5" y="58" width="2" height="12" fill="#ef4444" transform="rotate(10 101 63)"/>' +
			"</g>" +
			'<rect x="34" y="118" width="13" height="16" fill="#c62828"/><rect x="51" y="118" width="13" height="16" fill="#c62828"/>' +
			'<path d="M30 134 h19 v-7 h-14 q-5 0 -5 7 Z M49 134 h19 q0 -7 -5 -7 h-14 Z" fill="#212121"/>' +
			'<path d="M26 72 Q49 56 72 72 L76 116 Q49 124 22 116 Z" fill="#d32f2f"/>' +
			'<path d="M22 112 Q49 121 76 112 L76 120 Q49 128 22 120 Z" fill="#fafafa"/>' +
			'<rect x="45" y="70" width="8" height="46" fill="#fafafa"/>' +
			'<rect x="23" y="97" width="52" height="7" fill="#212121"/><rect x="43" y="95.5" width="12" height="10" rx="1.5" fill="none" stroke="#ffca28" stroke-width="2.2"/>' +
			'<path d="M27 76 Q14 88 18 102" stroke="#d32f2f" stroke-width="10" stroke-linecap="round" fill="none"/>' +
			'<circle cx="18" cy="104" r="5.5" fill="#212121"/><rect x="12" y="96" width="12" height="4" rx="2" fill="#fafafa"/>' +
			'<path d="M71 76 Q82 80 86 76" stroke="#d32f2f" stroke-width="10" stroke-linecap="round" fill="none"/>' +
			'<circle cx="88" cy="75" r="5.5" fill="#212121"/>' +
			'<circle cx="49" cy="44" r="15" fill="#f6c7a4"/>' +
			'<path d="M33 46 Q31 74 49 80 Q67 74 65 46 Q57 56 49 56 Q41 56 33 46 Z" fill="#fafafa"/>' +
			'<path d="M40 53 Q45 49 49 52 Q53 49 58 53 Q53 56 49 54 Q45 56 40 53 Z" fill="#eeeeee"/>' +
			'<circle cx="49" cy="49" r="3" fill="#e57373"/>' +
			'<circle cx="44" cy="42" r="1.8" fill="#263238"/><circle cx="54" cy="42" r="1.8" fill="#263238"/>' +
			'<path d="M40 38 q4 -3 7 -1 M51 37 q3 -2 7 1" stroke="#fafafa" stroke-width="2" fill="none" stroke-linecap="round"/>' +
			'<path d="M33 34 Q40 10 64 16 Q72 20 74 32 L65 32 Q60 24 54 26 Z" fill="#d32f2f"/>' +
			'<rect x="31" y="29" width="37" height="8" rx="4" fill="#fafafa"/>' +
			'<circle cx="75" cy="33" r="5" fill="#fafafa"/>' +
			"</svg>",

		gift: function (box, ribbon) {
			return (
				'<svg viewBox="0 0 40 42" class="ft-svg">' +
				'<rect x="4" y="16" width="32" height="24" rx="2" fill="' + box + '"/>' +
				'<rect x="18" y="16" width="4" height="24" fill="' + ribbon + '"/>' +
				'<rect x="4" y="16" width="32" height="4" fill="rgba(0,0,0,.12)"/>' +
				'<g class="ft-lid"><rect x="2" y="9" width="36" height="8" rx="2" fill="' + box + '"/>' +
				'<rect x="18" y="9" width="4" height="8" fill="' + ribbon + '"/>' +
				'<ellipse cx="14" cy="7" rx="6" ry="3.6" fill="' + ribbon + '" transform="rotate(-20 14 7)"/>' +
				'<ellipse cx="26" cy="7" rx="6" ry="3.6" fill="' + ribbon + '" transform="rotate(20 26 7)"/>' +
				'<circle cx="20" cy="8" r="2.6" fill="' + ribbon + '" stroke="rgba(0,0,0,.15)"/></g>' +
				"</svg>"
			);
		},

		reindeer: function (lead) {
			return (
				'<g class="ft-deer' + (lead ? " ft-deer-lead" : "") + '">' +
				'<g class="ft-legs ft-legs-back"><path d="M12 44 L8 62 M20 45 L22 62" stroke="#5d4037" stroke-width="3.4" stroke-linecap="round"/></g>' +
				'<g class="ft-legs ft-legs-front"><path d="M42 44 L48 61 M50 42 L56 58" stroke="#5d4037" stroke-width="3.4" stroke-linecap="round"/></g>' +
				'<ellipse cx="30" cy="38" rx="24" ry="10" fill="#8d6e63"/>' +
				'<ellipse cx="28" cy="42" rx="16" ry="4.5" fill="#d7ccc8" opacity=".7"/>' +
				'<path d="M7 33 q-6 -3 -5 -8 q4 2 7 4 Z" fill="#efebe9"/>' +
				'<path d="M46 34 L56 18 L64 22 L54 38 Z" fill="#8d6e63"/>' +
				'<ellipse cx="64" cy="18" rx="9" ry="6" fill="#8d6e63" transform="rotate(-15 64 18)"/>' +
				'<path d="M58 12 l-4 -10 m2 4 l-6 -2 M64 11 l2 -11 m-1 5 l5 -3" stroke="#4e342e" stroke-width="2" stroke-linecap="round" fill="none"/>' +
				'<ellipse cx="57" cy="13" rx="3" ry="1.6" fill="#6d4c41" transform="rotate(-30 57 13)"/>' +
				'<circle cx="65" cy="15" r="1.4" fill="#212121"/>' +
				(lead ? '<circle class="ft-nose" cx="73" cy="19" r="3.4" fill="#ff1744"/>' : '<circle cx="73" cy="19" r="2.6" fill="#3e2723"/>') +
				'<path d="M50 30 l-4 6" stroke="#c62828" stroke-width="3"/>' +
				'<circle cx="48" cy="33" r="1.6" fill="#ffd600"/>' +
				"</g>"
			);
		},

		sleigh: function () {
			return (
				'<svg viewBox="0 0 330 112" class="ft-svg">' +
				'<path d="M96 64 L176 54 M96 70 L250 60" stroke="#ffca28" stroke-width="1.6" fill="none"/>' +
				'<g transform="translate(170 26)">' + ART.reindeer(false) + "</g>" +
				'<g transform="translate(244 22)">' + ART.reindeer(true) + "</g>" +
				'<rect x="22" y="22" width="16" height="18" rx="1.5" fill="#16a34a" transform="rotate(-10 30 31)"/>' +
				'<rect x="36" y="18" width="18" height="22" rx="1.5" fill="#1d4ed8" transform="rotate(6 45 29)"/>' +
				'<rect x="28" y="22" width="3" height="18" fill="#facc15" transform="rotate(-10 30 31)"/>' +
				'<rect x="44" y="18" width="3" height="22" fill="#f43f5e" transform="rotate(6 45 29)"/>' +
				'<g class="ft-sleigh-santa">' +
				'<path d="M58 54 Q60 30 74 28 Q88 30 90 54 Z" fill="#d32f2f"/>' +
				'<circle cx="74" cy="22" r="10" fill="#f6c7a4"/>' +
				'<path d="M63 24 Q62 42 74 46 Q86 42 85 24 Q80 30 74 30 Q68 30 63 24 Z" fill="#fafafa"/>' +
				'<circle cx="77" cy="25" r="2" fill="#e57373"/><circle cx="71" cy="19" r="1.3" fill="#263238"/><circle cx="78" cy="19" r="1.3" fill="#263238"/>' +
				'<path d="M63 16 Q68 0 84 6 Q90 9 92 16 L86 16 Q82 10 76 12 Z" fill="#d32f2f"/>' +
				'<rect x="62" y="13" width="26" height="6" rx="3" fill="#fafafa"/><circle cx="93" cy="17" r="3.6" fill="#fafafa"/>' +
				'<path class="ft-wave-arm" d="M86 38 Q98 30 100 18" stroke="#d32f2f" stroke-width="7" stroke-linecap="round" fill="none"/>' +
				'<circle cx="100" cy="16" r="4" fill="#212121"/>' +
				"</g>" +
				'<path d="M14 40 Q12 76 44 78 L104 78 Q118 76 120 56 L108 52 Q104 66 94 66 L44 64 Q30 62 30 40 Z" fill="#c62828"/>' +
				'<path d="M30 46 Q34 62 46 62 L94 62" stroke="#ffca28" stroke-width="2.5" fill="none"/>' +
				'<path d="M10 92 L118 92 Q132 92 134 80" stroke="#ffca28" stroke-width="4" stroke-linecap="round" fill="none"/>' +
				'<path d="M36 78 L32 92 M96 78 L100 92" stroke="#ffca28" stroke-width="3.5"/>' +
				"</svg>"
			);
		},
	};

	/* ---------- carol singers ---------- */

	var HATS = {
		top: '<rect x="12" y="24" width="16" height="12" fill="#212121"/><rect x="9" y="34" width="22" height="3" rx="1" fill="#212121"/><rect x="12" y="31" width="16" height="2.4" fill="#c62828"/>',
		beanie: '<path d="M10 42 Q10 28 20 28 Q30 28 30 42 Z" fill="#c62828"/><rect x="9" y="38.5" width="22" height="4.5" rx="2" fill="#fafafa"/><circle cx="20" cy="27" r="3.2" fill="#fafafa"/>',
		bonnet: '<path d="M8.5 47 Q7 29 20 29 Q33 29 31.5 47 Q27 37 20 37 Q13 37 8.5 47 Z" fill="#6a1b9a"/><path d="M11 48 Q20 54 29 48" stroke="#f8bbd0" stroke-width="1.6" fill="none"/>',
	};

	function singer(x, coat, scarf, skin, hat, delay) {
		return (
			'<g transform="translate(' + x + ' 0)"><g class="ft-singer" style="--d:' + delay + 's">' +
			'<rect x="11" y="100" width="7" height="7" rx="1" fill="#3e2723"/><rect x="22" y="100" width="7" height="7" rx="1" fill="#3e2723"/>' +
			'<path d="M8 103 L11 60 Q20 51 29 60 L32 103 Z" fill="' + coat + '"/>' +
			'<path d="M20 60 V103" stroke="rgba(0,0,0,.15)" stroke-width="1"/>' +
			'<circle cx="20" cy="44" r="10" fill="' + skin + '"/>' +
			'<path d="M11 55 Q20 61 29 55 L29 60 Q20 66 11 60 Z" fill="' + scarf + '"/><path d="M25 60 L28 72 L24 72 L22 61 Z" fill="' + scarf + '"/>' +
			HATS[hat] +
			'<circle cx="16.5" cy="43" r="1.3" fill="#222"/><circle cx="23.5" cy="43" r="1.3" fill="#222"/>' +
			'<circle cx="14.5" cy="47" r="1.9" fill="#ff8a80" opacity=".55"/><circle cx="25.5" cy="47" r="1.9" fill="#ff8a80" opacity=".55"/>' +
			'<ellipse class="ft-mouth" cx="20" cy="49.5" rx="2.2" ry="1.1" fill="#6d1b1b"/>' +
			'<path d="M10 70 L20 73 L30 70 L30 81 L20 84 L10 81 Z" fill="#b71c1c"/><path d="M12 71.5 L20 74.3 L28 71.5 L28 79.5 L20 82.3 L12 79.5 Z" fill="#fff8e1"/>' +
			'<path d="M14 75 h4 M14 77.5 h4 M22 75 h4 M22 77.5 h4" stroke="#90a4ae" stroke-width=".7"/>' +
			'<circle cx="10.5" cy="77" r="2.6" fill="' + skin + '"/><circle cx="29.5" cy="77" r="2.6" fill="' + skin + '"/>' +
			"</g></g>"
		);
	}

	ART.carolers =
		'<svg viewBox="0 18 124 92" class="ft-svg">' +
		'<ellipse cx="60" cy="107" rx="58" ry="3.5" fill="rgba(0,0,0,.12)"/>' +
		singer(0, "#2e7d32", "#ffca28", "#f6c7a4", "beanie", 0) +
		singer(38, "#1565c0", "#e53935", "#c68642", "bonnet", 0.3) +
		singer(76, "#8e2424", "#43a047", "#f1d3b3", "top", 0.6) +
		'<path d="M116 30 V104" stroke="#5d4037" stroke-width="2"/>' +
		'<circle class="ft-lantern-glow" cx="116" cy="40" r="11" fill="rgba(255,213,79,.35)"/>' +
		'<path d="M110 31 L116 25 L122 31 Z" fill="#6d4c41"/>' +
		'<rect x="110" y="31" width="12" height="16" rx="2" fill="#ffe082" stroke="#6d4c41" stroke-width="1.5"/>' +
		'<circle class="ft-lantern-flame" cx="116" cy="39" r="3" fill="#ffb300"/>' +
		"</svg>";

	/* Public-domain carols as [note, beats]. */
	var CAROLS = [
		{
			title: "Jingle Bells",
			tempo: 200,
			jingle: true,
			notes: [
				["E5", 1], ["E5", 1], ["E5", 2], ["E5", 1], ["E5", 1], ["E5", 2],
				["E5", 1], ["G5", 1], ["C5", 1.5], ["D5", 0.5], ["E5", 4],
				["F5", 1], ["F5", 1], ["F5", 1.5], ["F5", 0.5], ["F5", 1], ["E5", 1], ["E5", 1], ["E5", 0.5], ["E5", 0.5],
				["E5", 1], ["D5", 1], ["D5", 1], ["E5", 1], ["D5", 2], ["G5", 2],
				["E5", 1], ["E5", 1], ["E5", 2], ["E5", 1], ["E5", 1], ["E5", 2],
				["E5", 1], ["G5", 1], ["C5", 1.5], ["D5", 0.5], ["E5", 4],
				["F5", 1], ["F5", 1], ["F5", 1.5], ["F5", 0.5], ["F5", 1], ["E5", 1], ["E5", 1], ["E5", 0.5], ["E5", 0.5],
				["G5", 1], ["G5", 1], ["F5", 1], ["D5", 1], ["C5", 4],
			],
			bass: [
				["C3", 4], ["C3", 4], ["C3", 4], ["C3", 4], ["F3", 4], ["C3", 4], ["G3", 4], ["G3", 4],
				["C3", 4], ["C3", 4], ["C3", 4], ["C3", 4], ["F3", 4], ["C3", 4], ["G3", 4], ["C3", 4],
			],
		},
		{
			title: "We Wish You a Merry Christmas",
			tempo: 150,
			notes: [
				["D5", 1], ["G5", 1], ["G5", 0.5], ["A5", 0.5], ["G5", 0.5], ["F#5", 0.5], ["E5", 1], ["E5", 1], ["E5", 1],
				["A5", 1], ["A5", 0.5], ["B5", 0.5], ["A5", 0.5], ["G5", 0.5], ["F#5", 1], ["D5", 1], ["D5", 1],
				["B5", 1], ["B5", 0.5], ["C6", 0.5], ["B5", 0.5], ["A5", 0.5], ["G5", 1], ["E5", 1], ["D5", 0.5], ["D5", 0.5],
				["E5", 1], ["A5", 1], ["F#5", 1], ["G5", 3],
			],
			bass: [["R", 1], ["G3", 3], ["C3", 3], ["A3", 3], ["D3", 3], ["B3", 3], ["C3", 3], ["D3", 3], ["G3", 3]],
		},
		{
			title: "Silent Night",
			tempo: 100,
			notes: [
				["G5", 1.5], ["A5", 0.5], ["G5", 1], ["E5", 3], ["G5", 1.5], ["A5", 0.5], ["G5", 1], ["E5", 3],
				["D6", 2], ["D6", 1], ["B5", 3], ["C6", 2], ["C6", 1], ["G5", 3],
				["A5", 2], ["A5", 1], ["C6", 1.5], ["B5", 0.5], ["A5", 1], ["G5", 1.5], ["A5", 0.5], ["G5", 1], ["E5", 3],
				["A5", 2], ["A5", 1], ["C6", 1.5], ["B5", 0.5], ["A5", 1], ["G5", 1.5], ["A5", 0.5], ["G5", 1], ["E5", 3],
				["D6", 2], ["D6", 1], ["F6", 1.5], ["D6", 0.5], ["B5", 1], ["C6", 3], ["E6", 3],
				["C6", 1.5], ["G5", 0.5], ["E5", 1], ["G5", 1.5], ["F5", 0.5], ["D5", 1], ["C5", 6],
			],
			bass: [
				["C3", 6], ["C3", 6], ["G3", 6], ["C3", 6], ["F3", 6], ["C3", 6], ["F3", 6], ["C3", 6],
				["G3", 6], ["C3", 6], ["G3", 6], ["C3", 6],
			],
		},
		{
			title: "Deck the Halls",
			tempo: 170,
			notes: [
				["G5", 1.5], ["F5", 0.5], ["E5", 1], ["D5", 1], ["C5", 1], ["D5", 1], ["E5", 1], ["C5", 1],
				["D5", 0.5], ["E5", 0.5], ["F5", 0.5], ["D5", 0.5], ["E5", 1.5], ["D5", 0.5], ["C5", 1], ["B4", 1], ["C5", 2],
				["G5", 1.5], ["F5", 0.5], ["E5", 1], ["D5", 1], ["C5", 1], ["D5", 1], ["E5", 1], ["C5", 1],
				["D5", 0.5], ["E5", 0.5], ["F5", 0.5], ["D5", 0.5], ["E5", 1.5], ["D5", 0.5], ["C5", 1], ["B4", 1], ["C5", 2],
				["D5", 1.5], ["E5", 0.5], ["F5", 1], ["D5", 1], ["E5", 1.5], ["F5", 0.5], ["G5", 1], ["D5", 1],
				["E5", 0.5], ["F#5", 0.5], ["G5", 1], ["A5", 0.5], ["B5", 0.5], ["C6", 1], ["B5", 1], ["A5", 1], ["G5", 2],
				["G5", 1.5], ["F5", 0.5], ["E5", 1], ["D5", 1], ["C5", 1], ["D5", 1], ["E5", 1], ["C5", 1],
				["A5", 0.5], ["A5", 0.5], ["A5", 0.5], ["A5", 0.5], ["G5", 1.5], ["F5", 0.5], ["E5", 1], ["D5", 1], ["C5", 2],
			],
			bass: [
				["C3", 4], ["C3", 4], ["F3", 2], ["C3", 2], ["G3", 2], ["C3", 2],
				["C3", 4], ["C3", 4], ["F3", 2], ["C3", 2], ["G3", 2], ["C3", 2],
				["G3", 4], ["C3", 2], ["G3", 2], ["E3", 2], ["A3", 2], ["D3", 2], ["G3", 2],
				["C3", 4], ["C3", 4], ["F3", 2], ["C3", 2], ["G3", 2], ["C3", 2],
			],
		},
	];

	/* ---------- sounds (synthesised, click-only) ---------- */

	var SFX = {
		chime: function (A, t) {
			["C6", "E6", "G6", "C7"].forEach(function (n, i) {
				A.bell(A.freq(n), t + i * 0.07, 0.6, 0.18);
			});
		},
		twinkle: function (A, t) {
			["G6", "E6", "C7", "A6", "D7"].forEach(function (n, i) {
				A.bell(A.freq(n), t + i * 0.09, 0.5, 0.12);
			});
		},
		hello: function (A, t) {
			[["G5", 0], ["C6", 0.16], ["E6", 0.32]].forEach(function (p) {
				A.bell(A.freq(p[0]), t + p[1], 0.5, 0.2);
			});
		},
		pop: function (A, t) {
			A.tone(520, t, 0.14, { to: 160, gain: 0.35 });
			A.noise(t, 0.05, { filter: "highpass", freq: 2500, gain: 0.15 });
		},
		/* Fallback when the browser has no English voice: a deep, jolly "ho-ho-ho" from a voice-like
		   sawtooth shaped by the formants of an "o" vowel, with a breathy "h" before each one. */
		hoho: function (A, t) {
			var c = A.ctx;
			for (var i = 0; i < 3; i++) {
				var at = t + i * 0.38;
				A.noise(at, 0.09, { filter: "bandpass", freq: 1200, q: 0.7, gain: 0.12 });
				var osc = c.createOscillator();
				var g = c.createGain();
				osc.type = "sawtooth";
				osc.frequency.setValueAtTime(128 - i * 6, at + 0.05);
				osc.frequency.exponentialRampToValueAtTime(92, at + 0.32);
				A.env(g, at + 0.05, 0.5, 0.04, 0.3);
				[[450, 6, 1], [800, 8, 0.5]].forEach(function (f) {
					var bp = c.createBiquadFilter();
					var fg = c.createGain();
					bp.type = "bandpass";
					bp.frequency.value = f[0];
					bp.Q.value = f[1];
					fg.gain.value = f[2] * 2.5;
					osc.connect(bp);
					bp.connect(fg);
					fg.connect(g);
				});
				g.connect(A.master);
				osc.start(at + 0.05);
				osc.stop(at + 0.4);
			}
		},
		sleighBells: function (A, t, seconds) {
			for (var i = 0; i < seconds * 7; i++) A.jingle(t + i / 7 + Math.random() * 0.02, 0.05);
		},
	};

	/* Toys that pop out of an opened gift. */
	var TOYS = [
		{
			label: "Teddy bear!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg">' +
				'<circle cx="17" cy="12" r="7" fill="#a0522d"/><circle cx="43" cy="12" r="7" fill="#a0522d"/>' +
				'<circle cx="17" cy="12" r="3.6" fill="#deb887"/><circle cx="43" cy="12" r="3.6" fill="#deb887"/>' +
				'<ellipse cx="12" cy="40" rx="6" ry="9" fill="#a0522d" transform="rotate(25 12 40)"/><ellipse cx="48" cy="40" rx="6" ry="9" fill="#a0522d" transform="rotate(-25 48 40)"/>' +
				'<ellipse cx="22" cy="55" rx="7" ry="5" fill="#a0522d"/><ellipse cx="38" cy="55" rx="7" ry="5" fill="#a0522d"/>' +
				'<ellipse cx="30" cy="43" rx="14" ry="13" fill="#b5651d"/><ellipse cx="30" cy="45" rx="8" ry="8" fill="#deb887"/>' +
				'<circle cx="30" cy="22" r="14" fill="#b5651d"/><ellipse cx="30" cy="27" rx="6.5" ry="5" fill="#deb887"/>' +
				'<circle cx="25" cy="19" r="1.8" fill="#212121"/><circle cx="35" cy="19" r="1.8" fill="#212121"/>' +
				'<ellipse cx="30" cy="25" rx="2.4" ry="1.7" fill="#3e2723"/><path d="M27.5 29 Q30 31 32.5 29" stroke="#3e2723" stroke-width="1" fill="none"/>' +
				'<path d="M23 35 L30 38 L23 41 Z M37 35 L30 38 L37 41 Z" fill="#d62828"/><circle cx="30" cy="38" r="1.8" fill="#b71c1c"/>' +
				"</svg>",
		},
		{
			label: "Candy cane!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg">' +
				'<path d="M38 56 V20 Q38 6 26 6 Q14 6 14 18" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none"/>' +
				'<path d="M38 56 V20 Q38 6 26 6 Q14 6 14 18" stroke="#e53935" stroke-width="9" stroke-dasharray="5 5" fill="none"/>' +
				'<path d="M10 48 l6 -4 l6 4 l-6 4 Z" fill="#43a047"/><circle cx="16" cy="44" r="2" fill="#e53935"/>' +
				"</svg>",
		},
		{
			label: "Gingerbread!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg">' +
				'<path d="M14 28 L46 28 M24 40 L18 55 M36 40 L42 55" stroke="#b8732e" stroke-width="11" stroke-linecap="round"/>' +
				'<rect x="21" y="20" width="18" height="24" rx="8" fill="#b8732e"/>' +
				'<circle cx="30" cy="14" r="10" fill="#b8732e"/>' +
				'<path d="M10 25 l2 3 l2 -3 l2 3 M44 25 l2 3 l2 -3 l2 3 M15 52 l2 3 l2 -3 M39 52 l2 3 l2 -3" stroke="#fff" stroke-width="1.3" fill="none"/>' +
				'<circle cx="26.5" cy="12" r="1.6" fill="#3e2723"/><circle cx="33.5" cy="12" r="1.6" fill="#3e2723"/>' +
				'<path d="M26 17 Q30 20 34 17" stroke="#fff" stroke-width="1.4" fill="none"/>' +
				'<circle cx="30" cy="27" r="2" fill="#e53935"/><circle cx="30" cy="33" r="2" fill="#43a047"/><circle cx="30" cy="39" r="2" fill="#1e88e5"/>' +
				"</svg>",
		},
		{
			label: "Toy car!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg">' +
				'<path d="M6 40 V32 Q6 28 10 28 L18 28 L24 18 Q26 16 30 16 L42 16 Q46 16 48 20 L52 28 Q56 29 56 33 V40 Z" fill="#e53935"/>' +
				'<path d="M26 20 L22 28 L34 28 V20 Z M37 20 V28 L48 28 L45 21 Q44 20 42 20 Z" fill="#b3e5fc"/>' +
				'<rect x="6" y="34" width="50" height="3" fill="#ffca28"/>' +
				'<circle cx="17" cy="42" r="6.5" fill="#263238"/><circle cx="17" cy="42" r="2.6" fill="#cfd8dc"/>' +
				'<circle cx="45" cy="42" r="6.5" fill="#263238"/><circle cx="45" cy="42" r="2.6" fill="#cfd8dc"/>' +
				'<circle cx="54" cy="32" r="1.8" fill="#fff59d"/>' +
				"</svg>",
		},
		{
			label: "Ornament!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg">' +
				'<path d="M27 8 Q30 2 33 8" stroke="#bdbdbd" stroke-width="2" fill="none"/>' +
				'<rect x="25" y="8" width="10" height="7" rx="1.5" fill="#ffc107"/>' +
				'<circle cx="30" cy="36" r="21" fill="#1e88e5"/>' +
				'<path d="M10 32 l5 5 l5 -5 l5 5 l5 -5 l5 5 l5 -5 l5 5 l5 -5" stroke="#ffeb3b" stroke-width="2.4" fill="none"/>' +
				'<path d="M12 44 Q30 52 48 44" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/>' +
				'<ellipse cx="22" cy="24" rx="5" ry="3" fill="#fff" opacity=".55" transform="rotate(-30 22 24)"/>' +
				"</svg>",
		},
		{
			label: "Jingle bell!",
			svg:
				'<svg viewBox="0 0 60 60" class="ft-svg">' +
				'<path d="M30 12 Q46 12 46 34 L50 44 H10 L14 34 Q14 12 30 12 Z" fill="#fbc02d" stroke="#f57f17" stroke-width="1.5"/>' +
				'<path d="M20 22 Q22 16 28 15" stroke="#fff59d" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
				'<circle cx="30" cy="48" r="5" fill="#f57f17"/>' +
				'<path d="M30 12 L22 4 Q18 8 24 12 Z M30 12 L38 4 Q42 8 36 12 Z" fill="#43a047"/>' +
				'<circle cx="27" cy="10" r="2.6" fill="#e53935"/><circle cx="33" cy="10" r="2.6" fill="#e53935"/>' +
				"</svg>",
		},
	];

	/* ---------- particle sprites (drawn once into 64px canvases) ---------- */

	function crystal(c, s) {
		var m = s / 2;
		var L = s * 0.44;
		c.translate(m, m);
		c.lineCap = "round";
		[
			[s * 0.09, "rgba(70,120,190,0.55)"],
			[s * 0.045, "rgba(240,248,255,1)"],
		].forEach(function (pass) {
			c.lineWidth = pass[0];
			c.strokeStyle = pass[1];
			for (var k = 0; k < 6; k++) {
				c.save();
				c.rotate((k * Math.PI) / 3);
				c.beginPath();
				c.moveTo(0, 0);
				c.lineTo(0, -L);
				c.moveTo(0, -L * 0.42);
				c.lineTo(-L * 0.24, -L * 0.64);
				c.moveTo(0, -L * 0.42);
				c.lineTo(L * 0.24, -L * 0.64);
				c.moveTo(0, -L * 0.7);
				c.lineTo(-L * 0.16, -L * 0.86);
				c.moveTo(0, -L * 0.7);
				c.lineTo(L * 0.16, -L * 0.86);
				c.stroke();
				c.restore();
			}
		});
		c.fillStyle = "#fff";
		c.beginPath();
		c.arc(0, 0, s * 0.06, 0, Math.PI * 2);
		c.fill();
	}

	function softFlake(c, s) {
		var g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
		g.addColorStop(0, "rgba(245,250,255,1)");
		g.addColorStop(0.45, "rgba(200,225,248,0.95)");
		g.addColorStop(0.75, "rgba(90,140,205,0.35)");
		g.addColorStop(1, "rgba(90,140,205,0)");
		c.fillStyle = g;
		c.fillRect(0, 0, s, s);
	}

	/* Recorded Santa voice: "Ho Ho Ho Merry Christmas" by voicebosch (Pixabay Content License). */
	var SANTA_CLIP = "Music/santa-sound.mp3";

	FT.defineTheme("christmas", {
		particles: {
			counts: { low: 45, medium: 95, high: 170 },
			kinds: [
				{ weight: 0.45, size: [13, 26], vy: [0.45, 1.0], spin: [-0.02, 0.02], sway: 1.2, alpha: [0.8, 1], draw: crystal },
				{ weight: 0.55, size: [5, 10], vy: [0.4, 1.2], sway: 1, alpha: [0.6, 0.95], draw: softFlake },
			],
		},

		build: function (s) {
			s.garland({
				className: "ft-xmas-garland",
				tile: 80,
				points: [
					[20, 7],
					[40, 8],
					[60, 7],
				],
				itemClass: function (i) {
					return "ft-bulb ft-bulb-" + (i % 5);
				},
			});
			s.add("ft-snow-ground");

			s.add("ft-deco ft-snowman", ART.snowman, {
				title: "Say hello!",
				onClick: function (n) {
					this.replay(n, "ft-greet", 2600);
					this.say(n, "Merry Christmas!");
					this.sound(SFX.hello);
				},
			});

			var carolIndex = 0;
			var song = null;
			var carolers = s.add("ft-deco ft-carolers", ART.carolers, {
				title: "Ask the carol singers to sing",
				onClick: function (n) {
					if (song) {
						stopCarol();
						return;
					}
					var carol = CAROLS[carolIndex++ % CAROLS.length];
					var played = FT.audio ? FT.audio.melody(carol.notes, { tempo: carol.tempo, jingle: carol.jingle, bass: carol.bass }) : null;
					var duration = played ? played.duration : 8000;
					song = { stop: played ? played.stop : function () {}, timer: 0, notes: 0 };
					n.classList.add("ft-singing");
					this.say(n, "♪ " + carol.title + (played && played.silent ? " (sound off)" : ""), Math.min(duration, 4000));
					var self = this;
					var current = song;
					song.notes = setInterval(function () {
						if (self.dead) {
							clearInterval(current.notes);
							return;
						}
						var c = self.centerOf(n);
						self.notes(c.x + rand(-30, 30), c.top + 10, 1, pick(["#c62828", "#2e7d32", "#1565c0"]));
					}, 650);
					song.timer = this.later(stopCarol, duration + 300);
				},
			});

			function stopCarol() {
				if (!song) return;
				song.stop();
				clearInterval(song.notes);
				clearTimeout(song.timer);
				carolers.classList.remove("ft-singing");
				song = null;
			}
			s.stopCarol = stopCarol;

			s.add("ft-deco ft-tree ft-palette-0", ART.tree, {
				title: "Change the lights",
				onClick: function (n) {
					var m = /ft-palette-(\d)/.exec(n.className);
					var next = ((m ? +m[1] : 0) + 1) % 4;
					n.className = n.className.replace(/ft-palette-\d/, "ft-palette-" + next);
					this.sparkleBurst(n, 10, "#ffd600");
					this.sound(SFX.twinkle);
				},
			});

			var sleigh = s.add("ft-flyer ft-sleigh", ART.sleigh());

			var santa = s.add("ft-deco ft-santa", ART.santa, {
				title: "Click Santa for gifts!",
				onClick: function (n) {
					if (sleigh._ftFlying) return;
					this.replay(n, "ft-shake", 600);
					this.replay(n, "ft-laugh", 1300);
					this.say(n, "Ho ho ho! Merry Christmas!", 4300);
					santaSpeaks(this);
					var sack = n.querySelector(".ft-sack");
					this.sparkleBurst(sack, 14, "#ffd600");
					this.sound(SFX.pop);
					this.burst(sack, {
						count: [12, 20],
						className: "ft-gift",
						title: "Open me!",
						make: function () {
							var c = pick(GIFT_COLORS);
							return { html: ART.gift(c[0], c[1]), size: 38 };
						},
						onOpen: function (it, x, y) {
							var toy = pick(TOYS);
							this.confetti(x, y);
							this.reveal(x, y, toy.svg, toy.label);
							this.sound(SFX.chime);
							flySanta(true);
						},
					});
				},
			});

			/* Santa's voice: the recorded "Ho ho ho, Merry Christmas" clip; if it cannot play, the
			   browser's speech in a deep, slow voice, or the synthesised laugh. */
			function santaSpeaks(scene) {
				if (!FT.audio || !FT.audio.clip) return santaSpeaksSynth(scene);
				FT.audio.clip(SANTA_CLIP).then(function (played) {
					if (!played && FT.audio.enabled()) santaSpeaksSynth(scene);
				});
			}

			function santaSpeaksSynth(scene) {
				var spoke = FT.audio && FT.audio.speak("Ho ho ho! Merry Christmas!", { pitch: 0.3, rate: 0.8 });
				if (!spoke) scene.sound(SFX.hoho);
			}

			/* withSound: only for flights a person started by clicking, never the idle fly-by. */
			function flySanta(withSound) {
				var started = s.fly(sleigh, {
					passes: Math.random() < 0.5 ? 2 : 3,
					onStart: function () {
						santa.classList.add("ft-away");
					},
					onDone: function () {
						santa.classList.remove("ft-away");
						s.replay(santa, "ft-back", 700);
					},
					trail: function (x, y) {
						this.sparkle(x + rand(-6, 6), y + rand(-6, 6), "#ffd600");
					},
				});
				if (started && withSound && !song) {
					s.sound(function (A, t) {
						SFX.sleighBells(A, t + 0.2, 3);
					});
				}
			}
			s.flySanta = flySanta;
		},

		idle: {
			every: [4 * 60 * 1000, 7 * 60 * 1000],
			run: function () {
				this.flySanta();
			},
		},
	});
})();
