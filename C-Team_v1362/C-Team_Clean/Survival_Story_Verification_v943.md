# Survival Story encounter verification

Survival v943 builds its enemy deck from the Story Mode factory entries below. It uses the original tick and draw routines. Survival supplies the arena floor, lane bounds, spawn grace and damage rules. A 12-enemy wave uses unique names and prefers the Lair variant for duplicate names when the arena is The Coon’s Lair.

| Story encounter | Factory | Renderer | Story attack |
| --- | --- | --- | --- |
| Waterfall / Meeko | Waterfall supporting actor | Waterfall actor renderer | Dash |
| Waterfall / Lakitu | Waterfall supporting actor | Waterfall actor renderer with cloud atlas crop | Alternating dash and ground pound |
| Waterfall / Wonder Woman | Waterfall supporting actor | Waterfall actor renderer | Wonder Woman enemy attack |
| Waterfall / Orko & Battle Cat | Waterfall supporting actor | Waterfall actor renderer | Magic shot |
| Waterfall / Super Bear | Waterfall supporting actor | Waterfall actor renderer | Punch |
| Waterfall / Pongo | Waterfall supporting actor | Waterfall actor renderer | Dash |
| Coonfriends street / The Coon | Coonfriends street actor | Coonfriends actor renderer | Dash |
| Coonfriends street / Fastpass | Coonfriends street actor | Coonfriends actor renderer | Dash |
| Coonfriends street / Mint-Berry Crunch | Coonfriends street actor | Coonfriends actor renderer | Mint shot |
| Coonfriends street / Mosquito | Coonfriends street actor | Coonfriends actor renderer | Ground pound |
| Coonfriends street / Human Kite | Coonfriends street actor | Coonfriends actor renderer | Ground pound |
| Coonfriends street / Toolshed | Coonfriends street actor | Coonfriends actor renderer | Ground pound |
| Coonfriends street / Mysterion | Coonfriends street actor | Coonfriends actor renderer | Dash |
| Coonfriends street / Tupperware | Coonfriends street actor | Coonfriends actor renderer | Container shot |
| The Coon’s Lair / Mysterion | Lair actor | Coonfriends actor renderer | Dash |
| The Coon’s Lair / Wonder Tweek | Lair actor | Room enemy renderer | Electric shot and alternating slam |
| The Coon’s Lair / Fastpass | Lair actor | Coonfriends actor renderer | Dash |
| The Coon’s Lair / Super Craig | Lair actor | Coonfriends actor renderer | Punch |
| The Coon’s Lair / The Coon | Lair actor | Coonfriends actor renderer | Dash |
| The Coon’s Lair / Call Girl | Lair actor | Room enemy renderer | Charge |
| The Coon’s Lair / Mosquito | Lair actor | Coonfriends actor renderer | Ground pound |
| Wherever Psyduck Lives / Lord Farquaad | Coonfriends actor factory used by the Dazed board | Coonfriends actor renderer | Dash |

## Verification scope

Automated checks exercised all 22 factory variants, dispatch to the original movement and render handlers, and the Survival damage and defeat adapter. They executed the original Coonfriends cast-start and Waterfall attack-selection routines with controlled inputs, including Lakitu’s dash and ground pound. The wave check confirmed 12 unique names, arena-based variant selection and exclusion of unadapted entries.

Browser rendering, end-to-end combat and co-op are pending. The current pool contains 18 unique enemy names across 22 source variants. Other v942 roster entries are excluded until their Story spawn and behavior can be reused. This includes Death Star’s boss encounter, Randy’s board event and Pizza Chef’s patrol-only encounter. Arena variety remains available, with the enemy pool drawn from the documented encounters above.
