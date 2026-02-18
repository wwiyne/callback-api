<?php
echo "OK";
file_put_contents("log.txt", json_encode($_POST).PHP_EOL, FILE_APPEND);
