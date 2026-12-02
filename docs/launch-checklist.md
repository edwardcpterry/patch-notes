# Owner launch checklist

**Release status** · The site can be reviewed with its teaching notes and studio tools. Public sales require the approvals and checks below.

## Outstanding issues by priority

| Priority | Outstanding item | Evidence needed |
| --- | --- | --- |
| P0 · Production | Confirm the commercial domain, deploy the approved branch and verify HTTPS. | The approved domain loads the right build, canonical URLs, sitemap and social card. |
| P0 · Sales | Approve both full Logic Pro packs and the two public Lesson 1 ZIPs. Confirm the exact contents, supported software versions and advertised lesson information. | Each ZIP opens, its teaching files work, and the product page and receipt refer to the right pack. The samples and full packs are stored separately. |
| P0 · Sales | Confirm price and tax settings, enable the correct Payhip checkout and verify delivery end to end. | A verified order gives access to the correct full ZIP and sends a receipt. A signed-out visitor needs an order to access the paid files. |
| P0 · Public launch | Approve the public support address and customer-facing privacy, licence, delivery and refund wording. | The correct address and approved wording appear on the website and, where applicable, at checkout. |
| P1 · Devices and accessibility | Test the Studio on a physical iPad and Mac in Safari, including microphone and file handling. Run an assistive-technology check. | Playback, editing, accessibility and the file workflows work with the actual browsers and devices you intend to support. |
| P1 · Brand and catalogue | Approve the wordmark, colours, cover styling and use of labelled illustrations. Supply final pack previews if replacing the concept art. | Owner sign-off on the production desktop and mobile review, with matching approved visuals and descriptions. |

## Approval sequence

- [ ] **Brand and product accuracy.** Review Home, the two product pages, the sample pages and the publisher information. Check the final artwork, preview captions, six-lesson contents, file formats, software requirements and saved projects against the approved packs. Confirm the teaching scope and age guidance.
- [ ] **Downloads.** Put only the approved public Lesson 1 ZIPs in `downloads/free/` or on a public HTTPS file host. Set their links and contents in `resource-access.js`. Download both samples in a signed-out browser, open them and check that the labels and files match. Upload the two full paid ZIPs to their matching products in Payhip. [Commerce and downloads](commerce-and-downloads.md)
- [ ] **Legal and contact.** Supply the approved public support address and review the draft privacy, licence, delivery, terms and refund text. Check the provider’s customer-facing details and receipt wording against it. Keep passwords and private account details in the provider’s own interface.
- [ ] **Physical devices and accessibility.** In Safari on an iPad, try portrait and landscape, tap and hold, grid edits, live Play and Stop, delay and reverb tails, and WAV import and saving to Files. On a Mac, run the same paths in Safari with a real microphone, including allow and deny. Try VoiceOver navigation, 200% zoom and a keyboard-only pass. [Studio device checks](virtual-studio.md)
- [ ] **Domain and hosting.** Connect the approved Git branch to Netlify. Set the verified HTTPS base URL in production, then check the live navigation, fonts, clean and older URLs, robots, sitemap and social image. Keep review builds separate from the production domain. [Deployment](deployment.md)
- [ ] **Checkout and fulfilment.** In Payhip, confirm product, currency, price and applicable tax settings. The owner should approve any real payment test. Verify the receipt, download authorisation and final ZIP through the provider. Then set the approved public checkout URLs in `resource-access.js` and check both product links on the approved commercial domain. [Provider setup and delivery tests](commerce-and-downloads.md)

Record the browser/device, tested domain, Git commit and approval date when these checks are complete. The [local testing report](pre-launch-testing.md) documents the checks already run.
