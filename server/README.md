# Refill server

Set both `JWT_SECRET` and `REFRESH_TOKEN_SECRET` in `.env` before starting the
server. Use separate, randomly generated secrets, and keep them private. For
example, generate a secret with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.

## Configure Brevo transactional SMS

The server sends registration verification codes through Brevo's transactional
SMS API using Node's built-in `fetch`; no additional SMS package is required.

1. In Brevo, create an API key and register/verify an SMS sender. Ensure
   transactional SMS is enabled and your account has SMS credit.
2. Copy `.env.example` to `.env`, then set `BREVO_API_KEY` and
   `BREVO_SMS_SENDER`. Keep `.env` private and do not commit API keys.
3. Submit registration phone numbers in the international format required by
   Brevo for the destination country.
4. Run `npm run dev`. Registration sends the code to the submitted phone number;
   the verification code is not included in the API response.

Brevo API errors fail registration explicitly. Check the server error log and
Brevo transactional SMS logs if a message is rejected.



STATUS CODES AND MEANINGS




4xx: Client Errors

• 400 — Bad Request
• 401 — Unauthorized
• 402 — Payment Required
• 403 — Forbidden
• 404 — Not Found
• 405 — Method Not Allowed
• 406 — Not Acceptable
• 407 — Proxy Authentication Required
• 408 — Request Timeout
• 409 — Conflict
• 410 — Gone
• 411 — Length Required
• 412 — Precondition Failed
• 413 — Content Too Large
• 414 — URI Too Long
• 415 — Unsupported Media Type
• 416 — Range Not Satisfiable
• 417 — Expectation Failed
• 418 — I'm a Teapot
• 421 — Misdirected Request
• 422 — Unprocessable Content
• 423 — Locked
• 424 — Failed Dependency
• 425 — Too Early
• 426 — Upgrade Required
• 428 — Precondition Required
• 429 — Too Many Requests
• 431 — Request Header Fields Too Large
• 451 — Unavailable For Legal Reasons

5xx: Server Errors

• 500 — Internal Server Error
• 501 — Not Implemented
• 502 — Bad Gateway
• 503 — Service Unavailable
• 504 — Gateway Timeout
• 505 — HTTP Version Not Supported
• 506 — Variant Also Negotiates
• 507 — Insufficient Storage
• 508 — Loop Detected
• 510 — Not Extended
• 511 — Network Authentication Required
