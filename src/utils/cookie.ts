function parseExpiration(expiration: string): Date {
  const now = new Date();
  const match = expiration.match(/^(\d+)_([a-z]+)$/);

  if (match) {
    const value = parseInt(match[1], 10);
    const unit = match[2];

    switch (unit) {
      case 'second':
      case 'seconds':
        now.setSeconds(now.getSeconds() + value);
        break;
      case 'minute':
      case 'minutes':
        now.setMinutes(now.getMinutes() + value);
        break;
      case 'hour':
      case 'hours':
        now.setHours(now.getHours() + value);
        break;
      case 'day':
      case 'days':
        now.setDate(now.getDate() + value);
        break;
      case 'month':
      case 'months':
        now.setMonth(now.getMonth() + value);
        break;
      case 'year':
      case 'years':
        now.setFullYear(now.getFullYear() + value);
        break;
      default:
        throw new Error(`Unknown time unit: ${unit}`);
    }

    // додаємо 1 хвилину
    now.setMinutes(now.getMinutes() + 1);
  } else {
    throw new Error('Invalid expiration format');
  }

  return now;
}

export function setCookie(name: string, value: string, expiration: string) {
  const expires = parseExpiration(expiration).toUTCString();
  const cookieString = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/;    Secure; SameSite=Strict`;
  document.cookie = cookieString;
}
export function deleteCookie(name: string) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; Secure; SameSite=Strict`;
}

export function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
  return null;
}
