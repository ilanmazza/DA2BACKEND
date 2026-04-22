const mongoose = require('mongoose');

let mongoServer = null;

const buildAtlasUri = () => {
  let uri = process.env.MONGODB_URI && process.env.MONGODB_URI.trim();
  if (uri) return uri;

  const user = process.env.MONGODB_USER;
  const pass = process.env.MONGODB_PASS;
  const host = process.env.MONGODB_HOST;
  const name = process.env.MONGODB_NAME;
  const params = process.env.MONGODB_PARAMS || 'retryWrites=true&w=majority';

  if (!host || !name) {
    return null;
  }

  if (user && pass) {
    const u = encodeURIComponent(user);
    const p = encodeURIComponent(pass);
    if (host.includes('mongodb.net') || host.includes('+srv')) {
      return `mongodb+srv://${u}:${p}@${host}/${name}?${params}`;
    } else {
      const port = process.env.MONGODB_PORT || 27017;
      return `mongodb://${u}:${p}@${host}:${port}/${name}?${params}`;
    }
  } else {
    return `mongodb://${host}/${name}?${params}`;
  }
};

const tryAtlasConnection = async (uri) => {
  try {
    console.log('Attempting to connect to MongoDB Atlas...');
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('✓ MongoDB Atlas connected successfully');
    return true;
  } catch (err) {
    console.warn('✗ Atlas connection failed:', err.message);
    return false;
  }
};

const fallbackToMemory = async () => {
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    console.log('Falling back to MongoDB in memory (mongodb-memory-server)...');
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
    console.log('✓ MongoDB in-memory connected successfully');
    return true;
  } catch (err) {
    console.error('✗ In-memory fallback failed:', err.message);
    return false;
  }
};

const connectDB = async () => {
  try {
    const mode = (process.env.DB_MODE || 'auto').toLowerCase();

    if (mode === 'memory') {
      // Force in-memory only
      const success = await fallbackToMemory();
      if (!success) {
        console.error('Failed to start MongoDB in-memory mode.');
        process.exit(1);
      }
    } else if (mode === 'atlas' || mode === 'remote' || mode === 'prod') {
      // Force Atlas/remote only
      const atlasUri = buildAtlasUri();
      if (!atlasUri) {
        console.error('DB_MODE is set to atlas but MONGODB_URI or credentials are not configured. Check .env');
        process.exit(1);
      }
      const success = await tryAtlasConnection(atlasUri);
      if (!success) {
        console.error('Failed to connect to MongoDB Atlas.');
        process.exit(1);
      }
    } else {
      // auto mode (default): try Atlas first, fallback to memory
      const atlasUri = buildAtlasUri();
      if (atlasUri) {
        const atlasSuccess = await tryAtlasConnection(atlasUri);
        if (atlasSuccess) return;
      } else {
        console.log('No Atlas credentials provided. Skipping Atlas attempt.');
      }

      // Fallback to memory
      const memorySuccess = await fallbackToMemory();
      if (!memorySuccess) {
        console.error('Both Atlas and in-memory connections failed.');
        process.exit(1);
      }
    }
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    if (mongoServer) {
      await mongoServer.stop();
      mongoServer = null;
    }
    console.log('MongoDB disconnected');
  } catch (err) {
    console.error('Error disconnecting MongoDB:', err);
  }
};

module.exports = connectDB;
module.exports.disconnect = disconnectDB;
