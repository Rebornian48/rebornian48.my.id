<?php
/* CodeVault write token.
 *
 * Copy this file to `config.php` in the same folder and set a long random
 * secret. Writes (add / edit / delete) require this exact token in the
 * `X-Auth-Token` request header; reads (GET) stay public.
 *
 * Generate one, e.g.:   php -r "echo bin2hex(random_bytes(24));"
 *
 * Alternatively, set the CODEVAULT_TOKEN environment variable on the server
 * instead of using this file (the env var takes priority).
 *
 * config.php is git-ignored and blocked from web access by .htaccess.
 */
return 'CHANGE-ME-to-a-long-random-secret';
