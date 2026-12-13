# Survival Story encounters in v944

Survival adds Andy's Room patrols (Mr. Potato Head, Rex, Sporky), the Hollow Tree encounters (Dixie Kong & Rambi, Donkey Kong & Rambi, Crocodile), the Haunted Hollow Crypt encounters (Peter Venkman and Ray Stantz), and Bobby Hill’s Living Room. These use the original Story spawn definitions, enemy update and rendering routines.

Story bosses are eligible when the current Story assignment table names the encounter, the enemy has an implemented shared attack, and its Story actor factory supports the character's engine. Survival uses the Story setup, attack and draw code for those bosses. Their placement, ordinary arena movement between attacks and defeat rules are adapted to Survival. If a factory throws during preparation, Survival tries another Story encounter before starting the wave. Wave completion uses the number of successfully prepared enemies.

The test harness exercised the nine additional native definitions and the boss adapter with a Death Star fixture. Syntax and archive checks passed. There has been no complete browser playthrough. Board-scripted encounters that require their own scripted environment, bosses without a shared attack handler and other unadapted Story actors are outside the pool. Full Story roster parity is incomplete.
