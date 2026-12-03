# Copyright (c) 2026, Pasindu Thambugala and contributors
# For license information, please see license.txt

import frappe
from frappe.tests import IntegrationTestCase
from frappe.utils import add_days, nowdate

from festival_themes.festival_themes.doctype.festival_theme_settings.festival_theme_settings import (
	ensure_administrator,
	is_within_window,
)

EXTRA_TEST_RECORD_DEPENDENCIES = []
IGNORE_TEST_RECORD_DEPENDENCIES = ["User"]

MANAGER = "festival-theme-manager@example.com"


def make_system_manager():
	if not frappe.db.exists("User", MANAGER):
		user = frappe.get_doc(
			{"doctype": "User", "email": MANAGER, "first_name": "Festival", "send_welcome_email": 0}
		)
		user.insert(ignore_permissions=True)
		user.add_roles("System Manager")
	return MANAGER


class IntegrationTestFestivalThemeSettings(IntegrationTestCase):
	def setUp(self):
		frappe.set_user("Administrator")

	def tearDown(self):
		frappe.set_user("Administrator")

	def test_administrator_can_save(self):
		settings = frappe.get_single("Festival Theme Settings")
		settings.enabled = 1
		settings.active_theme = "Christmas"
		settings.save()
		self.assertEqual(frappe.db.get_single_value("Festival Theme Settings", "enabled"), 1)

	def test_system_manager_cannot_save(self):
		frappe.set_user(make_system_manager())
		settings = frappe.get_single("Festival Theme Settings")
		settings.enabled = 1
		# Even when DocPerm is bypassed, the controller still blocks anyone but Administrator.
		settings.flags.ignore_permissions = True
		with self.assertRaises(frappe.PermissionError):
			settings.save()

	def test_system_manager_has_no_doc_permission(self):
		self.assertFalse(frappe.has_permission("Festival Theme Settings", "write", user=make_system_manager()))

	def test_ensure_administrator(self):
		ensure_administrator()
		frappe.set_user("Guest")
		with self.assertRaises(frappe.PermissionError):
			ensure_administrator()

	def test_start_after_end_is_rejected(self):
		settings = frappe.get_single("Festival Theme Settings")
		settings.start_date = add_days(nowdate(), 5)
		settings.end_date = nowdate()
		with self.assertRaises(frappe.ValidationError):
			settings.save()

	def test_is_within_window(self):
		today = nowdate()
		self.assertTrue(is_within_window(None, None))
		self.assertTrue(is_within_window(today, today))
		self.assertTrue(is_within_window(add_days(today, -1), add_days(today, 1)))
		self.assertFalse(is_within_window(add_days(today, 1), None))
		self.assertFalse(is_within_window(None, add_days(today, -1)))
		self.assertTrue(is_within_window("2026-12-01", "2026-12-31", today="2026-12-25"))
		self.assertFalse(is_within_window("2026-12-01", "2026-12-31", today="2027-01-01"))

	def test_galleries_are_on_the_form(self):
		meta = frappe.get_meta("Festival Theme Settings")
		for fieldname in ("festival_gallery", "color_gallery"):
			self.assertEqual(meta.get_field(fieldname).fieldtype, "HTML", fieldname)

	def test_every_festival_has_a_gallery_card(self):
		"""Each Active Theme option needs a card (icon, season, colours) in the form script."""
		import os

		with open(os.path.join(os.path.dirname(__file__), "festival_theme_settings.js")) as f:
			script = f.read()
		block = script[script.index("const FT_FESTIVALS") : script.index("};", script.index("const FT_FESTIVALS"))]
		options = frappe.get_meta("Festival Theme Settings").get_field("active_theme").options.split("\n")
		for option in options:
			key = f'"{option}":' if " " in option else f"{option}:"
			self.assertIn(key, block, option)

	def test_every_theme_has_preview_images(self):
		"""The galleries show a screenshot for each festival and each colour theme (light and dark)."""
		import os

		from festival_themes import color_themes
		from festival_themes.injector import theme_slug

		previews = os.path.join(os.path.dirname(color_themes.__file__), "public", "images", "previews")
		options = frappe.get_meta("Festival Theme Settings").get_field("active_theme").options.split("\n")
		for option in options:
			self.assertTrue(os.path.isfile(os.path.join(previews, "festival", f"{theme_slug(option)}.webp")), option)
		for slug in ["default"] + [t[1] for t in color_themes.THEMES]:
			for mode in ("light", "dark"):
				self.assertTrue(os.path.isfile(os.path.join(previews, "colour", f"{slug}-{mode}.webp")), f"{slug}-{mode}")
