import type { ImageMetadata } from "astro";
import canceladaPortrait from "../assets/images/staff-cancelada-portrait.jpg";
import canceladaCompanion from "../assets/images/staff-cancelada-companion.jpg";
import brianPortrait from "../assets/images/staff-brian-portrait.jpg";
import brianCompanion from "../assets/images/staff-brian-companion.jpg";
import marthaPortrait from "../assets/images/staff-martha-portrait.jpg";
import marthaCompanion from "../assets/images/staff-martha-companion.jpg";
import peterPortrait from "../assets/images/staff-peter-portrait.jpg";
import peterCompanion from "../assets/images/staff-peter-companion.jpg";
import emilyPortrait from "../assets/images/staff-emily-portrait.jpg";
import emilyCompanion from "../assets/images/staff-emily-companion.jpg";
import amaraPortrait from "../assets/images/staff-amara-portrait.jpg";
import amaraCompanion from "../assets/images/staff-amara-companion.jpg";
import jesicaPortrait from "../assets/images/staff-jesica-portrait.jpg";
import jesicaCompanion from "../assets/images/staff-jesica-companion.jpg";

interface StaffPhoto {
  src: ImageMetadata;
  alt: string;
  crop: readonly [horizontal: number, vertical: number, scale: number];
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  portrait: StaffPhoto;
  companion: StaffPhoto;
  biography: readonly string[];
  food: string;
  talent: string;
  hobbies: string;
  answer: string;
  wideAnswer?: boolean;
}

export const staff: readonly StaffMember[] = [
  {
    id: "cancelada",
    name: "Dr. Antoinette Cancelada",
    role: "D.D.S, CEO",
    portrait: {
      src: canceladaPortrait,
      crop: [53, 95, 1.07],
      alt: "Portrait of Dr. Antoinette Cancelada",
    },
    companion: {
      src: canceladaCompanion,
      crop: [43, 94, 1.05],
      alt: "Dr. Antoinette Cancelada holding a racket",
    },
    biography: [
      "Dr. Antoinette Cancelada graduated from the University of the Health Science Center, School of Dentistry, San Antonio (UTHSC-SA), Texas. Her diverse accomplishments over a 25-year career include private practice, a Red Cross volunteer for the Army as a military spouse, and academia as an Associate Clinical Professor for the Department of Occlusion and Restorative Dentistry at UTHSC-SA. More recently, Dr. Cancelada completed a one-year Advanced Education in General Dentistry (AEGD) Residency at the University of Missouri-Kansas City, School of Dentistry in 2012. She is a member of the American Dental Association, Kansas Dental Association, Topeka Dental Society and Academy of General Dentistry and remains current with the latest dental advances. She continues to provide public service as a volunteer dentist at the annual Kansas Mission of Mercy (K-MOM). Dr. Cancelada's professional goal is to continue to provide dental health and education to rural Kansas communities.",
    ],
    food: "Pepperoni Pizza",
    talent: "Mimicking my hens",
    hobbies: "Horse riding, brushing & feeding horses",
    answer: "Extract all their teeth!",
  },
  {
    id: "brian",
    name: "Brian",
    role: "DA, Medit Tech & Treatment Coordinator",
    portrait: {
      src: brianPortrait,
      crop: [51, 65, 1.05],
      alt: "Portrait of Brian",
    },
    companion: {
      src: brianCompanion,
      crop: [50, 20, 1],
      alt: "Brian depicted as a mounted horseman",
    },
    biography: [
      "Brian was born at an exceptionally young age in the 1970s. He spent the glorious 1980s growing up in Hastings, Nebraska, where he developed a reputation as a voracious reader.",
      "In the 1990s, he took his talents west to play football in San Luis Obispo, California. However, when they phased out grocery store plastic bags, he retreated to the common sense of Midwestern conservatism to launch what would become a thirty-year career in dentistry. Beginning in the late '90s, he successfully spawned three male progeny to carry on the family name.",
      "The 2000s saw the formal completion of his education, while the 2010s remain mostly lost to his memory. The 2020s brought him to Kansas, where he settled in Topeka. Nowadays, Brian can be found commanding the trail atop his trusty steed, Incitatus, when he isn't caring for smiles at Flint Hills Dental, PA in St. Marys.",
    ],
    food: "Lasagna, pasta, noodles",
    talent: "I can use chop sticks with both hands",
    hobbies: "Horseback riding",
    answer: "If you can’t beat them, join them.",
  },
  {
    id: "martha",
    name: "Martha",
    role: "RDA, Cerec and Medit Tech",
    portrait: {
      src: marthaPortrait,
      crop: [73, 58, 1.02],
      alt: "Portrait of Martha",
    },
    companion: {
      src: marthaCompanion,
      crop: [46, 91, 1.1],
      alt: "Martha balancing a crocheted stuffed toy on her head",
    },
    biography: [
      "Martha started working for Flint Hills Dental PA as a dental assistant in 2022. She became a registered dental assistant through American Medical Technologists in 2025. She completed Supragingival Scaling at Salina Tech in 2026. Martha enjoys her work as a dental assistant. She loves building relationships with the patients and using her skills to provide the best patient care possible.",
      "In her spare time Martha enjoys doing crafts and learning new ones, traveling, as well as spending time with her family and friends.",
      "Martha loves crocheting Amigurumi (stuffies) for her nieces and nephews and her friends’ children, and really anyone who wants one!",
    ],
    food: "Hmm... that’s hard, I love food but probably korean ground beef with rice or wings",
    talent: "I can catch something if I drop it",
    hobbies: "Crocheting, mini golf, spending time with friends and family",
    answer:
      "I’m pretty good with equipment + figuring out how to make things work so that’d be useful in getting to it or building a safe house.",
    wideAnswer: true,
  },
  {
    id: "peter",
    name: "Peter",
    role: "Dental Assistant",
    portrait: {
      src: peterPortrait,
      crop: [48, 48, 1.65],
      alt: "Portrait of Peter",
    },
    companion: {
      src: peterCompanion,
      crop: [48, 1, 1.2],
      alt: "Peter in his football uniform",
    },
    biography: [
      "Peter Cancelada was born in El Paso, Texas, in the early 2000s and moved to Kansas, where he has spent the majority of his life. He attended Saint Mary’s Academy in Kansas from kindergarten through graduation, excelling both academically and on the football field.",
      "Since beginning his work at Flint Hills Dental PA, Peter has developed a genuine passion for dentistry. Witnessing the positive impact and smiles Dr. Cancelada brings to her patients has inspired him to pursue his own future in the dental field.",
    ],
    food: "Creamy garlic chicken pasta",
    talent: "I can play songs by ear on instruments",
    hobbies: "Musician, gym, high risk investment strategist, spending money",
    answer: "I will get the new Tesla flying car.",
  },
  {
    id: "emily",
    name: "Emily",
    role: "Dental Assistant",
    portrait: {
      src: emilyPortrait,
      crop: [41, 95, 1.15],
      alt: "Portrait of Emily",
    },
    companion: {
      src: emilyCompanion,
      crop: [50, 65, 1.09],
      alt: "Emily holding an iced coffee",
    },
    biography: [
      "Emily graduated from St. Mary’s Academy and joined our dental team in the summer of 2025. She chose dental assisting because she wanted to work in healthcare while helping people. After talking with others in the dental field, she decided to give it a try and quickly found that she enjoys the hands-on work of assisting and getting to know and help patients throughout their visits.",
    ],
    food: "Burgers and beef sticks",
    talent: "I can recognize songs within the first few seconds",
    hobbies: "Spending time with family and friends + drinking coffee",
    answer:
      "Realistically, I’d die immediately. I am not built for zombie apocalypse.",
  },
  {
    id: "amara",
    name: "Amara",
    role: "Scheduler & Insurance Coordinator",
    portrait: {
      src: amaraPortrait,
      crop: [60, 88, 1.12],
      alt: "Portrait of Amara",
    },
    companion: {
      src: amaraCompanion,
      crop: [62, 43, 1.02],
      alt: "Amara holding a potted plant",
    },
    biography: [
      "Hi, my name is Amara, and I'm proud to be part of this amazing dental team. I've always had a passion for creativity, and I enjoy expressing that through art in my free time.",
      "Working at the clinic allows me to bring that same creativity and care to everything I do. One of the things I love most about being here is the welcoming and positive environment. Everyone is so friendly and supportive, which makes coming to work each day a joy. The office also provides great opportunities for learning and professional growth. It's inspiring to be surrounded by a team that truly values quality care and teamwork. I feel grateful to contribute to a place where patients' comfort and smiles come first.",
      "My goal is to help each patient feel at ease and well cared for. I look forward to growing alongside this amazing team and continuing to make a difference.",
    ],
    food: "Deep fried sushi rolls",
    talent: "Double jointed",
    hobbies: "Crafting",
    answer: "With a hidden fort, traps and weapons",
  },
  {
    id: "jesica",
    name: "Jesica",
    role: "Insurance Coordinator",
    portrait: {
      src: jesicaPortrait,
      crop: [61, 90, 1.1],
      alt: "Portrait of Jesica",
    },
    companion: {
      src: jesicaCompanion,
      crop: [35, 43, 1.02],
      alt: "Jesica posing in front of an axe-throwing target",
    },
    biography: [
      "Jesica Gonzalez is a member of our dental office team, where she handles dental insurance and helps patients better understand their benefits and coverage. She joined our team in 2025 and enjoys making the insurance process easier and less stressful for our patients.",
      "Jesica graduated from high school in 2004 and spent more than eight years as a stay-at-home mom. Before joining our dental office, she worked as a special education paraprofessional, where she developed a passion for helping others and supporting families.",
    ],
    food: "Anything that goes with Ranch",
    talent: "Flipping my eyes lids",
    hobbies: "Throwing axes, baking and yard work",
    answer:
      "With my axe/knife throwing abilities but I would die of starvation because I refuse to eat a lot of food.",
    wideAnswer: true,
  },
];
