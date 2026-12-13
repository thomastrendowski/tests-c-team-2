> Latest correction: Leroy Jenkins is a Morph-Up, not a regular playable character. See v848_Changes.md.

> Latest correction: Leroy Jenkins is a Morph-Up, not a regular playable character. See v848_Changes.md.

# The C-Team — Playtest Round 2

**Recorded:** November 1–2, 2026  
**Status:** Frozen? **No.** Open for additional findings.  
**Implementation:** Implemented in v847 following the request to do Round 2. See Round_2_Implemented.md.  
**Previous round:** Round 1 was implemented in v846; its changes are retained.

## Round 2 change list

### 1. Menu controller navigation
- In **Character Selection**, **Morph-Up Selection**, and **Level Selection** only, make **Jump** act as **Start / Confirm / Forward**.
- Make **Attack** act as **Back**.
- Do not change these buttons' behavior during normal gameplay.

### 2. Level selection confirmation sound
- Play a confirmation sound when a level is selected, so the selection is audible.
- Prefer the existing standard selection sound. If that is not available, reuse the sound played when a storyboard collectible is collected.

### 3. Stay Puft character selection sound
- Do not play Stay Puft's hurt sound on the character-selection screen.
- Instead reuse his existing entrance sound: **“It's the Stay Puft Marshmallow Man!”**

### 4. Bluey and Bingo unlock labels
- Their character-selection entries incorrectly say **Available from the Start**.
- Both unlock **after completing the McDonald's level** (believed to be Level 7; confirm actual board number).
- Ensure both the label and the saved unlock logic agree.

### 5. Starting roster, bosses, character unlocks, and Morph-Up unlocks

**Starting roster**
- Player chooses **6 characters**.
- Add **3 fixed starters** on top of those choices: **Lil Sebastian**, **Awesome-O**, and **Little Debbie**.
- Total available at the beginning: **9** (assuming the three fixed starters are not counted within the chosen six).
- Other characters identified below should unlock at their specified points, rather than being freely available from the start.

**Level-specific changes**

| Level / encounter | Boss and enemy changes | Reward |
| --- | --- | --- |
| Definitely Not Kansas | Make **Mrs. Butterworth** a midboss; keep **John Wick** as a boss. Remove **Snuffleupagus** from the boss lineup but introduce him as a regular enemy when the board transitions into color. | Mrs. Butterworth |
| Tokyo | **T-Rex** is a boss here. | T-Rex |
| Goomba Gauntlet | Replace **Donkey Kong** with **Kanye** and **Yoshi** as midbosses. | Kanye and Yoshi |
| Waterfall | Replace the existing midboss (identify in game files) with **Cruella**. Also add **Katniss** and **My Little Pony** as midbosses. Keep these early-stage bosses easy and vulnerable to **any hit**. | Cruella, Katniss, My Little Pony |
| Megazord encounter (level to verify) | Add **Oprah** as a midboss alongside **Megazord**. | Oprah |
| Shaqtis | Replace one **Fred Flintstone** instance with **Night King** as a midboss. | Night King **Morph-Up** |
| Pride Lands | Add **Forrest Gump** as a midboss with **Timon**. Set Forrest to **2/2 HP**, vulnerable to **any hit**. | Forrest Gump |

**Unlock feedback and consistency**
- Whenever **any playable character or Morph-Up** unlocks, show that character's **profile/dossier popup**.
- Play the character's **selection sound**, not their hurt sound, when the unlock popup appears.
- Apply to all unlocks, not only boss characters.
- Add the unlocked character to the correct roster and persist that unlock in save data.
- Audit all characters against the actual roster to identify any who are still unintentionally available at the start or have no unlock path. Do not assume the supplied list covers every character without checking.

### 6. Remove Yeti completely
- Remove the oddly rendered **Yeti** from the game, including character logic, attacks, animations, sprites, spawn references, and unused assets.
- Clean up any dependent references to avoid broken imports/spawns or errors.

### 7. Crocodile enemy walking sprite rendering
- Fix the **crocodile** enemy's walking sprites, which do not display/cycle correctly during gameplay, especially in the **Painting level**.
- Verify sprite loading, cropping, walking animation frames, sizing, and rendering.

### 8. Leroy Jenkins encounter and unlock
- Add **Leroy Jenkins** as an enemy **alongside Amy** in her encounter (verify exact level in game files).
- Defeating Leroy should unlock him for the playable roster, rather than having him available at the start.
- On unlock, display his profile popup and use his character-selection sound per change #5.

### 9. Catwoman supporting-cast sprite and combat replacement
- Replace all existing Catwoman sprites with the supplied **Catwoman_Crisp_2x(1).webp** sheet. Remove obsolete Catwoman sprite assets after checking their references.
- Keep Catwoman in **Supporting Cast**.
- In Gotham, she remains **stationary** and performs her whip attack. She does not patrol.
- **Special:** Whip attack, using **Motaro’s existing tail-whip sound**.
- **F attack:** Claw attack, using **Wolverine’s existing claw sound**.
- Set all supporting-cast ratings to **4 stars**, including special charges.
- Preserve clear frame crops, animation timing, and existing unrelated assets.
- This item belongs to **Round 2 only**. Do not implement it in the Round 1 game.

## Implementation notes
- The former implementation hold was superseded by the request to do Round 2.
- **Do not change Round 1** while working on Round 2 unless specifically requested.
- Before coding, verify uncertain board names/numbers, current midboss identities, audio asset paths, unlock data, and how the actual 6-pick + 3-starter flow works.
