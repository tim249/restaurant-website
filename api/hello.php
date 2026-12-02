<?php
// This tells the browser we are sending JSON (a simple data format).
header('Content-Type: application/json');

// Send a small message back.
echo json_encode(['message' => 'Hello from PHP!']);