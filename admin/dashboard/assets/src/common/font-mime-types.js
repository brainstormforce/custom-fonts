/**
 * Mime types used to filter the media library to font files.
 *
 * Full mime types are listed on purpose: the media library matches them exactly
 * on the server and by substring in the browser, so wildcards are not reliable.
 * `font` covers every `font/*` type. `application/octet-stream` is kept because
 * some servers store uploaded font files with that generic type.
 */
export const FONT_MIME_TYPES = [
	'font',
	'application/x-font-woff',
	'application/x-font-woff2',
	'application/x-font-ttf',
	'application/x-font-otf',
	'application/x-font-truetype',
	'application/x-font-opentype',
	'application/font-woff',
	'application/font-woff2',
	'application/font-sfnt',
	'application/vnd.ms-fontobject',
	'application/vnd.ms-opentype',
	'application/octet-stream',
	'image/svg+xml',
];
