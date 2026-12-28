# FlipClock Display and VM One

Edit the shared product pages in this project. The portfolio keeps the developer story. VMNorth supplies the studio header, footer, language selector, navigation and its own search metadata.

| Change | Source |
| --- | --- |
| Public versions, release dates, system requirements, trial duration, official links and preview versions | [catalog.ts](src/products/catalog.ts) |
| Product highlights and release notes in English, Russian, French and Spanish | [storyCopy.ts](src/products/storyCopy.ts) |
| Weather, Pro, plans, preview labels and device instructions | [clockCopy.ts](src/products/clockCopy.ts) |
| Screenshots, icons and demo video | [media.ts](src/products/media.ts) and [original media](src/assets/img/projects/) |
| Shared layout, image links, galleries and interactions | [ProductStory.tsx](src/products/ProductStory.tsx) |
| Shared styles | [ProductPage](src/pages/product/ProductPage.module.scss) and [VM One](src/pages/vmOne/VmOnePage.module.scss) |

Keep pending versions out of the public release fields. Match release notes to the version in the store. Preserve the source filenames when replacing screenshots and check their dimensions and captions. The price shown in a development screenshot is illustrative. Apple decides trial eligibility for each subscriber.

## Local workflow

1. Keep Portfolio and VMNorth side by side. Install the portfolio dependencies before synchronizing.
2. Run `npm run products:sync` here after changing product content. The development and build scripts also run this step at startup. For another directory use `npm run products:sync -- --to /path/to/VMNorth`.
3. Run `npm run products:check` to compare the generated modules, CSS and every asset without modifying files. A missing source or a mismatch fails the check. Use the same `-- --to` argument for a separate checkout.
4. Build both sites. Review the two portfolio routes and all four localized routes per product on VMNorth. Include the generated files in the studio release. A standalone studio build verifies its snapshot against its manifest, but cannot know if a different checkout contains newer files.

A running development server needs a new sync after source edits. The scripts do not contact App Store Connect, download uploads, publish websites or push commits.

## Portfolio navigation and developer notes

The App Store links on the cards remain direct downloads. The second action opens the local project page. Both return links point to the Projects section and follow the browser's Russian or English label. Keep personal development notes in `src/pages/product/DeveloperNotes.tsx`. The portfolio uses the studio's Manrope and Onest font files only on these overviews. When changing the studio fonts, update the matching files and license notices in `public/fonts` together.
