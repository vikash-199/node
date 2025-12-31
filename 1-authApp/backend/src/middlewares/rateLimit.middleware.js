import rateLimit from 'express-rate-limit';

// Prevent brute-force attacks
export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

/*

What problem does it solve?

It protects your server from:

too many requests

brute-force login attacks

API abuse

DDoS-like behavior (basic protection)
*/
