export const categories = [
  {
    slug: 'apparel' as const, name: 'Apparel & fashion', short: 'Apparel', image: 'apparel',
    crmCategory: 'Apparel liquidation',
    cardDescription: 'End-of-season collections, excess size runs and bulk garment returns.',
    tag: 'SEASONAL · SURPLUS · RETURNS',
    imageAlt: 'Illustrative apparel warehouse intake with folded garments, bulk cartons and tall stocked pallet racks',
    title: 'A direct buyer for your brand’s surplus apparel.',
    description: 'Sell your brand’s surplus apparel, end-of-season garments and bulk returns directly to SR Infotech, with our own pickup logistics across India.',
    intro: 'SR Infotech buys surplus apparel, end-of-season garments and return lots directly from brands, retailers and ecommerce businesses. We work with your inventory, merchandising or warehouse team to review company-owned stock, with our own pickup logistics across India.',
    types: ['End-of-season collections', 'Overstock & excess size runs', 'Discontinued styles', 'Damaged-label stock', 'Customer return lots'],
    details: ['Stock-owning company and your role in the release', 'Style or SKU, sizes and colour mix', 'Quantity by size and condition', 'Tag and label condition', 'Stock location and representative photos'],
    note: 'A label issue and a garment defect are different things. Share both clearly so the lot can be assessed on its own merits.',
    faqs: [
      { question: 'What apparel stocklots can I sell to SR Infotech?', answer: 'Submit end-of-season garments, overstock, discontinued styles, damaged-label inventory or customer return lots for review. Include style, size, colour, quantity and known condition.' },
      { question: 'Can I submit a mixed size or colour lot?', answer: 'Yes. Share the available size and colour breakdown, along with the quantities and condition. We assess the commercial fit of the actual lot; an enquiry does not need a perfectly balanced size run.' },
    ],
  },
  {
    slug: 'footwear' as const, name: 'Footwear', short: 'Footwear', image: 'footwear',
    crmCategory: 'Footwear liquidation',
    cardDescription: 'Shoes, sandals and slippers. Bulk stocklots, size runs and customer returns.',
    tag: 'SURPLUS · SIZE RUNS · RETURNS',
    imageAlt: 'Illustrative footwear warehouse with matched shoe pairs, open bulk cartons and tall stocked pallet racks',
    title: 'Move your brand’s surplus footwear forward.',
    description: 'Direct bulk footwear buying for brands and retailers. Sell surplus shoes, sandals, slippers and return lots to SR Infotech, with pickup across India.',
    intro: 'SR Infotech buys bulk footwear stock directly from brands, retailers and ecommerce businesses. Your inventory or returns team can share company-owned shoes, sandals, slippers and return lots; our own logistics handles pickup of the agreed stock across India.',
    types: ['Casual, sports and formal shoe stocklots', 'Sandals and slippers in bulk', 'End-of-season and discontinued styles', 'Excess sizes and uneven size runs', 'Customer returns and packaging-damaged stock'],
    details: ['Stock-owning company and your role in the release', 'Brand, style or SKU, colour and labelled size system', 'Number of matched pairs by size; identify single shoes separately', 'Known wear, sole or upper damage and missing parts', 'Original box condition, stock location and representative photos'],
    note: 'Count footwear in matched pairs and state the size system shown on the product. Describe shoe condition separately from box damage. Any single shoes, mismatched pairs or known defects should be identified for review.',
    faqs: [
      { question: 'What footwear stocklots does SR Infotech buy?', answer: 'We review bulk shoes, sandals and slippers, including surplus stock, discontinued styles, excess size runs, ecommerce returns and packaging-damaged lots. Share the pair count, size mix, known condition and location so we can assess the lot.' },
      { question: 'Can I sell footwear with an uneven size run?', answer: 'Yes. Share the number of matched pairs in each labelled size and the size system used. We assess the commercial fit of the actual lot; acceptance and pricing are discussed directly.' },
      { question: 'How should I describe footwear returns or damaged boxes?', answer: 'Separate the condition of the footwear from the condition of its box. Disclose known signs of wear, sole or upper damage, missing parts and any unmatched shoes. Identify what has been checked and what remains unknown.' },
    ],
  },
  {
    slug: 'home-kitchen' as const, name: 'Home & kitchen', short: 'Home & kitchen', image: 'home-kitchen',
    crmCategory: 'Home and kitchen liquidation',
    cardDescription: 'Kitchenware, home essentials and discontinued ranges available in bulk.',
    tag: 'OVERSTOCK · CLEARANCE · OPEN-BOX',
    imageAlt: 'Illustrative kitchenware warehouse with cookware, open master cartons and pallet loads beneath tall racks',
    title: 'Make space for the next best seller.',
    description: 'Sell surplus home and kitchen inventory in bulk. SR Infotech buys household goods, kitchenware and return lots with pan-India pickup.',
    intro: 'SR Infotech buys bulk surplus home and kitchen inventory from brands and ecommerce businesses across India. Share your kitchenware, home essentials, discontinued ranges or return lots for review.',
    types: ['Kitchenware & cookware', 'Home essentials & furnishings', 'Discontinued product ranges', 'Packaging-damaged products', 'Overstock & return lots'],
    details: ['Product description, model and quantity', 'Materials, dimensions and set contents', 'Packaging, breakage or missing parts', 'Stock location and representative photos'],
    note: 'Identify incomplete sets and fragile items separately. Packaging damage should be described independently from damage to the product itself.',
    faqs: [
      { question: 'What home and kitchen surplus do you consider?', answer: 'We consider bulk kitchenware, cookware, home essentials and furnishings, including overstock, discontinued ranges and return lots. Share the product mix, quantities, known condition and location.' },
      { question: 'How should I describe incomplete or packaging-damaged sets?', answer: 'List the items in each set, identify missing or broken pieces and describe packaging damage separately from product damage. Photos and a clear unit count help us review the lot.' },
    ],
  },
  {
    slug: 'electronics' as const, name: 'Electronics', short: 'Electronics', image: 'electronics',
    crmCategory: 'Electronics liquidation',
    cardDescription: 'Overstock, open-box and untested return lots, reviewed for their commercial fit.',
    tag: 'SURPLUS · RETURNS · UNTESTED',
    imageAlt: 'Illustrative electronics receiving bay with bulk return cartons, sorting benches and stocked warehouse racks',
    title: 'Direct buying for your brand’s electronics surplus.',
    description: 'SR Infotech buys surplus electronics and return lots directly from brands and retailers, including suitable untested stock. Our own pickup across India.',
    intro: 'SR Infotech buys surplus electronics, open-box stock and commercially suitable untested return lots directly from brands and retailers. We review the lot with your inventory, returns or operations team, with our own logistics for agreed pickups across India.',
    types: ['Consumer electronics & accessories', 'Overstock & discontinued models', 'Open-box inventory', 'Tested customer returns', 'Untested electronics lots'],
    details: ['Stock-owning company and your role in the release', 'Brand, model, variant and quantities', 'Tested or untested status and known faults', 'Accessories, packaging and device locks', 'Stock location and representative photos'],
    note: 'Untested electronics are considered for purchase. Acceptance and pricing depend on the lot. Products discarded as e-waste require a separate route; this is an inventory buying service.',
    faqs: [
      { question: 'Do you buy untested electronics in bulk?', answer: 'Yes. SR Infotech considers untested electronics lots when the commercial fit works. Identify the models, quantities, known faults and stock location; acceptance and pricing are discussed directly.' },
      { question: 'What is the difference between open-box and untested stock?', answer: 'Open-box describes the packaging history. Untested means functionality has not been established by testing. An item can be both, so record packaging, test status, faults and missing accessories separately.' },
    ],
  },
  {
    slug: 'watches' as const, name: 'Watches', short: 'Watch', image: 'watches',
    badge: 'Newly launched',
    searchTitle: 'Surplus Watch Buyers in India',
    crmCategory: 'Watches liquidation',
    cardDescription: 'Bulk wristwatch overstock, discontinued models and ecommerce return lots.',
    tag: 'OVERSTOCK · CLEARANCE · RETURNS',
    imageAlt: 'Illustrative warehouse bench with boxed wristwatches and bulk cartons on racks',
    title: 'Sell your brand’s surplus watches in bulk.',
    description: 'SR Infotech buys bulk surplus wristwatches, discontinued models and watch returns directly from brands and retailers, with its own pickup logistics across India.',
    intro: 'SR Infotech buys surplus wristwatches directly from brands, retailers and ecommerce businesses across India. Share your available stock by model, quantity and condition. Our own logistics handles pickup of the agreed lot.',
    types: ['Surplus and end-of-season wristwatch inventory', 'Discontinued models and clearance stock', 'Ecommerce returns and open-box lots', 'Watches with damaged labels or outer packaging'],
    details: ['Stock-owning company and your role in the release', 'Brand, model or reference number and quantity by variant', 'Known working condition, battery status and visible damage', 'Boxes, spare links and other included items', 'Stock location and representative photos'],
    note: 'Separate product condition from packaging condition. If working or battery status is unknown, mark it as unknown in the stock list.',
    faqs: [
      { question: 'What watch stock can I sell to SR Infotech?', answer: 'We consider bulk wristwatch overstock, discontinued models, open-box stock and ecommerce returns. Tell us the model mix, quantities, known condition and stock location.' },
      { question: 'Can I submit a lot with mixed watch models or missing boxes?', answer: 'Yes. Break down the quantities by model or reference and list missing boxes, spare links or accessories separately from any known faults. We review each lot on its own merits.' },
    ],
  },
];

export const upcomingCategories = [
  {
    name: 'Large Appliances',
    badge: 'Coming soon',
    image: 'large-appliances',
    imageAlt: 'Illustrative warehouse with a refrigerator, washing machine, oven and split AC unit beside bulk cartons',
    cardDescription: 'Air conditioners (ACs), refrigerators, washing machines and ovens.',
  },
  {
    name: 'IT Assets',
    badge: 'Coming soon',
    image: 'it-assets',
    imageAlt: 'Illustrative warehouse bench with an open laptop, a rack server and a workstation tower beside cartons',
    cardDescription: 'Laptops, rack servers and workstation towers in bulk.',
  },
];

export type CategorySlug = (typeof categories)[number]['slug'];

export const solutions = [
  {
    slug: 'sell-excess-inventory', name: 'Surplus & overstock', icon: 'layers',
    title: 'Less stock standing still. More room to move.',
    description: 'Sell excess inventory, overstock and slow-moving stock in India. SR Infotech buys bulk lots from brands and ecommerce businesses.',
    intro: 'SR Infotech buys excess inventory directly from brands, retailers and ecommerce businesses. We discuss company-owned surplus with the team responsible for its release, with our own pickup logistics across India.',
    paragraphs: [
      ['When your stock outgrows your plan', 'An optimistic purchase order, a changed product range or a season that moved faster than expected can leave useful stock behind. Bring us the inventory your business is ready to sell in bulk.'],
      ['Work directly with the stock owner', 'Introduce your company and your role in inventory, operations or commercial approval. Share the available category, quantity, condition and location so we can review a purchase with the people responsible for the stock.'],
      ['From stock list to pickup', 'Our own logistics supports pickup across India. The offer, payment and collection details are agreed directly, so your team has a clear route forward.'],
    ],
    faqs: [
      { question: 'What is surplus inventory liquidation?', answer: 'Surplus inventory liquidation is the sale of excess or unwanted stock through an alternative buying channel. Here, it means a business selling bulk goods to SR Infotech; it does not mean closing or winding up the business.' },
      { question: 'How do I sell excess stock to SR Infotech?', answer: 'Start with the category, approximate quantity, known condition and location. We review the lot with your team and discuss the purchase terms and pickup arrangements directly.' },
    ],
  },
  {
    slug: 'ecommerce-returns', name: 'Ecommerce returns', icon: 'repeat',
    title: 'Give returned inventory a way forward.',
    description: 'Bulk ecommerce returns buying for brands and retail teams in India. Discuss your company’s apparel, footwear or electronics return lots with SR Infotech.',
    intro: 'SR Infotech buys bulk ecommerce returns directly from brands and retail businesses across India, including commercially suitable untested electronics. Your returns or warehouse team confirms the stock available; our own logistics handles pickup of the agreed lot.',
    paragraphs: [
      ['Returned doesn’t tell the whole story', 'A returned product may be unopened, open-box, incomplete, faulty or untested. Tell us what you know about the lot so we can assess the actual opportunity.'],
      ['A direct route for your returns team', 'Whether your company is clearing an accumulated lot or exploring a recurring buying relationship, identify the stock owner and the team that can approve release. Share the product categories, quantities and warehouse locations.'],
      ['Keep the operational details in the conversation', 'We discuss inspection needs, commercial terms and pickup with your team. Our logistics covers collection across India, with arrangements confirmed for the specific lot.'],
    ],
    faqs: [
      { question: 'Does a customer return mean the product is faulty?', answer: 'No. Customer return describes how the stock came back, not its current condition. Returned goods can be unopened, tested working, incomplete, faulty or untested. Disclose what is actually known about each group.' },
      { question: 'What should I send for a mixed ecommerce return lot?', answer: 'Send the product categories, approximate quantities, stock location and known condition groups. Mention whether you have a manifest or representative photos. Further details can be shared during the buying conversation.' },
    ],
  },
  {
    slug: 'damaged-label-stock', name: 'Damaged labels & packaging', icon: 'box',
    title: 'The label changed. The opportunity didn’t.',
    description: 'Sell damaged-label and packaging-damaged stock in bulk. SR Infotech reviews apparel, footwear, home, kitchen and electronics inventory across India.',
    intro: 'SR Infotech reviews company-owned damaged-label and packaging-damaged stock directly with brands and retail teams across India. Share the product mix, quantity and condition so we can discuss the purchase and pickup.',
    paragraphs: [
      ['Separate the product from its packaging', 'Show us whether the issue affects the label, outer box, inner packaging or the product itself. Clear photographs help us understand what your lot contains.'],
      ['Tell us about the restrictions', 'Share any applicable brand, channel or labelling requirements during the commercial discussion. These details belong in the agreed terms of the transaction.'],
      ['Put a practical next step in place', 'Send the category, approximate quantity and location. We assess the stock and discuss the purchase and pickup directly with your team.'],
    ],
    faqs: [
      { question: 'Can I sell stock with damaged labels or packaging?', answer: 'SR Infotech reviews bulk damaged-label and packaging-damaged stock in its buying categories. Describe the exact issue, quantity and location. Acceptance depends on the products, condition and commercial fit.' },
      { question: 'Is packaging damage the same as product damage?', answer: 'No. An affected outer box does not establish the condition of the product inside. Describe the label, outer packaging, product and any missing parts separately, using photos where available.' },
    ],
  },
];

export const faqs = [
  { question: 'What does SR Infotech buy?', answer: 'We buy bulk surplus stock, overstock, ecommerce returns, end-of-season inventory and damaged-label or packaging-damaged goods across apparel, footwear, home and kitchen, electronics and watches.' },
  { question: 'Who should contact SR Infotech about surplus stock?', answer: 'Our focus is direct buying from brands, retailers and ecommerce businesses that own the inventory. Inventory, warehouse, returns, supply-chain or commercial teams can introduce the lot and involve the person authorised to approve its sale.' },
  { question: 'Do you arrange pickup across India?', answer: 'Yes. SR Infotech has its own logistics for collecting goods across India. Pickup timing and arrangements are discussed for your specific lot.' },
  { question: 'Do you buy untested electronics?', answer: 'Yes, we consider untested electronics lots. Share the models, quantities, known condition and location. Acceptance and pricing depend on the specific lot and its commercial fit.' },
  { question: 'What are your minimum quantity and payment terms?', answer: 'Contact us with your stock details. We discuss quantities, pricing, payment and the other commercial terms directly with your team.' },
  { question: 'How do I get started?', answer: 'Introduce your company and your role, then share the category, approximate quantity, known condition and stock location through our enquiry form, phone, email or WhatsApp. Mention whether the lot is approved for release. We can arrange the next steps for sharing your stock list.' },
];
