// All questions for /faq, grouped by topic. Each answer is 40–60 words and states only real business facts.
// The patch-category FAQs live in content/patches.ts and are shown on /embroidery-patch.
import type { Faq } from '@/lib/schema';

export const faqGroups: { id: string; title: string; faqs: Faq[] }[] = [
  {
    id: 'patch-types',
    title: 'Patch types',
    faqs: [
      { q: 'What are custom patches?', a: 'Custom patches are badges made to your own design, such as a logo, team crest or artwork, that attach to clothing, hats, bags and gear. At Prime Graphics we make them as embroidered, PVC, genuine leather, chenille or sublimation patches, in the size, shape and backing you choose.' },
      { q: 'What types of custom patches do you make?', a: 'We make five types: embroidered patches (stitched thread), PVC patches (moulded rubber), genuine leather patches (debossed or engraved), chenille patches (fluffy looped yarn) and sublimation patches (full-colour printed). Each can be made in a custom shape and size with an iron-on, sew-on, Velcro or adhesive backing.' },
      { q: 'Which patch type is best for my logo?', a: 'Bold logos with few colours look great embroidered. Logos with sharp details that need to be waterproof suit PVC. Simple marks for a premium label suit leather. Big letters and numbers suit chenille. Photos and gradients suit sublimation. Send us your logo and we will recommend the best type for free.' },
      { q: 'What is the difference between PVC and embroidered patches?', a: 'Embroidered patches are stitched with thread and have a soft, textured look. PVC patches are moulded from flexible rubber, so they are waterproof, show sharper fine details and can have raised 3D layers. Embroidery feels classic; PVC is tougher for outdoor and tactical use.' },
      { q: 'What is the difference between woven and embroidered patches?', a: 'We focus on embroidered, PVC, leather, chenille and sublimation patches. If you need very fine detail or small text that thread cannot show clearly, we usually suggest a sublimation (printed) or PVC patch instead. Tell us about your design and we will advise the closest option we make.' },
      { q: 'What are the best patches for hats?', a: 'The most popular hat patches are embroidered, leather and PVC. Leather patches give trucker caps a premium look, PVC suits outdoor and sports caps, and embroidered patches work on almost any hat. A size of about 2 to 3 inches suits most cap fronts; we confirm the right size in your quote.' },
      { q: 'Can you make custom morale patches?', a: 'Yes. Morale patches are usually made in PVC or embroidery with a Velcro (hook and loop) backing, so they attach to tactical vests, plate carriers, bags and caps. PVC morale patches are especially popular because they are waterproof, durable and show fine details clearly.' },
    ],
  },
  {
    id: 'backings',
    title: 'Backings',
    faqs: [
      { q: 'What patch backings do you offer?', a: 'We offer four backings: iron-on (heat-activated glue), sew-on (no glue, stitched in place), Velcro or hook and loop (removable), and adhesive or peel and stick (for short-term use). We can also combine backings, for example iron-on to hold a patch in place before it is sewn.' },
      { q: 'Which backing is best for hats?', a: 'Sew-on is the best backing for hats because it holds securely on curved, structured caps that are worn every day. Iron-on or heat-applied backing can work on flat cotton or polyester fronts. For leather hat patches, sewing is the most professional finish. We recommend the right option in your quote.' },
      { q: 'Are iron-on patches permanent?', a: 'Iron-on patches hold well on cotton and polyester when applied with enough heat and pressure, but they are not as permanent as sewing. For items washed often, such as uniforms and kids’ clothes, we recommend adding a few stitches around the edge or choosing a sew-on backing.' },
      { q: 'What is a Velcro (hook and loop) backing?', a: 'A Velcro backing puts the hook side on the back of the patch; the soft loop side is sewn onto the garment or bag. This lets you remove and swap patches whenever you like, which is why it is the standard for tactical, morale and uniform patches.' },
      { q: 'Can I iron a patch onto nylon or leather?', a: 'We do not recommend iron-on backing for nylon, leather or waterproof fabrics, because the heat can damage them and the glue may not bond. For these materials, choose a sew-on, Velcro or adhesive backing instead. Tell us what you will attach the patch to and we will advise.' },
      { q: 'How do I wash clothes with custom patches?', a: 'Turn the garment inside out and wash it on a gentle, cool cycle, then let it air dry. Avoid very hot water and tumble drying, which can soften iron-on glue over time. Sew-on and Velcro patches handle washing best; PVC patches can simply be wiped clean.' },
      { q: 'How do I apply an iron-on patch?', a: 'Place the patch where you want it, cover it with a thin cloth, and press firmly with a hot iron (no steam) for about 30 seconds. Turn the garment inside out and press the back as well. Let it cool completely before moving it. A heat press gives the strongest bond.' },
    ],
  },
  {
    id: 'ordering',
    title: 'Ordering and price',
    faqs: [
      { q: 'How do I order custom patches?', a: 'Send your logo, the patch type, size, quantity and backing through our quote form, by email to teamsupport@theprimegraphics.com or by phone. We reply with a free digital mockup and a quote. When you approve the mockup and pay, we produce your patches and ship them to you.' },
      { q: 'What is the minimum order for custom patches?', a: 'The minimum quantity depends on the patch type, size and design, so it is different for embroidered, PVC, leather, chenille and sublimation patches. We confirm the exact minimum for your order in your free quote. Ask us about the quantity you need.' },
      { q: 'How much do custom patches cost?', a: 'The price of custom patches depends on the patch type, size, number of colours, backing and quantity. Larger orders cost less per patch. Send your design and details through our quote form and we reply with a free, clear quote and a digital mockup.' },
      { q: 'How long does it take to make custom patches?', a: 'Production time depends on the patch type, size and quantity, and we confirm the timeline in your quote before you order. Once you approve your mockup, we keep you updated until your patches ship. If you have a deadline, tell us when you ask for a quote.' },
      { q: 'Do you offer bulk discounts?', a: 'Yes. The price per patch goes down as the quantity goes up, and we offer discounts on bulk orders for digitizing and vector files too. Tell us the quantity you need, or a few quantities to compare, and we will include prices in your free quote.' },
      { q: 'Can I order a sample before a large order?', a: 'Every order starts with a free digital mockup so you can check the design before production. For digitizing and vector work, your first simple order can be a free trial. For physical patch samples, ask us when you request a quote and we will tell you what is possible.' },
      { q: 'Can I reorder the same patches later?', a: 'Yes. Email us or use the quote form, mention your earlier order and tell us the new quantity and any changes. Reordering the same design is usually quicker, because the artwork and mockup are already approved.' },
      { q: 'Do you make patches for small businesses and individuals?', a: 'Yes. We make custom patches for small brands, start-ups, clubs, teams, events and individuals, as well as for larger companies. Tell us how many patches you need and what they are for, and we will suggest the patch type and quantity that make the most sense for your budget.' },
    ],
  },
  {
    id: 'artwork',
    title: 'Artwork and mockups',
    faqs: [
      { q: 'What artwork file do you need for custom patches?', a: 'A vector file such as AI, EPS, SVG or PDF is ideal, but a clear PNG or JPG is fine too. Even a sketch or photo works: we can redraw it for you. Include the colours you want, or Pantone codes if you have them, and the size you need.' },
      { q: 'Is the digital mockup really free?', a: 'Yes. Every custom patch order includes a free digital mockup that shows your design, colours, size, border and backing before production. You can ask for changes to the mockup, and we only start making your patches after you approve it.' },
      { q: 'Can you design a patch for me?', a: 'Yes. Send us your idea, a sketch, a photo or an existing logo and tell us what you want. Our design team turns it into patch artwork and shows it to you in a free digital mockup, so you can request changes before anything is made.' },
      { q: 'Can you match my brand colours?', a: 'Yes. Send your brand colours as Pantone (PMS) codes, HEX or RGB values, or a reference image. We match thread, PVC or print colours as closely as each material allows and show the colours in your mockup for approval.' },
      { q: 'What if my logo has small text or fine details?', a: 'Very small text and thin lines can be hard to stitch clearly. We may suggest making the patch a little larger, simplifying a detail, or choosing PVC or sublimation, which hold finer details. Your mockup shows exactly how it will look before you approve.' },
    ],
  },
  {
    id: 'shipping',
    title: 'Shipping and payment',
    faqs: [
      { q: 'Do you ship custom patches worldwide?', a: 'Yes. Prime Graphics ships custom patches worldwide, including the United Kingdom, United States, Canada, Australia, Ireland and Europe. Shipping cost and delivery time depend on your location and order size, and we include them in your quote.' },
      { q: 'Where is Prime Graphics based?', a: 'Prime Graphics is based at 5 Carlisle St, Soho, London W1D 3BJ, United Kingdom, and works with clients in the UK, USA and around the world. Most orders are handled online by email, phone or our quote form.' },
      { q: 'How can I pay?', a: 'We accept PayPal, and you can pay by debit or credit card through PayPal. Payment is requested after you approve your mockup and quote. PayPal keeps your card details private and works in most countries.' },
      { q: 'Which currencies do you accept?', a: 'Our digitizing and vector prices are listed in US dollars (USD). Patch quotes can be given in US dollars or British pounds (GBP). PayPal converts the amount for you if you pay in another currency.' },
      { q: 'How do I contact Prime Graphics?', a: 'Email teamsupport@theprimegraphics.com, call +44 7429 915781, or use the quote form on our contact page. We reply as quickly as possible with answers, a free mockup and a quote.' },
    ],
  },
  {
    id: 'digitizing',
    title: 'Digitizing and vector art',
    faqs: [
      { q: 'What is embroidery digitizing?', a: 'Embroidery digitizing is turning artwork, such as a logo, into a stitch file that an embroidery machine can read. The digitizer decides the stitch types, direction, density and order, so the design sews out cleanly on the fabric. Every design must be digitized before it can be embroidered.' },
      { q: 'How much does embroidery digitizing cost?', a: 'At Prime Graphics, left chest and hat embroidery digitizing costs $9–12 and jacket back digitizing costs $12–50, depending on size and detail. Small edits and revisions are free, and bulk orders get a discount.' },
      { q: 'How fast is your digitizing turnaround?', a: 'Digitizing and vector files are usually delivered in about 4 hours, or about 2 hours for rush orders. Complex jacket backs or very detailed artwork may take a little longer, and we tell you if so before we start.' },
      { q: 'Which embroidery file formats do you supply?', a: 'We supply EMB, DST, PDF and BMP/JPG as standard. Other machine formats such as PES, EXP, JEF and VP3 are available on request. Tell us your embroidery machine brand and we send the right file.' },
      { q: 'What is vector art conversion?', a: 'Vector art conversion means redrawing a raster image, like a blurry JPG or PNG logo, into clean vector shapes that can be scaled to any size without losing quality. Vector files are needed for screen printing, DTF, vinyl cutting, engraving and large signs.' },
      { q: 'Which vector file formats do you deliver?', a: 'We deliver vector art as AI, EPS, SVG, PDF and PNG files. Raster to vector conversion costs $9–12 and digital vector art costs $14–50, with free small edits and revisions.' },
      { q: 'Do you offer a free trial for digitizing or vector work?', a: 'Yes. Your first simple digitizing or vector order can be a free trial, so you can check our quality and turnaround before you pay. Send your artwork through the quote form and mention the free trial.' },
      { q: 'Do you make laser engraving designs?', a: 'Yes. We prepare black and white laser engraving designs and vector files for wood, metal, leather, glass and acrylic. Send your logo or idea and we create clean artwork ready for your laser machine.' },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.faqs);
