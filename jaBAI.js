const settings = {
  headline: "2026 is Coming to an End",
  intro: "A new year, and a little something I've been keeping to myself.",
  dateNote: "January 1, 2027 · 12:00 AM",
  footer: "Wishing you a bright and happy New Year.",

  targetDate: "2027-01-01T00:00:00+08:00",

  accentColor: "#f5c842",
  pageBackground: "#fff8dc",
  cardBackground: "#fffdf5",

  finishedHeadline: "Hey Sheen, Happy New Year",
  finishedIntro: "Can you please read the message I prepared for you? I hope you like it",

  pages: [
    {
      eyebrow: "Pls don't kill me for this",
      title: "Hey Sheen lol",
      text: `Before anything else, I just want to say something.

With what I'm about to say, I hope you won't get mad at me or think of me differently. Please read it.

I gathered up every courage I got to make this lol. I hope you won't think of me as a weirdo or anything PLEAASEE dont laugh or else.

Also plz don't show anyone`
    },

    {
      eyebrow: "Im so embarrased",
      title: "Please bear with me",
      text: `Usually, I'm not the type of person to do these kinds of things, but... 

    When I first met you nung 3rd grade I was genuinely happy to have a friend because I felt bullied before. Then pandemic came, and you were gone for years. For a while I thought I'd never see you again. But idk around 2023 or 2024? we somehow got in contact again. We started talking and somewhere along the way I realized I was starting to catch feelings for you. I just didn't know how to say it because, I was a FUCKING coward :sob:`
    },

    {
      eyebrow: "Im nervous",
      title: "We were talking again",
      text: `We chatted for a while and you told me that you used to have a crush on me lmfao. I didn't know how to react to that back then kasi I was still immature.
      
      And we talked about random bullshit, the stuff we liked, our hobbies. and I was really happy that time.

    Looking back now, I wish I wasn't such a coward and actually had the guts to tell you how I felt about you too. I guess I just wasn't ready to admit it back then and I REGRETTT not saying anything`
    },

    {
      eyebrow: "I know this is weird",
      title: "Then after a while",
      text: `As time went by, we slowly drifted apart and eventually met other people along the way.

    There were people I grew fond of, people I tried pursuing, and people I even confessed my feelings to. I guess that's just how things went, and life went on as it normally does 
    
    But despite everything that's happened, I guess there's still something I've been wanting to tell you`
    },

    {
      eyebrow: "Being honest",
      title: "The truth is...",                                 
      text: `I like you, Sheen. I really do. (Yes, I'm actually confessing my feelings to you now lmfao.)

    You're an amazing person, and I really appreciate the time we've spent together. I know this might be sudden, and I know this is probably a little weird, but I just wanted to tell you how I feel.

    It's been months, and I guess what I feel for you hasn't really changed. I've been keeping this to myself for quite a while now, and with the year coming to an end, I thought it was about time I finally told you.

    Aurgh, idek what I'm saying anymore.

    I was SOOO scared to tell you because I didn't want to ruin our friendship or end up being just another face in the crowd. I kept thinking na baka once I told you how I felt, things would become different between us, and I might lose you as a friend.

    But I guess I can't keep this to myself forever. I just wanted you to know how I feel about you and I hope it doesn't change anything between us.
    `
    },

    {
      eyebrow: "One last thing",
      title: "Happy New Year :)",
      text: `Whatever happens, I hope this year brings you happiness, good memories, and wonderful experiences.

Thank you sheen for taking the time to read all of this.

And I don't mind what your answer Is. Whether you feel the same way or not, eh it's completely fine, I just wanted to get this off my chest, and I hope things won't get awkward between us after this.

Happy new year, Sheen. I love you:)`
    }
  ],

  signature: "— Rob"
};

document.documentElement.style.setProperty("--yellow", settings.accentColor);
document.documentElement.style.setProperty("--background", settings.pageBackground);
document.documentElement.style.setProperty("--paper", settings.cardBackground);

const $ = id => document.getElementById(id);

$("headline").textContent = settings.headline;
$("intro").textContent = settings.intro;
$("dateNote").textContent = settings.dateNote;
$("footer").textContent = settings.footer;
$("signature").textContent = settings.signature;

const target = new Date(settings.targetDate).getTime();

const overlay = $("overlay");
const happyButton = $("happyButton");

let currentPage = 0;

function renderPage() {
  const page = settings.pages[currentPage];

  $("modalEyebrow").textContent = page.eyebrow;
  $("modalTitle").textContent = page.title;
  $("confession").textContent = page.text;

  $("pageIndicator").textContent =
    `PAGE ${currentPage + 1} OF ${settings.pages.length}`;

  $("prevButton").disabled = currentPage === 0;

  $("nextButton").textContent =
    currentPage === settings.pages.length - 1
      ? "Finish"
      : "Next →";

  $("prevButton").hidden = currentPage === 0;
}

function openConfession() {
  currentPage = 0;
  renderPage();

  overlay.classList.add("open");
  document.body.classList.add("modal-open");

  $("closeButton").focus();
}

function closeConfession() {
  overlay.classList.remove("open");
  document.body.classList.remove("modal-open");
}

$("nextButton").addEventListener("click", () => {
  if (currentPage < settings.pages.length - 1) {
    currentPage++;
    renderPage();
  } else {
    closeConfession();
  }
});

$("prevButton").addEventListener("click", () => {
  if (currentPage > 0) {
    currentPage--;
    renderPage();
  }
});

$("closeButton").addEventListener("click", closeConfession);

happyButton.addEventListener("click", openConfession);

overlay.addEventListener("click", event => {
  if (event.target === overlay) {
    closeConfession();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeConfession();
  }
});

function updateCountdown() {
  const remaining = target - Date.now();

  if (remaining <= 0) {
    $("days").textContent = "00";
    $("hours").textContent = "00";
    $("minutes").textContent = "00";
    $("seconds").textContent = "00";

    $("headline").textContent = settings.finishedHeadline;
    $("intro").textContent = settings.finishedIntro;

    happyButton.hidden = false;

    return;
  }

  $("days").textContent =
    String(Math.floor(remaining / 86400000)).padStart(2, "0");

  $("hours").textContent =
    String(Math.floor((remaining % 86400000) / 3600000)).padStart(2, "0");

  $("minutes").textContent =
    String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0");

  $("seconds").textContent =
    String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);