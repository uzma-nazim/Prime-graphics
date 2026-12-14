// Content for the five patch categories on /embroidery-patch (one section each).
// Text is written answer-first (AEO): each section opens with a direct 2–3 sentence answer.
// Facts follow src/lib/site.ts: never state an exact minimum quantity or production days.
import { img, type Img } from '@/lib/images';
import type { Faq } from '@/lib/schema';
import type { PatchTypeId } from '@/lib/site';

export type PatchCategory = {
  id: PatchTypeId;
  h2: string;
  keyword: string;
  formValue: string;
  answer: string;
  whatIsQ: string;
  whatIsA: string[];
  bestFor: string[];
  industries: string[];
  options: { label: string; value: string }[];
  feature: Img;
  gallery: Img[];
  faqs: Faq[];
};

const E = '/assets/embroideryPatch';

export const patchCategories: PatchCategory[] = [
  {
    id: 'embroidered-patches',
    h2: 'Custom Embroidered Patches',
    keyword: 'custom embroidered patches',
    formValue: 'Embroidered patches',
    answer:
      'Custom embroidered patches are logos or designs stitched with thread onto a twill backing, then finished with a border and a backing of your choice. They are the classic patch: durable, textured and ideal for hats, uniforms, jackets and team wear. Send your logo and we reply with a free digital mockup and quote.',
    whatIsQ: 'What is an embroidered patch?',
    whatIsA: [
      'An embroidered patch is made by an embroidery machine that sews your design, colour by colour, onto a strong twill fabric. The stitched surface gives the patch its raised, textured look and makes it last through washing and daily wear.',
      'Because every detail is made of thread, embroidered patches suit bold logos, lettering and badges best. Very fine details, small text or photo-like gradients are often better as sublimation (printed) or PVC patches, and we will tell you honestly which one fits your design.',
    ],
    bestFor: ['Hats and caps (custom patch hats)', 'Work uniforms and corporate wear', 'Jackets, vests and hoodies', 'Club, school and team badges', 'Brand merchandise and giveaways'],
    industries: ['Clothing brands', 'Security and law enforcement', 'Sports teams and clubs', 'Schools and scouts', 'Restaurants and hospitality', 'Events and charities'],
    options: [
      { label: 'Sizes', value: 'Made to your size, from small hat patches to large jacket back patches. Tell us the width and height in inches or centimetres.' },
      { label: 'Shapes', value: 'Circle, square, rectangle, shield or any custom shape cut to the outline of your design.' },
      { label: 'Borders', value: 'Merrow (overlocked) border for round and simple shapes, satin stitch (heat-cut) border for detailed custom shapes.' },
      { label: 'Backings', value: 'Iron-on, sew-on, Velcro (hook and loop) or adhesive (peel and stick).' },
      { label: 'Coverage', value: 'Full embroidery coverage, or partial coverage that lets the twill colour show through.' },
    ],
    feature: img(`${E}/patches/custom-embroidered-santa-skull-patch.jpg`, 'Custom embroidered Santa skull patch with candy canes, cut to shape and made by Prime Graphics'),
    gallery: [
      img(`${E}/patches/custom-embroidered-patch-1.png`, 'Embroidered racing logo patch with chequered flags on white twill'),
      img(`${E}/patches/custom-embroidered-patch-3.png`, 'Custom-shaped embroidered leopard patch with satin-stitch edge'),
      img(`${E}/patches/custom-embroidered-patch-4.png`, 'Black embroidered band logo patch with yellow lettering and face'),
      img(`${E}/patches/custom-embroidered-patch-5.png`, 'Heart-shaped embroidered pizza patch with “Heartburn” banner'),
      img(`${E}/patches/custom-embroidered-patch-6.png`, 'Gold star-shaped embroidered security agency badge patch'),
      img(`${E}/patches/custom-embroidered-patch-7.png`, 'Round embroidered space mission patch with merrow border'),
      img(`${E}/patches/custom-embroidered-patch-8.png`, 'Round embroidered portrait patch with detailed thread shading'),
      img(`${E}/patches/custom-embroidered-patch-9.png`, 'Round embroidered rainbow and sun patch with “Yikes!” lettering'),
      img(`${E}/embroidery-patch-old.png`, 'Embroidered “Greatness” chenille-style letter patch on a jacket'),
      img(`${E}/embroidery-patches1.png`, 'Embroidered pet portrait patch of two small dogs'),
    ],
    faqs: [
      { q: 'What is the best backing for embroidered patches on hats?', a: 'For most caps we recommend sew-on or a professional heat-applied (iron-on) backing. Sewing is the most secure choice for structured hats that are worn every day. Iron-on works well on flat cotton or polyester fronts. Tell us your hat type and we will suggest the best backing in your quote.' },
      { q: 'Can you make embroidered patches from my logo?', a: 'Yes. Send your logo as an image or vector file and we digitize it into a stitch file, then make a free digital mockup so you can see the patch before production. If small details will not stitch clearly, we suggest a simple change or a different patch type before you approve anything.' },
      { q: 'How long do custom embroidered patches last?', a: 'Embroidered patches are made from strong twill and polyester thread, so they keep their colour and shape through regular wear and washing. Sew-on patches last the longest. For iron-on patches, washing inside out on a gentle cycle helps the adhesive stay strong for longer.' },
      { q: 'What is the difference between a merrow border and a satin stitch border?', a: 'A merrow border is a thick, rounded overlock edge that wraps around the patch. It suits circles, squares and other simple shapes. A satin stitch (heat-cut) border is a flat stitched edge that follows any custom outline, so it is used for detailed or unusual shapes.' },
    ],
  },
  {
    id: 'pvc-patches',
    h2: 'Custom PVC Patches',
    keyword: 'custom pvc patches',
    formValue: 'PVC (rubber) patches',
    answer:
      'Custom PVC patches are moulded from soft, flexible PVC (rubber) in layers, so your logo gets sharp edges, bright colours and a 3D raised look. They are waterproof and very hard-wearing, which makes them a favourite for tactical gear, outdoor brands, hats and bags. Most PVC patches are finished with a Velcro (hook and loop) or sew-on backing.',
    whatIsQ: 'What is a PVC patch?',
    whatIsA: [
      'A PVC patch (also called a rubber patch) is made by filling a custom mould with liquid PVC, one colour at a time, and then curing it. Each colour can sit at a different height, which gives PVC patches their crisp, layered 3D effect.',
      'PVC does not fray, fade or soak up water. That makes it ideal for morale patches, outdoor and marine gear, work wear and any patch that has to survive rain, mud and sunlight.',
    ],
    bestFor: ['Tactical and morale patches with Velcro backing', 'Hats, beanies and caps', 'Backpacks, bags and outdoor gear', 'Work wear and safety uniforms', 'Brand merchandise and keyrings'],
    industries: ['Outdoor and adventure brands', 'Military, police and first responders', 'Airsoft and paintball teams', 'Motor clubs and car brands', 'Fitness and gym brands'],
    options: [
      { label: 'Sizes', value: 'Made to your size, from small hat and shoulder patches to large back patches.' },
      { label: 'Shapes', value: 'Any custom shape, plus circle, square, rectangle and shield.' },
      { label: 'Edges', value: 'Raised rim around the edge, flat die-cut edge, or a stitched channel for sewing.' },
      { label: 'Effects', value: '2D flat layers or 3D raised, rounded layers.' },
      { label: 'Backings', value: 'Velcro (hook and loop), sew-on, adhesive (peel and stick) or iron-on.' },
    ],
    feature: img(`${E}/pvc/custom-pvc-patch-camping-moon-on-wood.jpg`, 'Custom PVC patch shaped like a crescent moon with a camping tent, campfire and mountains in raised rubber layers'),
    gallery: [
      img(`${E}/pvc/custom-pvc-patches.jpg`, 'Liquid PVC being poured into patch moulds during production'),
      img(`${E}/pvc/custom-pvc-patch-1.png`, 'Black PVC rubber patch with red wings and “Fashion 1988 Classic” text'),
      img(`${E}/pvc/custom-pvc-patch-2.png`, 'Green PVC morale patch with frog skeleton and “So you wanna be a frogman” text'),
      img(`${E}/pvc/custom-pvc-patch-3.png`, 'Shield-shaped red and black PVC squad patch with raised rim'),
      img(`${E}/pvc/custom-pvc-patch-4.png`, 'Crescent moon PVC patch with tent, campfire and mountains'),
      img(`${E}/pvc/custom-pvc-patch-5.png`, 'Olive and yellow PVC “Military Spouse” patch with chevron'),
      img(`${E}/pvc/custom-pvc-patch-6.png`, 'Custom-shaped blue PVC motorcycle patch'),
      img(`${E}/pvc/custom-pvc-patch-7.png`, 'Custom-shaped red PVC off-road jeep patch'),
    ],
    faqs: [
      { q: 'Are PVC patches waterproof?', a: 'Yes. PVC patches are made from a soft rubber material that does not absorb water, so they will not fray, shrink or lose colour in rain, sweat or washing. That is why they are popular for outdoor gear, boats, tactical kit and work wear that is used in all weather.' },
      { q: 'Which backing is best for PVC patches?', a: 'Velcro (hook and loop) is the most popular backing for PVC patches because it lets you swap patches on vests, bags and caps. Sew-on is best for a permanent fix, and adhesive works for display or light use. Heat-pressing PVC is possible but needs care, so we advise you in your quote.' },
      { q: 'What is the difference between 2D and 3D PVC patches?', a: 'In a 2D PVC patch every colour layer is flat, like a clean printed badge. In a 3D PVC patch some parts are raised and rounded, so faces, letters or objects stand out with real depth. 3D moulding shows fine details beautifully and gives the patch a premium feel.' },
      { q: 'Can PVC patches be used as morale patches?', a: 'Yes. Custom morale patches are one of the most common uses for PVC. With a hook and loop (Velcro) backing they attach to tactical vests, plate carriers, backpacks and caps, and they handle rough outdoor use far better than fabric patches.' },
    ],
  },
  {
    id: 'leather-patches',
    h2: 'Custom Leather Patches',
    keyword: 'custom leather patches',
    formValue: 'Genuine leather patches',
    answer:
      'Custom leather patches are cut from genuine leather and branded with your logo by debossing, embossing or laser engraving. They give hats, jeans, jackets and bags a premium, timeless look that gets better with age. Leather patches are usually sewn on or attached with a strong adhesive backing.',
    whatIsQ: 'What is a leather patch?',
    whatIsA: [
      'A leather patch is a piece of genuine leather cut to shape and marked with your design. Debossing presses the logo into the leather, embossing raises it, and laser engraving burns a fine, darker mark into the surface.',
      'Leather patches suit simple, strong logos and text. They are a top choice for leather patches for hats, denim brands and workwear labels, because they look premium and last for years.',
    ],
    bestFor: ['Leather patches for hats and trucker caps', 'Jeans, denim jackets and workwear labels', 'Bags, wallets and accessories', 'Premium brand and product labels', 'Corporate gifts'],
    industries: ['Clothing and denim brands', 'Hat and cap brands', 'Outdoor and lifestyle brands', 'Craft breweries and restaurants', 'Leather goods makers'],
    options: [
      { label: 'Sizes', value: 'Made to your size; small hat patches and larger label patches are both possible.' },
      { label: 'Shapes', value: 'Rectangle, circle, square, shield, hexagon or a custom cut shape.' },
      { label: 'Branding', value: 'Debossed, embossed or laser engraved logo.' },
      { label: 'Edges', value: 'Stitched edge for a classic look, or a clean cut edge.' },
      { label: 'Backings', value: 'Sew-on or adhesive; iron-on and Velcro on request.' },
    ],
    feature: img(`${E}/leather/custom-leather-patch-3.png`, 'Genuine leather patch with a debossed brand logo and stitched edge'),
    gallery: [
      img(`${E}/leather-patch.png`, 'Selection of custom leather patches in different shapes for clothing labels'),
      img(`${E}/leather/custom-leather-patch-1.png`, 'Embossed leather logo patch in dark brown leather'),
      img(`${E}/leather/custom-leather-patch-2.png`, 'Tan leather clothing label patch with debossed script logo'),
      img(`${E}/leather/custom-leather-patch-4.png`, 'Round debossed monogram logo in brown leather'),
      img(`${E}/leather/custom-leather-patch-5.png`, 'Shield-shaped tan leather hat patches with engraved logo'),
      img(`${E}/leather/custom-leather-patch-6.png`, 'Round leather patch with laser-engraved mountains and trees'),
      img(`${E}/leather/custom-leather-patch-7.png`, 'Light leather label patches with debossed brand names'),
    ],
    faqs: [
      { q: 'Are your leather patches real leather?', a: 'Yes. Our leather patches are made from genuine leather, not faux or PU leather. Genuine leather feels softer, holds a debossed or engraved logo cleanly and develops a natural patina over time, which is why brands choose it for premium hats, denim and accessories.' },
      { q: 'How do you attach leather patches to hats?', a: 'Leather patches for hats are usually sewn on around the edge, which is the most secure and professional finish. For quick or low-volume jobs, a strong adhesive backing can be heat-pressed onto the cap. We recommend the right method for your hat style in your quote.' },
      { q: 'What is the difference between debossed and laser engraved leather patches?', a: 'Debossing uses a custom metal die to press your logo into the leather, leaving a clean recessed mark. Laser engraving burns the design into the surface, giving darker, very fine lines that suit detailed logos and small text. Both look premium; we help you choose based on your design.' },
    ],
  },
  {
    id: 'chenille-patches',
    h2: 'Custom Chenille Patches',
    keyword: 'custom chenille patches',
    formValue: 'Chenille patches',
    answer:
      'Custom chenille patches are made from soft, raised yarn loops that feel like a towel, usually on a felt base with an embroidered outline. They are the classic choice for varsity and letterman jackets, but they also look great on hoodies, sweatshirts and streetwear. Chenille works best for bold letters, numbers and simple shapes.',
    whatIsQ: 'What is a chenille patch?',
    whatIsA: [
      'A chenille patch is made with a special machine that loops thick yarn through a felt base, creating a fluffy, 3D texture. The chenille areas are usually outlined with flat embroidery so the edges look sharp and clean.',
      'The word “chenille” means caterpillar in French, after the fuzzy texture. Because the yarn is thick, chenille suits large letters, numbers, mascots and bold logos rather than tiny details.',
    ],
    bestFor: ['Varsity and letterman jackets', 'Hoodies and sweatshirts', 'Streetwear and fashion brands', 'School, college and sports letters', 'Mascots and team numbers'],
    industries: ['Schools and universities', 'Sports teams and cheer squads', 'Streetwear and fashion brands', 'Fraternities and societies', 'Merchandise and events'],
    options: [
      { label: 'Sizes', value: 'Chenille looks best at medium to large sizes; tell us your size and we confirm the details in your quote.' },
      { label: 'Shapes', value: 'Letters, numbers, mascots or any custom outline.' },
      { label: 'Base and border', value: 'Felt base in your colour, with a felt edge, satin stitch or merrow border.' },
      { label: 'Details', value: 'Chenille texture combined with flat embroidery for outlines and fine parts.' },
      { label: 'Backings', value: 'Sew-on (the classic for letterman jackets), iron-on or adhesive.' },
    ],
    feature: img(`${E}/chenille/custom-chenille-patch-be-the-best.jpg`, 'Custom chenille patch with orange “Be the Best” script lettering on a black felt base'),
    gallery: [img(`${E}/chenille/custom-chenille-patch-be-the-best.jpg`, 'Orange chenille “Be the Best” script patch with black felt border')],
    faqs: [
      { q: 'What are chenille patches used for?', a: 'Chenille patches are best known for varsity and letterman jackets, where they show school letters, numbers and mascots. Today they are also popular on hoodies, sweatshirts, caps and streetwear, because the soft, fluffy texture stands out and feels premium.' },
      { q: 'Can chenille patches be ironed on?', a: 'Yes, chenille patches can have an iron-on backing, which is handy for quick application on hoodies and sweatshirts. For letterman jackets and items that are washed often, sewing is still the most durable option. Many people use both: the iron-on backing holds the patch in place, then stitching around the edge makes it permanent.' },
      { q: 'What is the difference between chenille and embroidered patches?', a: 'Embroidered patches use flat stitches that create a smooth, detailed surface. Chenille patches use thick looped yarn that stands up from a felt base, so they look fluffy and 3D. Embroidery is better for small details; chenille is better for big, bold letters and shapes.' },
    ],
  },
  {
    id: 'sublimation-patches',
    h2: 'Custom Sublimation Patches',
    keyword: 'custom sublimation patches',
    formValue: 'Sublimation (printed) patches',
    answer:
      'Custom sublimation patches are printed patches: your design is printed in full colour and fused into a smooth fabric surface with heat. They reproduce photos, gradients and very fine details that thread cannot, with no limit on the number of colours. A merrow or stitched border gives them the finished look of a classic patch.',
    whatIsQ: 'What is a sublimation patch?',
    whatIsA: [
      'Sublimation is a printing method where special ink turns into a gas under heat and bonds with the polyester fabric of the patch. The colours become part of the fabric, so they do not crack or peel like a printed sticker.',
      'Because there is no stitching on the face, sublimation patches are perfect for photographs, landscapes, detailed artwork, small text and colour gradients, and they stay thin and flat.',
    ],
    bestFor: ['Photos and detailed artwork', 'Designs with many colours or gradients', 'Event, travel and souvenir patches', 'Team and club patches with small text', 'Large quantities with consistent colour'],
    industries: ['Events, races and festivals', 'Travel and tourism', 'Clubs and associations', 'Schools and charities', 'Promotional merchandise'],
    options: [
      { label: 'Sizes', value: 'Made to your size; fine details stay sharp even on small patches.' },
      { label: 'Shapes', value: 'Circle, square, rectangle, shield or custom cut.' },
      { label: 'Borders', value: 'Merrow border or heat-cut / satin stitch edge.' },
      { label: 'Colours', value: 'Full colour, including photos and gradients.' },
      { label: 'Backings', value: 'Iron-on, sew-on, Velcro (hook and loop) or adhesive.' },
    ],
    feature: img(`${E}/sublimation/custom-sublimation-patch-mountain-landscape.png`, 'Round custom sublimation patch with a full-colour mountain valley photo and a merrow border'),
    gallery: [img(`${E}/sublimation/custom-sublimation-patch-mountain-landscape.png`, 'Full-colour printed mountain landscape sublimation patch with green and orange border')],
    faqs: [
      { q: 'Are sublimation patches the same as printed patches?', a: 'Yes. Sublimation patches are a type of printed patch. The design is printed with sublimation ink and then fused into polyester fabric with heat, so the colours become part of the material. That makes them more durable than surface prints that sit on top of the fabric.' },
      { q: 'When should I choose sublimation instead of embroidery?', a: 'Choose sublimation when your design has a photo, gradients, many colours or very small text that thread cannot show clearly. Choose embroidery when you want a raised, textured look and your logo is bold and simple. We can show you both options in your free mockup.' },
      { q: 'Do sublimation patches fade when washed?', a: 'Sublimation ink bonds into the polyester fibres instead of sitting on top, so the print resists cracking, peeling and fading in normal washing. Washing inside out on a gentle cycle and avoiding very high heat will keep the colours bright for longer.' },
    ],
  },
];

/** Comparison of all five patch types (shown as a table on /embroidery-patch and reused in blog posts). */
export const comparison = {
  columns: ['Embroidered', 'PVC', 'Leather', 'Chenille', 'Sublimation'],
  rows: [
    { label: 'Material', values: ['Thread on twill', 'Moulded soft PVC rubber', 'Genuine leather', 'Looped yarn on felt', 'Printed polyester'] },
    { label: 'Look and feel', values: ['Raised, textured stitches', 'Bright, 3D raised layers', 'Premium, natural', 'Soft, fluffy, 3D', 'Smooth and flat'] },
    { label: 'Best detail', values: ['Bold logos, lettering', 'Sharp lines, small parts', 'Simple logos, text', 'Big letters, numbers', 'Photos, gradients, tiny text'] },
    { label: 'Waterproof', values: ['No', 'Yes', 'Water-resistant', 'No', 'No'] },
    { label: 'Popular backings', values: ['Iron-on, sew-on, Velcro', 'Velcro, sew-on', 'Sew-on, adhesive', 'Sew-on, iron-on', 'Iron-on, sew-on'] },
    { label: 'Great for', values: ['Hats, uniforms, jackets', 'Tactical gear, bags, hats', 'Hats, denim, bags', 'Letterman jackets, hoodies', 'Events, photos, souvenirs'] },
  ],
};

/** Backing options (table on /embroidery-patch and /faq). */
export const backingTable = [
  { name: 'Iron-on', how: 'A heat-activated adhesive layer; apply with an iron or heat press.', best: 'Cotton and polyester shirts, hoodies, flat cap fronts, quick application.', note: 'Not for nylon, leather or waterproof fabrics.' },
  { name: 'Sew-on', how: 'No adhesive; the patch is stitched around the edge.', best: 'Hats, jackets, uniforms and anything washed often.', note: 'The most permanent option.' },
  { name: 'Velcro (hook and loop)', how: 'Hook side on the patch, loop side sewn onto the garment.', best: 'Tactical vests, morale patches, bags, swapping patches.', note: 'The loop side is sewn onto the garment or gear.' },
  { name: 'Adhesive (peel and stick)', how: 'A sticky backing; peel off the paper and press on.', best: 'Events, short-term use, display and packaging.', note: 'Not designed for washing.' },
];
