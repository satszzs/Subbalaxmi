# Subbalaxmi — beagle companion

Created 29 December 2026. Original vector-style Canvas drawing in [jarvis.js](../../showcase/jarvis/jarvis.js), used for the animated desktop face, previews, mini companions and app icon. No reference photographs are redistributed. This is a stylised beagle, not an exact portrait of the owner's dog.

## References

- [American Kennel Club: Beagle](https://www.akc.org/dog-breeds/beagle/) — gentle, expressive companion character.
- [Dogbible: Beagle photographs and appearance](https://www.dogbible.com/en/breeds/beagle) — long floppy ears, soft brown eyes, and black, brown and white markings.

## Palette

| Colour | Hex | Use |
| --- | --- | --- |
| Deep brown | `#1B1613` | App background |
| Chocolate | `#241B17` | Panels / dark markings |
| Beagle tan | `#C88A4B` | Fur / secondary emphasis |
| Honey | `#E7B878` | Buttons, focus, highlights |
| Cream | `#FFF5E6` | Muzzle, blaze and primary text |
| Sage | `#8FAF99` | Collar |

[Design sheet](beagle-design.png) · [App icon master](app-icon-1024.png)

## Behaviour

- The assistant introduces herself simply as Subbalaxmi. Speech uses the existing local female Tara voice. Actual speech amplitude opens the beagle's mouth; blinking, eye direction, a gentle ear sway and a thinking head tilt remain animated.
- A soft bark follows a completed assistant task after a brief delay. Clicks and right-clicks do not trigger it. Occasional soft whines accompany interactions. The app Sound setting mutes the bark.
- Bark audio is an original generated 0.6-second clip, played locally at a quiet level. It is not a recording of the owner's dog.
- The internal look id `jarvis` remains for compatibility with existing settings; the default visual is a beagle.
- The beagle remains visible while the pet feature is enabled, walks when the pointer is still, and follows beside the moving pointer. She avoids the pointer target. On multiple connected displays, the app follows to the pointer display and visits another active display after 25 seconds idle. Walking pauses for replies, tasks, dragging, fullscreen games and reduced-motion settings. Explicit Hide remains available.
