const WHATSAPP_NUMBER = "254788245106";
// Paste your exact Facebook & TikTok URLs below when ready:
const TIKTOK_URL = "https://www.tiktok.com/";
const FACEBOOK_URL = "https://www.facebook.com/";

document.getElementById("tiktokAppLink").href = TIKTOK_URL;
document.getElementById("facebookAppLink").href = FACEBOOK_URL;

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
    document.getElementById("book").scrollIntoView({ behavior: "smooth" });
  }, 100);
}

// IMAGES FOLDER (images/)
const photos = [
  { title: "Neon Lounge Floor", caption: "Lighting & ceiling setup at Backyard", src: "images/45590.jpg" },
  { title: "Backyard Crest Emblem", caption: "Gold brand mark & grill identity", src: "images/45583.jpg" },
  { title: "The Ultimate Backyard Experience", caption: "Lounge & grill energy in Kisii", src: "images/45572.jpg" },
  { title: "Executive Carwash (Coming Soon)", caption: "Backyard Lounge & Grill - Kisii", src: "images/45582.jpg" },
  { title: "Table Setup & Spirits", caption: "Johnnie Walker Black Label & mixers", src: "images/45580.jpg" },
  { title: "Featured Bottle Service", caption: "KES 15,000 bottle showcase", src: "images/45578.jpg" },
  { title: "Premium Reserve Lineup", caption: "KES 50,000 & Hennessy V.S.O.P", src: "images/45570.jpg" },
  { title: "Shisha & Nightlife", caption: "Lounge atmosphere & smoke", src: "images/45579.jpg" },
  { title: "Lounge Booths & Hosts", caption: "Unwind at Backyard Lounge & Grill", src: "images/45573.jpg" }
];

const galleryGrid = document.getElementById("galleryGrid");
if (galleryGrid) {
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
  { title: "Backyard Nightlife Highlight", caption: "Inside the lounge", src: "videos/clip1.mp4", poster: "images/45590.jpg" },
  { title: "VIP Bottle Service", caption: "Weekend energy in Kisii", src: "videos/clip2.mp4", poster: "images/45572.jpg" }
];

const videoGrid = document.getElementById("videoGrid");
if (videoGrid) {
  videoGrid.innerHTML = videos.map(v => `
    <div class="photo-card video-card">
      <div class="photo-wrap">
        <video src="${v.src}" poster="${v.poster}" controls playsinline preload="metadata"></video>
      </div>
      <div class="photo-info">
        <h4>${v.title}</h4>
        <p>${v.caption}</p>
      </div>
    </div>
  `).join("");
}

function bookViaWhatsApp() {
  const name = document.getElementById("guestName").value.trim() || "Guest";
  const section = document.getElementById("sectionSelect").value;
  const guests = document.getElementById("guests").value || "1";
  const visitDate = document.getElementById("visitDate").value.trim() || "To be confirmed";
  const notes = document.getElementById("notes").value.trim();

  let text = `Hello Backyard Lounge & Grill Kisii! I'd like to book a table:\n` +
             `• Name: ${name}\n` +
             `• Section: ${section}\n` +
             `• Guests: ${guests}\n` +
             `• Date/Time: ${visitDate}`;
  if (notes) text += `\n• Note: ${notes}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
}

function openLightbox(src) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightbox").classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}
