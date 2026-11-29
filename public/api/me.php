<?php
require __DIR__ . '/_lib.php';
cors();
$email = require_admin();
respond(200, ['ok' => true, 'email' => $email]);
