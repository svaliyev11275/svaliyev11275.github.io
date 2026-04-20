/* _assert.js — micro test harness. Exports assert + deepEqual. */

let passes = 0;
let failures = 0;

export function assert(cond, msg) {
  if (cond) {
    passes++;
    console.log(`%cPASS%c ${msg}`, "color:#1E8A8A;font-weight:bold", "");
  } else {
    failures++;
    console.error(`%cFAIL%c ${msg}`, "color:#B4321E;font-weight:bold", "");
  }
}

export function eq(a, b, msg) {
  assert(JSON.stringify(a) === JSON.stringify(b), `${msg} — expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`);
}

export function summary() {
  const total = passes + failures;
  const fn = failures === 0 ? console.log : console.error;
  fn(`%c${passes}/${total} passed${failures ? `, ${failures} FAILED` : ""}`,
     `color:${failures === 0 ? "#1E8A8A" : "#B4321E"};font-weight:bold;font-size:14px`);
}

window.addEventListener("load", () => {
  setTimeout(summary, 500);
});
