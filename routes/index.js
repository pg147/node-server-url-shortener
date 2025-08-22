import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export { default as userRouter } from './user.route.js';
export { default as urlRouter } from './url.route.js';