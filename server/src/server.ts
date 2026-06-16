import app from './app';
import { connectDB } from './config/db';
import { env } from './config/env';

const startServer = async () => {
  // 1. Connect to Database
  await connectDB();

  // 2. Start Express app listening
  app.listen(env.PORT, () => {
    console.log(`=================================================`);
    console.log(`🚀 Server running in [${env.NODE_ENV}] mode`);
    console.log(`🎧 Server listening on: http://localhost:${env.PORT}`);
    console.log(`=================================================`);
  });
};

// Catch unhandled rejections globally (e.g. database disconnects unexpectedly)
process.on('unhandledRejection', (err: Error) => {
  console.error('❌ UNHANDLED REJECTION! Shutting down server...');
  console.error(err.name, err.message, err.stack);
  process.exit(1);
});

startServer();
