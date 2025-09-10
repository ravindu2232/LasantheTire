import sql from 'mssql';

const config = {
  user:'raviya',
  password:'123',
  server:'Ravindu\\SQLEXPRESS',
  database:'TireStore',
  options: {
    trustServerCertificate: true,
    trustedConnection: true,
    enableArithAbort: true,
  },
  port: 1433,
};

let poolPromise;

export const getPool = () => {
  if (!poolPromise) {
    poolPromise = new sql.ConnectionPool(config)
      .connect()
      .then(pool => {
        console.log('✅ Connected to SQL Server');
        return pool;
      })
      .catch(err => {
        console.error('❌ Connection failed:', err);
        throw err;
      });
  }
  return poolPromise;
};