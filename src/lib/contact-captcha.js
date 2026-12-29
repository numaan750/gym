import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const captchaLifetimeMs = 5 * 60 * 1000;
const alphabet =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function getCaptchaSecret() {
  const secret = process.env.CAPTCHA_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error("CAPTCHA_SECRET must contain at least 32 bytes.");
  }
  return secret;
}

function createSignature(value, secret) {
  return createHmac("sha256", secret).update(value).digest("hex");
}

function createAnswer(nonce, secret) {
  const bytes = createHmac("sha256", secret)
    .update(`contact-captcha:${nonce}`)
    .digest();
  const characters = [
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[bytes[0] % 26],
    "abcdefghijklmnopqrstuvwxyz"[bytes[1] % 26],
    "0123456789"[bytes[2] % 10],
    ...Array.from({ length: 3 }, (_, index) => alphabet[bytes[index + 3] % 62]),
  ];

  for (let index = characters.length - 1; index > 0; index -= 1) {
    const swapIndex = bytes[index + 10] % (index + 1);
    [characters[index], characters[swapIndex]] = [
      characters[swapIndex],
      characters[index],
    ];
  }

  return characters.join("");
}

export function createCaptchaChallenge() {
  const secret = getCaptchaSecret();
  const nonce = randomBytes(16).toString("hex");
  const expiresAt = Date.now() + captchaLifetimeMs;
  const payload = `${nonce}.${expiresAt}`;

  return {
    answer: createAnswer(nonce, secret),
    token: `${payload}.${createSignature(payload, secret)}`,
  };
}

export function verifyCaptchaChallenge(token, answer) {
  const secret = getCaptchaSecret();
  if (
    typeof token !== "string" ||
    typeof answer !== "string" ||
    !/^[a-f0-9]{32}\.\d{13}\.[a-f0-9]{64}$/.test(token) ||
    !/^[A-Za-z0-9]{6}$/.test(answer)
  ) {
    return false;
  }

  const [nonce, expiration, signature] = token.split(".");
  if (Number(expiration) < Date.now()) {
    return false;
  }

  const payload = `${nonce}.${expiration}`;
  const expectedSignature = Buffer.from(
    createSignature(payload, secret),
    "hex",
  );
  const providedSignature = Buffer.from(signature, "hex");

  if (!timingSafeEqual(expectedSignature, providedSignature)) {
    return false;
  }

  const expectedAnswer = Buffer.from(createAnswer(nonce, secret));
  const providedAnswer = Buffer.from(answer);

  return (
    expectedAnswer.length === providedAnswer.length &&
    timingSafeEqual(expectedAnswer, providedAnswer)
  );
}
