=== Cart Notices for WooCommerce ===
Plugin Name: Cart Notices for WooCommerce
Contributors: berocket, dholovnia
Donate link: https://berocket.com/?utm_source=wordpress_org&utm_medium=donate&utm_campaign=cart_notices
Tags: cart notice, checkout notice, cart ad, cart message, cart alerts
Requires at least: 5.0
Tested up to: 7.2
Stable tag: 3.10
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

Display on cart page notices based on products and product categories in cart, cart cost, current day and time, customer referrer.

== Description ==

Cart Notices for WooCommerce plugin display on cart page notices based on products and product categories in cart, cart cost, current day and time, customer referrer. Add messages anywhere on your site shortcodes are allowed. Add button to your message to encourage your customers to perform the desired action.

= Features: =
&#9989; Native WYSIWYG editor for notices
&#9989; Notices with Time deadline
&#9989; Scheduled notices with start and end date
&#9989; Call-to-action buttons with link, style, width and target options
&#9989; Cart-total progress bars for Maximum price notices
&#9989; Notices for needed cart price
&#9989; Notices for products in cart with quantity
&#9989; Notices for product categories in cart
&#9989; Notices for customers with selected referrer


= Features in Version 3.5: =
&#9989; Attribute conditions for notice
&#9989; Product categories conditions for notice
&#9989; Sale price, Stock quantity and Product age conditions for notice
&#9989; Product quantity notice limitation can be used for each product instead of products summary
&#9989; Shortcode to displaynotices
&#9989; Widget to display notices


= Plugin Links: =
[Demo](https://woocommerce-wish-wait-lists.berocket.com/shop/?utm_source=wordpress_org&utm_medium=plugin_links&utm_campaign=cart_notices)
[Docs](https://docs.berocket.com/plugin/woocommerce-cart-notices?utm_source=wordpress_org&utm_medium=plugin_links&utm_campaign=cart_notices)

= Plugin video =
[youtube https://youtu.be/AvdGLVKfQBQ]

= Compatibility with WooCommerce plugins =
Cart Notices for WooCommerce has been tested and compatibility is certain with the following WooCommerce plugins that you can add to your site:

&#128312; [**Force Sell for WooCommerce**](https://wordpress.org/plugins/force-sell-for-woocommerce/)
&#128312; [**Min and Max Quantity for WooCommerce**](https://wordpress.org/plugins/minmax-quantity-for-woocommerce/)
&#128312; [**Product of the Day for WooCommerce**](https://wordpress.org/plugins/product-of-the-day-for-woocommerce/)
&#128312; [**Products Suggestions for WooCommerce**](https://wordpress.org/plugins/cart-products-suggestions-for-woocommerce/)
&#128312; [**Splash Popup for WooCommerce**](https://wordpress.org/plugins/splash-popup-for-woocommerce/)
&#128312; [**Terms and Conditions Popup for WooCommerce**](https://wordpress.org/plugins/terms-and-conditions-popup-for-woocommerce/)

== Installation ==
Important: First of all, you have to download and activate WooCommerce plugin, because without it Cart Notices for WooCommerce cannot work.

1. Unzip the downloaded .zip file.
2. Upload the Cart Notices for WooCommerce folder into the `wp-content/plugins/` directory of your WordPress site.
3. Activate `Cart Notices for WooCommerce` from Plugins page

= Configuration =
Cart Notices for WooCommerce will add a new sub-menu item called "Cart Notices" in "WooCommerce" menu. There you will be able to access plugin settings page.


== Frequently Asked Questions ==

= Is it compatible with all WordPress themes? =
Compatibility with all themes is impossible, because they are too many, but generally if themes are developed according to WordPress and WooCommerce guidelines, BeRocket plugins are compatible with them.

= How can I get support if my WooCommerce plugin is not working? =
If you have problems with our plugins or something is not working as it should, first follow this preliminary steps:

* Test the plugin with a WordPress default theme, to be sure that the error is not caused by the theme you are currently using.
* Deactivate all plugins you are using and check if the problem is still occurring.
* Ensure that your plugin version, your theme version and your WordPress and WooCommerce version (if required) are updated and that the problem you are experiencing has not already been solved in a later plugin update.

If none of the previous listed actions helps you solve the problem, then, submit a ticket in the forum and describe your problem accurately, specify WordPress and WooCommerce versions you are using and any other information that might help us solve your problem as quickly as possible. Thanks!


= How can I try the plugin? =
You can try this plugin's admin side [here](https://berocket.com/product/woocommerce-cart-notices?utm_source=wordpress_org&utm_medium=faq&utm_campaign=cart_notices#try-admin). Configure plugin the way you need to check the results.

---

== Screenshots ==
1. General settings
2. Notices list
3. Notice creation

---

== Changelog ==

= 3.10 =
* Security - Use fixed admin URLs for tab links when adding or editing cart notices.
* Fix - Load cart notices when a template renders the WooCommerce Cart or Checkout block.
* Enhancement - Reorganize notice settings and the notice editor in the new BeRocket settings interface.
* Security - Check permissions for settings transfers and validate imported data before applying changes.
* Fix - Preserve encoded URLs when replacing links during settings import.

= 3.9 =
* Feature - Added Graphite with gold accent and Festive green card notice styles.
* Enhancement - Refined Text link actions with keyboard focus and responsive wrapping.
* Fix - Removed duplicate notice banners correctly in block themes.
* Fix - Load the plugin reliably using its own directory.
* Fix - Suppressed product links when no premium product destination is configured in BeRocket Framework 3.1.5.
* Enhancement - Removed an unused Windows-only dependency from Divi 5 module builds.

= 3.8 =
* Feature - Added three cart notice styles and six CTA button designs with compact variants.
* Feature - Added optional subtitles below notice action buttons.
* Enhancement - Improved compatibility with the WooCommerce Store API.
* Fix - Prevented theme hover effects and generated arrows from changing notice button dimensions.
* Enhancement - Added or improved settings import/export and backup restoration.
* Enhancement - Updated BeRocket Framework to 3.1.3 with CDN release metadata, reduced updater API traffic, isolated invalid catalog records, improved banner tracking, and an SVG account icon.
* Enhancement - Updated compatibility declarations for WordPress 7.1.3 and WooCommerce 11.2.1.

= 3.7 =
* Enhancement - Added a User Role condition with support for Guest / Logged-out Users.
* Enhancement - Added campaign scheduling with optional start and end date and time limits.
* Enhancement - Added configurable call-to-action buttons for notices.
* Enhancement - Added cart-total progress bars for Maximum price notices.
* Fix - Persist selected user roles when editing a notice.
* Fix - Display legacy cart notices without an inline `display: none` style.
* Security - Added nonce validation to the legacy Divi preview request.
* Security - Changed backup restoration to use POST requests.

= 3.6.4 =
* Enhancement - Updated BeRocket framework.
* Security - Hardened framework validation and output handling.

= 3.6.3 =
* Enhancement - Harden locked features validation
* Enhancement - Small speed improvement
* Enhancement - Harden Global settings validation
* Fix - Global settings, some options were not editable
* Fix - PHP warnings in new framework submodule

= 3.6.2.8 =
* Enhancement - Compatibility version: Wordpress 7.0

= 3.6.2.7 =
* Fix - PHP fatal error on plugin update when other BeRocket plugin installed

= 3.6.2.6 =
* Enhancement - Compatibility version: WooCommerce 10.7
* Fix - Plugins notice mark on BeRocket element

= 3.6.2.5 =
* Enhancement - Compatibility version: Wordpress 6.9.4 and WooCommerce 10.6.2


= 3.6.2.4 =
* Enhancement - Compatibility with other BeRocket plugins
* Fix - Updater PHP error

= 3.6.2.3 =
* Enhancement - Compatibility version: Wordpress 6.9.3 and WooCommerce 10.6

= 3.6.2.2 =
* Enhancement - Compatibility version: WooCommerce 10.3
* Fix - New plugin framework

= 3.6.2.1 =
* Enhancement - Compatibility version: WooCommerce 10.0

= 3.6.2 =
* Enhancement - Compatibility version: Wordpress 6.8 and WooCommerce 9.8
* Enhancement - New plugin framework 

= 3.6.1 =
* Enhancement - Compatibility version: WooCommerce 9.5
* Fix - Change CDN links for elements
* Fix - Divi module fix

= 3.6 =
* Enhancement - Compatibility version: Wordpress 6.7 and WooCommerce 9.4
* Fix - Translation init errors with WordPress 6.7

= 3.5.9 =
* Enhancement - Compatibility version: WooCommerce 9.3
* Enhancement - WooCommerce requirements
* Fix - Plugin update to premium PHP error

= 3.5.8 =
* Enhancement - Compatibility version: Wordpress 6.6 and WooCommerce 9.1
* Fix - New plugin framework

= 3.5.7.9 =
* Enhancement - Compatibility version: Wordpress 6.4 and WooCommerce 8.4
* Fix - Divi module styles
* Fix - New plugin framework

= 3.5.7.8 =
* Enhancement - WooCommerce High-Performance Order Storage support enable
* Enhancement - New Divi module

= 3.5.7.7 =
* Fix - SECURITY ISSUE! Some admin AJAX functionality can be called with any logged in users.

= 3.5.7.6 =
* Enhancement - Compatibility version: Wordpress 6.1 and WooCommerce 7.1
* Fix - Some plugin links to match new BeRocket Site

= 3.5.7.5 =
* Enhancement - Compatibility version: WooCommerce 7.0
* Enhancement - Remove some PHP 8.1 notices

= 3.5.7.4 =
* Enhancement - Compatibility version: Wordpress 6.0 and WooCommerce 6.7

= 3.5.7.3 =
* Enhancement - Compatibility version: WooCommerce 6.3

= 3.5.7.2 =
* Enhancement - Compatibility version: Wordpress 5.9 and WooCommerce 6.1

= 3.5.7.2 =
* Enhancement - Compatibility version: WooCommerce 5.9

= 3.5.7.1 =
* Enhancement - Compatibility version: WooCommerce 5.6

= 3.5.7 =
* Enhancement - Compatibility version: Wordpress 5.8 and WooCommerce 5.5

= 3.5.6 =
* Enhancement - Compatibility version: WooCommerce 5.4
* Enhancement - Remove empty space in notices

= 3.5.5.1 =
* HOTFIX - Remove debug information from the page

= 3.5.5 =
* Enhancement - Compatibility version: WooCommerce 5.3
* Enhancement - Gutenberg for cart notices

= 3.5.4 =
* Enhancement - Compatibility version: WooCommerce 5.2.2

= 3.5.3 =
* Fix - SECURITY ISSUE! Sanitize HTML tags for all settings. Custom JavaScript can be changed only by admin(Super admin for multisite).

= 3.5.2.2 =
* Enhancement - Compatibility version: Wordpress 5.7 and WooCommerce 5.1

= 3.5.2.1 =
* Enhancement - Compatibility version: WooCommerce 5.0

= 3.5.2 =
* Enhancement - Compatibility version: PHP 8, Wordpress 5.6 and WooCommerce 4.9

= 3.5.1.7 =
* Enhancement - Compatibility version: WooCommerce 4.5

= 3.5.1.6 =
* Enhancement - Compatibility version: Wordpress 5.5 and WooCommerce 4.4

= 3.5.1.5 =
* Enhancement - Compatibility version: WooCommerce 4.3
* Fix - Plugin display activation message

= 3.5.1.4 =
* Enhancement - Compatibility version: Wordpress 5.4.1 and WooCommerce 4.1

= 3.5.1.3 =
* Enhancement - Compatibility version: Wordpress 5.4 and WooCommerce 4.0

= 3.5.1.2 =
* Fix - Compatibility with WooCommerce 3.9

= 3.5.1.1 =
* Enhancement - Compatibility version: Wordpress 5.3 and WooCommerce 3.8
* Fix - Shortcode for Gutenberg

= 3.5.1 =
* Enhancement - Possibility to enable/disable some Cart Notice

= 3.5.0.3 =
* Fix - Fix fatal error on old PHP version

= 3.5.0.2 =
* Fix - Links to BeRocket
* Fix - Compatibility with other BeRocket plugins
* Fix - Buttons style

= 3.5.0.1 =
* Fix - Some notices displayed incorrect
* Fix - Compatibility with other plugins

= 3.5 =
* Enhancement - Attribute conditions for notice
* Enhancement - Product categories conditions for notice
* Enhancement - Sale price, Stock quantity and Product age conditions for notice
* Enhancement - Product quantity notice limitation can be used for each product instead of products summary
* Enhancement - Shortcode to displaynotices
* Enhancement - Widget to display notices

= 1.2.6.1 =
* Enhancement - Compatibility with other BeRocket plugins
* Enhancement - Code Security

= 1.2.6 =
* Enhancement - Update BeRocket plugin framework 2.1
* Fix - Fatal error without WooCommerce

= 1.2.5.2 =
* Fix - Remove some unneeded files

= 1.2.5.1 =
* Enhancement - Cart condition mode
* Fix - Font Awesome 5 on some themes
* Fix - Condition check for variations
* Fix - Time limitation
* Fix - Include/Exclude tax for price

= 1.2.5 =
* Fix - Notices for different pages
* Fix - Compatibility with Min/Max plugin
* Fix - Widgets/Shortcodes
* Fix - Subscribe
* Fix - Feature request send

= 1.2.4 =
* Enhancement - Use WooCommerce notices to display notices in correct position
* Enhancement - Feature request box
* Enhancement - Feedback box
* Fix - Error for shortcode/widget

= 1.2.3 =
* Fix - Support link
* Fix - Restore some information, that was removed in previous version

= 1.2.2 =
* Fix - Default settings
* Fix - WooCommerce pages
* Fix - Options to disable notice

= 1.2.1 =
* Fix - Compatibility with old version

= 1.2.0 =
* Upgrade - better plugin menu items location
* Upgrade - Products conditions that will be uses in notice
* Upgrade - Multiple notice type in one notice
* Upgrade - Notices with Time deadline
* Upgrade - Notices for customers with selected referrer
* Upgrade - Pages list to display notices

= 1.1.0 =
* Upgrade - remove text from price notice
* Fix - get product post function

= 1.0.9 =
* Upgrade - WordPress 4.9 compatibility

= 1.0.8 =
* Upgrade - more useful subscribe
* Fix - updater fix

= 1.0.7 =
* Upgrade - recent woocommerce version support
* Upgrade - new Admin notices

= 1.0.6 =
* Upgrade - Option to subscribe
* Upgrade - Better advertisement

= 1.0.5 =
* Fix - Better compatibility with WooCommerce 3.0.0
* Fix - Categories issue
* Fix - Premium plugin link on settings page

= 1.0.4 =
* Compatibility with WooCommerce 3.0.0
* Better compatibility with WPML

= 1.0.3 =
* Change styles in admin panel
* Small fixes

= 1.0.2 =
* Better support for PHP5.2

= 1.0.1 =
* First public version
