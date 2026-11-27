export interface PhotoExif {
  camera: string;
  lens?: string;
  focalLength?: string;
  aperture?: string;
  shutter?: string;
  iso?: string;
}

export type PhotoCategory =
  | "All"
  | "Architecture"
  | "Travel"
  | "Street";

export interface PhotoItem {
  id: string;
  title: string;
  category: "Architecture" | "Travel" | "Street";
  location: string;
  year: string;
  src: string;
  width: number;
  height: number;
  aspectRatio: string;
  exif: PhotoExif;
  story?: string;
}

export const PHOTOGRAPHY_CATEGORIES: PhotoCategory[] = [
  "All",
  "Architecture",
  "Travel",
  "Street",
];

export const photographyData: PhotoItem[] = [
  {
    id: "varanasi-temple",
    title: "The Leaning Sanctuary",
    category: "Architecture",
    location: "Scindia Ghat, Varanasi",
    year: "2024",
    src: "/photography/varanasi-temple.jpg",
    width: 979,
    height: 1536,
    aspectRatio: "2/3",
    exif: {
      camera: "Sony α7 IV",
      lens: "FE 35mm f/1.4 GM",
      focalLength: "35mm",
      aperture: "ƒ/2.8",
      shutter: "1/1000s",
      iso: "ISO 100",
    },
    story:
      "The iconic Ratneshwar Mahadev temple leaning gracefully into the holy waters of the Ganges, framed by traditional wooden riverboats.",
  },
  {
    id: "manikarnika-ghat",
    title: "Sunlit Ghats & Golden Stone",
    category: "Architecture",
    location: "Manikarnika Ghat, Varanasi",
    year: "2024",
    src: "/photography/manikarnika-ghat.jpg",
    width: 1152,
    height: 1536,
    aspectRatio: "3/4",
    exif: {
      camera: "Sony α7 IV",
      lens: "FE 24-70mm f/2.8 GM II",
      focalLength: "28mm",
      aperture: "ƒ/4.0",
      shutter: "1/800s",
      iso: "ISO 100",
    },
    story:
      "Warm afternoon sunlight cutting through ancient sandstone balconies, carved stone spires, and historic heritage riverfront architecture.",
  },
  {
    id: "ancient-canopy",
    title: "Temple in the Canopy",
    category: "Architecture",
    location: "Heritage Shrines, Odisha",
    year: "2024",
    src: "/photography/ancient-canopy.jpg",
    width: 1152,
    height: 1536,
    aspectRatio: "3/4",
    exif: {
      camera: "Sony α7 IV",
      lens: "FE 35mm f/1.4 GM",
      focalLength: "35mm",
      aperture: "ƒ/2.8",
      shutter: "1/500s",
      iso: "ISO 100",
    },
    story:
      "Ancient carved stone temples standing in quiet harmony surrounded by sprawling green forest foliage.",
  },
  {
    id: "rocky-ridge",
    title: "The High Trail Ascent",
    category: "Travel",
    location: "Western Ghats, India",
    year: "2024",
    src: "/photography/rocky-ridge.jpg",
    width: 1536,
    height: 864,
    aspectRatio: "16/9",
    exif: {
      camera: "Sony α7 IV",
      lens: "FE 24-70mm f/2.8 GM II",
      focalLength: "50mm",
      aperture: "ƒ/5.6",
      shutter: "1/640s",
      iso: "ISO 160",
    },
    story:
      "Navigating an adventure motorcycle along a steep rocky scree slope overlooking the expansive green valley below.",
  },
  {
    id: "rider-in-mist",
    title: "Solitude in the Clouds",
    category: "Travel",
    location: "Nilgiri Hills, Tamil Nadu",
    year: "2024",
    src: "/photography/rider-in-mist.jpg",
    width: 864,
    height: 1536,
    aspectRatio: "9/16",
    exif: {
      camera: "Sony α7 IV",
      lens: "FE 35mm f/1.4 GM",
      focalLength: "35mm",
      aperture: "ƒ/2.0",
      shutter: "1/500s",
      iso: "ISO 200",
    },
    story:
      "A solitary rider pausing on a mist-covered ridge as low-hanging monsoon clouds swallow the summit.",
  },
  {
    id: "highland-mist",
    title: "Whispers in the Whiteout",
    category: "Travel",
    location: "Eastern Ghats, India",
    year: "2024",
    src: "/photography/highland-mist.jpg",
    width: 1152,
    height: 1536,
    aspectRatio: "3/4",
    exif: {
      camera: "Sony α7 IV",
      lens: "FE 24-70mm f/2.8 GM II",
      focalLength: "50mm",
      aperture: "ƒ/4.0",
      shutter: "1/800s",
      iso: "ISO 160",
    },
    story:
      "Dense morning mountain fog rolling over the ridge, shrouding the horizon in silent whiteout.",
  },
  {
    id: "vintage-impala",
    title: "The American Classic",
    category: "Street",
    location: "Bengaluru, Karnataka",
    year: "2024",
    src: "/photography/vintage-impala.jpg",
    width: 1152,
    height: 1536,
    aspectRatio: "3/4",
    exif: {
      camera: "Fujifilm X100V",
      lens: "23mm f/2.0",
      focalLength: "23mm",
      aperture: "ƒ/2.0",
      shutter: "1/125s",
      iso: "ISO 400",
    },
    story:
      "A pristine 1960s Chevrolet Impala in deep metallic blue, bathed in soft gallery spotlights under industrial ceiling trusses.",
  },
  {
    id: "night-cafe",
    title: "Nocturne on Brick",
    category: "Street",
    location: "Old Quarter Cafe, Kolkata",
    year: "2024",
    src: "/photography/night-cafe.jpg",
    width: 864,
    height: 1536,
    aspectRatio: "9/16",
    exif: {
      camera: "Fujifilm X100V",
      lens: "23mm f/2.0",
      focalLength: "23mm",
      aperture: "ƒ/2.0",
      shutter: "1/60s",
      iso: "ISO 1250",
    },
    story:
      "Multi-tiered exposed brick balconies lit by warm tungsten fairy lights, adorned with framed rock and reggae music legends.",
  },
  {
    id: "midnight-glow",
    title: "Midnight Ambiance",
    category: "Street",
    location: "Night Streets, Kolkata",
    year: "2024",
    src: "/photography/midnight-glow.jpg",
    width: 1152,
    height: 1536,
    aspectRatio: "3/4",
    exif: {
      camera: "Fujifilm X100V",
      lens: "23mm f/2.0",
      focalLength: "23mm",
      aperture: "ƒ/2.0",
      shutter: "1/60s",
      iso: "ISO 1600",
    },
    story:
      "Deep midnight shadows punctuated by ambient streetlamps and quiet urban stillness.",
  },
];
