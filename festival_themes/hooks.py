app_name = "festival_themes"
app_title = "Festival Themes"
app_publisher = "Pasindu Thambugala"
app_description = "Festival themes and professional colour themes for the Frappe desk, website and portals"
app_email = ""
app_license = "mit"

# Inject the active festival theme into every HTML page (desk, website, standalone www pages,
# login). One hook covers pages that do not use Frappe's base template, where
# web_include_js / app_include_js never load.
after_request = ["festival_themes.injector.inject_theme"]

after_install = "festival_themes.install.after_install"

# Professional colour themes (system-wide default + each user's own pick).
after_request.append("festival_themes.color_themes.inject_color_theme")
app_include_js = ["/assets/festival_themes/js/color_theme_switcher.js"]
extend_bootinfo = ["festival_themes.color_themes.extend_bootinfo"]
