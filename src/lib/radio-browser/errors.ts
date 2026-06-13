// ====================================
// سَكِينَة | SAKINA Radio
// أخطاء Radio Browser
// ====================================

export { RadioBrowserError } from './types';

export class ServerPoolError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ServerPoolError';
  }
}

export class StationNotFoundError extends Error {
  constructor(uuid: string) {
    super(`المحطة غير موجودة: ${uuid}`);
    this.name = 'StationNotFoundError';
  }
}

export class NetworkError extends Error {
  constructor(message = 'خطأ في الاتصال بالشبكة') {
    super(message);
    this.name = 'NetworkError';
  }
}
