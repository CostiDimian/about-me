// ============================================================
//  AICI ÎȚI PUI DATELE TALE — restul site-ului se ia de aici.
// ============================================================
import { FaGithub, FaInstagram, FaTelegram, FaSpotify, FaSteam } from "react-icons/fa6";
// Poza de profil e în src/pfp.jpg — dacă o schimbi, păstrează numele sau modifică aici.
import pfp from "./pfp.jpg";

export const profile = {
  name: "Dimian Constantin Silvian",
  title: "Student la mate-info · Aspiring Software Developer",
  photo: pfp,
  email: "costidimian@gmail.com",
  location: "Craiova",
  occupation: "Student",
  // Lasă "" dacă nu vrei să apară.
  status: "Disponibil pentru proiecte",
  // Pune CV-ul în `public/` (ex: "/cv.pdf") și apare un buton de descărcare.
  cv: "",
  // Lasă "" ca să nu apară descrierea.
  bio: "",
};

// Adaugă / șterge / reordonează linkurile după plac.
// `color` e culoarea brandului — apare la hover.
export const links = [
  { name: "GitHub", handle: "@CostiDimian", url: "https://github.com/CostiDimian", icon: FaGithub, color: "#f0f6fc" },
  { name: "Instagram", handle: "@costi_dimian", url: "https://instagram.com/costi_dimian", icon: FaInstagram, color: "#E4405F" },
  { name: "Telegram", handle: "@costidimian", url: "https://t.me/costidimian", icon: FaTelegram, color: "#26A5E4" },
  { name: "Spotify", handle: "@costi", url: "https://open.spotify.com/user/yliadhssjk8djig98xgg4xs6c", icon: FaSpotify, color: "#1DB954" },
  { name: "Steam", handle: "@costi-dimian", url: "https://steamcommunity.com/id/costi-dimian/", icon: FaSteam, color: "#66C0F4" },
];
