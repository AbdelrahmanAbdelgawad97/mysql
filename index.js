const mysql = require("mysql2/promise");

const express = require("express");

const app = express();

app.use(express.json());

const port = 8000;
let connection = undefined;

async function connectionToDB() {
  try {
    if (connection === undefined) {
      connection = mysql.createPool({
        host: "localhost",
        user: "root",
        database: "e-commerce",

        waitForConnections: true,
        queueLimit: 0,
        connectionLimit: 10,
      });
    }
  } catch (error) {
    throw error;
  }

  return connection;
}

// CRUD operations for the Products

app.get("/products/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const db = await connectionToDB();
    const [results] = await db.query(
      `SELECT productID, productName, price, storeQuantity FROM product WHERE productID =${id}`,
    );

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

app.get("/products", async (req, res, next) => {
  try {
    const db = await connectionToDB();
    const [results] = await db.query("SELECT * FROM product");

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

app.post("/products", async (req, res, next) => {
  try {
    const { productName, price, storeQuantity } = req.body;

    const db = await connectionToDB();
    const [results] = await db.query(
      `INSERT INTO product ( productName, price, storeQuantity) VALUES (?, ?, ?)`,
      [productName, price, storeQuantity],
    );

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

app.patch("/products/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { productName, price, storeQuantity } = req.body;

    const db = await connectionToDB();
    const [results] = await db.query(
      `UPDATE product SET productName = ?, price = ?, storeQuantity = ? WHERE productID = ?`,
      [productName, price, storeQuantity, id],
    );

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

app.delete("/products/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const db = await connectionToDB();
    const [results] = await db.query(
      `DELETE FROM product WHERE productID = ${id}`,
    );

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

// CRUD operations for the Suppliers

app.get("/suppliers/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const db = await connectionToDB();
    const [results] = await db.query(
      `SELECT supplierID, supplierName, contactNumber FROM suppliers WHERE supplierID = ${id}`,
    );

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

app.get("/suppliers", async (req, res, next) => {
  try {
    const db = await connectionToDB();
    const [results] = await db.query("SELECT * FROM suppliers");

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

app.post("/suppliers", async (req, res, next) => {
  try {
    const { supplierName, contactNumber } = req.body;

    const db = await connectionToDB();
    const [results] = await db.query(
      `INSERT INTO suppliers ( supplierName, contactNumber) VALUES (?, ?)`,
      [supplierName, contactNumber],
    );

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

app.patch("/suppliers/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { supplierName, contactNumber } = req.body;

    const db = await connectionToDB();
    const [results] = await db.query(
      `UPDATE suppliers SET supplierName = ?, contactNumber = ? WHERE supplierID = ?`,
      [supplierName, contactNumber, id],
    );

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

app.delete("/suppliers/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const db = await connectionToDB();
    const [results] = await db.query(
      `DELETE FROM suppliers WHERE supplierID = ${id}`,
    );

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

// REST API endpoints to manage Sales

app.post("/sale", async (req, res, next) => {
  try {
    const { productID, quantitySold, salesDate } = req.body;

    const db = await connectionToDB();
    const [results] = await db.query(
      `INSERT INTO sales ( productID, quantitySold , salesDate) VALUES (?, ?, ?)`,
      [productID, quantitySold, salesDate],
    );

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

app.get("/sale", async (req, res, next) => {
  try {
    const db = await connectionToDB();
    const [results] = await db.query(`SELECT * FROM sales`);

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

app.get("/sale/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const db = await connectionToDB();
    const [results] = await db.query(
      `SELECT * FROM sales WHERE salesID = ${id}`,
    );

    return res.status(200).json({ message: "success", data: results });
  } catch (error) {
    throw error;
  }
});

// 7. Create an API endpoint to update the price of 'Bread' to 25.00. (0.5 Grade)

app.post("/product/updateBread", async (req, res, next) => {
  try {
    const { productName, productNewPrice } = req.body;

    const db = await connectionToDB();

    const [result] = await db.query(
      `UPDATE product SET price = ? WHERE productName = ?`,
      [productNewPrice, productName]
    );

    res.status(200).json({
      message: "Bread Price updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

// 8. Create an API endpoint to delete the product 'Eggs'. (0.5 Grade)

app.delete("/product/updateBread", async (req, res, next) => {
  try {
    const { productName } = req.body;

    const db = await connectionToDB();

    const [result] = await db.query(
      `DELETE FROM product WHERE productName=${productName}`,);

    res.status(200).json({
      message: "Bread Price updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

// 9. Create a reporting endpoint to retrieve the total quantity sold for each product using SQL aggregate functions. (0.5 Grade)

app.get("/quantitySold/:id", async (req , res , next) => {

    try {
        const db = await connectionToDB();
        const {id} = req.params;
        const [result] = await db.query( 
        `SELECT 
        productID,
        COALESCE(SUM(quantitySold), 0) AS totalQuantitySold
        FROM sales
        WHERE productID = ?
        GROUP BY productID`,
        [id]);

        res.status(200).json({
            message: "Quantity sold for specific product",
            data: result,
        });

    } catch(e) {

        next(e);

    }

})

// 10. Create a reporting endpoint to retrieve the product with the highest stock quantity. (0.5 Grade)

app.get("/reports/highestStock", async (req, res, next) => {
  try {
    const [result] = await db.query(`
        SELECT *
        FROM product
        ORDER BY storeQuantity DESC
        LIMIT 1
    `);

    res.status(200).json({
      message: "Product with highest stock quantity",
      data: result,
    });
  } catch (e) {
    next(e);
  }
});

// 11. Create a reporting endpoint to retrieve suppliers whose names start with 'F'. (0.5 Grade)

app.get("/reports/suppliers/startWithF", async (req, res, next) => {
  try {
    const [result] = await db.query(`
        SELECT *
        FROM suppliers
        WHERE supplierName LIKE 'F%'
    `);

    res.status(200).json({
      message: "Suppliers whose names start with F",
      data: result,
    });
  } catch (e) {
    next(e);
  }
});


// 12. Create a reporting endpoint to retrieve all products that have never been sold. (0.5 Grade)

app.get("/reports/unsoldProducts", async (req, res, next) => {
  try {
    const [result] = await db.query(`
      SELECT p.*
      FROM product p
      LEFT JOIN sales s
      ON p.productID = s.productID
      WHERE s.productID IS NULL
    `);

    res.status(200).json({
      message: "Products that have never been sold",
      data: result,
    });
  } catch (e) {
    next(e);
  }
});

// 13. Create a reporting endpoint to retrieve all sales including: (0.5 Grade)
//     ● Product name
//     ● Quantity sold
//     ● Sale date using SQL JOIN operations.

app.get("/reports/allSales", async (req, res, next) => {
  try {
    const [result] = await db.query(`
      SELECT
        p.productName,
        s.quantitySold,
        s.salesDate
      FROM sales s
      INNER JOIN product p
      ON s.productID = p.productID
    `);

    res.status(200).json({
      message: "All sales with product details",
      data: result,
    });
  } catch (e) {
    next(e);
  }
});



// 14. Create a SQL script or secure administrative endpoint to create a MySQL user named store_manager and grant the
//     following permissions on all tables: (0.5 Grade)
//     ● SELECT
//     ● INSERT
//     ● UPDATE


/**

CREATE USER 'store_manager'@'localhost'
IDENTIFIED BY 'Store@12345';

GRANT SELECT, INSERT, UPDATE
ON `e-commerce`.*
TO 'store_manager'@'localhost';


 */



// 15. Revoke the UPDATE permission from “store_manager”. (0.5 Grade)

/*

REVOKE UPDATE
ON `e-commerce`.*
FROM 'store_manager'@'localhost';

*/

// 16. Grant DELETE permission to “store_manager” only on the Sales table. (0.5 Grade)

/**
    GRANT DELETE
    ON `e-commerce`.sales
    TO 'store_manager'@'localhost';
 */


process.on("SIGINT", async () => {
  if (connection) {
    await connection.end();
  }

  process.exit(0);
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
