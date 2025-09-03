<?php
include 'config.php';

$id = $_POST['id'];
$name = $_POST['name'];
$price = $_POST['price'];
$image = $_POST['image'];

$sql = "UPDATE products SET name='$name', price='$price', image='$image' WHERE id=$id";

if ($conn->query($sql)) {
    echo "Product updated!";
} else {
    echo "Error: " . $conn->error;
}
?>
