// ====== EDIT BAGIAN INI SAJA ======
const CONFIG = {
  name: "Sovandboy",
  bio: "Main game bareng chat setiap hari. Mampir, ikut ngobrol, dan jadi bagian dari komunitas.",
  status: "Streaming setiap hari",
  photo: "foto.jpg", // nama file foto kamu (satu folder dengan index.html)
  links: [
    {
      type: "saweria",
      title: "Saweria",
      desc: "Dukung lewat donasi",
      url: "https://saweria.co/Sovand",
    },
    {
      type: "socialbuzz",
      title: "SocialBuzz",
      desc: "Kirim dukungan dan pesan",
      url: "https://sociabuzz.com/sovandboy/tribe",
    },
    {
      type: "discord",
      title: "Komunitas Discord",
      desc: "Gabung, ngobrol, mabar",
      url: "https://discord.gg/cRZ7r2SyAB",
    },
    {
      type: "instagram",
      title: "Instagram",
      desc: "Follow Akun Instagram",
      url: "https://www.instagram.com/soo_vand/",
    },
  ],
};
// ==================================

const ICONS = {
  saweria: {
    color: "#ff4f8b",
    path: "M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.5 6.4 4.5c2.1 0 3.9 1.2 5.6 3.3 1.7-2.1 3.5-3.3 5.6-3.3 3.7 0 5.5 3.9 4 7.3C19.5 16.4 12 21 12 21z",
  },
  socialbuzz: {
    color: "#ff8a1f",
    path: "M20 7h-2.2A3 3 0 0 0 12 4.6 3 3 0 0 0 6.2 7H4a2 2 0 0 0-2 2v2h20V9a2 2 0 0 0-2-2zM9 7a1 1 0 1 1 1-1v1H9zm6 0h-1V6a1 1 0 1 1 1 1zM3 13v6a2 2 0 0 0 2 2h6v-8H3zm10 0v8h6a2 2 0 0 0 2-2v-6h-8z",
  },
  discord: {
    color: "#5865f2",
    path: "M19.3 5.3A17 17 0 0 0 15.1 4l-.5 1a15.8 15.8 0 0 0-5.2 0l-.5-1a17 17 0 0 0-4.2 1.3C1.9 9.3 1.2 13.2 1.5 17a17 17 0 0 0 5.2 2.6l1.1-1.8a11 11 0 0 1-1.7-.8l.4-.3a12.2 12.2 0 0 0 10.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3.2-11.7zM8.7 14.7c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z",
  },
  instagram: {
    color: "#d6249f",
    path: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.2-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z",
  },
};

const $ = (id) => document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";

// Teks
$("name").textContent = CONFIG.name;
$("bio").textContent = CONFIG.bio;
$("status").textContent = CONFIG.status;
$("footer").textContent = "© " + new Date().getFullYear() + " " + CONFIG.name;

// Foto profil (kalau file tidak ditemukan, tampil inisial)
const initials = CONFIG.name
  .split(/\s+/)
  .map((w) => w[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();
$("initials").textContent = initials;

const img = new Image();
img.alt = "Foto " + CONFIG.name;
img.onload = () => {
  $("initials").remove();
  $("avatar").prepend(img);
};
img.src = CONFIG.photo;

// Tombol link
CONFIG.links.forEach((item) => {
  const icon = ICONS[item.type] || ICONS.saweria;

  const li = document.createElement("li");
  const a = document.createElement("a");
  a.className = "link";
  a.href = item.url;
  a.target = "_blank";
  a.rel = "noopener";
  a.style.setProperty("--c", icon.color);

  const ic = document.createElement("span");
  ic.className = "ic";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  const path = document.createElementNS(NS, "path");
  path.setAttribute("d", icon.path);
  svg.appendChild(path);
  ic.appendChild(svg);

  const txt = document.createElement("span");
  txt.className = "txt";
  const b = document.createElement("b");
  b.textContent = item.title;
  const s = document.createElement("span");
  s.textContent = item.desc;
  txt.append(b, s);

  a.append(ic, txt);
  li.appendChild(a);
  $("links").appendChild(li);
});
