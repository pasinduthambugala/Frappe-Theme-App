// Copyright (c) 2026, Pasindu Thambugala and contributors
// For license information, please see license.txt

frappe.ui.form.on("Festival Theme Settings", {
	refresh(frm) {
		frm.set_intro(
			__("Changes show after users reload the page. Each user can hide the effects with the snowflake button."),
			"blue"
		);
	},
});
