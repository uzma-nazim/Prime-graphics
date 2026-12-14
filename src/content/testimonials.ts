// Client testimonials (all 5-star).
// Shown with a Google icon and 5 stars on the cards. No review/rating schema on our own site (Google's rules).
// avatar: 'm' = male icon, 'f' = female icon, 'biz' = business icon.
export type Avatar = 'm' | 'f' | 'biz';
export const testimonials: { name: string; text: string; avatar: Avatar }[] = [
  { name: 'Emmanuel', text: 'Excellent work every time! Fast turnaround, great communication, and always willing to make adjustments when needed. Highly recommend!', avatar: 'm' },
  { name: 'Ro', text: 'Great quality work and very quick service. They always pay attention to the details and deliver exactly what I need. Highly recommend!', avatar: 'm' },
  { name: 'Ro', text: 'Very professional and easy to work with. The vector files always come out clean and ready for production. Great service!', avatar: 'm' },
  { name: 'Price Pyburn', text: 'Prime Graphics & Embroidery services has great customer service, turn around time and costs!', avatar: 'm' },
  { name: 'Brian DiSarro', text: 'These are my go to guys for digitizing and vectorizing. Super quick, responsive and turn around time is lightning quick. Will recommend them every time.', avatar: 'm' },
  { name: 'Jon Lesher', text: 'Always do phenomenal work and make revisions when things don’t match up.', avatar: 'm' },
  { name: 'Rachel Kay', text: 'Great quality work and very fast turnaround times! Highly recommend!', avatar: 'f' },
  { name: 'Tyler Poor', text: 'Prime Graphics has always done a great job vectorizing my sketches for laser projects. Very reasonable prices as well!', avatar: 'm' },
  { name: 'Richard Garcia', text: 'Some of the fast best services ever here. You can’t go wrong with using them. They always help us in the pinch.', avatar: 'm' },
  { name: 'Drew Penzkover', text: 'I’ve had Prime do all my vector hat patch files, they always turn out perfect! They are more than helpful making changes as well. Now they also do my DTF files. Highly recommend!', avatar: 'm' },
  { name: 'Michael Miranda', text: 'Used them several times in the past few months with great results. Give them a try, you won’t be disappointed.', avatar: 'm' },
  { name: 'James Anderson', text: 'Great fast service. Excellent work.', avatar: 'm' },
  { name: 'Jonathan Lugo', text: 'Fast and great service at a decent price. Definitely worth it. Recommended to anyone that needs a great digitalization and fast turnaround.', avatar: 'm' },
  { name: 'Tiffany Resendez', text: 'Recommend Prime Graphics, their turn around time is so fast and work is amazing.', avatar: 'f' },
  { name: 'Jared Ellevold', text: 'I’ve been using Prime Graphics guys for over two years and each time they deliver amazing results! The communication is fast and extremely easy. They truly helped me get my business off the ground and up and running as I wasn’t needing to spend hours in front of my computer. Instead, I was out in front of my customers. Thank you Prime Graphics and Design Services.', avatar: 'm' },
  { name: 'Sandman Cnc', text: 'If you want quality and speed combined and topped off with amazing quality work hit these guys up! Very responsive and very affordable!', avatar: 'biz' },
  { name: 'Brian', text: 'Consistently great work! Clean vectors, quick turnaround, and excellent customer service. Definitely recommend them for design and vector work.', avatar: 'm' },
];

const by = (n: string) => testimonials.find((t) => t.name === n)!.text;

// Review videos. placeholder: true = a stand-in copy until the real client video is uploaded.
// Placeholders are left out of the video schema so search engines only see real videos.
// To swap a video: replace the .mp4 (and poster .jpg) file with the same name, then set placeholder to false.
export type ReviewVideo = { id: string; name: string; src: string; poster: string; quote: string; label?: string; title: string; description: string; duration: string; uploadDate: string; placeholder?: boolean };

export const reviewVideos: ReviewVideo[] = [
  {
    id: 'brian',
    name: 'Brian',
    src: '/assets/review/r1.mp4',
    poster: '/assets/review/posters/brian-review-video-poster.jpg',
    quote: by('Brian'),
    title: 'Client video: custom PVC patches unboxed',
    description: 'Brian, a Prime Graphics client, unboxes and shows his finished custom PVC patches.',
    duration: 'PT56S',
    uploadDate: '2026-11-12',
  },
  {
    id: 'drew',
    name: 'Drew',
    src: '/assets/review/r3.mp4',
    poster: '/assets/review/posters/drew-review-video-poster.jpg',
    quote: by('Drew Penzkover'),
    title: 'Client video: an embroidery digitizing file stitching out',
    description: 'Drew, a Prime Graphics client, shows a design we digitized stitching out on his embroidery machine.',
    duration: 'PT27S',
    uploadDate: '2026-11-12',
  },
  {
    id: 'client-3',
    name: 'Ro Craig',
    src: '/assets/review/client-review-3.mp4',
    poster: '/assets/review/posters/client-review-3-poster.jpg',
    quote: '',
    title: 'Client video review',
    description: 'Ro Craig, a Prime Graphics client, shares a video review.',
    duration: 'PT27S',
    uploadDate: '2026-12-11',
    placeholder: true,
  },
  {
    id: 'client-4',
    name: 'Ro Craig',
    src: '/assets/review/client-review-4.mp4',
    poster: '/assets/review/posters/client-review-4-poster.jpg',
    quote: '',
    title: 'Client video review',
    description: 'Ro Craig, a Prime Graphics client, shares a video review.',
    duration: 'PT27S',
    uploadDate: '2026-12-11',
    placeholder: true,
  },
];

// Website client video review (website design page + reviews page).
export const websiteReviewVideo: ReviewVideo = {
  id: 'website-ro-craig',
  name: 'Ro Craig',
  label: 'Website client',
  src: '/assets/review/website-review-ro-craig.mp4',
  poster: '/assets/review/posters/website-review-ro-craig-poster.jpg',
  quote: '',
  title: 'Website client video review',
  description: 'Ro Craig talks about the website Prime Graphics designed for his business.',
  duration: 'PT56S',
  uploadDate: '2026-12-11',
  placeholder: true,
};

/** Videos that are real (not stand-ins), for the VideoObject schema. */
export const realVideos = (list: ReviewVideo[]) => list.filter((v) => !v.placeholder);
