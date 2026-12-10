The C-Team v742 — Chuck E. Cheese, one storyboard per board, encounter audit

Extract the complete ZIP, then open Start_Local_Test.html.

Chuck E. Cheese replaces the former Pizza Hut/Pizza Monster Supporting Cast entry and its regular Pizza Panic patrols. His Action throws three pepperoni slices. The new transparent mascot art is WebP. The old roof rush no longer runs while he throws. Old saved hut-key choices resolve to Chuck.

Each of the 24 boards has exactly one storyboard object. It is anchored to an existing platform or moving lift, except the coral cave's existing rock shoulder and the existing couch/table inside the Coon's Lair. Higher ledges use alternating edge placements. Pickups follow their platforms instead of being pulled to the ground. Extra gold/storyboard spawns and gold question-box rewards cannot create duplicates. Office Hours has one collectible; the separate ending artwork unlocks upon an accepted win.

Additional bugs found and fixed during this pass:
- Jungle was missing from outdoor barrier/cooldown updates, so the second tree could become inaccessible.
- The outgoing tree-room update could overwrite the restored outdoor world width with the one-screen room width. It now runs only while actually indoors.
- Midboss health could refill when compact-room physics temporarily used the cave level ID. Midboss health initialization no longer depends on that temporary ID or an attack phase.
- Leaving a tree through the left portal no longer advances to the next tree.
- Portal landing platforms install without duplicates.
- Springfield and Cave of Wonders barriers now have visible brick walls, alongside the bedroom, crypt, cottage and Coon's Lair walls. The tree itself is the jungle barrier.
- Bedroom and crypt portal labels identify their correct destinations.
- Bubble contact also reaches midbosses omitted from an older damage registry.
- TNT drops onto the encounter floor, arms using the nearby player's Action, and explodes after a short countdown. Arming consumes the Action so it does not also fire a character special.
- Removed overlapping native enemy collisions from coral cave encounters while preserving the intended room enemies. All three Nami encounters pass stomp, special and bubble checks.
- Removed obsolete midboss barrel sets; the unified dropped TNT is the active dynamite interaction. Holding Action after arming does not fire an extra special.
- Poison-ground enemy anchoring checks the full basic-enemy registry, including older enemy-type identifiers.

Earlier requested encounter arrangements retained:
Fred is 4/4 in Egypt; Michael Jordan is absent from the pyramid midbosses. The Dazed cottage has Bobby Hill and Michael Jordan, and Jordan's Morph Up unlock is after Dazed. Wonder Tweek and Call Girl are 4 HP; Tweek uses jump, special, TNT, then a final hit. Most other midbosses are 3 HP. Compact rooms retain the board's music; actual caves retain cave music.

Validation:
All 24 unique storyboard pickups were collected with local movement/jump/swim checks using existing geometry. Portal entry, barrier, exit-lock, return and world-width restoration checks include both jungle trips. Encounter checks exercised stomp, special, bubble and TNT damage, including Tweek's mixed sequence. Chuck's three-slice projectile attack was checked against a live target. These are focused gameplay checks, not a complete start-to-finish playthrough with every character.

See STORYBOARD_PLACEMENTS_v742.json, ENCOUNTER_AUDIT_v742.json and VALIDATION_v742.json for the detailed scope.
