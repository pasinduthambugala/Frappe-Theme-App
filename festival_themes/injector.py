# Copyright (c) 2026, Pasindu Thambugala and contributors
# For license information, please see license.txt
"""Adds the active festival theme to every HTML page Frappe serves.

Runs as an `after_request` hook, so it also reaches standalone www pages (portals, login) that
do not extend Frappe's base template. When no theme is active, pages are left untouched.
"""

import json
import os
from functools import lru_cache

import frappe
from frappe.utils import cint

from festival_themes import __version__
from festival_themes.festival_themes.doctype.festival_theme_settings.festival_theme_settings import (
	is_within_window,
)

MARKER = "data-festival-theme"
ASSET_BASE = "/assets/festival_themes"
SKIP_PREFIXES = (
	"/api/",
	"/assets/",
	"/files/",
	"/private/",
	"/printview",
	"/printpreview",
	"/socket.io",
	"/backups",
	"/.well-known/",
)
DESK_PREFIXES = ("/app", "/desk")
INTENSITIES = {"Low", "Medium", "High"}


def inject_theme(response, request):
	try:
		if not should_inject(request, response):
			return
		config = get_active_theme_config(request.path)
		if not config:
			return
		html = response.get_data(as_text=True)
		new_html = insert_before_body_end(html, build_tags(config))
		if new_html != html:
			response.set_data(new_html)
	except Exception:
		# A decoration must never break a page.
		frappe.logger("festival_themes").error("Festival theme injection failed", exc_info=True)


def should_inject(request, response) -> bool:
	if request is None or response is None:
		return False
	if request.method != "GET" or response.status_code != 200:
		return False
	if getattr(response, "direct_passthrough", False) or getattr(response, "is_streamed", False):
		return False
	if response.headers.get("Content-Encoding"):
		return False
	if (response.mimetype or "") != "text/html":
		return False
	path = request.path or "/"
	return not path.startswith(SKIP_PREFIXES)


def get_active_theme_config(path: str) -> dict | None:
	if not frappe.db or not frappe.db.exists("DocType", "Festival Theme Settings"):
		return None
	settings = frappe.get_cached_doc("Festival Theme Settings")
	if not settings.enabled or not settings.active_theme:
		return None
	if not is_within_window(settings.start_date, settings.end_date):
		return None
	if not is_scope_enabled(settings, path):
		return None
	return {
		"theme": theme_slug(settings.active_theme),
		"intensity": settings.intensity if settings.intensity in INTENSITIES else "Medium",
		"allowUserHide": bool(settings.allow_user_hide),
		"sounds": sounds_allowed(settings),
		"assetBase": ASSET_BASE,
		"version": asset_version(),
	}


def is_desk_path(path: str) -> bool:
	path = path or "/"
	return any(path == p or path.startswith(p + "/") for p in DESK_PREFIXES)


def is_scope_enabled(settings, path: str) -> bool:
	if is_desk_path(path):
		return bool(settings.show_on_desk)
	return bool(settings.show_on_website)


def sounds_allowed(settings) -> bool:
	"""Sounds are on unless the Administrator unticked "Play Sounds" (sites set up before the field existed keep them on)."""
	value = settings.get("enable_sounds")
	return True if value is None else bool(cint(value))


def theme_slug(theme: str) -> str:
	return "".join(ch for ch in theme.lower().replace(" ", "_") if ch.isalnum() or ch == "_")


@lru_cache(maxsize=1)
def asset_version() -> str:
	"""App version plus the newest asset mtime, so browsers fetch changed files after an update."""
	public = os.path.join(os.path.dirname(__file__), "public")
	newest = 0
	for root, _dirs, files in os.walk(public):
		for name in files:
			newest = max(newest, int(os.path.getmtime(os.path.join(root, name))))
	return f"{__version__}-{newest}"


def build_tags(config: dict) -> str:
	base, version = config["assetBase"], config["version"]
	payload = json.dumps(config).replace("</", "<\\/")
	return (
		f'<link {MARKER} rel="stylesheet" href="{base}/css/festival_themes.css?v={version}">'
		f"<script {MARKER}>window.festivalThemeConfig={payload};</script>"
		f'<script {MARKER} src="{base}/js/festival_themes.js?v={version}" defer></script>'
	)


def insert_before_body_end(html: str, tags: str) -> str:
	if not html or MARKER in html:
		return html
	idx = html.lower().rfind("</body>")
	if idx == -1:
		return html
	return html[:idx] + tags + html[idx:]
