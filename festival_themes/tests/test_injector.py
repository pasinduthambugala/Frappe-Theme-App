# Copyright (c) 2026, Pasindu Thambugala and contributors
# For license information, please see license.txt

import os

import frappe
from frappe.tests import IntegrationTestCase
from frappe.utils import add_days, nowdate
from werkzeug.test import EnvironBuilder
from werkzeug.wrappers import Request, Response

from festival_themes import injector

PAGE = "<!DOCTYPE html><html><head><title>t</title></head><body><p>hello</p></body></html>"


def make_request(path="/", method="GET"):
	return Request(EnvironBuilder(path=path, method=method).get_environ())


def make_response(body=PAGE, status=200, mimetype="text/html"):
	return Response(body, status=status, mimetype=mimetype)


def run(path="/", **kwargs):
	method = kwargs.pop("method", "GET")
	response = make_response(**kwargs)
	injector.inject_theme(response, make_request(path, method))
	return response.get_data(as_text=True)


class TestFestivalThemeInjector(IntegrationTestCase):
	def setUp(self):
		frappe.set_user("Administrator")
		self.configure(enabled=1, show_on_desk=1, show_on_website=1, start_date=None, end_date=None)

	def tearDown(self):
		frappe.set_user("Administrator")

	def configure(self, **values):
		settings = frappe.get_single("Festival Theme Settings")
		settings.active_theme = "Christmas"
		settings.intensity = "Medium"
		settings.allow_user_hide = 1
		settings.update(values)
		settings.save()

	def test_injects_into_website_page(self):
		html = run("/")
		self.assertIn(injector.MARKER, html)
		self.assertIn("/assets/festival_themes/js/festival_themes.js", html)
		self.assertIn('"theme": "christmas"', html)
		self.assertTrue(html.rstrip().endswith("</body></html>"))
		self.assertLess(html.index(injector.MARKER), html.index("</body>"))

	def test_injects_into_desk_page(self):
		self.assertIn(injector.MARKER, run("/app"))
		self.assertIn(injector.MARKER, run("/desk/sales-order"))

	def test_injects_into_standalone_portal_and_login(self):
		self.assertIn(injector.MARKER, run("/customer-portal"))
		self.assertIn(injector.MARKER, run("/login"))

	def test_disabled_leaves_page_untouched(self):
		self.configure(enabled=0)
		self.assertEqual(run("/"), PAGE)
		self.assertEqual(run("/app"), PAGE)

	def test_outside_date_window(self):
		self.configure(start_date=add_days(nowdate(), 1), end_date=add_days(nowdate(), 10))
		self.assertEqual(run("/"), PAGE)
		self.configure(start_date=add_days(nowdate(), -10), end_date=add_days(nowdate(), -1))
		self.assertEqual(run("/"), PAGE)
		self.configure(start_date=nowdate(), end_date=nowdate())
		self.assertIn(injector.MARKER, run("/"))

	def test_scope_switches(self):
		self.configure(show_on_desk=0, show_on_website=1)
		self.assertEqual(run("/app/user"), PAGE)
		self.assertIn(injector.MARKER, run("/about"))
		self.configure(show_on_desk=1, show_on_website=0)
		self.assertIn(injector.MARKER, run("/app/user"))
		self.assertEqual(run("/about"), PAGE)

	def test_skips_non_html_and_non_pages(self):
		self.assertEqual(run("/", body='{"a": 1}', mimetype="application/json"), '{"a": 1}')
		self.assertEqual(run("/api/method/ping"), PAGE)
		self.assertEqual(run("/printview"), PAGE)
		self.assertEqual(run("/assets/x.html"), PAGE)
		self.assertEqual(run("/missing", status=404), PAGE)
		self.assertEqual(run("/", method="POST"), PAGE)

	def test_no_double_injection(self):
		once = run("/")
		twice = run("/", body=once)
		self.assertEqual(once, twice)
		self.assertEqual(twice.count("window.festivalThemeConfig"), 1)

	def test_page_without_body_tag_is_untouched(self):
		self.assertEqual(run("/", body="<div>fragment</div>"), "<div>fragment</div>")

	def test_is_desk_path(self):
		self.assertTrue(injector.is_desk_path("/app"))
		self.assertTrue(injector.is_desk_path("/desk/todo"))
		self.assertFalse(injector.is_desk_path("/apple"))
		self.assertFalse(injector.is_desk_path("/"))

	def test_theme_slug(self):
		self.assertEqual(injector.theme_slug("Christmas"), "christmas")
		self.assertEqual(injector.theme_slug("New Year"), "new_year")
		self.assertEqual(injector.theme_slug("Aluth Avurudu"), "aluth_avurudu")
		self.assertEqual(injector.theme_slug("../evil"), "evil")

	def test_each_theme_is_announced_to_the_page(self):
		for theme, slug in (
			("Christmas", "christmas"),
			("Halloween", "halloween"),
			("Aluth Avurudu", "aluth_avurudu"),
			("Vesak", "vesak"),
			("Deepavali", "deepavali"),
			("New Year", "new_year"),
			("Ramazan", "ramazan"),
		):
			self.configure(active_theme=theme)
			self.assertIn(f'"theme": "{slug}"', run("/"), theme)

	def test_every_theme_option_has_its_assets(self):
		"""Each Active Theme option must ship themes/<slug>.js and .css, or the loader would 404."""
		public = os.path.join(os.path.dirname(injector.__file__), "public")
		options = frappe.get_meta("Festival Theme Settings").get_field("active_theme").options.split("\n")
		self.assertEqual(options, ["Christmas", "Halloween", "Aluth Avurudu", "Vesak", "Deepavali", "New Year", "Ramazan"])
		for option in options:
			slug = injector.theme_slug(option)
			for path in (f"js/themes/{slug}.js", f"css/themes/{slug}.css"):
				full = os.path.join(public, path)
				self.assertTrue(os.path.isfile(full), path)
			with open(os.path.join(public, f"js/themes/{slug}.js")) as f:
				self.assertIn(f'FT.defineTheme("{slug}"', f.read())

	def test_play_sounds_setting_reaches_the_page(self):
		self.configure(enable_sounds=1)
		self.assertIn('"sounds": true', run("/"))
		self.configure(enable_sounds=0)
		self.assertIn('"sounds": false', run("/"))

	def test_sounds_default_on_for_older_settings(self):
		self.assertTrue(injector.sounds_allowed(frappe._dict()))
		self.assertTrue(injector.sounds_allowed(frappe._dict(enable_sounds=1)))
		self.assertFalse(injector.sounds_allowed(frappe._dict(enable_sounds=0)))

	def test_errors_never_break_the_page(self):
		response = make_response()
		injector.inject_theme(response, None)
		self.assertEqual(response.get_data(as_text=True), PAGE)

	def test_recorded_sound_clips_exist(self):
		"""Every MP3 a theme plays (e.g. Santa's voice, the Koha call) must ship in public/."""
		import re

		public = os.path.join(os.path.dirname(injector.__file__), "public")
		themes_dir = os.path.join(public, "js", "themes")
		clips = set()
		for name in os.listdir(themes_dir):
			with open(os.path.join(themes_dir, name)) as f:
				clips.update(re.findall(r'"([\w/.-]+\.mp3)"', f.read()))
		self.assertIn("Music/santa-sound.mp3", clips)
		self.assertIn("Music/koel-bird-sound.mp3", clips)
		for clip in clips:
			self.assertTrue(os.path.isfile(os.path.join(public, clip)), clip)
