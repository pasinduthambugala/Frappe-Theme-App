/*
 * Festival Themes loader.
 * Reads window.festivalThemeConfig (set by festival_themes/injector.py), loads the active theme's
 * JS and CSS, and adds the per-user hide/show button. Themes register through
 * FestivalThemes.register(name, { start(ctx), stop(), pause(), resume() }).
 */
(function () {
	"use strict";
	if (window.FestivalThemes) return;

	var cfg = window.festivalThemeConfig;
	if (!cfg || !cfg.theme || !document.body) return;

	var HIDE_KEY = "festival_theme_hidden:" + cfg.theme;

	function readHidden() {
		try {
			return window.localStorage.getItem(HIDE_KEY) === "1";
		} catch (e) {
			return false;
		}
	}

	function writeHidden(value) {
		try {
			if (value) window.localStorage.setItem(HIDE_KEY, "1");
			else window.localStorage.removeItem(HIDE_KEY);
		} catch (e) {
			/* storage blocked: the choice lasts for this page only */
		}
	}

	var reducedMotion = false;
	try {
		reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	} catch (e) {
		reducedMotion = false;
	}

	var root = document.createElement("div");
	root.id = "festival-theme-root";
	root.className = "ft-root ft-theme-" + cfg.theme + " ft-intensity-" + String(cfg.intensity || "Medium").toLowerCase();
	root.setAttribute("aria-hidden", "true");
	document.body.appendChild(root);

	var FT = {
		config: cfg,
		root: root,
		reducedMotion: reducedMotion,
		hidden: cfg.allowUserHide ? readHidden() : false,
		theme: null,
		running: false,
		themes: {},
		register: function (name, theme) {
			FT.themes[name] = theme;
			if (name !== cfg.theme || FT.theme) return;
			FT.theme = theme;
			if (!FT.hidden) FT.start();
		},
		start: function () {
			if (!FT.theme || FT.running) return;
			FT.running = true;
			root.classList.remove("ft-hidden");
			try {
				FT.theme.start({ root: root, config: cfg, reducedMotion: reducedMotion });
			} catch (e) {
				FT.running = false;
				if (window.console) console.warn("Festival theme failed to start", e);
			}
		},
		stop: function () {
			if (!FT.theme || !FT.running) return;
			FT.running = false;
			root.classList.add("ft-hidden");
			if (FT.audio) FT.audio.stopAll();
			try {
				FT.theme.stop();
			} catch (e) {
				/* ignore */
			}
		},
		asset: function (path) {
			return cfg.assetBase + "/" + path + "?v=" + encodeURIComponent(cfg.version || "");
		},
	};
	window.FestivalThemes = FT;

	function addToggle() {
		var btn = document.createElement("button");
		btn.type = "button";
		btn.className = "ft-toggle";
		function sync() {
			btn.classList.toggle("ft-toggle-off", FT.hidden);
			btn.title = FT.hidden ? "Show festival effects" : "Hide festival effects";
			btn.setAttribute("aria-label", btn.title);
			btn.setAttribute("aria-pressed", FT.hidden ? "true" : "false");
		}
		btn.innerHTML =
			'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><g stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none">' +
			'<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M3.6 10.4l3.4-.9-.9-3.4M20.4 13.6l-3.4.9.9 3.4M6.1 18l.9-3.4-3.4-.9M17.9 6l-.9 3.4 3.4.9"/></g></svg>';
		btn.addEventListener("click", function () {
			FT.hidden = !FT.hidden;
			writeHidden(FT.hidden);
			if (FT.hidden) FT.stop();
			else FT.start();
			sync();
			syncSoundToggle();
		});
		sync();
		document.body.appendChild(btn);
	}

	var soundBtn = null;

	/* Per-user mute button, shown only when the Administrator allows sounds. */
	function addSoundToggle() {
		if (!cfg.sounds || !FT.audio || !FT.audio.supported) return;
		soundBtn = document.createElement("button");
		soundBtn.type = "button";
		soundBtn.className = "ft-toggle ft-sound-toggle";
		soundBtn.addEventListener("click", function () {
			FT.audio.setMuted(!FT.audio.muted);
			syncSoundToggle();
		});
		document.body.appendChild(soundBtn);
		syncSoundToggle();
	}

	function syncSoundToggle() {
		if (!soundBtn) return;
		var muted = FT.audio.muted;
		soundBtn.style.display = FT.hidden ? "none" : "";
		soundBtn.classList.toggle("ft-toggle-off", muted);
		soundBtn.title = muted ? "Turn festival sounds on" : "Mute festival sounds";
		soundBtn.setAttribute("aria-label", soundBtn.title);
		soundBtn.setAttribute("aria-pressed", muted ? "true" : "false");
		soundBtn.innerHTML =
			'<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>' +
			(muted
				? '<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
				: '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>') +
			"</svg>";
	}

	document.addEventListener("visibilitychange", function () {
		if (!FT.theme || !FT.running) return;
		try {
			if (document.hidden) FT.theme.pause && FT.theme.pause();
			else FT.theme.resume && FT.theme.resume();
		} catch (e) {
			/* ignore */
		}
	});

	installKit(FT);
	installAudio(FT);
	installClips(FT);
	installPreview(FT);

	if (cfg.allowUserHide) addToggle();
	addSoundToggle();
	if (FT.hidden) root.classList.add("ft-hidden");

	var css = document.createElement("link");
	css.rel = "stylesheet";
	css.href = FT.asset("css/themes/" + cfg.theme + ".css");
	document.head.appendChild(css);

	var script = document.createElement("script");
	script.src = FT.asset("js/themes/" + cfg.theme + ".js");
	script.defer = true;
	document.body.appendChild(script);

	/*
	 * Sound engine. Everything is synthesised with the Web Audio API (no recordings), and themes
	 * only call it from click handlers, so browsers allow it to play. FT.audio.ensure() returns
	 * null when sounds are off (admin setting, user mute, effects hidden or no browser support).
	 */
	function installAudio(FT) {
		var MUTE_KEY = "festival_theme_muted";
		var Ctx = window.AudioContext || window.webkitAudioContext;
		var A = {
			supported: !!Ctx,
			ctx: null,
			master: null,
			fx: [],
			noiseBuffer: null,
			muted: false,
		};
		try {
			A.muted = window.localStorage.getItem(MUTE_KEY) === "1";
		} catch (e) {
			A.muted = false;
		}

		A.enabled = function () {
			return A.supported && !!cfg.sounds && !A.muted && !FT.hidden;
		};

		A.setMuted = function (value) {
			A.muted = !!value;
			try {
				if (A.muted) window.localStorage.setItem(MUTE_KEY, "1");
				else window.localStorage.removeItem(MUTE_KEY);
			} catch (e) {
				/* storage blocked: lasts for this page only */
			}
			if (A.muted) A.stopAll();
		};

		A.ensure = function () {
			if (!A.enabled()) return null;
			try {
				if (!A.ctx) A.ctx = new Ctx();
				if (A.ctx.state === "suspended") A.ctx.resume();
				if (!A.master) A.makeMaster();
			} catch (e) {
				return null;
			}
			return A.ctx;
		};

		/* Master bus with a soft echo so the synthesised notes sound warmer. */
		A.makeMaster = function () {
			var c = A.ctx;
			var master = c.createGain();
			master.gain.value = 0.3;
			var delay = c.createDelay();
			delay.delayTime.value = 0.17;
			var feedback = c.createGain();
			feedback.gain.value = 0.22;
			var wet = c.createGain();
			wet.gain.value = 0.2;
			master.connect(c.destination);
			master.connect(delay);
			delay.connect(feedback);
			feedback.connect(delay);
			delay.connect(wet);
			wet.connect(c.destination);
			A.master = master;
			A.fx = [delay, feedback, wet];
		};

		/* ---------- spoken lines (Web Speech API), e.g. Santa's "Ho ho ho!" ---------- */

		var synth = "speechSynthesis" in window ? window.speechSynthesis : null;
		var MALE = /david|mark|guy|daniel|george|ryan|james|fred|alex|thomas|christopher|eric|brian|male/i;
		A.voices = [];
		function loadVoices() {
			try {
				A.voices = synth.getVoices() || [];
			} catch (e) {
				A.voices = [];
			}
		}
		if (synth) {
			loadVoices();
			if (synth.addEventListener) synth.addEventListener("voiceschanged", loadVoices);
		}

		A.pickVoice = function () {
			var english = A.voices.filter(function (v) {
				return /^en/i.test(v.lang);
			});
			var male = english.filter(function (v) {
				return MALE.test(v.name) && !/female/i.test(v.name);
			});
			return male[0] || english[0] || null;
		};

		/* Speaks `text` when sound is allowed and an English voice exists; returns true if it spoke. */
		A.speak = function (text, o) {
			o = o || {};
			if (!synth || !A.enabled()) return false;
			var voice = A.pickVoice();
			if (!voice) return false;
			try {
				var u = new SpeechSynthesisUtterance(text);
				u.voice = voice;
				u.lang = voice.lang;
				u.pitch = o.pitch == null ? 0.4 : o.pitch;
				u.rate = o.rate == null ? 0.85 : o.rate;
				u.volume = o.volume == null ? 1 : o.volume;
				synth.cancel();
				synth.speak(u);
				return true;
			} catch (e) {
				return false;
			}
		};

		/* Cuts every sound at once: scheduled notes on the old bus go silent. */
		A.stopAll = function () {
			if (synth) {
				try {
					synth.cancel();
				} catch (e) {
					/* ignore */
				}
			}
			if (!A.master) return;
			try {
				A.master.disconnect();
				A.fx.forEach(function (n) {
					n.disconnect();
				});
			} catch (e) {
				/* ignore */
			}
			A.master = null;
			A.fx = [];
		};

		A.now = function () {
			return A.ctx.currentTime;
		};

		A.env = function (g, t, peak, attack, dur) {
			g.gain.setValueAtTime(0.0001, t);
			g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
			g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
		};

		/* o: { type, gain, attack, to (glide target Hz), glide (s), dest } */
		A.tone = function (freq, t, dur, o) {
			o = o || {};
			var c = A.ctx;
			var osc = c.createOscillator();
			var g = c.createGain();
			osc.type = o.type || "sine";
			osc.frequency.setValueAtTime(freq, t);
			if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || dur));
			A.env(g, t, o.gain == null ? 0.4 : o.gain, o.attack || 0.005, dur);
			osc.connect(g);
			g.connect(o.dest || A.master);
			osc.start(t);
			osc.stop(t + dur + 0.05);
			return osc;
		};

		/* Filtered white noise burst. o: { filter, freq, q, gain, attack, dest } */
		A.noise = function (t, dur, o) {
			o = o || {};
			var c = A.ctx;
			if (!A.noiseBuffer) {
				var len = c.sampleRate;
				A.noiseBuffer = c.createBuffer(1, len, c.sampleRate);
				var data = A.noiseBuffer.getChannelData(0);
				for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
			}
			var src = c.createBufferSource();
			src.buffer = A.noiseBuffer;
			var f = c.createBiquadFilter();
			f.type = o.filter || "bandpass";
			f.frequency.value = o.freq || 1200;
			f.Q.value = o.q || 1;
			var g = c.createGain();
			A.env(g, t, o.gain == null ? 0.4 : o.gain, o.attack || 0.002, dur);
			src.connect(f);
			f.connect(g);
			g.connect(o.dest || A.master);
			src.start(t, Math.random() * 0.5);
			src.stop(t + dur + 0.05);
			return f;
		};

		var SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
		A.freq = function (name) {
			var m = /^([A-G])(#|b)?(\d)$/.exec(name);
			if (!m) return 440;
			var midi = 12 * (+m[3] + 1) + SEMI[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
			return 440 * Math.pow(2, (midi - 69) / 12);
		};

		/* Music-box / bell voice. */
		A.bell = function (freq, t, dur, gain) {
			A.tone(freq, t, dur, { gain: gain, attack: 0.004 });
			A.tone(freq * 2, t, dur * 0.55, { gain: gain * 0.3 });
			A.tone(freq * 3.01, t, dur * 0.3, { gain: gain * 0.1 });
		};

		/* Sleigh-bell shake. */
		A.jingle = function (t, gain) {
			gain = gain || 0.06;
			for (var i = 0; i < 3; i++) A.tone(3000 + Math.random() * 2400, t + i * 0.013, 0.16, { gain: gain, type: "triangle" });
			A.noise(t, 0.1, { filter: "highpass", freq: 6500, gain: gain * 1.4 });
		};

		/*
		 * Plays a melody: seq = [["E5", 1], ["R", 0.5], ...] in beats.
		 * opts: { tempo, gain, jingle (shake bells on each beat), bass: [[note, beats], ...] }
		 * Returns { duration (ms), stop() }. Still returns the duration when sound is off,
		 * so the animation can run for the length of the song.
		 */
		A.melody = function (seq, opts) {
			opts = opts || {};
			var beat = 60 / (opts.tempo || 120);
			var total = 0;
			seq.forEach(function (s) {
				total += s[1];
			});
			var result = { duration: total * beat * 1000, stop: function () {}, silent: true };
			if (!A.ensure()) return result;
			var start = A.now() + 0.08;
			var t = start;
			var gain = opts.gain || 0.26;
			seq.forEach(function (s) {
				if (s[0] !== "R") A.bell(A.freq(s[0]), t, Math.max(0.3, s[1] * beat * 1.5), gain);
				t += s[1] * beat;
			});
			if (opts.bass) {
				var tb = start;
				opts.bass.forEach(function (b) {
					if (b[0] !== "R") A.tone(A.freq(b[0]), tb, b[1] * beat * 0.95, { gain: gain * 0.5, type: "triangle", attack: 0.02 });
					tb += b[1] * beat;
				});
			}
			if (opts.jingle) {
				for (var bt = 0; bt < total; bt += 1) A.jingle(start + bt * beat, 0.035);
			}
			var bus = A.master;
			result.silent = false;
			result.stop = function () {
				if (A.master === bus) A.stopAll();
			};
			return result;
		};

		FT.audio = A;
	}

	/*
	 * Shared toolkit. A theme calls FestivalThemes.defineTheme(name, def) where def has:
	 *   particles: { counts: {low, medium, high}, kinds: [{weight, size, vy, vx?, spin?, sway?, alpha?, draw(ctx, 64)}] }
	 *   build(scene): adds decorations with scene.add(...) and wires clicks to scene helpers
	 *   idle: { every: [minMs, maxMs], run() }   (called with the scene as `this`)
	 */
	function installKit(FT) {
		var MAX_ITEMS = 45;

		var kit = {
			el: function (tag, cls, html) {
				var n = document.createElement(tag);
				if (cls) n.className = cls;
				if (html) n.innerHTML = html;
				return n;
			},
			rand: function (min, max) {
				return min + Math.random() * (max - min);
			},
			pick: function (list) {
				return list[Math.floor(Math.random() * list.length)];
			},
			removeLater: function (node, ms) {
				var done = false;
				function remove() {
					if (done) return;
					done = true;
					if (node.parentNode) node.parentNode.removeChild(node);
				}
				node.addEventListener("animationend", function (e) {
					if (e.target === node) remove();
				});
				setTimeout(remove, ms || 2500);
			},
		};
		FT.kit = kit;
		var rand = kit.rand;

		function range(r) {
			return Array.isArray(r) ? rand(r[0], r[1]) : r || 0;
		}

		function Scene(ctx, def) {
			this.ctx = ctx;
			this.root = ctx.root;
			this.def = def;
			this.reduced = ctx.reducedMotion;
			this.level = String(ctx.config.intensity || "Medium").toLowerCase();
			this.timers = [];
			this.loops = [];
			this.items = [];
			this.dead = false;
			this.onResize = this.handleResize.bind(this);
		}
		var S = Scene.prototype;

		S.isSmall = function () {
			return window.innerWidth < 700;
		};

		S.build = function () {
			this.root.innerHTML = "";
			if (this.def.particles && !this.reduced) this.initParticles(this.def.particles);
			this.def.build(this);
			this.layer = this.add("ft-layer");
			window.addEventListener("resize", this.onResize);
			if (this.def.idle && !this.reduced) this.scheduleIdle();
		};

		/* Adds a decoration. opts: { title, onClick(node, event), parent } */
		S.add = function (cls, html, opts) {
			opts = opts || {};
			var self = this;
			var n = kit.el("div", cls, html);
			if (opts.title) n.title = opts.title;
			if (opts.onClick) {
				n.classList.add("ft-clickable");
				n.addEventListener("click", function (e) {
					e.stopPropagation();
					opts.onClick.call(self, n, e);
				});
			}
			(opts.parent || this.root).appendChild(n);
			return n;
		};

		S.later = function (fn, ms) {
			var self = this;
			var id = setTimeout(function () {
				if (!self.dead) fn.call(self);
			}, ms);
			this.timers.push(id);
			if (this.timers.length > 300) this.timers.splice(0, 150);
			return id;
		};

		/* requestAnimationFrame loop; step(dt) gets frames at 60fps = 1 and returns false to stop. */
		S.loop = function (step) {
			var self = this;
			var last = 0;
			var handle = { id: 0 };
			function frame(ts) {
				if (self.dead) return;
				var dt = last ? Math.min((ts - last) / 16.67, 3) : 1;
				last = ts;
				if (step(dt) === false) {
					var i = self.loops.indexOf(handle);
					if (i !== -1) self.loops.splice(i, 1);
					return;
				}
				handle.id = requestAnimationFrame(frame);
			}
			handle.id = requestAnimationFrame(frame);
			this.loops.push(handle);
			return handle;
		};

		/* Restarts a CSS class animation, removing the class after `ms`. */
		S.replay = function (node, cls, ms) {
			node.classList.remove(cls);
			void node.offsetWidth;
			node.classList.add(cls);
			if (ms) {
				this.later(function () {
					node.classList.remove(cls);
				}, ms);
			}
		};

		/* Speech bubble above a decoration, nudged to stay on screen. */
		S.say = function (node, text, ms) {
			var b = null;
			for (var i = 0; i < node.children.length; i++) {
				if (node.children[i].classList.contains("ft-bubble")) b = node.children[i];
			}
			if (!b) {
				b = kit.el("div", "ft-bubble");
				node.appendChild(b);
			}
			b.textContent = text;
			b.style.setProperty("--nudge", "0px");
			var r = b.getBoundingClientRect();
			var nudge = 0;
			if (r.right > window.innerWidth - 8) nudge = window.innerWidth - 8 - r.right;
			if (r.left + nudge < 8) nudge = 8 - r.left;
			b.style.setProperty("--nudge", Math.round(nudge) + "px");
			this.replay(node, "ft-say", ms || 2600);
		};

		/* Thin top garland. opts: { className, tile, points: [[x, y]], itemClass(i), itemHtml(i)? } */
		S.garland = function (opts) {
			var g = this.add("ft-garland " + (opts.className || ""));
			function fill() {
				g.innerHTML = "";
				var idx = 0;
				var width = window.innerWidth + opts.tile;
				for (var x = 0; x < width; x += opts.tile) {
					for (var p = 0; p < opts.points.length; p++, idx++) {
						var item = kit.el("span", "ft-garland-item " + opts.itemClass(idx), opts.itemHtml ? opts.itemHtml(idx) : "");
						item.style.left = x + opts.points[p][0] + "px";
						item.style.top = opts.points[p][1] + "px";
						item.style.animationDelay = (idx % 7) * 0.23 + "s";
						g.appendChild(item);
					}
				}
			}
			fill();
			this.refillGarland = fill;
			return g;
		};

		/* ---------- falling / rising particles on one canvas ---------- */

		S.initParticles = function (spec) {
			var self = this;
			var count = (spec.counts && spec.counts[this.level]) || 80;
			if (this.isSmall()) count = Math.round(count * 0.5);
			this.canvas = kit.el("canvas", "ft-particles");
			this.root.appendChild(this.canvas);
			this.totalWeight = 0;
			this.kinds = spec.kinds.map(function (k) {
				var c = document.createElement("canvas");
				c.width = c.height = 64;
				k.draw(c.getContext("2d"), 64);
				self.totalWeight += k.weight || 1;
				return { k: k, sprite: c };
			});
			this.sizeCanvas();
			this.parts = [];
			for (var i = 0; i < count; i++) this.parts.push(this.spawn(true));
			this.loop(function (dt) {
				self.drawParticles(dt);
			});
		};

		S.sizeCanvas = function () {
			if (!this.canvas) return;
			this.dpr = Math.min(window.devicePixelRatio || 1, 2);
			this.canvas.width = Math.round(window.innerWidth * this.dpr);
			this.canvas.height = Math.round(window.innerHeight * this.dpr);
			this.canvas.style.width = window.innerWidth + "px";
			this.canvas.style.height = window.innerHeight + "px";
		};

		S.spawn = function (anywhere) {
			var r = Math.random() * this.totalWeight;
			var kind = this.kinds[0];
			for (var i = 0; i < this.kinds.length; i++) {
				r -= this.kinds[i].k.weight || 1;
				if (r <= 0) {
					kind = this.kinds[i];
					break;
				}
			}
			var k = kind.k;
			var w = window.innerWidth;
			var h = window.innerHeight;
			var vy = range(k.vy);
			return {
				sprite: kind.sprite,
				size: range(k.size),
				x: rand(0, w),
				y: anywhere ? rand(0, h) : vy >= 0 ? rand(-40, -12) : h + rand(10, 40),
				vy: vy,
				vx: range(k.vx),
				sway: k.sway == null ? 0.8 : k.sway,
				phase: rand(0, Math.PI * 2),
				rot: rand(0, Math.PI * 2),
				spin: range(k.spin),
				a: k.alpha ? range(k.alpha) : rand(0.65, 0.95),
			};
		};

		S.drawParticles = function (dt) {
			var c = this.canvas.getContext("2d");
			var w = window.innerWidth;
			var h = window.innerHeight;
			var d = this.dpr;
			c.setTransform(d, 0, 0, d, 0, 0);
			c.clearRect(0, 0, w, h);
			for (var i = 0; i < this.parts.length; i++) {
				var p = this.parts[i];
				p.phase += 0.012 * dt;
				p.y += p.vy * dt;
				p.x += (p.vx + Math.sin(p.phase) * p.sway * 0.5) * dt;
				p.rot += p.spin * dt;
				if (p.y > h + 30 || p.y < -60 || p.x < -40 || p.x > w + 40) {
					this.parts[i] = this.spawn(false);
					continue;
				}
				var cos = Math.cos(p.rot) * d;
				var sin = Math.sin(p.rot) * d;
				c.globalAlpha = p.a;
				c.setTransform(cos, sin, -sin, cos, p.x * d, p.y * d);
				c.drawImage(p.sprite, -p.size / 2, -p.size / 2, p.size, p.size);
			}
			c.globalAlpha = 1;
		};

		/* ---------- items thrown out of a decoration (gifts, candy, sweets) ---------- */

		/* opts: { count: [min, max], className, title, make(i) -> {html, size}, onOpen(item, x, y) } */
		S.burst = function (origin, opts) {
			var self = this;
			var rect = origin.getBoundingClientRect();
			var ox = rect.left + rect.width / 2;
			var oy = rect.top + rect.height * 0.25;
			var dir = ox > window.innerWidth / 2 ? -1 : 1;
			var n = Math.round(rand(opts.count[0], opts.count[1]));
			for (var i = 0; i < n; i++) {
				if (this.items.length >= MAX_ITEMS) this.dropItem(this.items[0]);
				this.items.push(this.makeItem(ox, oy, dir, opts, i));
			}
			if (!this.itemLoop) {
				this.itemLoop = this.loop(function (dt) {
					var more = self.stepItems(dt);
					if (!more) self.itemLoop = null;
					return more;
				});
			}
		};

		S.makeItem = function (x, y, dir, opts, i) {
			var self = this;
			var spec = opts.make(i);
			var size = Math.round(spec.size * rand(0.8, 1.2) * (this.isSmall() ? 0.8 : 1));
			var node = kit.el("div", "ft-burst-item ft-clickable " + (opts.className || ""), spec.html);
			node.style.width = size + "px";
			node.style.height = size + "px";
			if (opts.title) node.title = opts.title;
			this.layer.appendChild(node);
			var reach = Math.max(window.innerWidth, 600);
			var item = {
				node: node,
				spec: spec,
				size: size,
				x: x - size / 2,
				y: y - size / 2,
				vx: dir * rand(0.1, 1.05) * (reach / 55) + rand(-2, 2),
				vy: -rand(11, 22),
				rot: rand(-30, 30),
				vr: rand(-9, 9),
				born: Date.now(),
			};
			node.addEventListener("click", function (e) {
				e.stopPropagation();
				self.openItem(item, opts);
			});
			this.placeItem(item);
			return item;
		};

		S.placeItem = function (it) {
			it.node.style.transform =
				"translate(" + it.x.toFixed(1) + "px," + it.y.toFixed(1) + "px) rotate(" + it.rot.toFixed(1) + "deg)";
		};

		S.stepItems = function (dt) {
			var w = window.innerWidth;
			var floor = window.innerHeight - 8;
			var now = Date.now();
			for (var i = this.items.length - 1; i >= 0; i--) {
				var g = this.items[i];
				if (g.opening) continue;
				if (now - g.born > 12000 && !g.fading) {
					g.fading = true;
					g.node.classList.add("ft-fade");
					this.later(this.dropItem.bind(this, g), 900);
				}
				if (g.resting) continue;
				g.vy += 0.5 * dt;
				g.x += g.vx * dt;
				g.y += g.vy * dt;
				g.rot += g.vr * dt;
				if (g.x < 0) {
					g.x = 0;
					g.vx = Math.abs(g.vx) * 0.6;
				} else if (g.x > w - g.size) {
					g.x = w - g.size;
					g.vx = -Math.abs(g.vx) * 0.6;
				}
				if (g.y > floor - g.size) {
					g.y = floor - g.size;
					g.vy = -g.vy * 0.42;
					g.vx *= 0.75;
					g.vr *= 0.5;
					if (Math.abs(g.vy) < 1.6) {
						g.vy = 0;
						g.resting = true;
						g.rot = rand(-8, 8);
					}
				}
				this.placeItem(g);
			}
			return this.items.length > 0;
		};

		S.openItem = function (it, opts) {
			if (it.opening) return;
			it.opening = true;
			it.node.classList.add("ft-open");
			this.later(this.dropItem.bind(this, it), 700);
			if (opts.onOpen) opts.onOpen.call(this, it, it.x + it.size / 2, it.y + it.size / 3);
		};

		S.dropItem = function (it) {
			var i = this.items.indexOf(it);
			if (i !== -1) this.items.splice(i, 1);
			if (it.node.parentNode) it.node.parentNode.removeChild(it.node);
		};

		/* ---------- effects ---------- */

		/* Something rises out of an opened item, grows, wiggles and floats away with a label. */
		S.reveal = function (x, y, html, label) {
			var n = kit.el("div", "ft-reveal", '<div class="ft-reveal-art">' + html + "</div>");
			if (label) {
				var l = kit.el("div", "ft-reveal-label");
				l.textContent = label;
				n.appendChild(l);
			}
			n.style.left = Math.max(70, Math.min(window.innerWidth - 70, x)) + "px";
			n.style.top = Math.max(150, y) + "px";
			this.layer.appendChild(n);
			kit.removeLater(n, 3400);
			return n;
		};

		S.confetti = function (x, y, colors, count) {
			colors = colors || ["#ffd600", "#ff1744", "#00e676", "#2979ff", "#ff9100", "#ffffff", "#d500f9"];
			for (var i = 0; i < (count || 22); i++) {
				var bit = kit.el("span", i % 3 === 0 ? "ft-confetti ft-star-bit" : "ft-confetti");
				var angle = rand(0, Math.PI * 2);
				var dist = rand(40, 120);
				bit.style.left = x + "px";
				bit.style.top = y + "px";
				bit.style.background = kit.pick(colors);
				bit.style.setProperty("--dx", Math.cos(angle) * dist + "px");
				bit.style.setProperty("--dy", Math.sin(angle) * dist - 30 + "px");
				bit.style.setProperty("--rot", rand(-360, 360) + "deg");
				this.layer.appendChild(bit);
				kit.removeLater(bit, 1400);
			}
		};

		S.sparkle = function (x, y, color) {
			var s = kit.el("span", "ft-sparkle");
			s.style.left = x + "px";
			s.style.top = y + "px";
			if (color) s.style.setProperty("--c", color);
			s.style.setProperty("--drift", rand(-14, 14) + "px");
			this.layer.appendChild(s);
			kit.removeLater(s, 1300);
		};

		S.sparkleBurst = function (target, n, color) {
			var r = target.getBoundingClientRect();
			for (var i = 0; i < n; i++) this.sparkle(rand(r.left, r.right), rand(r.top, r.top + r.height * 0.7), color);
		};

		S.notes = function (x, y, n, color) {
			for (var i = 0; i < (n || 4); i++) {
				var s = kit.el("span", "ft-note");
				s.textContent = kit.pick(["♪", "♫", "♬"]);
				s.style.left = x + rand(-14, 14) + "px";
				s.style.top = y + "px";
				s.style.color = color || "#6a1b9a";
				s.style.animationDelay = i * 0.18 + "s";
				s.style.setProperty("--dx", rand(-40, 40) + "px");
				this.layer.appendChild(s);
				kit.removeLater(s, 2400 + i * 180);
			}
		};

		S.ripple = function (x, y, color, delay) {
			var s = kit.el("span", "ft-ripple");
			s.style.left = x + "px";
			s.style.top = y + "px";
			s.style.setProperty("--c", color || "#ffca28");
			s.style.animationDelay = (delay || 0) + "ms";
			this.layer.appendChild(s);
			kit.removeLater(s, 1300 + (delay || 0));
		};

		S.smoke = function (x, y) {
			var s = kit.el("span", "ft-smoke");
			s.style.left = x + "px";
			s.style.top = y + "px";
			s.style.setProperty("--dx", rand(-20, 20) + "px");
			this.layer.appendChild(s);
			kit.removeLater(s, 1800);
		};

		/* Runs fn(audio) only when sound is allowed; returns whatever fn returns. */
		S.sound = function (fn) {
			var A = FT.audio;
			if (!A || !A.ensure()) return null;
			try {
				return fn(A, A.now());
			} catch (e) {
				return null;
			}
		};

		S.centerOf = function (node) {
			var r = node.getBoundingClientRect();
			return { x: r.left + r.width / 2, y: r.top + r.height / 2, top: r.top };
		};

		/* ---------- flying across the screen ---------- */

		/*
		 * Flies `node` (art facing right) along random curves.
		 * opts: { passes, leftToRight, duration, top, bottom, tilt, from: {x, y}, trail(x, y), onStart, onDone }
		 */
		S.fly = function (node, opts) {
			opts = opts || {};
			var self = this;
			if (node._ftFlying) return false;
			if (this.reduced) {
				if (opts.onDone) opts.onDone();
				return false;
			}
			node._ftFlying = true;
			if (opts.onStart) opts.onStart();
			var passes = opts.passes || 1;
			var ltr = opts.leftToRight != null ? opts.leftToRight : Math.random() < 0.5;
			(function next(n) {
				if (self.dead) return;
				if (n >= passes) {
					node._ftFlying = false;
					node.classList.remove("ft-flying");
					if (opts.onDone) opts.onDone();
					return;
				}
				self.flyPass(node, ltr, n === 0 ? opts.from : null, opts, function () {
					ltr = !ltr;
					self.later(function () {
						next(n + 1);
					}, opts.gap || 350);
				});
			})(0);
			return true;
		};

		S.flyPass = function (node, ltr, from, opts, done) {
			var self = this;
			var w = window.innerWidth;
			var h = window.innerHeight;
			node.classList.add("ft-flying");
			var sw = node.offsetWidth || 200;
			var sh = node.offsetHeight || 80;
			var top = h * (opts.top != null ? opts.top : 0.08);
			var bottom = Math.max(top + 40, h * (opts.bottom != null ? opts.bottom : 0.62));
			var p0 = from ? { x: from.x - sw / 2, y: from.y - sh / 2 } : { x: ltr ? -sw - 20 : w + 20, y: rand(top, bottom) };
			var p3 = { x: ltr ? w + 20 : -sw - 20, y: rand(top, bottom) };
			var p1 = { x: p0.x + (p3.x - p0.x) * 0.33, y: rand(top - 40, bottom + 60) };
			var p2 = { x: p0.x + (p3.x - p0.x) * 0.66, y: rand(top - 40, bottom + 60) };
			var duration = opts.duration || Math.max(3800, Math.min(6500, w * 4.2));
			var maxTilt = opts.tilt || 16;
			var elapsed = 0;
			var lastTrail = -999;

			function bez(a, b, c, d, t) {
				var u = 1 - t;
				return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
			}

			this.loop(function (dt) {
				elapsed += dt * 16.67;
				var t = Math.min(elapsed / duration, 1);
				var x = bez(p0.x, p1.x, p2.x, p3.x, t);
				var y = bez(p0.y, p1.y, p2.y, p3.y, t);
				var t2 = Math.min(t + 0.01, 1);
				var dy = bez(p0.y, p1.y, p2.y, p3.y, t2) - y;
				var dx = Math.abs(bez(p0.x, p1.x, p2.x, p3.x, t2) - x) || 0.001;
				var angle = Math.max(-maxTilt, Math.min(maxTilt, (Math.atan2(dy, dx) * 180) / Math.PI));
				node.style.transform =
					"translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scaleX(" + (ltr ? 1 : -1) + ") rotate(" + angle.toFixed(1) + "deg)";
				if (opts.trail && elapsed - lastTrail > 45 && x > -sw && x < w) {
					lastTrail = elapsed;
					opts.trail.call(self, ltr ? x + sw * 0.08 : x + sw * 0.92, y + sh * 0.7);
				}
				if (t >= 1) {
					done();
					return false;
				}
			});
		};

		/* A group of small flyers (bats, birds) that each cross once and are removed. */
		S.flock = function (html, n, opts) {
			var self = this;
			opts = opts || {};
			for (var i = 0; i < n; i++) {
				this.later(function () {
					var b = self.add("ft-flyer " + (opts.className || ""), html);
					var s = rand(opts.size ? opts.size[0] : 30, opts.size ? opts.size[1] : 50);
					b.style.width = s + "px";
					b.style.height = s * (opts.ratio || 0.5) + "px";
					var from = opts.from ? { x: opts.from.x + rand(-20, 20), y: opts.from.y + rand(-10, 10) } : null;
					self.fly(b, {
						passes: 1,
						from: from,
						leftToRight: opts.leftToRight != null ? opts.leftToRight : from ? from.x < window.innerWidth / 2 : undefined,
						duration: rand(2600, 4200),
						top: opts.top != null ? opts.top : 0.05,
						bottom: opts.bottom != null ? opts.bottom : 0.5,
						tilt: 25,
						onDone: function () {
							if (b.parentNode) b.parentNode.removeChild(b);
						},
					});
				}, i * rand(60, 180));
			}
		};

		S.scheduleIdle = function () {
			var idle = this.def.idle;
			this.later(function () {
				if (!document.hidden) idle.run.call(this);
				this.scheduleIdle();
			}, rand(idle.every[0], idle.every[1]));
		};

		/* ---------- lifecycle ---------- */

		S.handleResize = function () {
			var self = this;
			clearTimeout(this.resizeTimer);
			this.resizeTimer = setTimeout(function () {
				if (self.refillGarland) self.refillGarland();
				self.sizeCanvas();
			}, 150);
		};

		S.destroy = function () {
			this.dead = true;
			this.loops.forEach(function (h) {
				cancelAnimationFrame(h.id);
			});
			this.timers.forEach(clearTimeout);
			clearTimeout(this.resizeTimer);
			window.removeEventListener("resize", this.onResize);
			this.root.innerHTML = "";
		};

		FT.Scene = Scene;
		FT.defineTheme = function (name, def) {
			var current = null;
			FT.register(name, {
				start: function (ctx) {
					if (current) current.destroy();
					current = new Scene(ctx, def);
					FT.scene = current;
					current.build();
				},
				stop: function () {
					if (current) current.destroy();
					current = null;
					FT.scene = null;
				},
			});
		};
	}

	/*
	 * Live preview for the settings page: FestivalThemes.preview("vesak", { intensity, sounds })
	 * swaps the running theme on this page only; FestivalThemes.endPreview() puts back what the
	 * page had. Nothing is saved.
	 */
	function installPreview(FT) {
		var original = {
			theme: cfg.preview ? null : cfg.theme,
			intensity: cfg.intensity,
			sounds: cfg.sounds,
			hidden: FT.hidden,
		};
		var loaded = {};
		loaded[cfg.theme] = true;

		function setRootClass() {
			root.className =
				"ft-root ft-theme-" + cfg.theme + " ft-intensity-" + String(cfg.intensity || "Medium").toLowerCase();
		}

		function loadTheme(name) {
			if (loaded[name]) return;
			loaded[name] = true;
			var link = document.createElement("link");
			link.rel = "stylesheet";
			link.href = FT.asset("css/themes/" + name + ".css");
			document.head.appendChild(link);
			var s = document.createElement("script");
			s.src = FT.asset("js/themes/" + name + ".js");
			document.body.appendChild(s);
		}

		function switchTo(name, intensity, sounds) {
			FT.stop();
			cfg.theme = name;
			cfg.intensity = intensity || "Medium";
			cfg.sounds = !!sounds;
			FT.hidden = false;
			setRootClass();
			FT.theme = FT.themes[name] || null;
			if (FT.theme) FT.start();
			else loadTheme(name);
		}

		FT.previewing = null;
		FT.preview = function (name, opts) {
			if (!name) return;
			opts = opts || {};
			FT.previewing = name;
			switchTo(name, opts.intensity, opts.sounds === undefined ? true : opts.sounds);
		};
		FT.endPreview = function () {
			if (!FT.previewing) return;
			FT.previewing = null;
			if (original.theme && !original.hidden) {
				switchTo(original.theme, original.intensity, original.sounds);
			} else {
				FT.stop();
				if (original.theme) cfg.theme = original.theme;
				FT.hidden = original.hidden;
				root.classList.add("ft-hidden");
			}
		};
	}

	/*
	 * Recorded sound clips (MP3 files in public/): FestivalThemes.audio.clip("Music/x.mp3", { volume,
	 * maxSeconds }) plays one
	 * and returns a promise that resolves true when it starts, or false when sound is off, muted or
	 * the file cannot play. stopAll() and mute also stop clips.
	 */
	function installClips(FT) {
		var A = FT.audio;
		if (!A) return;
		var playing = [];

		A.clip = function (path, opts) {
			opts = opts || {};
			if (!A.enabled() || typeof Audio === "undefined") return Promise.resolve(false);
			try {
				var el = new Audio(FT.asset(path));
				el.volume = opts.volume === undefined ? 0.9 : opts.volume;
				playing.push(el);
				el.addEventListener("ended", function () {
					playing.splice(playing.indexOf(el), 1);
				});
				if (opts.maxSeconds) limitClip(el, opts.maxSeconds);
				var started = el.play();
				if (!started || !started.then) return Promise.resolve(true);
				return started.then(
					function () {
						return true;
					},
					function () {
						return false;
					}
				);
			} catch (e) {
				return Promise.resolve(false);
			}
		};

		/* Long recordings stop after maxSeconds with a short fade, so a click never plays for long. */
		function limitClip(el, maxSeconds) {
			var fadeMs = 600;
			setTimeout(function () {
				var start = el.volume;
				var steps = 12;
				var i = 0;
				var timer = setInterval(function () {
					i++;
					el.volume = Math.max(0, start * (1 - i / steps));
					if (i >= steps) {
						clearInterval(timer);
						el.pause();
					}
				}, fadeMs / steps);
			}, Math.max(0, maxSeconds * 1000 - fadeMs));
		}

		var stopAll = A.stopAll;
		A.stopAll = function () {
			playing.splice(0).forEach(function (el) {
				try {
					el.pause();
				} catch (e) {
					/* ignore */
				}
			});
			return stopAll.apply(A, arguments);
		};
	}
})();
