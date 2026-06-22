export const delayTime = 300;

export const IS_PROD =
  window.location.hostname.includes('app.tabster.com.ua') ||
  window.location.hostname.includes('app.stage.tabster.com.ua');

export const DEFAULT_ROWS_PER_PAGE = 100;

export const ACCEPTED_IMAGE_TYPES = {
  'image/png': [],
  'image/jpeg': [],
  'image/jpg': [],
  'image/webp': [],
};

export const MAX_FILE_SIZE = 3145728;
