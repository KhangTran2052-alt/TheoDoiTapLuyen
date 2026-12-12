// @ts-check
import 'dotenv/config';
import sql from 'mssql';

const dbConfig = {
  server: process.env.DB_SERVER || 'localhost',
  port: Number(process.env.DB_PORT) || 1433,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
};

/**
 * Mở kết nối tới SQL Server.
 * @returns {Promise<sql.ConnectionPool>}
 */
export async function ketNoiDB() {
  try {
    const pool = await sql.connect(dbConfig);
    console.log('Ket noi SQL Server thanh cong!');
    return pool;
  } catch (error) {
    console.error('Loi ket noi SQL Server:', error);
    throw error;
  }
}
