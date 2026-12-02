# Copyright (c) 2026, Pasindu Thambugala and contributors
# For license information, please see license.txt

import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import getdate, nowdate


class FestivalThemeSettings(Document):
	def validate(self):
		ensure_administrator()
		validate_date_window(self.start_date, self.end_date)


def ensure_administrator():
	"""Only the Administrator user may change festival themes, whatever roles others hold."""
	if frappe.session.user != "Administrator":
		frappe.throw(_("Only the Administrator can change Festival Theme Settings."), frappe.PermissionError)


def validate_date_window(start_date, end_date):
	if start_date and end_date and getdate(start_date) > getdate(end_date):
		frappe.throw(_("'Show From' must be on or before 'Show Until'."))


def is_within_window(start_date, end_date, today=None) -> bool:
	"""True when `today` is inside the optional [start_date, end_date] window (both ends inclusive)."""
	today = getdate(today or nowdate())
	if start_date and today < getdate(start_date):
		return False
	if end_date and today > getdate(end_date):
		return False
	return True
