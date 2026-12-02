# Copyright (c) 2026, Pasindu Thambugala and contributors
# For license information, please see license.txt
"""Professional colour themes for the whole system (desk and website).

The Administrator picks the system-wide default in Festival Theme Settings. When allowed, each
user can pick their own theme (stored as a user default) from "Colour Theme" in the user menu.
Every theme has a light and a dark look that follows Frappe's own Light / Dark / Automatic mode.

The theme is applied by adding `data-ft-color="<slug>"` to the page's <html> tag and linking
public/css/color_themes.css in <head>, so the colours are right from the first paint.
"""

import frappe
from frappe import _

from festival_themes.injector import (
	asset_version,
	is_desk_path,
	should_inject,
)

SETTINGS = "Festival Theme Settings"
USER_DEFAULT_KEY = "festival_color_theme"
STANDARD = "Frappe Default"
MARKER = "data-ft-color"
CSS_PATH = "/assets/festival_themes/css/color_themes.css"

# label, slug, light primary, dark primary. Keep in sync with color_themes.css and the
# "color_theme" Select options in festival_theme_settings.json (a test checks all three).
THEMES = [
	("Ocean Blue", "ocean", "#2563eb", "#60a5fa"),
	("Emerald", "emerald", "#059669", "#34d399"),
	("Royal Purple", "royal", "#7c3aed", "#a78bfa"),
	("Ruby", "ruby", "#e11d48", "#fb7185"),
	("Amber Gold", "amber", "#b45309", "#fbbf24"),
	("Teal Lagoon", "teal", "#0d9488", "#2dd4bf"),
	("Corporate Navy", "navy", "#1e3a8a", "#7aa2f7"),
	("Midnight Indigo", "indigo", "#4f46e5", "#818cf8"),
	("Sunset Coral", "coral", "#ea580c", "#fb923c"),
	("Graphite", "graphite", "#475569", "#94a3b8"),
]

SLUG_BY_LABEL = {label: slug for label, slug, _light, _dark in THEMES}


def theme_slug(label: str | None) -> str | None:
	"""Slug for a theme label; None for "Frappe Default", empty or unknown labels."""
	return SLUG_BY_LABEL.get(label or "")


def get_settings():
	if not frappe.db or not frappe.db.exists("DocType", SETTINGS):
		return None
	return frappe.get_cached_doc(SETTINGS)


def user_may_choose(settings) -> bool:
	value = settings.get("allow_user_color_theme") if settings else None
	return True if value is None else bool(frappe.utils.cint(value))


def get_user_choice(user: str | None = None) -> str:
	"""The user's own pick: a theme label, "Frappe Default", or "" to follow the system default."""
	user = user or frappe.session.user
	if not user or user == "Guest":
		return ""
	return frappe.defaults.get_user_default(USER_DEFAULT_KEY, user) or ""


def resolve_label(settings, user: str | None = None) -> str:
	"""Theme label in effect for this user: their own pick when allowed, else the system default."""
	system_default = (settings.get("color_theme") if settings else None) or STANDARD
	if not user_may_choose(settings):
		return system_default
	choice = get_user_choice(user)
	if choice == STANDARD or choice in SLUG_BY_LABEL:
		return choice
	return system_default


def applies_to_path(settings, path: str) -> bool:
	if is_desk_path(path):
		return True
	value = settings.get("color_theme_on_website") if settings else None
	return True if value is None else bool(frappe.utils.cint(value))


def active_slug(path: str, user: str | None = None) -> str | None:
	settings = get_settings()
	if not settings or not applies_to_path(settings, path):
		return None
	return theme_slug(resolve_label(settings, user))


# ---------- page injection (after_request hook) ----------


def inject_color_theme(response, request):
	try:
		if not should_inject(request, response):
			return
		slug = active_slug(request.path)
		if not slug:
			return
		html = response.get_data(as_text=True)
		new_html = apply_to_html(html, slug)
		if new_html != html:
			response.set_data(new_html)
	except Exception:
		frappe.logger("festival_themes").error("Colour theme injection failed", exc_info=True)


def apply_to_html(html: str, slug: str) -> str:
	"""Adds data-ft-color to <html> and the stylesheet link before </head>; leaves odd pages alone."""
	if not html or MARKER + "=" in html:
		return html
	lower = html.lower()
	html_tag = lower.find("<html")
	head_end = lower.find("</head>")
	if html_tag == -1 or head_end == -1 or head_end < html_tag:
		return html
	link = f'<link {MARKER}-css rel="stylesheet" href="{CSS_PATH}?v={asset_version()}">'
	html = html[:head_end] + link + html[head_end:]
	insert_at = html_tag + len("<html")
	return html[:insert_at] + f' {MARKER}="{slug}"' + html[insert_at:]


# ---------- desk: boot data and the user's own choice ----------


def extend_bootinfo(bootinfo):
	settings = get_settings()
	if not settings:
		return
	bootinfo.festival_color_themes = {
		"themes": [{"label": label, "slug": slug, "light": light, "dark": dark} for label, slug, light, dark in THEMES],
		"system_default": settings.get("color_theme") or STANDARD,
		"user_choice": get_user_choice(),
		"allow_user": user_may_choose(settings),
		"active": theme_slug(resolve_label(settings)),
		"css": f"{CSS_PATH}?v={asset_version()}",
	}


@frappe.whitelist()
def set_my_color_theme(theme: str | None = None) -> dict:
	"""Saves the current user's colour theme. "" follows the system default; "Frappe Default" opts out."""
	user = frappe.session.user
	if not user or user == "Guest":
		frappe.throw(_("Please log in to choose a colour theme."), frappe.PermissionError)
	settings = get_settings()
	if not user_may_choose(settings):
		frappe.throw(_("The Administrator has set one colour theme for everyone."), frappe.PermissionError)
	theme = (theme or "").strip()
	if theme and theme != STANDARD and theme not in SLUG_BY_LABEL:
		frappe.throw(_("Unknown colour theme: {0}").format(theme))
	save_user_choice(user, theme)
	return {"choice": theme, "active": theme_slug(resolve_label(settings, user))}


def save_user_choice(user: str, theme: str):
	if theme:
		frappe.defaults.set_user_default(USER_DEFAULT_KEY, theme, user)
	else:
		frappe.defaults.clear_user_default(USER_DEFAULT_KEY, user)
