# Copyright (c) 2026, Pasindu Thambugala and contributors
# For license information, please see license.txt

import frappe


def after_install():
	create_default_settings()


def create_default_settings():
	"""Save the Single once so its defaults exist; the theme stays off until the Administrator enables it."""
	settings = frappe.get_single("Festival Theme Settings")
	settings.flags.ignore_permissions = True
	if not settings.active_theme:
		settings.active_theme = "Christmas"
	if not settings.intensity:
		settings.intensity = "Medium"
	settings.enabled = 0
	previous_user = frappe.session.user
	frappe.set_user("Administrator")
	try:
		settings.save()
	finally:
		frappe.set_user(previous_user)
