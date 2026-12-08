// ============================================================
// Khodadadi Iron & Fitness — app.js
// ============================================================
// This file powers all JavaScript interactivity on the site.
// The data arrays below are provided for you. Read through them
// to understand the shape of each object before you begin.
//
// You may customize names, values, and content if you like —
// just keep the same property names (keys) in each object.
// ============================================================


// ============================================================
// DATA: CLASS SCHEDULE
// Each object represents one class session offered per week.
// ============================================================
const classes = [
  {
    id: 1,
    name: "Powerlifting Fundamentals",
    category: "Powerlifting",
    day: "Monday",
    time: "6:00 AM",
    duration: 75,
    trainer: "Dr. Touraj Khodadadi",
    level: "Beginner",
    spots: 12,
  },
  {
    id: 2,
    name: "Hypertrophy & Mass",
    category: "Bodybuilding",
    day: "Monday",
    time: "12:00 PM",
    duration: 60,
    trainer: "Marcus \"Granite\" Holloway",
    level: "Intermediate",
    spots: 10,
  },
  {
    id: 3,
    name: "Olympic Lifting Clinic",
    category: "Olympic Lifting",
    day: "Monday",
    time: "5:30 PM",
    duration: 90,
    trainer: "Priya Sondhi",
    level: "Intermediate",
    spots: 8,
  },
  {
    id: 4,
    name: "Iron Conditioning",
    category: "Conditioning",
    day: "Tuesday",
    time: "6:00 AM",
    duration: 45,
    trainer: "Deja Fontaine",
    level: "All Levels",
    spots: 20,
  },
  {
    id: 5,
    name: "Squat & Deadlift Lab",
    category: "Powerlifting",
    day: "Tuesday",
    time: "5:30 PM",
    duration: 90,
    trainer: "Dr. Touraj Khodadadi",
    level: "Intermediate",
    spots: 10,
  },
  {
    id: 6,
    name: "Mobility & Recovery",
    category: "Mobility",
    day: "Wednesday",
    time: "7:00 AM",
    duration: 60,
    trainer: "Yuna Takahashi",
    level: "All Levels",
    spots: 15,
  },
  {
    id: 7,
    name: "Push / Pull / Legs",
    category: "Bodybuilding",
    day: "Wednesday",
    time: "5:30 PM",
    duration: 60,
    trainer: "Marcus \"Granite\" Holloway",
    level: "Beginner",
    spots: 12,
  },
  {
    id: 8,
    name: "Snatch & Clean Fundamentals",
    category: "Olympic Lifting",
    day: "Thursday",
    time: "6:00 AM",
    duration: 75,
    trainer: "Priya Sondhi",
    level: "Beginner",
    spots: 8,
  },
  {
    id: 9,
    name: "Compete Ready",
    category: "Powerlifting",
    day: "Thursday",
    time: "6:00 PM",
    duration: 90,
    trainer: "Dr. Touraj Khodadadi",
    level: "Advanced",
    spots: 6,
  },
  {
    id: 10,
    name: "Metabolic Burn",
    category: "Conditioning",
    day: "Friday",
    time: "6:00 AM",
    duration: 45,
    trainer: "Deja Fontaine",
    level: "All Levels",
    spots: 20,
  },
  {
    id: 11,
    name: "Aesthetics & Definition",
    category: "Bodybuilding",
    day: "Friday",
    time: "4:30 PM",
    duration: 60,
    trainer: "Marcus \"Granite\" Holloway",
    level: "Intermediate",
    spots: 10,
  },
  {
    id: 12,
    name: "Saturday Strength Open",
    category: "Powerlifting",
    day: "Saturday",
    time: "9:00 AM",
    duration: 120,
    trainer: "Dr. Touraj Khodadadi",
    level: "All Levels",
    spots: 16,
  },
  {
    id: 13,
    name: "Active Recovery Flow",
    category: "Mobility",
    day: "Sunday",
    time: "10:00 AM",
    duration: 60,
    trainer: "Yuna Takahashi",
    level: "All Levels",
    spots: 20,
  },
]


// ============================================================
// DATA: TRAINERS
// Each object represents one member of the coaching staff.
// ============================================================
const trainers = [
  {
    id: 1,
    name: "Dr. Touraj Khodadadi",
    title: "Owner & Head Coach",
    specialty: "Powerlifting",
    certifications: ["NSCA-CSCS", "IPF Certified Coach"],
    bio: "Dr. Khodadadi has been competing in powerlifting for over 15 years and holds multiple state records. He founded the gym to bring elite-level coaching to serious athletes at every stage of their journey.",
    icon: "trophy",
  },
  {
    id: 2,
    name: "Marcus \"Granite\" Holloway",
    title: "Bodybuilding Coach",
    specialty: "Bodybuilding",
    certifications: ["NASM-CPT", "IFBB Pro Card"],
    bio: "Marcus competed professionally for a decade before transitioning to full-time coaching. He specializes in hypertrophy programming and competition prep — and yes, the nickname stuck from his first show.",
    icon: "biceps-flexed",
  },
  {
    id: 3,
    name: "Priya Sondhi",
    title: "Olympic Lifting Coach",
    specialty: "Olympic Lifting",
    certifications: ["USAW Level 2", "CrossFit L3"],
    bio: "A former national-level weightlifter, Priya has a gift for breaking down complex movements into teachable parts. Her snatch and clean & jerk clinics sell out weeks in advance.",
    icon: "medal",
  },
  {
    id: 4,
    name: "Deja Fontaine",
    title: "Conditioning Coach",
    specialty: "Conditioning",
    certifications: ["ACE-CPT", "USATF Level 1"],
    bio: "Deja came from a track and field background before discovering strength sports. She designs conditioning programs that build an aerobic engine without sacrificing your gains.",
    icon: "zap",
  },
  {
    id: 5,
    name: "Yuna Takahashi",
    title: "Mobility & Recovery Specialist",
    specialty: "Mobility",
    certifications: ["FRC Mobility Specialist", "RYT-200"],
    bio: "Yuna's approach bridges the gap between yoga, physical therapy, and strength training. Her recovery sessions are the gym's best-kept secret for staying injury-free and training longer.",
    icon: "person-standing",
  },
  {
    id: 6,
    name: "Rex \"Iron Rex\" Dominguez",
    title: "Powerlifting Assistant Coach",
    specialty: "Powerlifting",
    certifications: ["NSCA-CPT", "RPS Certified Meet Director"],
    bio: "Rex has run over a dozen local meets and coached dozens of lifters to their first platform appearances. If you're prepping for your first competition, Rex is who you want in your corner.",
    icon: "cog",
  },
  {
    id: 7,
    name: "Aaliyah Steele",
    title: "Strength & Conditioning Coach",
    specialty: "Conditioning",
    certifications: ["NSCA-CSCS", "Precision Nutrition L1"],
    bio: "Aaliyah blends periodized strength programming with metabolic conditioning work. She's especially focused on helping athletes maintain performance between competition seasons.",
    icon: "target",
  },
  {
    id: 8,
    name: "Nikolai Voss",
    title: "Bodybuilding & Nutrition Coach",
    specialty: "Bodybuilding",
    certifications: ["NASM-CPT", "NASM Nutrition Coach", "NPC Judge"],
    bio: "Nikolai approaches bodybuilding as a science. He tracks and analyzes every phase of training and nutrition, and has helped dozens of athletes reach the stage in peak condition.",
    icon: "chart-bar",
  },
]


// ============================================================
// DATA: MEMBERSHIP TIERS
// Each object represents one membership plan.
// ============================================================
const memberships = [
  {
    id: "iron-starter",
    name: "Iron Starter",
    priceMonthly: 49,
    description: "The perfect starting point for newer athletes ready to build a serious foundation.",
    features: [
      "Gym floor access (6 AM – 8 PM)",
      "4 group classes per month",
      "Access to basic equipment",
      "Locker room access",
    ],
    highlight: false,
  },
  {
    id: "iron-strong",
    name: "Iron Strong",
    priceMonthly: 89,
    description: "For dedicated lifters who want unlimited classes and full access to all training areas.",
    features: [
      "Unlimited gym floor access",
      "Unlimited group classes",
      "Platform & chalk access",
      "1 PT session / month",
      "Locker room + towel service",
    ],
    highlight: true,
  },
  {
    id: "elite-athlete",
    name: "Elite Athlete",
    priceMonthly: 149,
    description: "Full-service training for competitive athletes and those who want the complete experience.",
    features: [
      "Everything in Iron Strong",
      "4 PT sessions / month",
      "Competition prep coaching",
      "Nutrition consultation",
      "Early class registration",
      "Guest passes (2/month)",
    ],
    highlight: false,
  },
]


// ============================================================
// DATA: DISCOUNT RATES
// Maps commitment length (months) to discount percentage.
// ============================================================
const discounts = {
  1: 0,    // month-to-month: no discount
  3: 0.05, // 3-month commitment: 5% off
  6: 0.10, // 6-month commitment: 10% off
  12: 0.15, // 12-month commitment: 15% off
}


// ============================================================
// ============================================================
//
//         STUDENT WORK BEGINS BELOW THIS LINE
//
// ============================================================
// ============================================================


// ============================================================
// SECTION 1: NAVIGATION TOGGLE (All pages — C-rank)
// ============================================================
// Wire up the mobile hamburger menu button.
// When clicked, toggle the mobile-nav between visible and hidden.
// Also update the aria-expanded attribute on the button to
// reflect the open/closed state ("true" or "false").
// ============================================================

// Select the mobile menu button and the mobile nav element.

// Add a click event listener to the button.
//       Inside the handler:
//       - Toggle the 'hidden' class on the mobile nav.
//       - Check whether the nav is now visible (not hidden).
//       - Set the button's aria-expanded attribute to "true" or "false".

const navBtns = document.querySelector('#mobile-menu-btn')
const navMenu = document.querySelector('#mobile-nav')

navBtns.addEventListener('click', () => {
  navMenu.classList.toggle('hidden')
  navBtns.classList.toggle('aria-expanded')
})

// ============================================================
// SECTION 2: CLASS SCHEDULE PAGE (schedule.html — C-rank)
// ============================================================
// Build the class schedule page dynamically from the classes array.
// Only run this code when we're on schedule.html.
// ============================================================

// Check if the element with id "class-grid" exists on the page.
//       If it doesn't, skip this entire section.

const schedule = document.querySelector('#class-grid')
if (schedule) {
  // ---- C-rank: Build class cards ----
  // Write a function called buildClassCard(classObj) that:
  //       - Creates a <div> element
  //       - Adds appropriate Tailwind classes for card styling
  //         (look at how the membership cards are styled for inspiration,
  //          or invent your own style — dark background, border, rounded)
  //       - Sets a data attribute on the card: data-category="Powerlifting"
  //         (use the classObj.category value)
  //       - Displays: class name, day + time, trainer, level, duration, available spots
  //       - Returns the finished element (does NOT append it to the DOM)
  function buildClassCard(classObj) {
    const card = document.createElement('div')
    card.classList.add(
      'bg-slate-900',
      'border',
      'border-slate-700',
      'rounded-xl',
      'p-5',
      'space-y-3'
    )

    card.dataset.category = classObj.category
    card.dataset.id = classObj.id

    const category = document.createElement("span")
    category.textContent = classObj.category.toUpperCase()
    category.classList.add(
      "inline-block",
      "bg-yellow-500",
      "text-black",
      "font-bold",
      "text-xs",
      "px-3",
      "py-1",
      "rounded-full"
    )

    const name = document.createElement("h3")
    name.textContent = classObj.name
    name.classList.add(
      "text-white",
      "text-2xl",
      "font-bold"
    )

    const timing = document.createElement("p")
    timing.textContent = `${classObj.day} • ${classObj.time}`
    timing.classList.add(
      "text-yellow-400",
      "font-semibold"
    )

    const trainer = document.createElement('p')
    trainer.textContent = `Coach: ${classObj.trainer}`
    trainer.classList.add("text-slate-300")

    const details = document.createElement('div')
    details.classList.add('flex', 'gap-2')

    const level = document.createElement("span")
    level.textContent = classObj.level

    const duration = document.createElement("span")
    duration.textContent = `${classObj.duration} min`

    const spots = document.createElement("span")
    spots.textContent = `${classObj.spots} spots`

    const information = [level, duration, spots]

    information.forEach(badge => {
      badge.classList.add(
        'bg-slate-700',
        'text-slate-200',
        'text-sm',
        'px-2',
        'py-1',
        'rounded'
      )
      details.appendChild(badge)
    })

    card.appendChild(category)
    card.appendChild(name)
    card.appendChild(timing)
    card.appendChild(trainer)
    card.appendChild(details)

    return card
  }

  // Write a function called renderClasses(filteredClasses) that:
  //       - Clears the current content of the class-grid element
  //       - Loops through the filteredClasses array
  //       - Calls buildClassCard() for each one and appends the result to the grid
  //       - Shows the no-results message if the array is empty, hides it otherwise
  function renderClasses(filteredClasses) {
    const empty = document.querySelector('#no-results')
    schedule.innerHTML = ''

    for (item of filteredClasses) {
      const card = buildClassCard(item)
      schedule.appendChild(card)
    }

    if (filteredClasses.length === 0) {
      empty.classList.remove('hidden')
    } else {
      empty.classList.add('hidden')
    }
  }

  // Call renderClasses(classes) to populate the grid on page load.
  schedule.addEventListener('load', renderClasses(classes))

  // ---- C-rank: Filter buttons ----
  // Build filter buttons from the classes data.
  //       - Get a unique list of category values from the classes array.
  //       - Build one button per category, plus an "All" button at the start.
  //       - Append all buttons to the element with id "filter-buttons".
  //       - Style buttons: inactive = outlined, active = gold filled background.

  let filterContainer = document.querySelector('#filter-buttons')
  filterContainer.textContent = ''
  classFilters = ['All']
  classes.forEach(cat => {
    if (!classFilters.includes(cat.category)) {
      classFilters.push(cat.category)
    }
  })
  classFilters.forEach(name => {
    const but = document.createElement('button')
    but.textContent = name
    but.classList.add(
      'font-bold',
      'rounded-xl',
      'px-4',
      'py-2'
    )
    if (name === 'All') {
      but.classList.add(
        "bg-yellow-500",
        "text-black"
      )
    } else {
      but.classList.add(
        'border',
        'border-slate-700'
      )
    }
    filterContainer.appendChild(but)
  })

  // Add click event listeners to the filter buttons.
  //       When a button is clicked:
  //       - Update which button has the "active" visual style.
  //       - Filter the classes array to only those matching the selected category
  //         (clicking "All" should show all classes).
  //       - Call renderClasses() with the filtered array.
  filterContainer.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault()
      filterContainer.querySelectorAll('button').forEach(btnSequel => {
        btnSequel.classList.remove('bg-yellow-500', 'text-black')
        btnSequel.classList.add('border', 'border-slate-700')
      })
      btn.classList.add('bg-yellow-500', 'text-black')
      btn.classList.remove('border', 'border-slate-700')
      if (btn.textContent === 'All') {
        renderClasses(classes)
      } else {
        renderClasses(classes.filter(classObj => classObj.category === btn.textContent))
      }
    })

  })
}


// ============================================================
// SECTION 3: TRAINERS PAGE (trainers.html — B-rank)
// ============================================================
// Build the trainer cards from the trainers array.
// Only run this code when we're on trainers.html.
// ============================================================

// Check if the element with id "trainer-grid" exists on the page.
//       If it doesn't, skip this entire section.

const trainerCards = document.querySelector('#trainer-grid')
if (trainerCards) {
  // ---- B-rank: Build trainer cards ----
  // Write a function called buildTrainerCard(trainerObj) that:
  //       - Creates a <div> element styled as a card
  //       - Sets a data attribute: data-specialty="Powerlifting"
  //       - Displays: icon (use trainerObj.icon with Lucide: create an <i> element,
  //         set its data-lucide attribute to the icon name, then call lucide.createIcons()),
  //         name, title, specialty, certifications (as a list or tags), and bio text
  //       - Returns the finished element
  function buildTrainerCard(trainerObj) {
    const card = document.createElement('div')
    card.classList.add(
      'bg-slate-800',
      'border',
      'border-slate-700',
      'rounded-xl',
      'p-4',
      'space-y-3'
    )

    card.dataset.specialty = trainerObj.specialty
    card.dataset.id = trainerObj.id

    const icon = document.createElement("i")
    icon.setAttribute('data-lucide', trainerObj.icon)
    icon.classList.add(
      'text-yellow-500',
      'w-12',
      'h-12'
    )

    const name = document.createElement("h3")
    name.textContent = trainerObj.name
    name.classList.add(
      "text-white",
      "font-bold",
      'text-lg',
      'm-0'
    )

    const title = document.createElement("h4")
    title.textContent = trainerObj.title
    title.classList.add(
      "text-yellow-500",
      "font-bold",
      'uppercase',
      'text-sm',
      'm-0'
    )

    const specialty = document.createElement("span")
    specialty.textContent = trainerObj.specialty
    specialty.classList.add(
      'bg-slate-700',
      'text-slate-200',
      'text-xs',
      'px-2',
      'py-1',
      'rounded',
      'inline-block'
    )

    const listCert = document.createElement('ul')
    listCert.classList.add('flex', 'flex-col', 'gap-1')
    trainerObj.certifications.forEach(cert => {
      const certItem = document.createElement('li')
      certItem.textContent = `✓ ${cert}`
      certItem.classList.add('text-sm')
      listCert.appendChild(certItem)
    })

    const biography = document.createElement("p")
    biography.textContent = trainerObj.bio
    biography.classList.add(
      'text-slate-400',
      'text-sm',
      'leading-relaxed',
      'm-0'
    )

    card.appendChild(icon)
    card.appendChild(name)
    card.appendChild(title)
    card.appendChild(specialty)
    card.appendChild(listCert)
    card.appendChild(biography)

    return card
  }

  // Write a function called renderTrainers(filteredTrainers) that:
  //       - Clears the trainer-grid
  //       - Loops through filteredTrainers and appends a card for each
  //       - Shows the no-trainer-results message if empty
  function renderTrainers(filteredTrainers) {
    const empty = document.querySelector('#no-trainer-results')
    trainerCards.innerHTML = ""

    for (item of filteredTrainers) {
      const card = buildTrainerCard(item)
      trainerCards.appendChild(card)
    }

    if (filteredTrainers.length === 0) {
      empty.classList.remove('hidden')
    } else {
      empty.classList.add('hidden')
    }
    lucide.createIcons()
  }

  // Call renderTrainers(trainers) to populate on page load.
  trainerCards.addEventListener('load', renderTrainers(trainers))
  let currentFilter = 'All'

  // ---- B-rank: Filter buttons (trainer page) ----
  // Build specialty filter buttons (same pattern as schedule page).
  //       Append them to the element with id "trainer-filter-buttons".
  //       When a button is clicked, filter trainers by specialty and re-render.
  let filterContainer = document.querySelector('#trainer-filter-buttons')
  filterContainer.textContent = ''
  classFilters = ['All']
  trainers.forEach(cat => {
    if (!classFilters.includes(cat.specialty)) {
      classFilters.push(cat.specialty)
    }
  })
  classFilters.forEach(name => {
    const but = document.createElement('button')
    but.textContent = name
    but.classList.add(
      'font-bold',
      'rounded-xl',
      'px-4',
      'py-2'
    )
    if (name === currentFilter) {
      but.classList.add(
        "bg-yellow-500",
        "text-black"
      )
    } else {
      but.classList.add(
        'border',
        'border-slate-700'
      )
    }
    filterContainer.appendChild(but)
  })

  filterContainer.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault()
      filterContainer.querySelectorAll('button').forEach(btnSequel => {
        btnSequel.classList.remove('bg-yellow-500', 'text-black')
        btnSequel.classList.add('border', 'border-slate-700')
      })
      btn.classList.add('bg-yellow-500', 'text-black')
      btn.classList.remove('border', 'border-slate-700')
      currentFilter = btn.textContent
      if (currentFilter === 'All') {
        renderTrainers(trainers)
      } else {
        const newTrainer = trainers.filter(trainerObj => trainerObj.specialty === currentFilter)
        renderTrainers(newTrainer)
      }
    })

  })


  // ---- B-rank: Active filter state ----
  // Make sure only one filter button appears "active" at a time,
  //       on both the schedule page and the trainers page.
  //       The "All" button should be active by default on page load.

  // ---- A-rank: Live search ----
  // Find the trainer search input (id="trainer-search").
  //       Add an 'input' event listener to it.
  //       On each keystroke:
  //       - Get the current search term (trimmed, lowercased).
  //       - Filter the trainers array: include a trainer if their name OR
  //         specialty contains the search term.
  //       - ALSO apply the currently active category filter (if any).
  //         Both filters should work together at the same time.
  //       - Call renderTrainers() with the combined result.
  const searchBar = document.querySelector('#trainer-search')
  searchBar.addEventListener('input', (e) => {
    const inText = e.target.value.trim().toLowerCase()
    if (inText === "") {
      if (currentFilter === 'All') {
        renderTrainers(trainers)
      } else {
        const newTrainer = trainers.filter(trainerObj => trainerObj.specialty.toLowerCase() === currentFilter.toLowerCase())
        renderTrainers(newTrainer)
      }
    } else {
      if (currentFilter === 'All') {
        const oneFilter = trainers.filter(trainerObj => trainerObj.name.toLowerCase().includes(inText) || trainerObj.specialty.toLowerCase().includes(inText))
        renderTrainers(oneFilter)
      } else {
        const firstFilter = trainers.filter(trainerObj => trainerObj.specialty.toLowerCase() === currentFilter.toLowerCase())
        const doubleFilter = firstFilter.filter(trainerObj => trainerObj.name.toLowerCase().includes(inText) || trainerObj.specialty.toLowerCase().includes(inText))
        renderTrainers(doubleFilter)
      }
    }
  })
}


// ============================================================
// SECTION 4: MEMBERSHIP PAGE (membership.html — C-rank)
// ============================================================
// Build membership tier cards and wire up the calculator + form.
// Only run this code when we're on membership.html.
// ============================================================

// Check if the element with id "membership-grid" exists.
//       If it doesn't, skip this entire section.

const memberGrid = document.querySelector('#membership-grid')
if (memberGrid) {
  // ---- C-rank: Build membership tier cards ----
  // Write a function called buildMembershipCard(membershipObj) that:
  //       - Creates a styled <div> card element
  //       - Uses membershipObj.highlight to give the featured plan
  //         a distinct visual treatment (gold border, different background, etc.)
  //       - Displays: plan name, monthly price, description, feature list
  //       - Includes a "Join Now" button
  //       - Returns the element
  function buildMembershipCard(membershipObj) {
    const card = document.createElement('div')
    card.classList.add(
      'bg-slate-800',
      'rounded-xl',
      'p-4',
      'space-y-3',
      'border',
      'flex',
      'flex-col'
    )

    if (membershipObj.highlight) {
      card.classList.add(
        "border-yellow-500",
      )
    } else {
      card.classList.add(
        'border-slate-700'
      )
    }

    const title = document.createElement("h3")
    title.textContent = membershipObj.name
    title.classList.add(
      'text-lg',
      'font-bold',
      'text-white'
    )

    const priceWrapper = document.createElement('div')
    priceWrapper.classList.add('mb-4')

    const price = document.createElement("span")
    price.textContent = `$${membershipObj.priceMonthly}`
    price.classList.add(
      'text-5xl',
      'font-bold',
      'text-yellow-500'
    )

    const perMonth = document.createElement("span")
    perMonth.textContent = "/mo"
    perMonth.classList.add(
      'text-slate-400',
      'ml-1'
    )

    priceWrapper.append(price, perMonth)

    const description = document.createElement("p")
    description.textContent = membershipObj.description
    description.classList.add(
      'text-slate-300',
      'mb-6'
    )

    const featureList = document.createElement("ul")
    featureList.className = "space-y-3 mb-8"

    membershipObj.features.forEach(feature => {
      const li = document.createElement("li")
      li.classList.add(
        'flex',
        'items-center',
        'gap-2',
        'text-slate-200'
      )

      const check = document.createElement("span")
      check.textContent = "✓"
      check.classList.add('text-yellow-500', 'font-bold')

      const text = document.createElement("span")
      text.textContent = feature

      li.append(check, text)
      featureList.appendChild(li)
    })

    const joinBtn = document.createElement("button")
    joinBtn.textContent = "Join Now"
    if (membershipObj.highlight) {
      joinBtn.classList.add(
        'w-full',
        'bg-yellow-500',
        'text-black',
        'font-bold',
        'py-3',
        'rounded-md',
        'hover:bg-yellow-400',
        'transition',
        'mt-auto'
      )
    } else {
      joinBtn.classList.add(
        'w-full',
        'border',
        'border-yellow-500',
        'text-yellow-500',
        'font-bold',
        'py-3',
        'rounded-md',
        'hover:bg-yellow-500',
        'hover:text-black',
        'transition',
        'mt-auto'
      )
    }
    joinBtn.dataset.id = membershipObj.id

    card.appendChild(title)
    card.appendChild(priceWrapper)
    card.appendChild(description)
    card.appendChild(featureList)
    card.appendChild(joinBtn)

    return card
  }

  // Loop through the memberships array.
  //       Call buildMembershipCard() for each one and append to the membership-grid.
  memberships.forEach(member => {
    memberGrid.appendChild(buildMembershipCard(member))
  })

  // ---- C-rank: Populate plan selects ----
  // The membership page has two <select> elements for choosing a plan:
  //       - id="calc-plan"  (in the calculator)
  //       - id="signup-plan" (in the sign-up form)
  //       Loop through the memberships array and add an <option> to each select.
  //       The option's value should be the membership id, and its text should be
  //       the plan name + base monthly price (e.g., "Iron Starter — $49/mo").
  const planCalc = document.querySelector("#calc-plan")
  const planSignups = document.querySelector('#signup-plan')

  memberships.forEach(member => {
    const myCalcOption = document.createElement("option")
    myCalcOption.value = member.id
    myCalcOption.textContent = `${member.name} — $${member.priceMonthly}/mo`

    const mySignOption = document.createElement("option")
    mySignOption.value = member.id
    mySignOption.textContent = `${member.name} — $${member.priceMonthly}/mo`

    planCalc.appendChild(myCalcOption)
    planSignups.appendChild(mySignOption)
  })

  // ---- C-rank: Sign-up form validation ----
  // Find the form with id "signup-form".
  //       Add a 'submit' event listener.
  //       In the handler:
  //       - Call e.preventDefault() to stop the page from reloading.
  //       - Validate that required fields are not empty:
  //           first name, last name, email, plan selection.
  //       - For each invalid field, show its error message element
  //         (they have class "error-msg" and a data-for attribute matching the input id).
  //         Add a red border to the invalid input.
  //         Remove the error when the field is valid.
  //       - If any errors exist, show the form-error-summary div and return early.
  //       - If all fields are valid, hide the form and show the signup-confirmation div.
  const form = document.querySelector('#signup-form')
  form.addEventListener('submit', (e) => {
    e.preventDefault()

    let hasErrors = false

    const requiredFields = [
      'signup-firstname',
      'signup-lastname',
      'signup-email',
      'signup-plan'
    ]

    requiredFields.forEach(id => {
      const input = document.querySelector(`#${id}`)
      const errorMsg = document.querySelector(
        `.error-msg[data-for="${id}"]`
      )

      if (!input.value.trim()) {
        hasErrors = true
        input.classList.add("border-red-500")
        input.classList.remove("border-iron-500")
        errorMsg.classList.remove("hidden")
      } else {
        input.classList.remove("border-red-500")
        input.classList.add("border-iron-500")
        errorMsg.classList.add("hidden")
      }
    })

    const errorSummary = document.querySelector("#form-error-summary")

    if (hasErrors) {
      errorSummary.classList.remove("hidden")
      return
    }

    const selectedMembership = memberships.find(membership => membership.id === planSignups.value)

    const fName = document.querySelector("#signup-firstname").value

    document.querySelector("#confirmation-text").textContent =
      `Your ${selectedMembership.name} membership request has been submitted, ${fName}! We'll contact you within 24 hours to get you started`

    errorSummary.classList.add("hidden")
    form.classList.add("hidden")

    document.querySelector("#signup-confirmation").classList.remove("hidden")

    // ---- A-rank: localStorage persistence ----
    // After a successful form submission, save the submitted data to localStorage.
    //       Key: "kif_signup"
    //       Value: JSON string with { firstname, lastname, email, plan, submittedAt }
    const myLocal = {
      firstName: fName,
      lastName: document.querySelector("#signup-lastname").value,
      email: document.querySelector("#signup-email").value,
      plan: document.querySelector("#signup-plan").value
    }

    const key = 'kif_signup'
    localStorage.setItem(key, JSON.stringify(myLocal))
  })

  // ---- B-rank: Cost calculator ----
  // Add a 'change' event listener to both the calc-plan and calc-months selects.
  //       When either changes:
  //       - Read the selected plan id from calc-plan.
  //       - Read the selected month count from calc-months (it's a string — convert to number).
  //       - Find the matching membership in the memberships array.
  //       - Look up the discount rate from the discounts object.
  //       - Calculate:
  //           discountedMonthly = priceMonthly * (1 - discountRate)
  //           totalCost = discountedMonthly * months
  //       - If no plan is selected, hide calc-output and show calc-prompt.
  //       - If a plan is selected:
  //           - Show calc-output, hide calc-prompt.
  //           - Set calc-monthly to the discounted monthly rate (formatted as "$XX.XX/mo").
  //           - Set calc-discount to the discount percentage (e.g., "10% off" or "No discount").
  //           - Set calc-total to the total cost (formatted as "$XXX.XX").
  const calcMonths = document.querySelector("#calc-months")
  const calcPrompt = document.querySelector("#calc-prompt")
  const calcOutput = document.querySelector("#calc-output")
  const calcMonthly = document.querySelector("#calc-monthly")
  const calcDiscount = document.querySelector("#calc-discount")
  const calcTotal = document.querySelector("#calc-total")

  function updateCalculator() {
    const planId = planCalc.value
    const months = Number(calcMonths.value)

    if (!planId) {
      calcOutput.classList.add("hidden")
      calcPrompt.classList.remove("hidden")
      return
    }

    const membership = memberships.find(membership => membership.id === planId)

    const discountRate = discounts[months]

    const discountedMonthly = membership.priceMonthly * (1 - discountRate)

    const totalCost = discountedMonthly * months

    calcPrompt.classList.add("hidden")
    calcOutput.classList.remove("hidden")

    calcMonthly.textContent = `$${discountedMonthly.toFixed(2)}/mo`

    if (discountRate > 0) {
      calcDiscount.textContent = `${discountRate * 100}% off`
    } else {
      calcDiscount.textContent = 'No discount'
    }

    calcTotal.textContent = `$${totalCost.toFixed(2)}`
  }

  planCalc.addEventListener("change", updateCalculator)
  calcMonths.addEventListener("change", updateCalculator)

  // ---- B-rank: Form reads selected tier ----
  // When the form is successfully submitted, read the selected plan from signup-plan.
  //       Find the matching membership object.
  //       In the confirmation message (id="confirmation-text"), include the plan name.
  //       Example: "Your Iron Strong membership request has been submitted..."
  // ALEX NOTE: SEE INSIDE THE SUBMIT LISTENER

  // ---- A-rank: "Join Now" pre-selects plan + scrollIntoView ----
  // Each membership card has a "Join Now" button.
  //       Use event delegation on the membership-grid to handle all button clicks.
  //       When a "Join Now" button is clicked:
  //       - Read the plan id from the button's data-plan attribute (add this when building the card).
  //       - Set the signup-plan select to that plan value.
  //       - Call scrollIntoView({ behavior: 'smooth', block: 'start' })
  //         on the signup section (id="signup").
  //ALEX NOTE: I used dataset.id insted of dataset.plan, same result
  memberGrid.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault()
      const value = btn.dataset.id
      planSignups.value = value
      document.querySelector('#signup').scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  })

  // TODO: On page load, check if "kif_signup" exists in localStorage.
  //       If it does:
  //       - Parse the stored data.
  //       - Show the signup-confirmation div immediately (hide the form).
  //       - Update the confirmation text to include the user's first name and plan.
  //       - Wire up the "Submit another request" button (id="reset-form-btn"):
  //           clicking it should remove the localStorage entry, hide the confirmation,
  //           and show the form again.
  const doneAlready = localStorage.getItem('kif_signup')
  if (doneAlready) {
    const pastSubmission = JSON.parse(doneAlready)
    const confirmationMessage = document.querySelector('#signup-confirmation')
    const confirmationText = document.querySelector("#confirmation-text")

    form.classList.add("hidden")
    confirmationMessage.classList.remove('hidden')

    confirmationText.textContent = `Your ${pastSubmission.plan} membership request has been submitted, ${pastSubmission.firstName}! We'll contact you within 24 hours to get you started`

    const reset = document.querySelector('#reset-form-btn')
    reset.addEventListener('click', () => {
      localStorage.removeItem('kif_signup')
      confirmationMessage.classList.add('hidden')
      form.classList.remove("hidden")
    })
  }
}
