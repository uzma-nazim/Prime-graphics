// Work samples for the digital services (all photos come from the current website).
import { img } from '@/lib/images';

const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

const digitizingAlts = [
  'Embroidered military rank chevron with a Native American chief and eagle',
  'Embroidered astronaut skull helmet design on navy fabric',
  '“The Golden Burrito” embroidered logo with cactus and llama',
  'Embroidered bear wearing a ranger hat on a yellow background',
  'Embroidered pink flamingos with tropical leaves',
  'Embroidered “Lone Wolf” patch design with a snarling wolf',
  'Embroidered sports mascot head with a red bandana',
  'Embroidered butterfly with detailed wing colours on olive fabric',
];

// Samples 1–8 only: the old portfolio2/3/7/8 photos were copies of samples 2, 3, 7 and 8, so they are not repeated.
export const digitizingGallery = range(8).map((i) => img(`/assets/embroidery-digitizing-sample-${i}.png`, digitizingAlts[i - 1]));

const v = (i: number) => `/assets/vector/vector-art-sample-${i}.${i === 2 ? 'jpg' : 'png'}`;

/** Vector conversions: logos, emblems and badges redrawn as clean vectors. */
export const vectorGallery = [
  img(v(1), 'Vector art of a roaring lion wearing a gold crown inside an ornate frame'),
  img(v(3), 'Chicano-style vector illustration of a woman with a skull bandana, roses and revolver'),
  img(v(4), 'Aces logo vector: grim reaper holding a scythe in front of playing cards'),
  img(v(6), 'Vector clown skull with blue hat and red ruffle collar'),
  img(v(8), 'Round military-style emblem vector with a skull and snake'),
  img(v(10), 'G-1 Rhinos unit logo redrawn as a vector with a charging rhino'),
  img(v(12), 'Two koi fish in a circular Greek-key border, redrawn as vector art'),
  img(v(13), 'Venom Baseball team logo vector with a green snake on a baseball'),
];

/** Graphic design: t-shirt designs, illustrations, mascots and badges designed from scratch. */
export const graphicDesignGallery = [
  img(v(5), 'I Like Big Breakfasts and I Cannot Lie t-shirt design with a full breakfast illustration'),
  img(v(14), 'Badge design of a white wolf in front of mountains and a sunset'),
  img(v(2), 'Illustration of a black dragon and a white dragon fighting in the sky'),
  img(v(7), 'Cartoon monkey mascot wearing a Santa hat giving a thumbs up'),
  img(v(11), 'Cartoon raccoon eating a lollipop next to a tree stump'),
  img(v(9), 'Red skeleton line-art t-shirt graphic'),
];

export const engravingGallery = range(14).map((i) =>
  img(`/assets/vector/engraving/laser-engraving-design-${i}.png`, `Black and white laser engraving design ${i} prepared by Prime Graphics`)
);

export const featureImages = {
  turnaround: img('/assets/feature1.png', ''),
  revisions: img('/assets/feature2.png', ''),
  vector: img('/assets/feature3.png', ''),
  payment: img('/assets/feature4.png', ''),
  order: img('/assets/feature5.png', ''),
  processing: img('/assets/feature6.png', ''),
};

export const serviceImages = {
  digitizingCircle: img('/assets/embroidery-circle.png', 'Embroidery digitizing sample: a logo turned into an embroidered design'),
  vectorCircle: img('/assets/vector-circle.png', 'Raster to vector conversion sample of a logo'),
  engravingCircle: img('/assets/engraving-circle.png', 'Laser engraving design sample in black and white'),
  digitize: img('/assets/services/digitize.png', 'Colourful embroidered “Embrace Neurodiversity” design made from a digitized file'),
  digitizeOld: img('/assets/services/digitize-old.png', 'Embroidery digitizing example: artwork converted to a machine stitch file'),
  vectorArt: img('/assets/services/vector-art.png', 'Raster logo converted into a clean vector file'),
  engraving: img('/assets/services/engraving-designs.png', 'Laser engraving design artwork prepared by Prime Graphics'),
  videoGallery1: img('/assets/video-gallery1.png', 'Blue cross-stitch pattern design'),
  about: img('/assets/about.png', 'Collage of Prime Graphics work: patches, embroidery and vector illustrations'),
  factory: img('/assets/hero.jpg', 'Rows of multi-head embroidery machines in a patch production workshop'),
  team: img('/assets/about-bg.jpg', 'The Prime Graphics team in a meeting, reviewing client projects on laptops'),
  paypal: img('/assets/paypal-logo.png', 'PayPal'),
};
