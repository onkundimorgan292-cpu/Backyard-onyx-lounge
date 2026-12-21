const WHATSAPP_NUMBER = "254788245106";
const TIKTOK_URL = "https://vm.tiktok.com/ZS9abq7yw4Vaq-uuzII/";

document.addEventListener("DOMContentLoaded", () => {
  const tiktokLink = document.getElementById("tiktokAppLink");
  if (tiktokLink) tiktokLink.href = TIKTOK_URL;

  renderGallery();
  renderVideos();
});

function switchPage(page) {
  const isHome = page === "home";
  document.getElementById("page-home").classList.toggle("active", isHome);
  document.getElementById("page-menu").classList.toggle("active", !isHome);
  document.getElementById("tabHome").classList.toggle("active", isHome);
  document.getElementById("tabMenu").classList.toggle("active", !isHome);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToBooking() {
  switchPage("home");
  setTimeout(() => {
    const bookSection = document.getElementById("book");
    if (bookSection) bookSection.scrollIntoView({ behavior: "smooth" });
  }, 100);
}

// IMAGES FOLDER (images/)
const photos = [
  { title: "Backyard Lounge Showcase 1", caption: "Backyard Lounge & Grill Kisii", src: "images/1797878252201.jpg" },
  { title: "Backyard Lounge Showcase 2", caption: "Lounge & grill energy", src: "images/1797879139422.jpg" },
  { title: "Backyard Lounge Showcase 3", caption: "VIP & bottle service", src: "images/1797879156681.jpg" },
  { title: "Backyard Lounge Showcase 4", caption: "Evening vibes in Kisii", src: "images/1797879160916.jpg" },
  { title: "Backyard Lounge Showcase 5", caption: "Tables & refreshments", src: "images/1797879187423.jpg" },
  { title: "Backyard Lounge Showcase 6", caption: "Nightlife highlights", src: "images/1797879207982.jpg" },
  { title: "Backyard Lounge Showcase 7", caption: "Pull up & unwind", src: "images/1797879257723.jpg" }
];

function renderGallery() {
  const galleryGrid = document.getElementById("galleryGrid");
  if (!galleryGrid) return;

  galleryGrid.innerHTML = photos.map(p => `
    <div class="photo-card" onclick="openLightbox('${p.src}')">
      <div class="photo-wrap">
        <img src="${p.src}" alt="${p.title}" loading="lazy" onerror="this.src='https://placehold.co/600x400/111118/f5b942?text=Backyard+Lounge+%26+Grill'" />
      </div>
      <div class="photo-info">
        <h4>${p.title}</h4>
        <p>${p.caption}</p>
      </div>
    </div>
  `).join("");
}

// VIDEOS FOLDER (videos/)
const videos = [
  {
    title: "Backyard Nightlife Highlight 1",
    caption: "Inside Backyard Lounge & Grill Kisii",
    src: "videos/28aa1e0fb292b55d1c8537fcf61760ed_1797878519795.mp4",
    poster: "images/1797878252201.jpg"
  },
  {
    title: "Backyard Nightlife Highlight 2",
    caption: "Weekend energy at Backyard",
    src: "videos/8e6e9984c1034917c65b7c35498_EXACT_REST_OF_NAME.mp4",
    poster: "images/1797879156681.jpg"
  }
];

function renderVideos() {
  const videoGrid = document.getElementById("videoGrid");
  if (!videoGrid) return;

  videoGrid.innerHTML = videos.map(v => `
    <div class="photo-card video-card">
      <div class="photo-wrap">
        <video src="${v.src}" poster="${v.poster}" controls playsinline preload="none"></video>
      </div>
      <div class="photo-info">
        <h4>${v.title}</h4>
        <p>${v.caption}</p>
      </div>
    </div>
  `).join("");
}

function bookViaWhatsApp() {
  const nameInput = document.getElementById("guestName");
  const sectionSelect = document.getElementById("sectionSelect");
  const guestsInput = document.getElementById("guests");
  const dateInput = document.getElementById("visitDate");
  const notesInput = document.getElementById("notes");

  const name = nameInput.value.trim() || "Guest";
  const section = sectionSelect.value;
  const guests = guestsInput.value || "1";
  const visitDate = dateInput.value.trim() || "To be confirmed";
  const notes = notesInput.value.trim();

  let text = `Hello Backyard Lounge & Grill Kisii! I'd like to book a table:\n` +
             `• Name: ${name}\n` +
             `• Section: ${section}\n` +
             `• Guests: ${guests}\n` +
             `• Date/Time: ${visitDate}`;
  if (notes) text += `\n• Note: ${notes}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");

  nameInput.value = "";
  sectionSelect.selectedIndex = 0;
  guestsInput.value = "4";
  dateInput.value = "";
  notesInput.value = "";
}

function openLightbox(src) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightbox").classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}
