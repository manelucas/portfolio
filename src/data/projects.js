import NestCarouselImage from '../assets/nextcarousel_1.png'
import Governance360 from '../assets/governance360.png'
import IotablImage from '../assets/iotabl_1.png'
import No1SEImage from '../assets/no1se.png'
// import Weather from '../assets/weather.png'
// import CalculatorImage from '../assets/calculator.png'
import WordInSixImage from '../assets/word_in_six.png'
import KrusGamesImage from '../assets/krus_games.png'
import AlpheraImage from '../assets/alphera.jpg'
import DaikinImage from '../assets/daikin.jpg'
import OsborneClarkeImage from '../assets/osborne_clarke.jpg'
import MomAndMeImage from '../assets/momandme.jpg'

/*
  To add a project, drop its screenshot in src/assets, import it above
  and add an object to this list. Only `title`, `description` and `category` are required.

  {
    title: "Project name",
    category: "work",                                     // "work" or "personal"
    role: "Founder",                                      // optional label shown above the title
    image: ProjectImage,
    description: "What it is and what you did.",
    technologies: ["React", "CSS"],
    link: { url: "https://...", text: "Visit website" },  // makes the whole card clickable
    status: "No longer live"                               // optional note for projects without a live link
  }
*/
const projects = [
    // Work
    {
        title: "ALPHERA Financial Services",
        category: "work",
        role: "Client work at Proctor + Stevenson",
        image: AlpheraImage,
        description: "Full stack development on the Drupal website for ALPHERA, the car finance brand of BMW Group Financial Services.",
        technologies: ["Drupal", "PHP", "JavaScript", "Tailwind CSS"],
        link: { url: "https://www.alphera.co.uk", text: "Visit website" }
    },
    {
        title: "Osborne Clarke",
        category: "work",
        role: "Client work at Proctor + Stevenson",
        image: OsborneClarkeImage,
        description: "Full stack development on the Drupal website for Osborne Clarke, an international law firm.",
        technologies: ["Drupal", "PHP", "JavaScript", "Tailwind CSS"],
        link: { url: "https://www.osborneclarke.com", text: "Visit website" }
    },
    {
        title: "Daikin UK",
        category: "work",
        role: "Client work at Proctor + Stevenson",
        image: DaikinImage,
        description: "Full stack development on the UK website for Daikin, the heating and air conditioning manufacturer.",
        technologies: ["Laravel", "JavaScript", "Tailwind CSS"],
        link: { url: "https://www.daikin.co.uk", text: "Visit website" }
    },
    {
        title: "Mom and Me",
        category: "work",
        role: "Web developer (freelance)",
        image: MomAndMeImage,
        description: "Website for a playgroup and baby centre in Lisbon, in Portuguese and English. I worked with the client from design through to launch, set up the SEO, and added a Git-based CMS so they can manage their own content long term.",
        technologies: ["Astro", "TypeScript", "Sveltia CMS", "Cloudflare Pages"],
        link: { url: "https://momandme.pt", text: "Visit website" }
    },
    {
        title: "Governance360",
        category: "work",
        role: "Full stack developer",
        image: Governance360,
        description: "Full stack work on a platform for board meetings, risk and compliance: building key features across the React front end and Laravel back end, from ideation through testing and maintenance. I also led the commercial website.",
        technologies: ["React", "TypeScript", "Laravel", "Redux Toolkit", "MUI", "Storybook"],
        link: { url: "https://www.governance360.com/", text: "Visit website" }
    },
    {
        title: "Iotabl",
        category: "work",
        role: "Co-founder & technical lead",
        image: IotablImage,
        description: "A two-sided IoT data collection platform. I owned the code architecture and technical direction, and ran sprint planning and development.",
        technologies: ["Vue", "Laravel", "CSS", "Bootstrap", "AWS", "MySQL"],
        status: "No longer live"
    },
    {
        title: "No1 South East",
        category: "work",
        role: "Web developer",
        image: No1SEImage,
        description: "A web app for food venues in south east London that gave users discounts and vouchers. I built venue search, advanced filtering, geolocation and an admin panel.",
        technologies: ["React", "SASS", "Firebase", "API"],
        status: "No longer live"
    },

    // Personal
    {
        title: "Nest Carousel",
        category: "personal",
        role: "Designed and built solo",
        image: NestCarouselImage,
        description: "A platform I built myself with Bristol's housing difficulties in mind. As more and more people turn to house shares, it matches them with homes and housemates, with live chat, viewing bookings and push notifications.",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "NestJS", "Prisma", "PostgreSQL", "Socket.io"],
        link: { url: "https://www.nestcarousel.com", text: "Visit website" }
    },
    {
        title: "Krus Games",
        category: "personal",
        image: KrusGamesImage,
        description: "Classic 4-player card games like Spades, King and Hearts, plus other cool card games you might not have heard of, to play online with friends in real time, or to practise against bots. I actually use it to play with family and friends. Available in English and Portuguese.",
        technologies: ["React", "Vite", "WebSockets", "Cloudflare Workers"],
        link: { url: "https://krus-games.manelucas.workers.dev/", text: "Play now" }
    },
    // Hidden for now — uncomment these (and their image imports at the top) to bring them back.
    // {
    //     title: "Weather App",
    //     category: "personal",
    //     image: Weather,
    //     description: "Current weather for any city in the world, pulled from a public REST API.",
    //     technologies: ["Vite", "Vue", "Bootstrap", "CSS", "REST API"],
    //     link: { url: "https://manelucas.github.io/weather-checker/", text: "Visit website" }
    // },
    // {
    //     title: "Calculator",
    //     category: "personal",
    //     image: CalculatorImage,
    //     description: "A calculator built in plain JavaScript, without frameworks.",
    //     technologies: ["JavaScript", "HTML", "CSS"],
    //     link: { url: "https://manelucas.github.io/calculator/", text: "Visit website" }
    // },
    {
        title: "Word in Six",
        category: "personal",
        image: WordInSixImage,
        description: "Ever wondered why Wordle won't let you go back and fix just one letter? Problem solved.",
        technologies: ["Next.js", "Tailwind CSS", "Vercel"],
        link: { url: "https://wordinsix.vercel.app/", text: "Play now" }
    }
];

export default projects;
