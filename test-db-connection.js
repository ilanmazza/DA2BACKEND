/**
 * Quick MongoDB connection test script
 * Loads .env, connects using src/config/database.js, then disconnects
 */

require('dotenv').config();
const connectDB = require('./src/config/database');
const disconnectDB = connectDB.disconnect;

(async () => {
  console.log('=== MongoDB Connection Test ===\n');
  console.log('Environment:');
  console.log(`  DB_MODE: ${process.env.DB_MODE || 'auto'}`);
  console.log(`  MONGODB_URI: ${process.env.MONGODB_URI ? '***' : 'not set'}`);
  console.log();

  try {
    console.log('Attempting to connect...');
    await connectDB();
    console.log('✓ Connection successful!\n');

    console.log('Disconnecting...');
    await disconnectDB();
    console.log('✓ Disconnection successful!');

    console.log('\n=== Test Passed ===');
    process.exit(0);
  } catch (error) {
    console.error('\n✗ Test Failed:', error.message);
    process.exit(1);
  }
})();
