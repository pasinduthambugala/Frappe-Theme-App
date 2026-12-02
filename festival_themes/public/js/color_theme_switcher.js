/*
 * Festival Themes: colour theme switcher for the desk.
 * Adds "Colour Theme" to the user menu (sidebar avatar). The dialog previews every theme in the
 * current light/dark mode, applies the pick instantly and saves it for this user.
 * Data comes from frappe.boot.festival_color_themes (festival_themes/color_themes.py).
 */
(function () {
	"use strict";
	frappe.provide("festival_themes");

	var STANDARD = "Frappe Default";

	function info() {
		return (frappe.boot && frappe.boot.festival_color_themes) || null;
	}

	function isDark() {
		return document.documentElement.getAttribute("data-theme") === "dark";
	}

	function findTheme(label) {
		var data = info();
		if (!data) return null;
		for (var i = 0; i < data.themes.length; i++) if (data.themes[i].label === label) return data.themes[i];
		return null;
	}

	/* Applies a theme slug to the page right away (null = standard Frappe colours). */
	festival_themes.apply_color_theme = function (slug) {
		var html = document.documentElement;
		if (!slug) {
			html.removeAttribute("data-ft-color");
			return;
		}
		var data = info();
		if (data && data.css && !document.querySelector("link[data-ft-color-css]")) {
			var link = document.createElement("link");
			link.rel = "stylesheet";
			link.href = data.css;
			link.setAttribute("data-ft-color-css", "");
			document.head.appendChild(link);
		}
		html.setAttribute("data-ft-color", slug);
	};

	function effectiveSlug(choice) {
		var data = info();
		var label = choice === "" ? data.system_default : choice;
		var theme = findTheme(label);
		return theme ? theme.slug : null;
	}

	function previewCard(opts) {
		var p = opts.color || (isDark() ? "#a3a3a3" : "#171717");
		var dark = isDark();
		var bg = dark ? "#171717" : "#ffffff";
		var side = opts.color ? p + (dark ? "22" : "14") : dark ? "#262626" : "#f5f5f5";
		var line = dark ? "#3a3a3a" : "#e5e5e5";
		return (
			'<div class="ft-ct-card-wrapper' + (opts.selected ? " selected" : "") + '" data-choice="' + frappe.utils.escape_html(opts.choice) + '">' +
			'<button type="button" class="ft-ct-card" title="' + frappe.utils.escape_html(opts.title || opts.label) + '">' +
			'<div class="ft-ct-preview" style="background:' + bg + ";border-color:" + line + '">' +
			'<div class="ft-ct-side" style="background:' + side + '"><span style="background:' + (opts.color ? p + "33" : line) + '"></span><i style="background:' + line + '"></i><i style="background:' + line + '"></i></div>' +
			'<div class="ft-ct-main"><div class="ft-ct-head"><b style="background:' + line + '"></b><em style="background:' + p + '"></em></div>' +
			'<div class="ft-ct-tabs"><u style="border-color:' + p + '"></u></div>' +
			'<i style="background:' + line + '"></i><i style="background:' + line + '"></i><i class="short" style="background:' + line + '"></i></div>' +
			"</div>" +
			'<div class="ft-ct-footer"><span class="ft-ct-dot" style="background:' + p + '"></span><span class="ft-ct-text"><span class="ft-ct-label">' +
			frappe.utils.escape_html(opts.label) + "</span>" +
			(opts.sub ? '<span class="ft-ct-sub">' + frappe.utils.escape_html(opts.sub) + "</span>" : "") +
			'</span><span class="ft-ct-radio"></span></div>' +
			"</button></div>"
		);
	}

	festival_themes.open_color_theme_dialog = function () {
		var data = info();
		if (!data) return;
		if (!data.allow_user) {
			frappe.msgprint(__("The Administrator has set the colour theme for everyone: {0}.", [__(data.system_default)]));
			return;
		}
		var current = data.user_choice || "";
		var dialog = new frappe.ui.Dialog({ title: __("Colour Theme"), size: "large" });
		var defaultTheme = findTheme(data.system_default);
		var cards = [
			previewCard({
				choice: "",
				label: __("System default"),
				sub: __(data.system_default),
				color: defaultTheme ? (isDark() ? defaultTheme.dark : defaultTheme.light) : null,
				selected: current === "",
				title: __("Follow the theme the Administrator chose"),
			}),
			previewCard({ choice: STANDARD, label: __("Frappe standard"), color: null, selected: current === STANDARD }),
		];
		data.themes.forEach(function (t) {
			cards.push(previewCard({ choice: t.label, label: __(t.label), color: isDark() ? t.dark : t.light, selected: current === t.label }));
		});
		var $grid = $('<div class="ft-ct-grid"></div>').html(cards.join(""));
		dialog.$body.append($grid);
		dialog.$body.append(
			'<p class="ft-ct-note text-muted">' +
				__("Light or dark mode is separate: change it in My Settings → Theme. Every colour theme has a matching dark look.") +
				"</p>"
		);

		$grid.on("click", ".ft-ct-card-wrapper", function () {
			var choice = $(this).attr("data-choice");
			$grid.find(".ft-ct-card-wrapper").removeClass("selected");
			$(this).addClass("selected");
			var slug = effectiveSlug(choice);
			festival_themes.apply_color_theme(slug);
			frappe
				.call("festival_themes.color_themes.set_my_color_theme", { theme: choice })
				.then(function (r) {
					data.user_choice = choice;
					data.active = r.message ? r.message.active : slug;
					frappe.show_alert({ message: __("Colour theme saved"), indicator: "green" }, 2);
				});
		});
		dialog.show();
	};

	/* Add "Colour Theme" to the user menu without changing Frappe's code. */
	function patchUserMenu() {
		var Sidebar = frappe.ui && frappe.ui.Sidebar;
		if (!Sidebar || !Sidebar.prototype.user_menu_options || Sidebar.prototype.__ftColorMenu) return;
		var original = Sidebar.prototype.user_menu_options;
		Sidebar.prototype.user_menu_options = function () {
			var groups = original.apply(this, arguments);
			try {
				var data = info();
				if (data && data.allow_user && groups && groups[0] && groups[0].options) {
					var at = groups[0].options.findIndex(function (o) {
						return o.name === "settings";
					});
					groups[0].options.splice(at === -1 ? 0 : at + 1, 0, {
						name: "ft-colour-theme",
						label: __("Colour Theme"),
						icon: "palette",
						onclick: function () {
							festival_themes.open_color_theme_dialog();
						},
					});
				}
			} catch (e) {
				/* never break the user menu */
			}
			return groups;
		};
		Sidebar.prototype.__ftColorMenu = true;
	}

	patchUserMenu();
	$(document).on("app_ready", patchUserMenu);

	/* Keep the page in sync with the boot value (e.g. after a cached desk load). */
	$(function () {
		var data = info();
		if (data) festival_themes.apply_color_theme(data.active);
	});

	var style = document.createElement("style");
	style.textContent =
		".ft-ct-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}" +
		".ft-ct-card{width:100%;padding:0;border:0;background:none;text-align:left;cursor:pointer}" +
		".ft-ct-card-wrapper{border:2px solid transparent;border-radius:12px;padding:4px;transition:border-color .15s,transform .15s}" +
		".ft-ct-card-wrapper:hover{transform:translateY(-2px)}" +
		".ft-ct-card-wrapper.selected{border-color:var(--primary)}" +
		".ft-ct-preview{display:flex;height:86px;border:1px solid;border-radius:8px;overflow:hidden}" +
		".ft-ct-side{width:30%;padding:8px 6px;display:flex;flex-direction:column;gap:5px}" +
		".ft-ct-side span{height:8px;border-radius:3px}.ft-ct-side i{height:5px;border-radius:3px;width:80%}" +
		".ft-ct-main{flex:1;padding:8px;display:flex;flex-direction:column;gap:6px}" +
		".ft-ct-head{display:flex;justify-content:space-between;align-items:center}" +
		".ft-ct-head b{height:6px;width:40%;border-radius:3px}.ft-ct-head em{height:12px;width:30%;border-radius:4px}" +
		".ft-ct-tabs u{display:block;width:30%;border-bottom:2px solid}" +
		".ft-ct-main i{height:5px;border-radius:3px}.ft-ct-main i.short{width:60%}" +
		".ft-ct-footer{display:flex;align-items:center;gap:6px;padding:8px 4px 2px;font-size:var(--text-sm,13px)}" +
		".ft-ct-dot{width:10px;height:10px;border-radius:50%;flex:none}" +
		".ft-ct-text{display:flex;flex-direction:column;min-width:0;line-height:1.25}" +
		".ft-ct-label{font-weight:600;color:var(--text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
		".ft-ct-sub{color:var(--text-muted);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
		".ft-ct-radio{margin-left:auto;width:14px;height:14px;border-radius:50%;border:1.5px solid var(--gray-400);flex:none}" +
		".ft-ct-card-wrapper.selected .ft-ct-radio{border:4px solid var(--primary)}" +
		".ft-ct-note{margin:14px 2px 0;font-size:12px}";
	document.head.appendChild(style);
})();
