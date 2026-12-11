import { createApp } from './app.js';
import { loadConfig } from './config.js';

try {
  const config = loadConfig();

  createApp(config).listen(config.port, (error) => {
    if (error) {
      console.error(`Не вдалося запустити сервер: ${error.message}`);
      process.exit(1);
    }
    console.log(`API: http://localhost:${config.port}/api`);
  });
} catch (error) {
  console.error(`Помилка налаштувань: ${error.message}`);
  process.exit(1);
}
