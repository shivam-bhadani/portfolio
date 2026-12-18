export const site = {
  name: "Shivam Bhadani",
  url: "https://www.shivambhadani.com",
  location: "Gurugram, India",
  email: "shivambhadani28@gmail.com",
  booking: "https://cal.com/shivambhadani/30min",
  medium: "https://medium.com/@shivambhadani_",
  github: "https://github.com/shivam-bhadani",
  sponsors: "https://github.com/sponsors/shivam-bhadani",
  upi: "shivambhadani@slc",
  linkedin: "https://www.linkedin.com/in/shivambhadani/",
  x: "https://x.com/shivambhadani_",
  instagram: "https://www.instagram.com/shivambhadani_/",
  resume: "https://drive.google.com/file/d/1ZIAxrm6DPfNwvl0ERzCshAchpVJT9gqE/view?usp=sharing",
  anilist: "https://anilist.co/user/shivambhadani/animelist",
};

export type NavKey = "home" | "about" | "experience" | "guide" | "contact";

export const nav: Array<{ key: NavKey; label: string; href: string }> = [
  { key: "home", label: "Home", href: "/" },
  { key: "about", label: "About", href: "/about" },
  { key: "experience", label: "Experience", href: "/experience" },
  { key: "guide", label: "Student guide", href: "/student-guide" },
  { key: "contact", label: "Contact", href: "/contact" },
];
