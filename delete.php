<?php
include 'config.php';

$id = $_POST['id'];
$sql = "DELETE FROM products WHERE id=$id";

if ($conn->query($sql)) {
    echo "Product deleted!";
} else {
    echo "Error: " . $conn->error;
}
?>
