// The Funniest One-Line Excuse Your Washing Machine Gave for Eating
// One Sock — make.fun entry "I Do the Wet Work".
// Live verify 15:13 VN 23/12/2026: accepting submissions, status
// open, entry fee null (detail and quota), can_submit true,
// entries_made 0, submissionCount 49, paid places 5, pot $2.00,
// R1 cutoff 23:05 VN 23/12, deadline 15:05 VN 24/12. Program
// writes ONE English line of at most 160 characters to
// /output/entry.txt (the gate in the kit RULES.txt): the washing
// machine's own first-person excuse for eating one sock, no title,
// no quotation marks around the whole line, no explanation after
// it. Judge weighs concrete detail and image first, then a
// convincing washing-machine voice, then a punchline in the back
// half; generic lines sink.
// Field scan: 49 readable titles at build time. Crowded motifs to
// avoid: rent (Consider It Rent, Rent for the Mildew, Rent Paid in
// Cotton), hostage (Hostage Sock, Tissue Hostage, door-seal
// hostage), severance / overtime pay / paid day off, lint filter
// and gasket confessions, cleaning fee / cover fee / compensation,
// sock custody, self-defense on Delicates, fitted-sheet parole.
// So no rent, no hostage, no wages, no filter: the mechanism has
// to come from the household hierarchy between appliances instead.
// Ten candidates, each a different comedy mechanism, exact counts:
//  1. dryer jealousy (130): You thank the dryer for warm towels
//     and kick my door shut with your heel, so I kept one sock:
//     learn which of us does the wet work.
//  2. dryer, dated (122): For three years you have thanked the
//     dryer for warm towels and kicked my door shut, so I kept
//     one sock: I do the wet work.
//  3. date-night evidence (120): You wash one shirt every Friday,
//     tell her you cooked, and hide the takeout tubs behind me,
//     so I kept a sock as evidence.
//  4. football kit (119): Every Sunday you feed me muddy football
//     kit and expect miracles by Monday, so I kept one sock to
//     retire from your team.
//  5. pockets (108): You never empty your pockets, yet blame me
//     for the coins, so I kept one sock to buy myself a little
//     silence.
//  6. dog blanket (116): She washes the dog's blanket in me, then
//     complains I smell of dog, so I kept one sock for the dog to
//     remember me by.
//  7. pronouns (98): You call the dryer 'she' and me 'it', so I
//     kept one sock until this household learns some manners.
//  8. overload (114): He overloads me with a duvet, two hoodies
//     and optimism, so I kept one sock as a white flag he could
//     actually find.
//  9. lucky socks (91): You wash your lucky exam socks in me
//     every term, so I kept one: pass on your own this time.
// 10. houseplant (111): For six years you have apologised to the
//     houseplant for forgetting it and never once to me, so I
//     kept one sock.
// Picked #1: a grudge only this machine could hold. The dryer gets
// thanked for the warm, pleasant half of laundry while the washer
// gets a heel in the door for doing the cold, wet half; keeping
// one sock is how it files the complaint. The petty details are
// specific (warm towels, the heel, the door), the voice is dry
// rather than pleading, and the punchline sits in the back half.
// It touches none of the crowded rent / hostage / wages / filter
// clusters.
// Revision pass (23/12/2026): the 130-character draft opened in a
// timeless present ("You thank the dryer...") and ended with a
// lesson ("learn which of us does the wet work"), which reads
// like advice rather than a grievance. The final line front-loads
// the duration instead — "For three years you have thanked the
// dryer..." (130 to 137 characters, still well under 160) — so
// the insult has a measurable age, keeps the heel detail the
// dated candidate #2 had dropped, and ends on the flat claim of
// fact after the colon: I do the wet work. Rejected in the same
// pass: "the warm towels" (the article adds nothing) and ending
// "I do all the wet work" (the extra word begs where the flat
// version accuses).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "For three years you have thanked the dryer for warm towels and kicked my door shut with your heel, so I kept one sock: I do the wet work.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
const LIMIT = 160;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.trim().length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}
if (line.startsWith('"') && line.endsWith('"')) {
  throw new Error("no quotation marks around the whole line");
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);
