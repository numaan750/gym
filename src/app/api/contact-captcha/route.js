import { randomInt } from "node:crypto";
import { createCaptchaChallenge } from "@/lib/contact-captcha";

function createCaptchaSvg(answer) {
  const noise = Array.from({ length: 6 }, () => {
    const startX = randomInt(0, 220);
    const startY = randomInt(0, 72);
    const endX = randomInt(0, 220);
    const endY = randomInt(0, 72);
    return `<path d="M${startX} ${startY} L${endX} ${endY}" stroke="#AB0404" stroke-opacity=".22" stroke-width="2"/>`;
  }).join("");

  const letters = Array.from(answer, (character, index) => {
    const x = 25 + index * 33 + randomInt(-3, 4);
    const y = 44 + randomInt(-6, 7);
    const rotation = randomInt(-12, 13);
    return `<text x="${x}" y="${y}" transform="rotate(${rotation} ${x} ${y})">${character}</text>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="72" viewBox="0 0 220 72"><rect width="220" height="72" rx="10" fill="#F4F0F0"/>${noise}<g fill="#191313" font-family="monospace" font-size="30" font-weight="700" letter-spacing="2">${letters}</g></svg>`;
}

export async function GET() {
  try {
    const challenge = createCaptchaChallenge();
    const svg = createCaptchaSvg(challenge.answer);

    return Response.json(
      {
        image: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`,
        token: challenge.token,
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  } catch (error) {
    console.error(
      "CAPTCHA challenge generation failed.",
      error instanceof Error ? error.message : "Unknown error",
    );
    return Response.json(
      { message: "CAPTCHA is temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store, max-age=0" } },
    );
  }
}
