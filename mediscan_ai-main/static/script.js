
// DOM Elements
const menuToggle = document.getElementById('menu-toggle');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');
const mobileMenu = document.getElementById('mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const symptomForm = document.getElementById('symptom-form');
const reportResult = document.getElementById('report-result');
const newReportBtn = document.getElementById('new-report-btn');

// Data
const diseasesData = [
  {
    id: "d1",
    name: "Common Cold",
    description: "A viral infection of the upper respiratory tract that primarily affects the nose and throat.",
    category: "Respiratory",
    symptoms: [
      "Runny or stuffy nose",
      "Sore throat",
      "Cough",
      "Congestion",
      "Slight body aches",
      "Mild headache",
      "Sneezing",
      "Low-grade fever"
    ],
    precautions: [
      "Wash hands frequently",
      "Avoid close contact with sick people",
      "Cover mouth and nose when coughing/sneezing",
      "Stay hydrated",
      "Rest adequately"
    ],
    treatments: [
      "Rest and adequate fluid intake",
      "Over-the-counter pain relievers",
      "Decongestants for symptom relief",
      "Throat lozenges for sore throat",
      "Humidifier to ease congestion"
    ]
  },
  {
    id: "d2",
    name: "Hypertension",
    description: "A long-term medical condition in which the blood pressure in the arteries is persistently elevated.",
    category: "Cardiovascular",
    symptoms: [
      "Often asymptomatic",
      "Headaches",
      "Shortness of breath",
      "Nosebleeds",
      "Visual changes",
      "Dizziness",
      "Chest pain (in severe cases)"
    ],
    precautions: [
      "Regular blood pressure monitoring",
      "Maintain healthy weight",
      "Limit sodium intake",
      "Regular physical activity",
      "Limit alcohol consumption",
      "Quit smoking"
    ],
    treatments: [
      "Lifestyle modifications",
      "Diuretics",
      "ACE inhibitors",
      "Angiotensin II receptor blockers",
      "Calcium channel blockers",
      "Regular medical check-ups"
    ]
  },
  {
    id: "d3",
    name: "Type 2 Diabetes",
    description: "A chronic condition that affects the way the body metabolizes sugar (glucose).",
    category: "Metabolic",
    symptoms: [
      "Increased thirst",
      "Frequent urination",
      "Increased hunger",
      "Unintended weight loss",
      "Fatigue",
      "Blurred vision",
      "Slow-healing sores",
      "Frequent infections"
    ],
    precautions: [
      "Maintain healthy weight",
      "Regular physical activity",
      "Healthy diet with limited sugar",
      "Regular blood sugar monitoring",
      "Regular medical check-ups",
      "Proper foot care"
    ],
    treatments: [
      "Lifestyle modifications",
      "Blood sugar monitoring",
      "Metformin and other diabetes medications",
      "Insulin therapy (if necessary)",
      "Regular medical check-ups",
      "Comprehensive foot care"
    ]
  }
];

const remediesData = [
  {
    issue: "Common Cold",
    remedies: [
      "Tulsi (Holy Basil) tea with honey and ginger",
      "Steam inhalation with ajwain (carom seeds)",
      "Turmeric milk (Golden milk/Haldi doodh)",
      "Black pepper and honey in warm water",
      "Gargling with warm salt water"
    ]
  },
  {
    issue: "Sore Throat",
    remedies: [
      "Licorice (mulethi) root tea",
      "Ginger, honey, and lemon tea",
      "Turmeric gargle",
      "Clove and cinnamon tea",
      "Ginger and tulsi decoction"
    ]
  },
  {
    issue: "Indigestion",
    remedies: [
      "Jeera (cumin) water",
      "Pudina (mint) tea",
      "Ajwain (carom seeds) with warm water",
      "Saunf (fennel seeds) after meals",
      "Ginger and lemon tea"
    ]
  },
  {
    issue: "Headache",
    remedies: [
      "Coriander seed tea",
      "Brahmi (Bacopa) paste applied to forehead",
      "Peppermint oil massage on temples",
      "Clove oil application (diluted)",
      "Tulsi leaves paste"
    ]
  },
  {
    issue: "Joint Pain",
    remedies: [
      "Turmeric and ginger paste for external application",
      "Sesame oil massage",
      "Fenugreek seeds soaked overnight and consumed",
      "Ashwagandha powder with milk",
      "Methi (fenugreek) seed paste for application"
    ]
  },
  {
    issue: "Insomnia",
    remedies: [
      "Warm milk with nutmeg",
      "Brahmi (Bacopa monnieri) tea",
      "Ashwagandha with milk before bed",
      "Chamomile tea (introduced to Indian medicine)",
      "Jatamansi powder in small amounts"
    ]
  }
];

const medicinalPlantsData = [
  {
    id: "p1",
    name: "Tulsi (Holy Basil)",
    scientific: "Ocimum sanctum",
    image: "../static/images/tulsi.jpg",
    description: "A sacred plant in Hindu belief, Tulsi is revered for its healing properties and spiritual significance.",
    uses: [
      "Treats coughs, colds, and respiratory disorders",
      "Reduces stress and anxiety",
      "Helps lower blood sugar levels",
      "Anti-inflammatory and antimicrobial properties",
      "Boosts immunity and aids in digestion"
    ]
  },
  {
    id: "p2",
    name: "Neem",
    scientific: "Azadirachta indica",
    image: "../static/images/neem.webp",
    description: "Known as the 'village pharmacy' in India, neem is one of the most versatile medicinal plants with numerous benefits.",
    uses: [
      "Treatment for skin conditions like acne and eczema",
      "Natural pesticide and insect repellent",
      "Dental care for gum disease and tooth decay",
      "Anti-inflammatory and antimicrobial properties",
      "Blood purifier and detoxification agent"
    ]
  },
  {
    id: "p3",
    name: "Turmeric",
    scientific: "Curcuma longa",
    image: "../static/images/turmeric.jpg",
    description: "A bright yellow spice that has been used in Indian cooking and medicine for thousands of years.",
    uses: [
      "Powerful anti-inflammatory and antioxidant",
      "Supports joint health and arthritis relief",
      "Improves digestion and liver function",
      "Enhances immune system response",
      "Wound healing and skin health"
    ]
  },
  {
    id: "p4",
    name: "Ginger",
    scientific: "Zingiber officinale",
    image: "../static/images/ginger.jpg",
    description: "A pungent root that is widely used in cooking and traditional medicine systems across the world.",
    uses: [
      "Relieves nausea and digestive discomfort",
      "Anti-inflammatory for joint pain",
      "Helps reduce muscle pain and soreness",
      "Lowers blood sugar levels",
      "Treats chronic indigestion and cold symptoms"
    ]
  },
  {
    id: "p5",
    name: "Ashwagandha",
    scientific: "Withania somnifera",
    image: "../static/images/ashwagandha.webp",
    description: "An ancient medicinal herb classified as an adaptogen, helping the body manage stress.",
    uses: [
      "Reduces stress and anxiety",
      "Improves concentration and mental clarity",
      "Boosts energy and reduces fatigue",
      "Supports immune system function",
      "May improve strength and muscle recovery"
    ]
  },
  {
    id: "p6",
    name: "Aloe Vera",
    scientific: "Aloe barbadensis miller",
    image: "../static/images/alovera.jpg",
    description: "A succulent plant species used for medicinal purposes since ancient times.",
    uses: [
      "Soothes and heals skin burns and wounds",
      "Moisturizes and hydrates skin",
      "Reduces constipation when ingested",
      "Contains antioxidants and antibacterial properties",
      "May help lower blood sugar levels"
    ]
  },
  {
    id: "p7",
    name: "Fenugreek",
    scientific: "Trigonella foenum-graecum",
    image: "../static/images/fenugreek.jpg",
    description: "An annual herb with light green leaves and small white flowers used in both cooking and medicine.",
    uses: [
      "Helps control blood sugar levels",
      "Increases milk production in nursing mothers",
      "May reduce cholesterol levels",
      "Anti-inflammatory properties",
      "Helps with digestive problems"
    ]
  },
  {
    id: "p8",
    name: "Amla (Indian Gooseberry)",
    scientific: "Phyllanthus emblica",
    image: "../static/images/amla.webp",
    description: "One of the richest sources of Vitamin C, widely used in Ayurvedic preparations.",
    uses: [
      "Boosts immunity and fights infections",
      "Improves digestion and metabolism",
      "Enhances hair growth and reduces hair fall",
      "Supports eye health",
      "Anti-aging properties for skin"
    ]
  }
];

const dietData = {
  general: {
    title: "General Wellness Diet",
    description: "A balanced diet for maintaining overall health and wellbeing.",
    meals: {
      breakfast: [
        { name: "Oatmeal with Fresh Fruits", details: "Fiber-rich start to the day" },
        { name: "Whole Grain Toast with Avocado", details: "Healthy fats and complex carbs" },
        { name: "Greek Yogurt with Nuts and Honey", details: "Protein and probiotics" }
      ],
      lunch: [
        { name: "Quinoa Bowl with Vegetables", details: "Complete protein and nutrients" },
        { name: "Lentil Soup with Whole Grain Bread", details: "Plant protein and fiber" },
        { name: "Grilled Chicken Salad", details: "Lean protein and fresh vegetables" }
      ],
      dinner: [
        { name: "Baked Fish with Steamed Vegetables", details: "Omega-3 fatty acids and nutrients" },
        { name: "Stir-fried Tofu with Brown Rice", details: "Plant protein and complex carbs" },
        { name: "Vegetable and Bean Curry", details: "Plant protein and anti-inflammatory spices" }
      ]
    },
    tips: [
      "Stay hydrated by drinking at least 8 glasses of water daily",
      "Include a variety of colorful fruits and vegetables",
      "Limit processed foods and added sugars",
      "Choose whole grains over refined grains",
      "Include healthy fats from sources like nuts, seeds, and avocados"
    ]
  },
  diabetes: {
    title: "Diabetes Management Diet",
    description: "A diet plan focused on controlling blood sugar levels and managing diabetes.",
    meals: {
      breakfast: [
        { name: "Steel-cut Oats with Cinnamon", details: "Low glycemic index, stabilizes blood sugar" },
        { name: "Egg White Omelet with Vegetables", details: "Protein without saturated fat" },
        { name: "Chia Seed Pudding with Berries", details: "Fiber, omega-3, and low-sugar fruits" }
      ],
      lunch: [
        { name: "Grilled Chicken and Vegetable Wrap", details: "Protein with complex carbs" },
        { name: "Lentil and Vegetable Soup", details: "Fiber and plant protein" },
        { name: "Tuna Salad with Olive Oil Dressing", details: "Lean protein and healthy fats" }
      ],
      dinner: [
        { name: "Baked Fish with Quinoa", details: "Lean protein with low-GI grain" },
        { name: "Turkey and Vegetable Stir-fry", details: "Lean protein with fiber-rich vegetables" },
        { name: "Chickpea and Vegetable Curry", details: "Plant protein with spices that help blood sugar" }
      ]
    },
    tips: [
      "Monitor carbohydrate intake and maintain consistency",
      "Choose low glycemic index foods to avoid blood sugar spikes",
      "Eat regularly scheduled meals to maintain stable blood glucose",
      "Include lean proteins in each meal",
      "Limit or avoid sugary drinks and fruit juices"
    ]
  },
  heart: {
    title: "Heart Health Diet",
    description: "A diet designed to support cardiovascular health and reduce risk factors.",
    meals: {
      breakfast: [
        { name: "Overnight Oats with Berries", details: "Soluble fiber helps lower cholesterol" },
        { name: "Whole Grain Toast with Avocado", details: "Monounsaturated fats support heart health" },
        { name: "Berry and Spinach Smoothie", details: "Antioxidants and leafy greens" }
      ],
      lunch: [
        { name: "Mediterranean Salad with Olive Oil", details: "Heart-healthy fats and vegetables" },
        { name: "Lentil Soup with Vegetables", details: "Plant protein and fiber to lower cholesterol" },
        { name: "Grilled Fish Tacos", details: "Omega-3 fatty acids support heart function" }
      ],
      dinner: [
        { name: "Baked Salmon with Quinoa", details: "Rich in omega-3s and fiber" },
        { name: "Vegetable and Bean Soup", details: "Low in saturated fat, high in fiber" },
        { name: "Stir-fried Tofu with Brown Rice", details: "Plant protein with lower sodium" }
      ]
    },
    tips: [
      "Limit sodium intake to help control blood pressure",
      "Choose lean proteins and plant-based protein sources",
      "Include foods rich in omega-3 fatty acids",
      "Avoid trans fats and limit saturated fats",
      "Incorporate heart-healthy nuts like walnuts and almonds"
    ]
  },
  weight: {
    title: "Weight Management Diet",
    description: "A balanced approach to healthy weight loss and maintenance.",
    meals: {
      breakfast: [
        { name: "Greek Yogurt with Berries", details: "High protein, low calorie" },
        { name: "Vegetable Omelet", details: "Protein-rich with added nutrients" },
        { name: "Overnight Oats with Chia Seeds", details: "Fiber keeps you full longer" }
      ],
      lunch: [
        { name: "Grilled Chicken and Vegetable Salad", details: "Lean protein with fiber" },
        { name: "Lentil Soup with Side Salad", details: "Plant protein and volume eating" },
        { name: "Tuna Wrap with Lettuce Instead of Bread", details: "Lower calorie option" }
      ],
      dinner: [
        { name: "Baked Fish with Steamed Vegetables", details: "Lean protein, low calorie" },
        { name: "Cauliflower Rice Stir-fry", details: "Lower carb alternative" },
        { name: "Vegetable Soup with Lean Protein", details: "Volume eating with nutrition" }
      ]
    },
    tips: [
      "Focus on portion control rather than strict restrictions",
      "Increase protein intake to help preserve muscle mass",
      "Choose high-fiber foods that keep you fuller longer",
      "Stay hydrated as thirst can sometimes be confused with hunger",
      "Plan meals ahead to avoid impulsive, unhealthy choices"
    ]
  }
};

const emergencyData = [
  {
    id: "e1",
    name: "Heart Attack",
    icon: "heart",
    steps: [
      "Call emergency services immediately 108",
      "Have the person sit or lie down in a comfortable position",
      "Loosen any tight clothing",
      "If the person is not allergic to aspirin, have them chew one adult aspirin (325 mg) or 4 low-dose aspirin (81 mg each)",
      "If the person becomes unconscious, begin CPR if you are trained",
      "If an AED (automated external defibrillator) is available, use it following the instructions"
    ],
    note: "Classic symptoms include chest pain/pressure, pain radiating to arm/jaw/back, shortness of breath, cold sweat, nausea, and lightheadedness. Women may experience different symptoms including fatigue, neck/jaw/back pain, and nausea."
  },
  {
    id: "e2",
    name: "Stroke",
    icon: "brain",
    steps: [
      "Call emergency services immediately",
      "Note the time when symptoms first appeared",
      "Perform the FAST check: Face drooping, Arm weakness, Speech difficulty, Time to call emergency",
      "Do not give the person anything to eat or drink",
      "If the person is unconscious, place them in the recovery position (on their side with the head tilted back slightly)",
      "Monitor their breathing and pulse"
    ],
    note: "Time is critical with stroke. Treatment within 3-4.5 hours of symptom onset can minimize brain damage. Even if symptoms resolve, still seek medical attention as it could be a TIA (mini-stroke)."
  },
  {
    id: "e3",
    name: "Choking",
    icon: "alert-triangle",
    steps: [
      "Ask the person if they are choking. If they can speak, cough, or breathe, do not interfere",
      "If they cannot speak, cough, or breathe, perform the Heimlich maneuver",
      "Stand behind the person and wrap your arms around their waist",
      "Make a fist with one hand and place it thumb-side against the middle of their abdomen, just above the navel",
      "Grasp your fist with your other hand and press into their abdomen with quick, upward thrusts",
      "Repeat until the object is expelled or the person becomes unconscious"
    ],
    note: "For pregnant women or obese individuals, perform chest thrusts instead of abdominal thrusts. For infants under 1 year, alternate 5 back blows and 5 chest thrusts."
  },
  {
    id: "e4",
    name: "Severe Bleeding",
    icon: "droplet",
    steps: [
      "Apply direct pressure to the wound using a clean cloth, gauze, or your hand if nothing else is available",
      "If possible, elevate the injured area above the level of the heart",
      "If blood soaks through, add more material without removing the original dressing",
      "If bleeding doesn't stop with direct pressure, apply pressure to the appropriate artery (pressure point)",
      "As a last resort for life-threatening limb bleeding, apply a tourniquet if you have proper training",
      "Once bleeding is controlled, secure the dressing with a bandage and seek medical attention"
    ],
    note: "If you suspect internal bleeding (bruising, swelling, pain, blood in vomit or stool), this is a medical emergency. Do not remove objects embedded in a wound as they may be preventing more severe bleeding."
  },
  {
    id: "e5",
    name: "Seizure",
    icon: "zap",
    steps: [
      "Clear the area around the person of anything that could cause injury",
      "If possible, place something soft under their head",
      "Turn the person gently onto their side to prevent choking (if safe to move them)",
      "Do not put anything in their mouth or try to restrain them",
      "Time the seizure - if it lasts longer than 5 minutes or if another seizure begins before they recover, call emergency services",
      "Stay with the person until they are fully conscious and aware"
    ],
    note: "Most seizures end on their own within a few minutes. After a seizure, the person may be confused or tired and should rest. Call emergency services if this is their first seizure, if they are pregnant, have diabetes, have injured themselves during the seizure, or if they do not regain consciousness."
  },
  {
    id: "e6",
    name: "Burns",
    icon: "thermometer",
    steps: [
      "Remove the person from the source of the burn (if safe to do so)",
      "Cool the burn with cool (not cold) running water for 10-15 minutes or until pain subsides",
      "Do not use ice, as it can further damage the tissue",
      "Remove jewelry or tight items from the burned area before swelling occurs",
      "Cover the burn with a sterile, non-fluffy bandage or clean cloth",
      "Do not apply creams, ointments, or butter to the burn"
    ],
    note: "Seek immediate medical attention for: burns larger than 3 inches; burns on the face, hands, feet, genitals, or major joints; third-degree burns (white or charred appearance); chemical or electrical burns; or if the person is an infant or elderly."
  }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', init);

function init() {
  setupMobileMenu();
  renderDiseaseCards();
  renderRemedyCards();
  renderMedicinalPlants();
  setupDietPlans();
  setupEmergencyInfo();
  setupReportForm();
  
  // Check for hash in URL to scroll to specific section
  if (window.location.hash) {
    setTimeout(() => {
      const element = document.querySelector(window.location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }
}

// Mobile Menu Functions
function setupMobileMenu() {
  menuToggle.addEventListener('click', toggleMobileMenu);
  
  // Close mobile menu when clicking a link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    });
  });
}

function toggleMobileMenu() {
  mobileMenu.classList.toggle('hidden');
  menuIcon.classList.toggle('hidden');
  closeIcon.classList.toggle('hidden');
}

// Disease Section Functions
function renderDiseaseCards() {
  const diseaseCardsContainer = document.querySelector('.disease-cards');
  
  diseasesData.forEach(disease => {
    const diseaseCard = createDiseaseCard(disease);
    diseaseCardsContainer.appendChild(diseaseCard);
  });
}

function createDiseaseCard(disease) {
  const card = document.createElement('div');
  card.classList.add('disease-card');
  
  // Card Header
  const cardHeader = document.createElement('div');
  cardHeader.classList.add('disease-card-header');
  
  const category = document.createElement('span');
  category.classList.add('disease-category');
  category.textContent = disease.category;
  
  const title = document.createElement('h3');
  title.textContent = disease.name;
  
  const description = document.createElement('p');
  description.textContent = disease.description;
  
  cardHeader.appendChild(category);
  cardHeader.appendChild(title);
  cardHeader.appendChild(description);
  
  // Card Content
  const cardContent = document.createElement('div');
  cardContent.classList.add('disease-card-content');
  
  // Tabs
  const tabButtons = document.createElement('div');
  tabButtons.classList.add('tab-buttons');
  
  const symptomsTab = createTabButton('symptoms', 'Symptoms', 'eye');
  const precautionsTab = createTabButton('precautions', 'Precautions', 'shield');
  const treatmentsTab = createTabButton('treatments', 'Solutions', 'stethoscope');
  
  tabButtons.appendChild(symptomsTab);
  tabButtons.appendChild(precautionsTab);
  tabButtons.appendChild(treatmentsTab);
  
  // Tab Content
  const symptomsContent = createTabContent('symptoms', disease.symptoms);
  const precautionsContent = createTabContent('precautions', disease.precautions);
  const treatmentsContent = createTabContent('treatments', disease.treatments);
  
  symptomsContent.classList.add('active'); // Default active tab
  
  cardContent.appendChild(tabButtons);
  cardContent.appendChild(symptomsContent);
  cardContent.appendChild(precautionsContent);
  cardContent.appendChild(treatmentsContent);
  
  // Setup tab functionality
  setupTabs(card);
  
  // Card Footer
  const cardFooter = document.createElement('div');
  cardFooter.classList.add('disease-card-footer');
  
  const severity = document.createElement('div');
  severity.classList.add('disease-severity');
  severity.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path>
    </svg>
    <span>Severity: Medium</span>
  `;
  
  cardFooter.appendChild(severity);
  
  // Assemble card
  card.appendChild(cardHeader);
  card.appendChild(cardContent);
  card.appendChild(cardFooter);
  
  return card;
}

function createTabButton(id, text, icon) {
  const button = document.createElement('button');
  button.classList.add('tab-button');
  button.dataset.tab = id;
  if (id === 'symptoms') button.classList.add('active');
  
  let iconSvg;
  
  // Icon selection
  switch (icon) {
    case 'eye':
      iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
      break;
    case 'shield':
      iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>';
      break;
    case 'stethoscope':
      iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4z"></path><path d="M8 2v4"></path><path d="M16 2v4"></path><path d="M9 14h6"></path></svg>';
      break;
  }
  
  button.innerHTML = `${iconSvg} ${text}`;
  return button;
}

function createTabContent(id, items) {
  const content = document.createElement('div');
  content.classList.add('tab-content');
  content.dataset.content = id;
  
  const list = document.createElement('ul');
  
  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
  
  content.appendChild(list);
  return content;
}

function setupTabs(card) {
  const tabButtons = card.querySelectorAll('.tab-button');
  const tabContents = card.querySelectorAll('.tab-content');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons and contents
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      // Add active class to clicked button and corresponding content
      button.classList.add('active');
      const tabId = button.dataset.tab;
      const activeContent = card.querySelector(`.tab-content[data-content="${tabId}"]`);
      activeContent.classList.add('active');
    });
  });
}

// Home Remedies Section Functions
function renderRemedyCards() {
  const remedyCardsContainer = document.querySelector('.remedy-cards');
  
  remediesData.forEach(remedy => {
    const remedyCard = createRemedyCard(remedy);
    remedyCardsContainer.appendChild(remedyCard);
  });
}

function createRemedyCard(remedy) {
  const card = document.createElement('div');
  card.classList.add('remedy-card');
  
  const remedyIcon = document.createElement('div');
  remedyIcon.classList.add('remedy-icon');
  
  const iconCircle = document.createElement('div');
  iconCircle.classList.add('remedy-icon-circle');
  iconCircle.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
  `;
  
  const title = document.createElement('h3');
  title.textContent = remedy.issue;
  
  remedyIcon.appendChild(iconCircle);
  remedyIcon.appendChild(title);
  
  const remedyList = document.createElement('ul');
  remedyList.classList.add('remedy-list');
  
  remedy.remedies.forEach(item => {
    const li = document.createElement('li');
    
    const bullet = document.createElement('span');
    bullet.classList.add('remedy-list-bullet');
    bullet.textContent = '•';
    
    const text = document.createElement('span');
    text.textContent = item;
    
    li.appendChild(bullet);
    li.appendChild(text);
    remedyList.appendChild(li);
  });
  
  card.appendChild(remedyIcon);
  card.appendChild(remedyList);
  
  return card;
}

// Medicinal Plants Section Functions
function renderMedicinalPlants() {
  const plantCardsContainer = document.querySelector('.plant-cards');
  
  medicinalPlantsData.forEach(plant => {
    const plantCard = createPlantCard(plant);
    plantCardsContainer.appendChild(plantCard);
  });
}

function createPlantCard(plant) {
  const card = document.createElement('div');
  card.classList.add('plant-card');
  
  // Plant Image
  const image = document.createElement('img');
  image.src = plant.image || "placeholder.svg";
  image.alt = plant.name;
  image.classList.add('plant-image');
  
  // Plant Details
  const details = document.createElement('div');
  details.classList.add('plant-details');
  
  const title = document.createElement('h3');
  title.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2v8"></path>
      <path d="M5 10V2"></path>
      <path d="M19 10V2"></path>
      <path d="M5 10c0 6 7 12 7 12s7-6 7-12"></path>
      <path d="M7 10h10"></path>
    </svg>
    ${plant.name}
  `;
  
  const scientific = document.createElement('p');
  scientific.classList.add('plant-scientific');
  scientific.textContent = plant.scientific;
  
  const description = document.createElement('p');
  description.classList.add('plant-description');
  description.textContent = plant.description;
  
  const usesTitle = document.createElement('p');
  usesTitle.classList.add('plant-uses-title');
  usesTitle.textContent = 'Medicinal Uses:';
  
  const uses = document.createElement('ul');
  uses.classList.add('plant-uses');
  
  plant.uses.forEach(use => {
    const li = document.createElement('li');
    li.textContent = use;
    uses.appendChild(li);
  });
  
  details.appendChild(title);
  details.appendChild(scientific);
  details.appendChild(description);
  details.appendChild(usesTitle);
  details.appendChild(uses);
  
  card.appendChild(image);
  card.appendChild(details);
  
  return card;
}

// Diet Plans Section Functions
function setupDietPlans() {
  const dietTypes = document.querySelectorAll('.diet-type');
  const dietContent = document.querySelector('.diet-content');
  
  // Create all diet plans
  for (const [key, data] of Object.entries(dietData)) {
    const dietPlan = createDietPlan(data);
    dietPlan.classList.add('diet-plan');
    dietPlan.dataset.diet = key;
    
    // Make the general plan active by default
    if (key === 'general') {
      dietPlan.classList.add('active');
    }
    
    dietContent.appendChild(dietPlan);
  }
  
  // Add click event listeners to diet type buttons
  dietTypes.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      dietTypes.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Show the corresponding diet plan
      const dietType = button.dataset.type;
      const dietPlans = document.querySelectorAll('.diet-plan');
      dietPlans.forEach(plan => plan.classList.remove('active'));
      document.querySelector(`.diet-plan[data-diet="${dietType}"]`).classList.add('active');
    });
  });
}

function createDietPlan(dietData) {
  const plan = document.createElement('div');
  
  const header = document.createElement('h3');
  header.textContent = dietData.title;
  
  const description = document.createElement('p');
  description.textContent = dietData.description;
  
  plan.appendChild(header);
  plan.appendChild(description);
  
  // Create sections for each meal type
  const mealTypes = {
    breakfast: 'Breakfast',
    lunch: 'Lunch',
    dinner: 'Dinner'
  };
  
  for (const [key, title] of Object.entries(mealTypes)) {
    const section = document.createElement('div');
    section.classList.add('meal-section');
    
    const sectionTitle = document.createElement('h4');
    sectionTitle.textContent = title;
    
    const mealItems = document.createElement('div');
    mealItems.classList.add('meal-items');
    
    dietData.meals[key].forEach(meal => {
      const item = document.createElement('div');
      item.classList.add('meal-item');
      
      const icon = document.createElement('div');
      icon.classList.add('meal-icon');
      
      // Different icon based on meal type
      let iconSvg;
      if (key === 'breakfast') {
        iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>';
      } else if (key === 'lunch') {
        iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3v10h5V3z"></path><path d="M8 8h4"></path><path d="M11.667 4H15a2 2 0 0 1 2 2v6H7a2 2 0 0 0-2 2v3c0 .6.4 1 1 1h11c.6 0 1-.4 1-1v-3"></path><path d="M11.6 21H6.4c-.5 0-.9-.4-.9-.9V10h7v10.1c0 .5-.4.9-.9.9Z"></path></svg>';
      } else {
        iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2"></path><path d="M18 15h-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2h-4Z"></path></svg>';
      }
      
      icon.innerHTML = iconSvg;
      
      const details = document.createElement('div');
      details.classList.add('meal-details');
      
      const itemName = document.createElement('h5');
      itemName.textContent = meal.name;
      
      const itemDetails = document.createElement('p');
      itemDetails.textContent = meal.details;
      
      details.appendChild(itemName);
      details.appendChild(itemDetails);
      
      item.appendChild(icon);
      item.appendChild(details);
      mealItems.appendChild(item);
    });
    
    section.appendChild(sectionTitle);
    section.appendChild(mealItems);
    plan.appendChild(section);
  }
  
  // Tips section
  const tipsSection = document.createElement('div');
  tipsSection.classList.add('diet-tips');
  
  const tipsTitle = document.createElement('h4');
  tipsTitle.textContent = 'Helpful Tips';
  
  const tipsList = document.createElement('ul');
  tipsList.classList.add('tips-list');
  
  dietData.tips.forEach(tip => {
    const li = document.createElement('li');
    li.textContent = tip;
    tipsList.appendChild(li);
  });
  
  tipsSection.appendChild(tipsTitle);
  tipsSection.appendChild(tipsList);
  plan.appendChild(tipsSection);
  
  return plan;
}

// Emergency Information Section Functions
function setupEmergencyInfo() {
  const emergencyList = document.querySelector('.emergency-list');
  const emergencyContent = document.querySelector('.emergency-content');
  
  // Create emergency type buttons
  emergencyData.forEach((emergency, index) => {
    const li = document.createElement('li');
    
    const button = document.createElement('button');
    button.dataset.emergency = emergency.id;
    if (index === 0) button.classList.add('active');
    
    // Icon based on emergency type
    let iconSvg;
    switch (emergency.icon) {
      case 'heart':
        iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>';
        break;
      case 'brain':
        iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5V6a2 2 0 0 0 2 2h.5a2.5 2.5 0 0 1 2.5 2.5"></path><path d="M19.5 10a2.5 2.5 0 0 1-2.5 2.5H16a2 2 0 0 0-2 2v1.5A2.5 2.5 0 0 1 11.5 18h-3A2.5 2.5 0 0 1 6 15.5V15a2 2 0 0 0-2-2h-.5A2.5 2.5 0 0 1 1 10.5v-3A2.5 2.5 0 0 1 3.5 5H4a2 2 0 0 0 2-2V2.5A2.5 2.5 0 0 1 8.5 0h3a2.5 2.5 0 0 1 2.5 2.5V3a2 2 0 0 0 2 2h1.5A2.5 2.5 0 0 1 20 7.5v3"></path><path d="m11 15-1-1-1 1"></path></svg>';
        break;
      case 'alert-triangle':
        iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>';
        break;
      case 'droplet':
        iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"></path></svg>';
        break;
      case 'zap':
        iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>';
        break;
      case 'thermometer':
        iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path></svg>';
        break;
      default:
        iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>';
    }
    
    button.innerHTML = `${iconSvg} ${emergency.name}`;
    li.appendChild(button);
    emergencyList.appendChild(li);
    
    // Create emergency info content
    const infoDiv = document.createElement('div');
    infoDiv.classList.add('emergency-info');
    infoDiv.dataset.info = emergency.id;
    if (index === 0) infoDiv.classList.add('active');
    
    const header = document.createElement('div');
    header.classList.add('emergency-header');
    
    const iconDiv = document.createElement('div');
    iconDiv.classList.add('icon');
    iconDiv.innerHTML = iconSvg;
    
    const title = document.createElement('h3');
    title.textContent = emergency.name;
    
    header.appendChild(iconDiv);
    header.appendChild(title);
    
    const steps = document.createElement('div');
    steps.classList.add('emergency-steps');
    
    const stepsTitle = document.createElement('h4');
    stepsTitle.textContent = 'Immediate Steps to Take';
    
    const stepsList = document.createElement('ol');
    stepsList.classList.add('steps-list');
    
    emergency.steps.forEach(step => {
      const li = document.createElement('li');
      li.textContent = step;
      stepsList.appendChild(li);
    });
    
    steps.appendChild(stepsTitle);
    steps.appendChild(stepsList);
    
    const note = document.createElement('div');
    note.classList.add('emergency-note');
    
    const noteTitle = document.createElement('h4');
    noteTitle.textContent = 'Important Note';
    
    const noteText = document.createElement('p');
    noteText.textContent = emergency.note;
    
    note.appendChild(noteTitle);
    note.appendChild(noteText);
    
    infoDiv.appendChild(header);
    infoDiv.appendChild(steps);
    infoDiv.appendChild(note);
    
    emergencyContent.appendChild(infoDiv);
  });
  
  // Add click event listeners to emergency buttons
  const emergencyButtons = document.querySelectorAll('.emergency-list button');
  emergencyButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons and info divs
      emergencyButtons.forEach(btn => btn.classList.remove('active'));
      document.querySelectorAll('.emergency-info').forEach(info => info.classList.remove('active'));
      
      // Add active class to clicked button and corresponding info div
      button.classList.add('active');
      const emergencyId = button.dataset.emergency;
      document.querySelector(`.emergency-info[data-info="${emergencyId}"]`).classList.add('active');
    });
  });
}

// Report Section Functions
function setupReportForm() {
  symptomForm.addEventListener('submit', handleReportSubmit);
  newReportBtn.addEventListener('click', resetReport);
}

function handleReportSubmit(e) {
  e.preventDefault();
  
  // Get form values
  const age = document.getElementById('age').value;
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const symptomsSelect = document.getElementById('symptoms');
  const selectedSymptoms = Array.from(symptomsSelect.selectedOptions).map(option => option.value);
  const duration = document.getElementById('duration').value;
  const notes = document.getElementById('notes').value;
  
  // Generate report
  generateReport(age, gender, selectedSymptoms, duration, notes);
  
  // Hide form and show report
  symptomForm.classList.add('hidden');
  reportResult.classList.remove('hidden');
}

function generateReport(age, gender, symptoms, duration, notes) {
  // Set report date
  const now = new Date();
  document.getElementById('report-date').textContent = now.toLocaleString();
  
  // Generate report content
  const reportContent = document.getElementById('report-content');
  reportContent.innerHTML = '';
  
  // Patient info section
  const patientSection = document.createElement('div');
  patientSection.classList.add('report-section');
  
  const patientTitle = document.createElement('h4');
  patientTitle.textContent = 'Patient Information';
  
  const patientAge = document.createElement('div');
  patientAge.classList.add('report-detail');
  patientAge.innerHTML = `<strong>Age:</strong> ${age} years`;
  
  const patientGender = document.createElement('div');
  patientGender.classList.add('report-detail');
  patientGender.innerHTML = `<strong>Gender:</strong> ${gender.charAt(0).toUpperCase() + gender.slice(1)}`;
  
  patientSection.appendChild(patientTitle);
  patientSection.appendChild(patientAge);
  patientSection.appendChild(patientGender);
  
  // Symptoms section
  const symptomsSection = document.createElement('div');
  symptomsSection.classList.add('report-section');
  
  const symptomsTitle = document.createElement('h4');
  symptomsTitle.textContent = 'Symptoms Reported';
  
  const symptomsList = document.createElement('div');
  symptomsList.classList.add('report-detail');
  symptomsList.innerHTML = `<strong>Symptoms:</strong> ${symptoms.join(', ')}`;
  
  const symptomsDuration = document.createElement('div');
  symptomsDuration.classList.add('report-detail');
  symptomsDuration.innerHTML = `<strong>Duration:</strong> ${duration} days`;
  
  if (notes) {
    const symptomsNotes = document.createElement('div');
    symptomsNotes.classList.add('report-detail');
    symptomsNotes.innerHTML = `<strong>Additional Notes:</strong> ${notes}`;
    symptomsSection.appendChild(symptomsNotes);
  }
  
  symptomsSection.appendChild(symptomsTitle);
  symptomsSection.appendChild(symptomsList);
  symptomsSection.appendChild(symptomsDuration);
  
  // Health indicators
  const indicatorsSection = document.createElement('div');
  indicatorsSection.classList.add('report-section');
  
  const indicatorsTitle = document.createElement('h4');
  indicatorsTitle.textContent = 'Health Indicators';
  
  const indicators = document.createElement('div');
  indicators.classList.add('health-indicators');
  
  // Risk level indicator
  const riskIndicator = createIndicator('Risk Level', 
    symptoms.length > 3 && duration > 3 ? 'high' : 
    (symptoms.length > 2 || duration > 3) ? 'medium' : 'low');
  
  // Urgency indicator
  const urgencyIndicator = createIndicator('Urgency', 
    symptoms.includes('shortness of breath') || symptoms.includes('chest pain') ? 'high' : 
    symptoms.includes('fever') || duration > 7 ? 'medium' : 'low');
  
  indicators.appendChild(riskIndicator);
  indicators.appendChild(urgencyIndicator);
  
  indicatorsSection.appendChild(indicatorsTitle);
  indicatorsSection.appendChild(indicators);
  
  // Recommendations
  const recommendationsSection = document.createElement('div');
  recommendationsSection.classList.add('recommendations');
  
  const recommendationsTitle = document.createElement('h4');
  recommendationsTitle.textContent = 'Recommendations';
  
  const recommendationsList = document.createElement('ul');
  
  // Generate recommendations based on symptoms
  let recommendations = [];
  
  if (symptoms.includes('fever')) {
    recommendations.push('Stay hydrated and get plenty of rest');
    recommendations.push('Take over-the-counter fever reducers as directed');
  }
  
  if (symptoms.includes('cough')) {
    recommendations.push('Use a humidifier to ease coughing');
    recommendations.push('Try honey and warm water for soothing relief (if over 1 year old)');
  }
  
  if (symptoms.includes('headache')) {
    recommendations.push('Rest in a quiet, dark room');
    recommendations.push('Apply a cold compress to forehead');
  }
  
  // General recommendations
  recommendations.push('Consult with a healthcare professional for proper diagnosis and treatment');
  
  if (symptoms.includes('shortness of breath') || symptoms.includes('chest pain')) {
    recommendations.unshift('<strong>URGENT: Seek immediate medical attention</strong>');
  }
  
  recommendations.forEach(rec => {
    const li = document.createElement('li');
    li.innerHTML = rec;
    recommendationsList.appendChild(li);
  });
  
  recommendationsSection.appendChild(recommendationsTitle);
  recommendationsSection.appendChild(recommendationsList);
  
  // Assemble report
  reportContent.appendChild(patientSection);
  reportContent.appendChild(symptomsSection);
  reportContent.appendChild(indicatorsSection);
  reportContent.appendChild(recommendationsSection);
}

function createIndicator(title, level) {
  const indicator = document.createElement('div');
  indicator.classList.add('indicator');
  
  const indicatorTitle = document.createElement('div');
  indicatorTitle.classList.add('indicator-title');
  indicatorTitle.textContent = title;
  
  const indicatorValue = document.createElement('div');
  indicatorValue.classList.add('indicator-value');
  
  const indicatorLevel = document.createElement('div');
  indicatorLevel.classList.add('indicator-level');
  
  const indicatorFill = document.createElement('div');
  indicatorFill.classList.add('indicator-fill', level);
  
  const indicatorText = document.createElement('div');
  indicatorText.classList.add('indicator-text', level);
  indicatorText.textContent = level.charAt(0).toUpperCase() + level.slice(1);
  
  indicatorLevel.appendChild(indicatorFill);
  indicatorValue.appendChild(indicatorLevel);
  indicatorValue.appendChild(indicatorText);
  
  indicator.appendChild(indicatorTitle);
  indicator.appendChild(indicatorValue);
  
  return indicator;
}

function resetReport() {
  // Hide report and show form
  reportResult.classList.add('hidden');
  symptomForm.classList.remove('hidden');
  
  // Reset form
  symptomForm.reset();
}
