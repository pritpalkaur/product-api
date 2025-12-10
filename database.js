import { getConnection } from "./config/sqldb.js";

// GET all products
export async function getProducts() {
    try {
        const pool = await getConnection();
        const result = await pool.request().query("SELECT TOP (1000) Id, Name, Price FROM dbo.Products");
        console.log(result);
        return result.recordset; // array of products
    } catch (err) {
        console.error("Error fetching products:", err);
        throw err;
    }
}

// ADD a new product
export async function addProduct(product) {
    try {
        const pool = await getConnection();
        const result = await pool.request()
            .input('Name', sql.NVarChar, product.name)
            .input('Price', sql.Decimal(18,2), product.price)
            .query('INSERT INTO dbo.Products (Name, Price) OUTPUT INSERTED.Id, INSERTED.Name, INSERTED.Price VALUES (@Name, @Price)');
        
        return result.recordset[0]; // return the inserted product
    } catch (err) {
        console.error("Error adding product:", err);
        throw err;
    }
}
