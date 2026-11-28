# Claude handoff prompt

Use the files in this folder as the source of truth for the **debrief.** prototype.

The current app is already a static PWA. `index.html` is the active entry point and must remain visually faithful to the prototype. Preserve the Playfair Display and DM Sans typography, cream/cherry aura, iPhone-safe spacing, editorial hierarchy, custom iconography, animations, and all existing flows.

## Requested GitHub-ready work

1. Keep `index.html` at the repository root.
2. Verify every referenced CSS, JavaScript, manifest, service-worker, and icon path works from GitHub Pages.
3. Keep the site dependency-free unless a dependency is clearly necessary.
4. Preserve responsive behavior at iPhone widths and prevent content from sitting beneath the status area or bottom navigation.
5. Test the add-person flow, custom secret emoji selection, Discreet Mode, date scheduling, recap flow, calendar, availability, profile details, and notification settings.
6. Do not replace the editorial UI with a generic component library.
7. Update the service-worker cache version whenever shipped assets change.

## Privacy behavior that must not regress

- A secret emoji is mandatory when adding a person.
- Users may choose a suggested emoji or enter any emoji from their device keyboard.
- When Discreet Mode is enabled, the emoji replaces the person's name throughout the interface.
- Personal data should not be exposed in labels, previews, reminders, or notifications while Discreet Mode is active.

## Production next steps

If converting this prototype into a real application, propose the persistence and authentication architecture before implementing it. Treat names, phone numbers, photos, notes, and recaps as sensitive personal data. Do not add analytics or third-party data sharing without explicit approval.

