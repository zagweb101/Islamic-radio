// ====================================
// سَكِينَة | SAKINA Radio
// أخطاء Radio Browser
// ====================================

/**
 * خطأ Radio Browser الأساسي
 */
export class RadioBrowserError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly server?: string,
    public readonly isTimeout?: boolean
  ) {
    super(message);
    this.name = 'RadioBrowserError';
  }
}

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
