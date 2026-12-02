# Copyright (c) 2026, Pasindu Thambugala and contributors
# For license information, please see license.txt

import os

import frappe
from frappe.tests import IntegrationTestCase
from werkzeug.test import EnvironBuilder
from werkzeug.wrappers import Request, Response

from festival_themes import color_themes as ct

PAGE = '<!DOCTYPE html><html lang="en"><head><title>t</title></head><body><p>hi</p></body></html>'
USER = "festival-colour-user@example.com"


def make_user():
	if not frappe.db.exists("User", USER):
		frappe.get_doc({"doctype": "User", "email": USER, "first_name": "Colour", "send_welcome_email": 0}).insert(
			ignore_permissions=True
		)
	return USER


def run(path="/", body=PAGE, mimetype="text/html", status=200):
	response = Response(body, status=status, mimetype=mimetype)
	ct.inject_color_theme(response, Request(EnvironBuilder(path=path).get_environ()))
	return response.get_data(as_text=True)


class TestColorThemes(IntegrationTestCase):
	def setUp(self):
		frappe.set_user("Administrator")
		self.configure(color_theme="Ocean Blue", allow_user_color_theme=1, color_theme_on_website=1)
		ct.save_user_choice(make_user(), "")
		ct.save_user_choice("Administrator", "")

	def tearDown(self):
		frappe.set_user("Administrator")

	def configure(self, **values):
		settings = frappe.get_single(ct.SETTINGS)
		settings.update(values)
		settings.save()

	# ---------- registry stays in sync with the doctype and the CSS ----------

	def test_select_options_match_registry(self):
		options = frappe.get_meta(ct.SETTINGS).get_field("color_theme").options.split("\n")
		self.assertEqual(options, [ct.STANDARD] + [label for label, *_rest in ct.THEMES])

	def test_every_theme_has_light_and_dark_css(self):
		path = os.path.join(os.path.dirname(ct.__file__), "public", "css", "color_themes.css")
		with open(path) as f:
			css = f.read()
		for _label, slug, light, dark in ct.THEMES:
			self.assertIn(f'html[data-ft-color="{slug}"] {{ --ft-p: {light};', css, slug)
			self.assertIn(f'html[data-ft-color="{slug}"][data-theme="dark"] {{ --ft-p: {dark};', css, slug)

	def test_switcher_asset_exists(self):
		path = os.path.join(os.path.dirname(ct.__file__), "public", "js", "color_theme_switcher.js")
		self.assertTrue(os.path.isfile(path))

	# ---------- which theme applies ----------

	def test_system_default_applies(self):
		self.assertEqual(ct.active_slug("/desk", USER), "ocean")

	def test_user_choice_overrides_default(self):
		ct.save_user_choice(USER, "Emerald")
		self.assertEqual(ct.active_slug("/desk", USER), "emerald")

	def test_user_can_opt_out_to_standard(self):
		ct.save_user_choice(USER, ct.STANDARD)
		self.assertIsNone(ct.active_slug("/desk", USER))

	def test_user_choice_ignored_when_not_allowed(self):
		ct.save_user_choice(USER, "Emerald")
		self.configure(allow_user_color_theme=0)
		self.assertEqual(ct.active_slug("/desk", USER), "ocean")

	def test_standard_default_means_no_theme(self):
		self.configure(color_theme=ct.STANDARD)
		self.assertIsNone(ct.active_slug("/desk", USER))

	def test_website_switch(self):
		self.assertEqual(ct.active_slug("/login", "Guest"), "ocean")
		self.configure(color_theme_on_website=0)
		self.assertIsNone(ct.active_slug("/login", "Guest"))
		self.assertEqual(ct.active_slug("/desk/user", USER), "ocean")

	# ---------- page injection ----------

	def test_injects_attribute_and_stylesheet(self):
		html = run("/desk")
		self.assertIn('<html data-ft-color="ocean" lang="en">', html)
		self.assertIn(ct.CSS_PATH, html)
		self.assertLess(html.index(ct.CSS_PATH), html.index("</head>"))

	def test_no_injection_for_non_pages(self):
		self.assertEqual(run("/api/method/ping"), PAGE)
		self.assertEqual(run("/", body="{}", mimetype="application/json"), "{}")
		self.assertEqual(run("/missing", status=404), PAGE)

	def test_no_injection_when_standard(self):
		self.configure(color_theme=ct.STANDARD)
		self.assertEqual(run("/desk"), PAGE)

	def test_apply_to_html_is_safe(self):
		once = ct.apply_to_html(PAGE, "ruby")
		self.assertEqual(ct.apply_to_html(once, "ruby"), once)
		self.assertEqual(ct.apply_to_html("<div>no head</div>", "ruby"), "<div>no head</div>")

	# ---------- the user's own pick ----------

	def test_set_my_color_theme(self):
		frappe.set_user(USER)
		result = ct.set_my_color_theme("Royal Purple")
		self.assertEqual(result["active"], "royal")
		self.assertEqual(ct.get_user_choice(USER), "Royal Purple")
		result = ct.set_my_color_theme("")
		self.assertEqual(result["active"], "ocean")
		self.assertEqual(ct.get_user_choice(USER), "")

	def test_set_my_color_theme_rejects_unknown(self):
		frappe.set_user(USER)
		with self.assertRaises(frappe.ValidationError):
			ct.set_my_color_theme("Neon Pink")

	def test_set_my_color_theme_respects_admin_lock(self):
		self.configure(allow_user_color_theme=0)
		frappe.set_user(USER)
		with self.assertRaises(frappe.PermissionError):
			ct.set_my_color_theme("Emerald")

	def test_guest_cannot_pick(self):
		frappe.set_user("Guest")
		with self.assertRaises(frappe.PermissionError):
			ct.set_my_color_theme("Emerald")

	def test_bootinfo(self):
		boot = frappe._dict()
		ct.extend_bootinfo(boot)
		data = boot.festival_color_themes
		self.assertEqual(len(data["themes"]), len(ct.THEMES))
		self.assertEqual(data["system_default"], "Ocean Blue")
		self.assertEqual(data["active"], "ocean")
		self.assertTrue(data["allow_user"])
