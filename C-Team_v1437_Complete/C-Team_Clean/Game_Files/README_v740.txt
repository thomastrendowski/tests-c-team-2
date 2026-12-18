C-Team v740 — complete local test build
Extract all files, then open Start_Local_Test.html.

Wonka: all three factory guardians have 3 HP. Second guardian accepts specials correctly through protected health. All Wonkas are flagged as bosses so regular-enemy damage cannot prematurely mark them dead. Shared projectile registry includes active factory guardians. One hit removes one HP; health syncing preserves damage.
Michael Jordan: removed the old native encounter and recreated him as a shared-system pyramid midboss, using existing art and 3 HP. Stomps and attacks work through the same system as other room bosses.
Jungle: hollow trees now use separate-room capture/restore logic. Each room has a fixed camera, one continuous solid floor and no outdoor moving or hidden platforms. Clear enemies, then use Action/Down at an exit. Two sequential tree encounters. Dixie and Donkey Kong each have 3 HP. Crocodiles keep the clean transparent WebP walking frames.
Previous updates, including Ahsoka walking frames 2 and 4, preserved.

See VALIDATION_v740.json for targeted and local-file rendering checks.
