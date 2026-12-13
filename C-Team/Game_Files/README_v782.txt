THE C-TEAM — v782

Extract ALL files. Open Start_Game.html for normal progression, or Start_Local_Test.html for all-unlocked testing. Keep Game and Media beside the launch files.

CHANGES IN THIS UPDATE
- Dossier: IN THEIR OWN WORDS and COMBAT PROFILE appear over the upper practice screen. The header has room for its stats. Compact text fits without scrolling at 1280x720 and 800x600.
- Yoshi: the target remains visible while the tongue extends, then attaches, reels in and is defeated only on full retraction. The early hide was removed.
- Ms. Frizzle SPECIAL: uses the same casting frames as ATTACK, with the proton-beam sound. Her existing seeking sun remains the SPECIAL projectile.
- Optimus: whole transformation frames recropped at the correct sheet boundary; detached fragments/halo removed and transparency cleaned. Transformation begins with his actual walking sprite at the normal visible size. Removed duplicate scaling, aligned all forms to the floor, and increased truck size. Transform, dash and reverse transformation remain intact.
- Scooby: replaced old sprites with the supplied WebP sheet: 16 walks, 10 jump/landing poses, five bottom-row SPECIAL poses. All use one pixel scale and ground anchor. ATTACK reliably starts a five-ghost orbit; ghosts no longer get forced onto the floor. SPECIAL throws three swelling Scooby Snacks, using the bottom-row animation.
- Doc Ock: supplied four walking frames and one jump frame, with an idle from the new walk. Sized to match the retained tentacle-punch and rock-throw artwork. Replaced locomotion files removed.

VALIDATION
Local-file launch: zero uncaught browser errors. All 24 boards built, stepped and rendered; stomp bosses had clear lanes. Targeted checks: Doc walk/jump/attack frames, Optimus transform/dash/reverse and one SPECIAL use, Scooby normal ATTACK input and five orbiting ghosts, SPECIAL pose, Frizzle casting frames and beam source, Yoshi visible during extension and alive through reeling, dossier no-scroll geometry on two viewport sizes. These checks are not a full playthrough.

All previous v781 changes are retained. See README_v781.txt for that history; this update supersedes its Doc locomotion and dossier layout details.
