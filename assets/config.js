/* Configure allowed 4-digit codes as SHA-256 hex digests. */

/*
How to set your code:
- Visit https://emn178.github.io/online-tools/sha256.html or use any SHA-256 tool
- Hash your 4-digit code (e.g., 1234) EXACTLY as typed with no spaces
- Replace the placeholder below with the 64-char hex digest

Note: This is privacy-through-obscurity, not strong security. It's suitable for
an ICE page where responders have the code on a physical card.
*/

/* Example SHA-256("1234") = 03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4 */
const ALLOWED_CODE_HASHES = [
  // SSN last 4 — replace with SHA-256 digest of your SSN last 4
  "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4",
  // Driver License last 4 — replace with SHA-256 digest of your DL last 4
  "b1a96f0f62736e4cbf5309f8c741aa8f8a2a4a28f0d7b4d6b8f1c1a5c90e2c3f"
];


