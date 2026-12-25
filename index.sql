
CREATE DATABASE IF NOT EXISTS `e-commerce`;

USE `e-commerce`;


CREATE TABLE IF NOT EXISTS suppliers (
    supplierID INT PRIMARY KEY AUTO_INCREMENT,
    supplierName VARCHAR(50) NOT NULL,
    contactNumber VARCHAR(20)
);


CREATE TABLE IF NOT EXISTS product (
    productID INT PRIMARY KEY AUTO_INCREMENT,
    productName VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    storeQuantity INT DEFAULT 0,
    supplierID INT,

    FOREIGN KEY (supplierID)
    REFERENCES suppliers(supplierID)
);


CREATE TABLE IF NOT EXISTS sales (
    salesID INT PRIMARY KEY AUTO_INCREMENT,
    productID INT,
    quantitySold INT NOT NULL,
    salesDate DATE,

    FOREIGN KEY (productID)
    REFERENCES product(productID)
);
