function readPort() {
  const port = Number(process.env.PORT || 8000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT має бути числом від 1 до 65535');
  }
  return port;
}

function readClientUrl() {
  const value = process.env.CLIENT_URL;
  if (!value) {
    throw new Error('Не задано CLIENT_URL. Скопіюйте .env.example у .env');
  }
  if (!URL.canParse(value) || !/^https?:$/.test(new URL(value).protocol)) {
    throw new Error('CLIENT_URL має бути адресою на зразок http://localhost:3000');
  }
  // Браузер надсилає Origin без шляху і слеша в кінці, тому лишаємо тільки origin.
  return new URL(value).origin;
}

export function loadConfig() {
  return { port: readPort(), clientUrl: readClientUrl() };
}
