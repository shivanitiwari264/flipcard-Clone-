<?php
include 'config.php';

$name = $_POST['name'];
$price = $_POST['price'];
$image = $_POST['image']; // store image path like "images/product1.jpg"

$sql = "INSERT INTO products (name, price, image) VALUES ('$name', '$price', '$image')";

if ($conn->query($sql)) {
    echo "Product added!";
} else {
    echo "Error: " . $conn->error;
}
?>
