// Copyright (c) 2026, Pasindu Thambugala and contributors
// For license information, please see license.txt

/*
 * Festival Theme Settings form.
 * Two card galleries: festivals and colour themes. Clicking a card fills the field and previews
 * the look on this page straight away. Nothing changes for other users until you click Save.
 */

const FT_ASSET_BASE = "/assets/festival_themes";
const FT_COLOR_CSS = "/assets/festival_themes/css/color_themes.css";

/* Small original icons for the gallery cards (no emoji font needed). */
const ft_svg = (body) => `<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">${body}</svg>`;
const FT_ICONS = {
	christmas: ft_svg(`<path d="M32 6 14 34h10l-8 12h32l-8-12h10z" fill="#16a34a"/><path d="M32 6 20 25h24z" fill="#22c55e"/><rect x="28" y="46" width="8" height="10" fill="#92400e"/><path d="m32 2 2.4 4.8 5.3.8-3.8 3.7.9 5.3L32 14l-4.8 2.6.9-5.3-3.8-3.7 5.3-.8z" fill="#facc15"/><circle cx="25" cy="32" r="2.6" fill="#ef4444"/><circle cx="38" cy="27" r="2.6" fill="#facc15"/><circle cx="36" cy="40" r="2.6" fill="#3b82f6"/><circle cx="24" cy="42" r="2.6" fill="#f472b6"/>`),
	halloween: ft_svg(`<path d="M32 15c-3-6 1-10 6-10" stroke="#166534" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="22" cy="37" rx="14" ry="19" fill="#ea580c"/><ellipse cx="42" cy="37" rx="14" ry="19" fill="#ea580c"/><ellipse cx="32" cy="37" rx="12" ry="20" fill="#f97316"/><path d="m20 31 6-6 4 6zM34 31l4-6 6 6z" fill="#3b0764"/><path d="M19 42q13 10 26 0l-4 4-3-3-3 4-3-4-3 4-3-4-3 3z" fill="#3b0764"/>`),
	avurudu: ft_svg(`<path d="M10 10q22 6 44 0" stroke="#fde68a" stroke-width="3" fill="none"/><path d="M22 14q-6 10 0 20M42 14q6 10 0 20" stroke="#fde68a" stroke-width="2" fill="none" opacity=".7"/><ellipse cx="32" cy="18" rx="12" ry="4" fill="#fff"/><path d="M20 24c-10 4-10 26 12 30 22-4 22-26 12-30z" fill="#b45309"/><path d="M20 24h24l-2 6H22z" fill="#92400e"/><path d="M21 36q11 6 22 0" stroke="#facc15" stroke-width="2.5" fill="none"/><circle cx="32" cy="12" r="5" fill="#fff"/><circle cx="25" cy="10" r="3.5" fill="#fff"/><circle cx="39" cy="10" r="3.5" fill="#fff"/>`),
	vesak: ft_svg(`<path d="M32 4v8" stroke="#fde68a" stroke-width="2"/><path d="M32 12 50 30 32 48 14 30z" fill="#fde68a"/><path d="M32 12 50 30H14z" fill="#fbbf24"/><path d="M32 20 42 30 32 40 22 30z" fill="#f97316"/><circle cx="32" cy="30" r="4" fill="#fff7ed"/><path d="M20 38v18M26 44v14M32 48v12M38 44v14M44 38v18" stroke="#fca5a5" stroke-width="2" stroke-linecap="round"/>`),
	deepavali: ft_svg(`<path d="M32 10c-6 8-6 14 0 18 6-4 6-10 0-18z" fill="#fde047"/><path d="M32 16c-3 5-3 8 0 10 3-2 3-5 0-10z" fill="#fb923c"/><path d="M10 36h44c-2 12-12 18-22 18S12 48 10 36z" fill="#c2410c"/><path d="M10 36h44l-3 4H13z" fill="#fbbf24"/><circle cx="22" cy="45" r="2" fill="#fde68a"/><circle cx="32" cy="47" r="2" fill="#fde68a"/><circle cx="42" cy="45" r="2" fill="#fde68a"/>`),
	new_year: ft_svg(`<g stroke-width="3" stroke-linecap="round"><path d="M32 30V8M32 30l16-12M32 30l20 4M32 30 44 46M32 30H10M32 30 16 16M32 30 20 46" stroke="#fde047"/><path d="M32 30l10-20M32 30 12 26M32 30l8 18" stroke="#f472b6"/></g><circle cx="32" cy="30" r="4" fill="#fff"/><circle cx="32" cy="8" r="2.5" fill="#fff"/><circle cx="52" cy="34" r="2.5" fill="#fff"/><circle cx="10" cy="30" r="2.5" fill="#fff"/><circle cx="16" cy="16" r="2.5" fill="#fff"/><path d="M28 62l4-10 4 10" fill="#fbbf24"/>`),
	ramazan: ft_svg(`<path d="M38 8a22 22 0 1 0 18 34A18 18 0 1 1 38 8z" fill="#fde68a"/><path d="m46 18 1.8 4.6 4.9.3-3.8 3.1 1.2 4.8-4.1-2.7-4.1 2.7 1.2-4.8-3.8-3.1 4.9-.3z" fill="#fde68a"/>`),
	star: ft_svg(`<path d="m32 8 6 16 17 1-13 11 4 17-14-9-14 9 4-17L9 25l17-1z" fill="#fde68a"/>`),
};

const FT_FESTIVALS = {
	Christmas: { icon: FT_ICONS.christmas, season: __("December"), text: __("Snow, Santa and gifts, reindeer sleigh, carol singers"), from: "#b91c1c", to: "#166534" },
	Halloween: { icon: FT_ICONS.halloween, season: __("31 October"), text: __("Pumpkin, witch and bats, black cat, ghost, haunted house"), from: "#ea580c", to: "#3b0764" },
	"Aluth Avurudu": { icon: FT_ICONS.avurudu, season: __("April · Sinhala & Tamil New Year"), text: __("Milk pot, rabana, rathinna, kavili, Koha call"), from: "#d97706", to: "#b91c1c" },
	Vesak: { icon: FT_ICONS.vesak, season: __("May"), text: __("Lotus pond, pahan lamps, Vesak kuduwa, sky lantern"), from: "#f59e0b", to: "#1e3a8a" },
	Deepavali: { icon: FT_ICONS.deepavali, season: __("October / November"), text: __("Rangoli, diyas, fireworks, sweet box, akash kandil"), from: "#c2410c", to: "#7e22ce" },
	"New Year": { icon: FT_ICONS.new_year, season: __("1 January"), text: __("Midnight clock, champagne, fireworks, balloons"), from: "#0f172a", to: "#a16207" },
	Ramazan: { icon: FT_ICONS.ramazan, season: __("Ramadan & Eid"), text: __("Mosque and crescent, fanous lanterns, treat plate"), from: "#065f46", to: "#1e1b4b" },
};

frappe.ui.form.on("Festival Theme Settings", {
	onload(frm) {
		ft_remember_page_colour(frm);
		ft_watch_route(frm);
	},

	refresh(frm) {
		frm.set_intro(
			__("Click a card to preview it on this page. Nothing changes for other users until you click Save; they see it after a page reload."),
			"blue"
		);
		ft_render_festival_gallery(frm);
		ft_render_color_gallery(frm);
	},

	active_theme(frm) {
		ft_render_festival_gallery(frm);
	},

	intensity(frm) {
		if (window.FestivalThemes && window.FestivalThemes.previewing) ft_preview_festival(frm, frm.doc.active_theme);
	},

	color_theme(frm) {
		ft_render_color_gallery(frm);
		ft_preview_color(frm.doc.color_theme);
	},

	after_save(frm) {
		ft_after_save_colour(frm);
	},
});

/* ---------- festival gallery ---------- */

function ft_theme_slug(label) {
	return String(label || "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "_")
		.replace(/^_+|_+$/g, "");
}

function ft_render_festival_gallery(frm) {
	const field = frm.get_field("festival_gallery");
	if (!field) return;
	const previewing = window.FestivalThemes && window.FestivalThemes.previewing;
	const options = (frm.get_field("active_theme").df.options || "").split("\n").filter(Boolean);
	const cards = options
		.map((label) => {
			const meta = FT_FESTIVALS[label] || { icon: FT_ICONS.star, season: "", text: "", from: "#334155", to: "#0f172a" };
			const slug = ft_theme_slug(label);
			const selected = frm.doc.active_theme === label;
			const live = previewing === slug;
			return `
				<button type="button" class="ft-fg-card${selected ? " selected" : ""}${live ? " live" : ""}" data-theme="${frappe.utils.escape_html(label)}">
					<div class="ft-fg-art" style="background:linear-gradient(135deg, ${meta.from}, ${meta.to})">
						<span class="ft-fg-icon">${meta.icon}</span>
						${ft_preview_img(`festival/${slug}`, label)}
						${live ? `<span class="ft-fg-live">${__("Previewing")}</span>` : ""}
					</div>
					<div class="ft-fg-body">
						<div class="ft-fg-title"><span>${__(label)}</span><span class="ft-fg-radio"></span></div>
						<div class="ft-fg-season">${frappe.utils.escape_html(meta.season)}</div>
						<div class="ft-fg-text">${frappe.utils.escape_html(meta.text)}</div>
					</div>
				</button>`;
		})
		.join("");

	field.$wrapper.html(`
		<div class="ft-fg-bar">
			<span class="text-muted">${__("Click a festival to preview it here. Click Save to use it for everyone.")}</span>
			<button type="button" class="btn btn-default btn-xs ft-fg-stop" ${previewing ? "" : "disabled"}>${__("Stop preview")}</button>
		</div>
		<div class="ft-fg-grid">${cards}</div>
	`);

	field.$wrapper.find(".ft-fg-card").on("click", function () {
		const label = $(this).attr("data-theme");
		if (frm.doc.active_theme !== label) frm.set_value("active_theme", label);
		ft_preview_festival(frm, label);
	});
	field.$wrapper.find(".ft-fg-stop").on("click", () => ft_stop_festival_preview(frm));
	ft_add_gallery_styles();
}

function ft_preview_festival(frm, label) {
	const slug = ft_theme_slug(label);
	if (!slug) return;
	const opts = { intensity: frm.doc.intensity || "Medium", sounds: !!frm.doc.enable_sounds };
	ft_ensure_loader(opts, slug).then((FT) => {
		FT.preview(slug, opts);
		ft_render_festival_gallery(frm);
	});
}

function ft_stop_festival_preview(frm) {
	if (window.FestivalThemes && window.FestivalThemes.endPreview) window.FestivalThemes.endPreview();
	ft_render_festival_gallery(frm);
}

/* Loads the festival loader on this page when the site theme is off (so nothing was injected). */
function ft_ensure_loader(opts, slug) {
	if (window.FestivalThemes && window.FestivalThemes.preview) return Promise.resolve(window.FestivalThemes);
	if (window.__ftLoaderPromise) return window.__ftLoaderPromise;
	window.festivalThemeConfig = {
		theme: slug,
		intensity: opts.intensity,
		allowUserHide: false,
		sounds: opts.sounds,
		assetBase: FT_ASSET_BASE,
		version: String(Date.now()),
		preview: true,
	};
	window.__ftLoaderPromise = new Promise((resolve, reject) => {
		const css = document.createElement("link");
		css.rel = "stylesheet";
		css.href = `${FT_ASSET_BASE}/css/festival_themes.css?v=${window.festivalThemeConfig.version}`;
		document.head.appendChild(css);
		const script = document.createElement("script");
		script.src = `${FT_ASSET_BASE}/js/festival_themes.js?v=${window.festivalThemeConfig.version}`;
		script.onload = () => resolve(window.FestivalThemes);
		script.onerror = () => {
			window.__ftLoaderPromise = null;
			reject();
		};
		document.body.appendChild(script);
	});
	return window.__ftLoaderPromise;
}

/* ---------- colour gallery ---------- */

const FT_PREVIEW_BASE = `${FT_ASSET_BASE}/images/previews`;
let FT_COLOR_LIST = null;

/* Screenshot of the settings page in that theme; falls back to the card colours if missing. */
function ft_preview_img(name, label) {
	return `<img class="ft-fg-shot" src="${FT_PREVIEW_BASE}/${name}.webp" alt="${frappe.utils.escape_html(label)}" loading="lazy" onerror="this.remove()">`;
}

function ft_color_info() {
	return (frappe.boot && frappe.boot.festival_color_themes) || null;
}

/* Colour theme list: from boot when the server has it, else from the app's static JSON file. */
function ft_load_color_themes() {
	if (FT_COLOR_LIST) return Promise.resolve(FT_COLOR_LIST);
	const boot = ft_color_info();
	if (boot && boot.themes) {
		FT_COLOR_LIST = boot.themes;
		return Promise.resolve(FT_COLOR_LIST);
	}
	return fetch(`${FT_ASSET_BASE}/color_themes.json?v=${Date.now()}`)
		.then((r) => r.json())
		.then((list) => (FT_COLOR_LIST = list));
}

function ft_is_dark() {
	return document.documentElement.getAttribute("data-theme") === "dark";
}

function ft_color_card(choice, label, color, selected) {
	const mode = ft_is_dark() ? "dark" : "light";
	const slug = ft_color_slug(choice) || "default";
	const dot = color || (ft_is_dark() ? "#a3a3a3" : "#171717");
	return `
		<button type="button" class="ft-fg-card ft-cg-card${selected ? " selected" : ""}" data-choice="${frappe.utils.escape_html(choice)}">
			<div class="ft-fg-art" style="background:${dot}">
				${ft_preview_img(`colour/${slug}-${mode}`, label)}
			</div>
			<div class="ft-fg-body">
				<div class="ft-fg-title"><span><span class="ft-cg-dot" style="background:${dot}"></span>${frappe.utils.escape_html(label)}</span><span class="ft-fg-radio"></span></div>
			</div>
		</button>`;
}

function ft_render_color_gallery(frm) {
	const field = frm.get_field("color_gallery");
	if (!field) return;
	ft_load_color_themes()
		.then((list) => {
			const dark = ft_is_dark();
			const current = frm.doc.color_theme || "Frappe Default";
			const cards = [ft_color_card("Frappe Default", __("Frappe Default"), null, current === "Frappe Default")];
			list.forEach((t) => cards.push(ft_color_card(t.label, __(t.label), dark ? t.dark : t.light, current === t.label)));
			field.$wrapper.html(`
				<div class="ft-fg-bar">
					<span class="text-muted">${__("Click a colour theme to preview it on this page. Click Save to make it the default.")}</span>
				</div>
				<div class="ft-fg-grid">${cards.join("")}</div>
			`);
			field.$wrapper.find(".ft-cg-card").on("click", function () {
				const choice = $(this).attr("data-choice");
				if (frm.doc.color_theme !== choice) frm.set_value("color_theme", choice);
				else ft_preview_color(choice);
			});
			ft_add_gallery_styles();
		})
		.catch(() => field.$wrapper.html(`<p class="text-muted">${__("Could not load the colour themes.")}</p>`));
}

function ft_color_slug(label) {
	const theme = (FT_COLOR_LIST || []).find((t) => t.label === label);
	return theme ? theme.slug : null;
}

function ft_preview_color(label) {
	ft_load_color_themes().then(() => ft_apply_page_colour(ft_color_slug(label)));
}

function ft_apply_page_colour(slug) {
	if (window.festival_themes && festival_themes.apply_color_theme) {
		festival_themes.apply_color_theme(slug);
		return;
	}
	const html = document.documentElement;
	if (!slug) return html.removeAttribute("data-ft-color");
	if (!document.querySelector("link[data-ft-color-css]")) {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = FT_COLOR_CSS;
		link.setAttribute("data-ft-color-css", "");
		document.head.appendChild(link);
	}
	html.setAttribute("data-ft-color", slug);
}

/* The colour this page had before any preview, so leaving without saving puts it back. */
function ft_remember_page_colour(frm) {
	if (frm.__ft_page_colour !== undefined) return;
	frm.__ft_page_colour = document.documentElement.getAttribute("data-ft-color") || null;
}

/* After Save the Administrator's own page should show what they will really get. */
function ft_after_save_colour(frm) {
	const data = ft_color_info();
	if (!data) {
		frm.__ft_page_colour = ft_color_slug(frm.doc.color_theme);
		ft_apply_page_colour(frm.__ft_page_colour);
		return;
	}
	data.system_default = frm.doc.color_theme || "Frappe Default";
	data.allow_user = !!frm.doc.allow_user_color_theme;
	const label = data.allow_user && data.user_choice ? data.user_choice : data.system_default;
	data.active = ft_color_slug(label);
	frm.__ft_page_colour = data.active;
	ft_apply_page_colour(data.active);
}

/* Leaving the form ends any preview and restores the page colour. */
function ft_watch_route(frm) {
	if (frm.__ft_route_watch) return;
	frm.__ft_route_watch = true;
	frappe.router.on("change", () => {
		const route = frappe.get_route();
		if (route && route[0] === "Form" && route[1] === "Festival Theme Settings") return;
		if (window.FestivalThemes && window.FestivalThemes.previewing) window.FestivalThemes.endPreview();
		if (document.documentElement.getAttribute("data-ft-color") !== frm.__ft_page_colour) {
			ft_apply_page_colour(frm.__ft_page_colour);
		}
	});
}

function ft_add_gallery_styles() {
	if (document.getElementById("ft-gallery-style")) return;
	const style = document.createElement("style");
	style.id = "ft-gallery-style";
	style.textContent = `
		.ft-fg-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;font-size:var(--text-sm,13px)}
		.ft-fg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px}
		.ft-fg-card{display:flex;flex-direction:column;padding:0;text-align:left;background:var(--card-bg,var(--fg-color));border:2px solid var(--border-color);border-radius:12px;overflow:hidden;cursor:pointer;transition:transform .15s,border-color .15s,box-shadow .15s}
		.ft-fg-card:hover{transform:translateY(-2px);box-shadow:var(--shadow-md)}
		.ft-fg-card.selected{border-color:var(--primary)}
		.ft-fg-art{position:relative;aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;overflow:hidden;border-bottom:1px solid var(--border-color)}
		.ft-fg-shot{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top left;transition:transform .35s}
		.ft-fg-card:hover .ft-fg-shot{transform:scale(1.04)}
		.ft-fg-live{z-index:1}
		.ft-cg-dot{display:inline-block;width:10px;height:10px;margin-right:7px;border-radius:50%;vertical-align:0}
		.ft-cg-card .ft-fg-body{padding:9px 12px}
		.ft-fg-icon{display:flex;line-height:0;filter:drop-shadow(0 2px 4px rgba(0,0,0,.35));transition:transform .2s}
		.ft-fg-card:hover .ft-fg-icon,.ft-fg-card.live .ft-fg-icon{transform:scale(1.12) rotate(-4deg)}
		.ft-fg-live{position:absolute;top:8px;right:8px;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.92);color:#111;font-size:11px;font-weight:600}
		.ft-fg-live::before{content:"";display:inline-block;width:6px;height:6px;margin-right:5px;border-radius:50%;background:#16a34a;vertical-align:1px;animation:ft-fg-pulse 1.2s infinite}
		@keyframes ft-fg-pulse{50%{opacity:.25}}
		.ft-fg-body{padding:10px 12px 12px;display:flex;flex-direction:column;gap:3px}
		.ft-fg-title{display:flex;justify-content:space-between;align-items:center;font-weight:600;color:var(--text-color)}
		.ft-fg-radio{width:14px;height:14px;border-radius:50%;border:1.5px solid var(--gray-400);flex:none}
		.ft-fg-card.selected .ft-fg-radio{border:4px solid var(--primary)}
		.ft-fg-season{font-size:11px;color:var(--text-muted);font-weight:500}
		.ft-fg-text{font-size:12px;color:var(--text-light,var(--text-muted));line-height:1.4}
	`;
	document.head.appendChild(style);
}
