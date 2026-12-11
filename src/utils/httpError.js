// Помилка з HTTP-статусом. Обробник помилок в app.js віддає її message клієнту:
// текст написали ми, а не бібліотека.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const notFound = (message) => new HttpError(404, message);
export const badRequest = (message) => new HttpError(400, message);
