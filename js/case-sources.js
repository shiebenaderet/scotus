/**
 * Find Your Sources: real, outside sources for each case, with a line for each side on what to look for.
 * Every link here was opened and read on December 17, 2026. The "look for" lines point at where to look;
 * they do not hand over the answer. `ruling: true` means the page says how the Supreme Court decided.
 * `hard: true` means the reading is tough and is best read with a partner.
 */
(function () {
  "use strict";

  var SIDES = {
    tinker: ["the students", "the school district"],
    tlo: ["New Jersey (the school)", "T.L.O. (the student)"],
    riley: ["Riley", "California"],
    mahanoy: ["the school district", "B.L. (the student)"],
    morse: ["Morse (the school)", "Frederick (the student)"],
    kennedy: ["Coach Kennedy", "the school district"],
    jacobson: ["Jacobson", "Massachusetts"],
    arizona: ["Arizona", "the United States"],
    "fishing-rights": ["the State of Washington", "the treaty tribes"]
  };

  var SOURCES = {
    tinker: [
      { title: "Tinker v. Des Moines", maker: "United States Courts (the federal court system)", url: "https://www.uscourts.gov/about-federal-courts/educational-resources/educational-activities/first-amendment-activities/tinker-v-des-moines", ruling: true,
        p: "the rule for when a school may stop student speech. What does the school have to show?",
        r: "the two later cases this page names. What do they suggest about the limits of student speech?" },
      { title: "Tinker v. Des Moines Podcast", maker: "United States Courts (the federal court system)", url: "https://www.uscourts.gov/about-federal-courts/educational-resources/supreme-court-landmarks/tinker-v-des-moines-podcast", ruling: true,
        p: "how the students protested. Was anyone loud, or was anything broken?",
        r: "what the principal told students before the protest, and what the first court decided about armbands and learning." },
      { title: "Tinker v. Des Moines (Landmark Cases)", maker: "Street Law, Inc.", url: "https://www.landmarkcases.org/cases/tinker-v-des-moines", ruling: true,
        p: "what a school must show before it limits what students say.",
        r: "what school leaders asked the students to do before anyone was suspended." },
      { title: "Tinker v. Des Moines Independent Community School District (1969)", maker: "National Constitution Center", url: "https://constitutioncenter.org/the-constitution/supreme-court-case-library/tinker-v-des-moines-independent-community-school-district", ruling: true, hard: true,
        p: "how many students were suspended out of the whole district, and whether any class was disrupted.",
        r: "Justice Black’s dissent. What does he say happened in a math class, and who does he say should run schools?" },
      { title: "Tinker v. Des Moines Independent Community School District", maker: "Oyez (a project of law schools that keeps Supreme Court records and recordings)", url: "https://www.oyez.org/cases/1968/21", ruling: true,
        p: "what the students planned and why.",
        r: "how the two lower courts ruled before the case reached the Supreme Court." }
    ],
    tlo: [
      { title: "Facts and Case Summary - New Jersey v. T.L.O.", maker: "United States Courts (the federal court system)", url: "https://www.uscourts.gov/about-federal-courts/educational-resources/educational-activities/fourth-amendment-activities/new-jersey-v-tlo/facts-and-case-summary-new-jersey-v-tlo", ruling: true,
        p: "what the teacher reported, and how each thing found in the purse led to the next step of the search.",
        r: "what New Jersey’s own Supreme Court decided about the search, and what Justice Brennan and Justice Stevens said was wrong with it." },
      { title: "New Jersey v. T.L.O. Podcast", maker: "United States Courts (the federal court system)", url: "https://www.uscourts.gov/about-federal-courts/educational-resources/supreme-court-landmarks/new-jersey-v-tlo-podcast", ruling: true,
        p: "what the search of the purse turned up.",
        r: "what T.L.O. said when she was accused, and what the New Jersey Supreme Court did with the evidence." },
      { title: "New Jersey v. T.L.O.", maker: "Oyez (a project of law schools that keeps Supreme Court records and recordings)", url: "https://www.oyez.org/cases/1983/83-712", ruling: true,
        p: "the list of what school officials found.",
        r: "what the New Jersey Supreme Court held about school searches." },
      { title: "Safety and Security Practices at Public Schools", maker: "National Center for Education Statistics (U.S. Department of Education)", url: "https://nces.ed.gov/programs/coe/indicator/a19/school-reported-safety-practices", ruling: false, hard: true,
        p: "numbers that show schools are expected to keep students safe. Which safety steps do most schools use?",
        r: "the same numbers. How much are students already being watched at school?" }
    ],
    riley: [
      { title: "Argument preview: Police and cellphone privacy", maker: "SCOTUSblog (reporters who cover the Supreme Court), by Lyle Denniston, April 25, 2014", url: "https://www.scotusblog.com/2014/04/argument-preview-police-and-cellphone-privacy/", ruling: false, hard: true,
        p: "how long after the arrest the phone was searched, and what Riley’s side compares a phone search to.",
        r: "the three reasons police search a person they arrest, and the everyday items California compares a phone to." },
      { title: "Get a warrant! Today’s cellphone privacy decision in Plain English", maker: "SCOTUSblog (reporters who cover the Supreme Court), by Amy Howe, June 25, 2014", url: "https://www.scotusblog.com/2014/06/get-a-warrant-todays-cellphone-privacy-decision-in-plain-english/", ruling: true,
        p: "why a phone is not like a pack of cigarettes, and what police can do to keep a phone from being erased.",
        r: "the two dangers the government said a phone can pose. Write them in your own words." },
      { title: "Riley v. California (the Court’s opinion)", maker: "The Supreme Court of the United States, posted by Cornell Law School’s Legal Information Institute", url: "https://www.law.cornell.edu/supremecourt/text/13-132", ruling: true, hard: true,
        p: "the part about how much a phone can hold. Find the numbers.",
        r: "the story of the earlier cigarette-pack case, and the sentence that begins “Privacy comes at a cost.”" },
      { title: "Riley v. California, Petition for a Writ of Certiorari", maker: "Riley’s own lawyers (posted by SCOTUSblog). This source takes one side.", url: "https://www.scotusblog.com/wp-content/uploads/2013/07/Riley-petition-13-132.pdf", ruling: false, hard: true,
        p: "the Statement of the Case. What happened at Riley’s first trial, and what did the witnesses say?",
        r: "facts that Riley’s own lawyers admit. What was found in the car, and what did tests on it suggest?" },
      { title: "Riley v. California", maker: "Oyez (a project of law schools that keeps Supreme Court records and recordings)", url: "https://www.oyez.org/cases/2013/13-132", ruling: true,
        p: "why police stopped the car in the first place.",
        r: "what police found, and what the first courts decided about the phone evidence." }
    ],
    mahanoy: [
      { title: "Student’s Snapchat sets up major ruling on school speech", maker: "SCOTUSblog (reporters who cover the Supreme Court), by Amy Howe, April 27, 2021", url: "https://scotusblog.com/2021/04/students-snapchat-sets-up-major-ruling-on-school-speech", ruling: false,
        p: "why the school says the line between school and home has “blurred,” and what state laws already ask schools to do.",
        r: "the phrase “24 hours a day, 365 days a year,” and who actually saw the Snap." },
      { title: "At Supreme Court, Mean Girls Meet 1st Amendment", maker: "NPR (National Public Radio)", url: "https://www.npr.org/2021/04/28/988083256/at-supreme-court-mean-girls-meet-1st-amendment", ruling: false,
        p: "what the school’s lawyer says about who an online post reaches.",
        r: "what B.L.’s side says would happen to students’ lives if schools could punish posts made at home." },
      { title: "Mahanoy Area School District v. B.L. (moot court lesson)", maker: "Posted by the Rendell Center for Civics and Civic Engagement", url: "https://rendellcenter.org/wp-content/uploads/2021/02/Mahanoy-ASD-v-BL-Lesson.pdf", ruling: false, hard: true,
        p: "what other courts have decided about off-campus speech that disrupts school.",
        r: "what the appeals court judge said about how much proof of disruption the school had." },
      { title: "Mahanoy Area School District v. B.L.", maker: "Oyez (a project of law schools that keeps Supreme Court records and recordings)", url: "https://www.oyez.org/cases/2020/20-255", ruling: true,
        p: "how long B.L. was kept off the team, and what the Snap was about.",
        r: "how the two lower courts ruled before the case reached the Supreme Court." }
    ],
    morse: [
      { title: "Facts and Case Summary - Morse v. Frederick", maker: "United States Courts (the federal court system)", url: "https://www.uscourts.gov/about-federal-courts/educational-resources/educational-activities/first-amendment-activities/morse-v-frederick/facts-and-case-summary-morse-v-frederick", ruling: true,
        p: "why the banner was not treated like the armbands in Tinker, and who was supervising the event.",
        r: "what the appeals court decided, and whether the page says the banner disrupted anything." },
      { title: "Morse v. Frederick (2007)", maker: "Bill of Rights Institute", url: "https://billofrightsinstitute.org/e-lessons/morse-v-frederick-2007/", ruling: true,
        p: "the school policy the principal pointed to.",
        r: "what Frederick said the banner meant, and what the appeals court said he was punished for." },
      { title: "Morse v. Frederick (2007)", maker: "The First Amendment Encyclopedia, Free Speech Center at Middle Tennessee State University, by David L. Hudson Jr.", url: "https://firstamendment.mtsu.edu/article/morse-v-frederick/", ruling: true, hard: true,
        p: "why the Chief Justice treated the torch relay as a school event.",
        r: "Justice Stevens’s dissent. What does he say the school punished?" },
      { title: "Morse v. Frederick", maker: "Oyez (a project of law schools that keeps Supreme Court records and recordings)", url: "https://www.oyez.org/cases/2006/06-278", ruling: true,
        p: "the school policy, and the kind of event it was.",
        r: "what the appeals court held, and which earlier case it relied on." }
    ],
    kennedy: [
      { title: "In the case of the praying football coach, both sides invoke religious freedom", maker: "SCOTUSblog (reporters who cover the Supreme Court), by Amy Howe, April 24, 2022", url: "https://www.scotusblog.com/2022/04/in-the-case-of-the-praying-football-coach-both-sides-invoke-religious-freedom", ruling: false, hard: true,
        p: "how the coach describes his prayers, and his idea for making clear they were his own.",
        r: "why the district says he was acting as a school employee, and what it says students felt." },
      { title: "The Supreme Court ponders the right to pray on the 50-yard line", maker: "NPR (National Public Radio)", url: "https://www.npr.org/2022/04/25/1093116619/the-supreme-court-ponders-the-right-to-pray-on-the-50-yard-line", ruling: false,
        p: "the everyday examples the coach’s lawyer compares his prayer to.",
        r: "what the district’s lawyer says about whether the prayer was private, and what the parent says." },
      { title: "Info Brief: Kennedy v. Bremerton School District", maker: "National Constitution Center", url: "https://constitutioncenter.org/education/classroom-resource-library/classroom/10.3-info-brief-kennedy-v-bremerton-school-district-case-brief", ruling: true,
        p: "what the coach did when the district told him to stop, and which rights he said were violated.",
        r: "the reason the district gave for asking him to stop." },
      { title: "Kennedy v. Bremerton School District", maker: "National Constitution Center", url: "https://constitutioncenter.org/the-constitution/supreme-court-case-library/kennedy-v-bremerton-school-district", ruling: true, hard: true,
        p: "what the district admitted about whether students were forced to pray.",
        r: "what parents said about why their sons joined the prayers." },
      { title: "Kennedy v. Bremerton School District", maker: "Oyez (a project of law schools that keeps Supreme Court records and recordings)", url: "https://www.oyez.org/cases/2021/21-418", ruling: true,
        p: "who supported the coach after he refused to stop.",
        r: "how the two lower courts ruled on his suspension." }
    ],
    jacobson: [
      { title: "When the Supreme Court Ruled a Vaccine Could Be Mandatory", maker: "HISTORY (A&E Television Networks), by Dave Roos", url: "https://www.history.com/articles/smallpox-vaccine-supreme-court", ruling: true,
        p: "who Jacobson was, and how large the fine was.",
        r: "how many smallpox cases Boston counted in 1901." },
      { title: "On this day, the Supreme Court rules on vaccines and public health", maker: "National Constitution Center, by Nicholas Mosvick", url: "https://constitutioncenter.org/blog/on-this-day-the-supreme-court-rules-on-vaccines-and-public-health", ruling: true,
        p: "what Jacobson said earlier vaccines had done to him and his son, and the limit Justice Harlan put on the state’s power.",
        r: "who the article says is responsible for deciding what protects the public’s health." },
      { title: "Jacobson v. Massachusetts", maker: "Oyez (a project of law schools that keeps Supreme Court records and recordings)", url: "https://www.oyez.org/cases/1900-1940/197us11", ruling: true,
        p: "the amendment Jacobson said the law broke.",
        r: "what the Cambridge rule allowed, and how small the penalty was." },
      { title: "What Makes Vaccine Mandates Legal?", maker: "JSTOR Daily, by Matthew Wills, September 3, 2021", url: "https://daily.jstor.org/what-makes-vaccine-mandates-legal", ruling: true,
        p: "the three words Jacobson used to describe the vaccine order.",
        r: "how long Massachusetts had been requiring vaccines for schoolchildren, and how many other states did the same." }
    ],
    arizona: [
      { title: "Court to consider Arizona immigration law: A preview in Plain English", maker: "SCOTUSblog (reporters who cover the Supreme Court), by Amy Howe, April 25, 2012", url: "https://www.scotusblog.com/2012/04/court-to-consider-arizona-immigration-law-a-preview-in-plain-english/", ruling: false,
        p: "why Arizona says it had to act, and which parts of its law it says only help enforce U.S. law.",
        r: "who Congress put in charge of immigration, and why one decision-maker matters." },
      { title: "2012: Arizona v. United States", maker: "Library of Congress", url: "https://guides.loc.gov/latinx-civil-rights/arizona-v-united-states", ruling: true,
        p: "why the bill was written, according to the people who wrote it.",
        r: "which part of the Constitution opponents said the law broke." },
      { title: "S.B. 1070: In Plain English", maker: "SCOTUSblog (reporters who cover the Supreme Court), by Amy Howe, June 25, 2012", url: "https://www.scotusblog.com/2012/06/s-b-1070-in-plain-english", ruling: true,
        p: "Justice Scalia’s dissent. What does he say a state has the right to do?",
        r: "the “deliberate choice” Congress made about workers." },
      { title: "Arizona v. United States", maker: "Oyez (a project of law schools that keeps Supreme Court records and recordings)", url: "https://www.oyez.org/cases/2011/11-182", ruling: true,
        p: "when the United States sued. Had the law taken effect yet?",
        r: "how the two lower courts ruled on the four parts of the law." }
    ],
    "fishing-rights": [
      { title: "Treaty of Medicine Creek, 1854", maker: "HistoryLink.org (the online encyclopedia of Washington State history)", url: "https://www.historylink.org/file/5253", ruling: false, hard: true,
        p: "Article 3. Find the words “in common with all citizens of the Territory.” What could they mean?",
        r: "Article 3. Find the words about “usual and accustomed grounds and stations,” and look for what the tribes gave up in the treaty." },
      { title: "Federal Judge George Boldt issues historic ruling affirming Native American treaty fishing rights on February 12, 1974", maker: "HistoryLink.org, by Walt Crowley and David Wilma", url: "https://www.historylink.org/file/5282", ruling: true,
        p: "how other fishermen reacted to the 50 percent share, and who filed papers against it.",
        r: "what Judge Boldt said the government’s promise meant when the treaties were signed." },
      { title: "Frank, Billy Jr. (1931-2014)", maker: "HistoryLink.org, by Robert O. Marritz", url: "https://www.historylink.org/file/8929", ruling: true,
        p: "what Washington’s attorney general argued about how treaty fishermen should be treated.",
        r: "the share of the salmon the tribes were catching at the height of the fish wars." },
      { title: "Remembering Boldt Decision 40 years later", maker: "Washington Office of the Secretary of State", url: "https://www.sos.wa.gov/node/4554", ruling: false,
        p: "the two arguments Slade Gorton made for the State.",
        r: "what Billy Frank Jr. said the decision made possible." },
      { title: "The 50th anniversary of the Boldt Decision is a celebration of Native leadership", maker: "OPB (Oregon Public Broadcasting), by Luna Reyna, March 3, 2024. Told mostly from the tribes’ point of view. It describes arrests and violence.", url: "https://www.opb.org/article/2024/03/03/boldt-decision-50th-anniversary/", ruling: true, hard: true,
        p: "how the State and non-Native fishers answered the court’s orders. Why might they have felt the orders were unfair?",
        r: "who was catching what share of the fish in the early 1960s." }
    ]
  };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function caseKey() {
    var m = location.pathname.match(/cases\/([a-z-]+)\.html/);
    return m ? m[1] : null;
  }

  function render() {
    var key = caseKey();
    var list = SOURCES[key];
    var vault = document.getElementById("vault-content");
    if (!list || !vault || document.getElementById("find-sources")) return;
    var sides = SIDES[key];
    var html =
      '<div class="vault-section-header" id="find-sources">' +
      "<h3>Find Your Sources</h3>" +
      "<p>These are real sources from outside this site. Your written statement needs at least <strong>three</strong>. Write each one on your Source Log.</p>" +
      '<ol class="source-questions">' +
      "<li>Who made this, and why would they know?</li>" +
      "<li>What does it say happened, or say the rule is?</li>" +
      "<li>Who can use it, and what would the other side say back?</li>" +
      "</ol></div>" +
      '<ul class="find-sources-list">';
    list.forEach(function (s) {
      html +=
        '<li class="find-source">' +
        '<a class="find-source-title" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + "</a>" +
        '<p class="find-source-maker"><strong>Made by:</strong> ' + esc(s.maker) + "</p>" +
        '<p class="find-source-tags">' +
        '<span class="find-source-tag">' + (s.ruling ? "Tells how the Court ruled" : "Does not tell how the Court ruled") + "</span>" +
        (s.hard ? '<span class="find-source-tag">Tough reading: try it with a partner</span>' : "") +
        "</p>" +
        '<p class="find-source-look"><strong>Arguing for ' + esc(sides[0]) + "?</strong> Look for " + esc(s.p) + "</p>" +
        '<p class="find-source-look"><strong>Arguing for ' + esc(sides[1]) + "?</strong> Look for " + esc(s.r) + "</p>" +
        "</li>";
    });
    html += "</ul>";
    var box = document.createElement("div");
    box.className = "find-sources no-legal-tips";
    box.innerHTML = html;
    vault.appendChild(box);
  }

  window.CASE_SOURCES = SOURCES;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
