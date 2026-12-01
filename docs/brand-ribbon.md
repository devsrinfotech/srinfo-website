# Homepage brand ribbon

`src/components/BrandRibbon.astro` renders the ribbon immediately after the homepage hero. Edit the curated names in `src/data/brands.ts`. On 1 December 2026, the owner supplied a replacement list covering apparel, footwear and kitchen brands. The list mixes the categories throughout the loop and shows each brand once per pass.

The names identify examples of inventory SR Infotech considers buying. They do not establish customer relationships, brand partnerships, authorisation or endorsements. Keep this framed as buying interest and lot-by-lot review; do not turn it into a customer-logo strip or add brand affiliations to structured data.

Primary sources for names retained from the original list

- Louis Philippe, Van Heusen, Allen Solly and Peter England: [Aditya Birla Lifestyle Brands](https://www.ablbl.in/our-business-overview/).
- Flying Machine: [Arvind Fashions](https://www.arvindfashions.com/flying-machine/).
- Campus: [Campus Activewear milestones](https://www.campusactivewear.com/key-milestones).
- Sparx: [Relaxo brand catalogue](https://relaxofootwear.com/pages/brand-catalogue).
- Liberty: [Liberty Shoes company profile](https://www.libertyshoes.com/company-profile).

The ribbon uses local text, existing typography and CSS transforms, with no logos, remote assets or animation dependencies. The duplicated loop is hidden from assistive technology. The owner requested removal of the pause button before release; the ribbon scrolls continuously and pauses on pointer hover. Without JavaScript or with reduced motion, every name appears in a stationary wrapping list. Reduced-motion preference changes are respected during the visit.
