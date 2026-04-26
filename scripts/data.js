/* =====================================================
   Teman Satwa — Site data
   Centralized so JS modules can render dynamically.
   ===================================================== */
window.TS_DATA = (function () {
  const img = (id, w = 1200) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

  const services = [
    { id: 1,  name: "General Health Checkup",          cat: "Pet",       type: "Checkup",      price: "Rp 150K – 250K",     status: "Available",       desc: "Top-to-tail wellness exam covering vitals, dental, coat, ears, joints.", img: img("photo-1583337130417-3346a1be7dee", 1000) },
    { id: 2,  name: "Vaccination Package",             cat: "Pet",       type: "Treatment",    price: "Rp 200K – 500K",     status: "Available",       desc: "Core + non-core schedule tailored to species, age and lifestyle.",      img: img("photo-1626524525854-d9b2dac6ed95", 1000) },
    { id: 3,  name: "Dental Scaling & Polishing",      cat: "Pet",       type: "Treatment",    price: "Rp 300K – 700K",     status: "By Appointment",  desc: "Ultrasonic scaling, polishing and full-mouth chart under sedation.",     img: img("photo-1581888227599-779811939961", 1000) },
    { id: 4,  name: "Spay & Neuter",                   cat: "Pet",       type: "Surgery",      price: "Rp 800K – 2.5M",     status: "By Appointment",  desc: "Day-surgery sterilization with multimodal pain management.",            img: img("photo-1601758174039-9f95cd2bb29b", 1000) },
    { id: 5,  name: "Emergency Critical Care",         cat: "Emergency", type: "Emergency",    price: "Rp 500K+",           status: "Emergency",       desc: "24/7 stabilization, oxygen, IV, transfusion-ready.",                    img: img("photo-1579783902614-a3fb3927b6a5", 1000) },
    { id: 6,  name: "Deworming & Anti-parasite",       cat: "Pet",       type: "Treatment",    price: "Rp 100K – 200K",     status: "Available",       desc: "Broad-spectrum protocol for internal and external parasites.",          img: img("photo-1583337130417-3346a1be7dee", 1000) },
    { id: 7,  name: "Microchipping",                   cat: "Pet",       type: "Treatment",    price: "Rp 250K",            status: "Available",       desc: "ISO-standard microchip implantation with national registry.",           img: img("photo-1601758124510-52d02ddb7cbd", 1000) },
    { id: 8,  name: "Professional Grooming",           cat: "Pet",       type: "Grooming",     price: "Rp 150K – 600K",     status: "Available",       desc: "Bath, blowout, breed cut, nail trim and ear care.",                     img: img("photo-1591946614720-90a587da4a36", 1000) },
    { id: 9,  name: "Pet Training Program",            cat: "Pet",       type: "Training",     price: "Rp 500K / session",  status: "By Appointment",  desc: "Positive-reinforcement obedience and behavior modification.",           img: img("photo-1587300003388-59208cc962cb", 1000) },
    { id: 10, name: "Boarding & Day Care",             cat: "Pet",       type: "Boarding",     price: "Rp 100K – 350K/nt",  status: "Available",       desc: "Climate-controlled suites, two play sessions a day, CCTV.",             img: img("photo-1583511655802-41dbd3a16f5f", 1000) },
    { id: 11, name: "Animal Mating Consultation",      cat: "Pet",       type: "Consultation", price: "Rp 300K",            status: "By Appointment",  desc: "Cycle tracking, fertility checks, AI procedures.",                      img: img("photo-1573865526739-10659fec78a5", 1000) },
    { id: 12, name: "Pregnancy & Natal Care",          cat: "Pet",       type: "Checkup",      price: "Rp 400K – 1.2M",     status: "By Appointment",  desc: "Ultrasound, x-ray, neonatal monitoring through weaning.",               img: img("photo-1601758003122-53c40e686a19", 1000) },
    { id: 13, name: "Nutritional Consultation",        cat: "Pet",       type: "Consultation", price: "Rp 200K",            status: "Available",       desc: "Diet plans for weight, age and chronic conditions.",                    img: img("photo-1601758228041-f3b2795255f1", 1000) },
    { id: 14, name: "Vitamin & Supplement Infusion",   cat: "Pet",       type: "Treatment",    price: "Rp 250K – 500K",     status: "Available",       desc: "IV nutrient therapy for recovery and senior support.",                  img: img("photo-1576765608535-5f04d1e3f289", 1000) },
    { id: 15, name: "Rabies Vaccination & Certificate",cat: "Pet",       type: "Treatment",    price: "Rp 150K – 300K",     status: "Available",       desc: "Travel-grade certificate, e-stamp ready in 24 hours.",                  img: img("photo-1601758174039-9f95cd2bb29b", 1000) },
    { id: 16, name: "Snake Venom Antidote",            cat: "Emergency", type: "Emergency",    price: "Market price",        status: "Emergency",       desc: "Polyvalent antivenom with 24h supply chain.",                           img: img("photo-1531386151447-fd76ad50012f", 1000) },
    { id: 17, name: "Nipah Virus (NiV) Screening",     cat: "Farm",      type: "Checkup",      price: "Rp 1.5M+",           status: "By Appointment",  desc: "PCR + serology panel for at-risk farms and zoos.",                       img: img("photo-1605464315542-bda3e2f4e605", 1000) },
    { id: 18, name: "Rabies Post-Exposure Protocol",   cat: "Emergency", type: "Treatment",    price: "Rp 800K+",           status: "Available",       desc: "WHO-aligned wound management + immunoglobulin.",                        img: img("photo-1612531386530-97286d97c2d2", 1000) },
    { id: 19, name: "Farm Herd Health Program",        cat: "Farm",      type: "Consultation", price: "Custom Quote",       status: "By Appointment",  desc: "Quarterly visits, biosecurity audits, vaccine logistics.",              img: img("photo-1500595046743-cd271d694d30", 1000) },
    { id: 20, name: "Livestock Surgery",               cat: "Farm",      type: "Surgery",      price: "Custom Quote",       status: "By Appointment",  desc: "Field and theater surgery for cattle, goats and equines.",              img: img("photo-1503676260728-1c00da094a0b", 1000) },
    { id: 21, name: "Poultry Disease Management",      cat: "Farm",      type: "Consultation", price: "Custom Quote",       status: "By Appointment",  desc: "Necropsy, lab work, flock-level treatment protocols.",                  img: img("photo-1548550023-2bdb3c5beed7", 1000) },
    { id: 22, name: "Zoo Species Health Audit",        cat: "Zoo",       type: "Consultation", price: "Custom Quote",       status: "By Appointment",  desc: "Annual health survey across primates, felids, pachyderms.",             img: img("photo-1564349683136-77e08dba1ef7", 1000) },
    { id: 23, name: "Wildlife Rehabilitation",         cat: "Zoo",      type: "Treatment",    price: "Donation-based",     status: "Limited",         desc: "Rescue, recovery and soft-release of native wildlife.",                 img: img("photo-1497206365907-f5e630693df0", 1000) },
    { id: 24, name: "Exotic Specialist Consult",       cat: "Exotic",    type: "Consultation", price: "Rp 500K – 2M",       status: "By Appointment",  desc: "Reptiles, primates, small mammals — species-specific medicine.",       img: img("photo-1591608971376-eafb01b1b9e0", 1000) },
    { id: 25, name: "Aquatic Animal Health",           cat: "Exotic",    type: "Checkup",      price: "Rp 200K – 800K",     status: "Available",       desc: "Water-quality, gill biopsy and fish surgery.",                          img: img("photo-1535591273668-578e31182c4f", 1000) },
    { id: 26, name: "Avian Health & Beak Care",        cat: "Pet",       type: "Treatment",    price: "Rp 200K – 600K",     status: "Available",       desc: "Beak trim, wing clip, nutritional and behavioral check.",               img: img("photo-1444464666168-49d633b86797", 1000) },
    { id: 27, name: "Radiography (X-Ray)",             cat: "Pet",       type: "Checkup",      price: "Rp 350K – 900K",     status: "Available",       desc: "Digital DR x-ray with same-day radiologist read.",                      img: img("photo-1550831107-1553da8c8464", 1000) },
    { id: 28, name: "Ultrasound Imaging",              cat: "Pet",       type: "Checkup",      price: "Rp 400K – 1M",       status: "Available",       desc: "Doppler-capable ultrasound for soft tissue and pregnancy.",             img: img("photo-1551601651-2a8555f1a136", 1000) },
    { id: 29, name: "Blood Panel & Lab Work",          cat: "Pet",       type: "Checkup",      price: "Rp 300K – 1.5M",     status: "Available",       desc: "CBC, chem panel, urinalysis — results within 4 hours.",                 img: img("photo-1581093588401-fbb62a02f120", 1000) },
    { id: 30, name: "End-of-Life & Palliative Care",   cat: "Pet",       type: "Consultation", price: "Compassionate",      status: "Available",       desc: "Pain management, hospice plans and dignified euthanasia at home.",      img: img("photo-1450778869180-41d0601e046e", 1000) }
  ];

  const species = [
    { name: "Cats",        eyebrow: "Felines",    visit: "Every 6 months", risks: ["FIV/FeLV", "Renal disease", "Dental"],         vet: "Dr. Nadia",  img: img("photo-1592194996308-7b43878e84a6", 1000) },
    { name: "Dogs",        eyebrow: "Canines",    visit: "Every 6 months", risks: ["Heartworm", "Hip dysplasia", "Parvo"],          vet: "Dr. Bagus",  img: img("photo-1587300003388-59208cc962cb", 1000) },
    { name: "Birds",       eyebrow: "Avian",      visit: "Annually",       risks: ["Polyomavirus", "Beak disease"],                 vet: "Dr. Wira",   img: img("photo-1444464666168-49d633b86797", 1000) },
    { name: "Reptiles",    eyebrow: "Herp",       visit: "Bi-annually",    risks: ["Salmonella", "MBD", "NIDV"],                    vet: "Dr. Sari",   img: img("photo-1531386151447-fd76ad50012f", 1000) },
    { name: "Hamsters",    eyebrow: "Small mammals", visit: "Annually",    risks: ["Wet tail", "Tumors"],                            vet: "Dr. Ari",    img: img("photo-1425082661705-1834bfd09dca", 1000) },
    { name: "Rabbits",     eyebrow: "Lagomorph",  visit: "Every 6 months", risks: ["GI stasis", "Dental overgrowth"],               vet: "Dr. Ari",    img: img("photo-1535241749838-299277b6305f", 1000) },
    { name: "Fish",        eyebrow: "Aquatic",    visit: "On symptoms",    risks: ["Ich", "Fin rot", "Water quality"],              vet: "Dr. Wira",   img: img("photo-1535591273668-578e31182c4f", 1000) },
    { name: "Horses",      eyebrow: "Equines",    visit: "Quarterly",      risks: ["Colic", "Lameness", "Tetanus"],                 vet: "Dr. Reza",   img: img("photo-1553284965-83fd3e82fa5a", 1000) },
    { name: "Farm animals",eyebrow: "Livestock",  visit: "On schedule",    risks: ["FMD", "Brucellosis", "Mastitis"],               vet: "Dr. Reza",   img: img("photo-1500595046743-cd271d694d30", 1000) },
    { name: "Zoo animals", eyebrow: "Wildlife",   visit: "By contract",    risks: ["TB", "Anesthetic risk", "Transport stress"],    vet: "Dr. Tania",  img: img("photo-1564349683136-77e08dba1ef7", 1000) },
    { name: "Exotic",      eyebrow: "Rare",       visit: "Bespoke",        risks: ["Husbandry", "Nutrition", "Zoonosis"],           vet: "Dr. Tania",  img: img("photo-1591608971376-eafb01b1b9e0", 1000) }
  ];

  const doctors = [
    { name: "Dr. Nadia Rahman",   role: "Small Animal Internal Medicine", lic: "PDHI-2018-0042", years: 12, langs: "ID · EN", skills: ["Cardiology", "Endocrinology", "Geriatric care"], img: img("photo-1559839734-2b71ea197ec2", 800) },
    { name: "Dr. Bagus Pratama",   role: "Surgery & Soft Tissue",          lic: "PDHI-2014-0017", years: 14, langs: "ID · EN", skills: ["Spay/Neuter", "Orthopedic", "Laparoscopic"], img: img("photo-1622253692010-333f2da6031d", 800) },
    { name: "Dr. Wira Atmaja",     role: "Avian & Aquatic",                lic: "PDHI-2019-0073", years: 9,  langs: "ID · EN", skills: ["Avian medicine", "Aquaculture", "Nutrition"], img: img("photo-1612349317150-e413f6a5b16d", 800) },
    { name: "Dr. Sari Indriani",   role: "Exotic & Reptilian",             lic: "PDHI-2017-0061", years: 10, langs: "ID · EN", skills: ["Reptiles", "Amphibians", "Exotic dentistry"], img: img("photo-1594824476967-48c8b964273f", 800) },
    { name: "Dr. Ari Setiawan",    role: "Small Mammals & Behavior",       lic: "PDHI-2020-0098", years: 7,  langs: "ID · EN", skills: ["Behavior", "Rabbits & rodents", "Geriatric"], img: img("photo-1537368910025-700350fe46c7", 800) },
    { name: "Dr. Reza Kurniawan",  role: "Farm Animals & Equine",          lic: "PDHI-2013-0009", years: 15, langs: "ID · EN", skills: ["Bovine", "Equine", "Herd health"], img: img("photo-1582750433449-648ed127bb54", 800) },
    { name: "Dr. Tania Wibowo",    role: "Zoo & Wildlife Medicine",        lic: "PDHI-2016-0034", years: 11, langs: "ID · EN", skills: ["Zoo audit", "Anesthesia", "Conservation"], img: img("photo-1551836022-d5d88e9218df", 800) },
    { name: "Dr. Hendra Lim",      role: "Emergency & Critical Care",      lic: "PDHI-2015-0028", years: 13, langs: "ID · EN", skills: ["Triage", "Toxicology", "Trauma"], img: img("photo-1612531386530-97286d97c2d2", 800) }
  ];

  const facility = [
    { num: "01", title: "Examination Rooms",   desc: "Bright, sterile, with non-slip exam tables and calming scent diffusers tuned per species.", img: img("photo-1583337130417-3346a1be7dee") },
    { num: "02", title: "Surgical Theater",    desc: "Negative-pressure ISO-7 clean room with digital anesthesia and patient-monitoring suite.", img: img("photo-1579783902614-a3fb3927b6a5") },
    { num: "03", title: "In-House Laboratory", desc: "Hematology, biochemistry, urinalysis and cytology — most results in 2–4 hours.", img: img("photo-1581093588401-fbb62a02f120") },
    { num: "04", title: "Imaging Center",      desc: "Digital radiography, portable ultrasound and endoscopy — all in one diagnostic wing.", img: img("photo-1550831107-1553da8c8464") },
    { num: "05", title: "Isolation Ward",      desc: "Species-segregated infectious-disease management with HEPA filtration and dedicated entry.", img: img("photo-1576091160550-2173dba999ef") },
    { num: "06", title: "ICU & Recovery",      desc: "24-hour monitored intensive care with temperature-regulated kennels and oxygen.", img: img("photo-1579487785973-74d2ca7abdd5") },
    { num: "07", title: "Grooming Studio",     desc: "Full-service bathing, styling, aromatherapy and gentle nail care for nervous patients.", img: img("photo-1591946614720-90a587da4a36") },
    { num: "08", title: "Training Arena",      desc: "Outdoor behavioral training area with low-impact agility equipment and shaded turf.", img: img("photo-1587300003388-59208cc962cb") },
    { num: "09", title: "Boarding Suites",     desc: "Luxury overnight stays — individual suites, CCTV monitored and twice-daily play.", img: img("photo-1583511655802-41dbd3a16f5f") },
    { num: "10", title: "Farm Mobile Unit",    desc: "Fully-equipped veterinary vehicle for farm visits — surgical, lab and emergency capable.", img: img("photo-1500595046743-cd271d694d30") }
  ];

  const knowledge = [
    { title: "Signs Your Cat Is in Pain",                    cat: "Facts",      species: "Cat",     img: img("photo-1592194996308-7b43878e84a6"),  span: "span-4 span-row-2" },
    { title: "The Right Way to Deworm Your Dog",             cat: "Prevention", species: "Dog",     img: img("photo-1587300003388-59208cc962cb"),  span: "span-4" },
    { title: "Rabies: Myths vs. Reality",                    cat: "Facts",      species: "All",     img: img("photo-1518882174711-a14d8c5a2c1c"),  span: "span-4" },
    { title: "What Birds Eat That Can Kill Them",            cat: "Prevention", species: "Bird",    img: img("photo-1444464666168-49d633b86797"),  span: "span-4" },
    { title: "How Often Should Reptiles See a Vet?",         cat: "Tips",       species: "Reptile", img: img("photo-1531386151447-fd76ad50012f"),  span: "span-4" },
    { title: "Nipah Virus — What Pet Owners Must Know",      cat: "Prevention", species: "All",     img: img("photo-1605464315542-bda3e2f4e605"),  span: "span-6" },
    { title: "Snake Bite First Aid for Pets",                cat: "Emergency",  species: "All",     img: img("photo-1531386151447-fd76ad50012f"),  span: "span-3" },
    { title: "Reading Your Pet's Body Language",             cat: "Tips",       species: "Dog/Cat", img: img("photo-1601758228041-f3b2795255f1"),  span: "span-3" },
    { title: "Dental Disease in Small Animals",              cat: "Facts",      species: "Pet",     img: img("photo-1583337130417-3346a1be7dee"),  span: "span-4" },
    { title: "Farm Animal Vaccination Calendar",             cat: "Prevention", species: "Farm",    img: img("photo-1500595046743-cd271d694d30"),  span: "span-4" }
  ];

  const gallery = [
    { src: img("photo-1583337130417-3346a1be7dee"), span: "span-4 span-row-2", alt: "Vet examining a small dog" },
    { src: img("photo-1592194996308-7b43878e84a6"), span: "span-3", alt: "Calm cat at clinic" },
    { src: img("photo-1564349683136-77e08dba1ef7"), span: "span-3", alt: "Zoo elephant care" },
    { src: img("photo-1444464666168-49d633b86797"), span: "span-2"  , alt: "Bright parrot" },
    { src: img("photo-1535591273668-578e31182c4f"), span: "span-3 span-row-2", alt: "Aquatic care" },
    { src: img("photo-1450778869180-41d0601e046e"), span: "span-3", alt: "Family with healthy dog" },
    { src: img("photo-1591946614720-90a587da4a36"), span: "span-3", alt: "Grooming session" },
    { src: img("photo-1535241749838-299277b6305f"), span: "span-2", alt: "Rabbit on table" },
    { src: img("photo-1587300003388-59208cc962cb"), span: "span-4", alt: "Training arena" },
    { src: img("photo-1576091160550-2173dba999ef"), span: "span-4", alt: "Modern ward" },
    { src: img("photo-1500595046743-cd271d694d30"), span: "span-4", alt: "Farm visit" }
  ];

  const trust = [
    { i: "ri-award-line",          t: "Licensed & Certified Vets",       d: "All veterinarians hold PDHI certification with active practice licenses." },
    { i: "ri-shield-check-line",   t: "Sterile ISO-Standard Facilities", d: "Operating rooms and exam suites meet international biosafety standards." },
    { i: "ri-heart-pulse-line",    t: "24/7 Emergency Response",         d: "Critical-care team on standby around the clock, 365 days a year." },
    { i: "ri-microscope-line",     t: "In-House Laboratory",             d: "Same-day diagnostic results with our on-site lab and imaging center." },
    { i: "ri-price-tag-3-line",    t: "Transparent Pricing",             d: "No hidden fees — clear pricing before every procedure." },
    { i: "ri-leaf-line",           t: "Eco-Conscious Practice",          d: "Sustainable medical-waste management and green facility operations." },
    { i: "ri-team-line",           t: "Multi-Species Expertise",         d: "From hamsters to horses — one team, all animals." },
    { i: "ri-first-aid-kit-line",  t: "Outbreak Protocol Ready",         d: "Trained for disease outbreaks — NiV, Rabies, and toxin emergencies." }
  ];

  const reviews = [
    { name: "Anindya R.", pet: "Luna · Persian Cat",    stars: 5, service: "Spay Surgery",          quote: "Luna came home the same day looking so calm. The doctors kept me updated throughout — I've never felt so reassured in a vet." },
    { name: "Bima P.",    pet: "Rex · German Shepherd",  stars: 5, service: "Emergency Critical Care", quote: "Rex was rushed in at 2am after swallowing something. They saved his life. I owe them everything." },
    { name: "Citra N.",   pet: "Koko · Cockatiel",       stars: 5, service: "Avian Health Checkup",    quote: "I was afraid no vet would know how to handle birds. The avian specialist here was extraordinary." },
    { name: "Dodi H.",    pet: "Dairy farm herd",        stars: 5, service: "Farm Herd Health Program", quote: "They came to our farm, ran full diagnostics, and set up a prevention schedule. Worth every rupiah." },
    { name: "Elisa M.",   pet: "Mochi · Holland Lop",    stars: 4, service: "Dental & Nutrition Consult", quote: "Mochi had overgrown molars and they handled it so gently. Very knowledgeable about rabbits specifically." },
    { name: "Fajar S.",   pet: "Bintang · Stallion",     stars: 5, service: "Equine Orthopedic Surgery", quote: "After a leg injury, the orthopedic team had Bintang back on the field in 3 months. Truly elite care." },
    { name: "Reza A.",    pet: "Bogor Zoo Operations",   stars: 5, service: "Zoo Species Health Audit", quote: "They identified a latent respiratory issue in our primate house we had missed for two years." },
    { name: "Melisa W.",  pet: "Tiny · Hamster",         stars: 5, service: "Emergency Critical Care",  quote: "My daughter's hamster was barely breathing at midnight. The 24-hour team stabilized him. He's fine now." }
  ];

  const testimonials = [
    { name: "Fajar",   role: "Horse Owner · Bandung",        outcome: "Recovery: 3 months",     quote: "I brought in my horse after a leg injury during training. The orthopedic team performed surgery and he was back on the field in 3 months. Truly elite care." },
    { name: "Reza",    role: "Zoo Operations Manager",       outcome: "Audit completed: 2 weeks", quote: "Our zoo contracted Teman Satwa for our annual species health audit. They identified a latent respiratory issue in our primate house we had missed for two years." },
    { name: "Melisa",  role: "Parent & Pet Owner · Bogor",   outcome: "Outcome: Full recovery",  quote: "My daughter's hamster was barely breathing at midnight. The 24-hour team stabilized him. He's fine now and running on his wheel." }
  ];

  const tips = [
    { i: "ri-drop-line",        t: "Hydration matters",         c: "Daily Care",  d: "Most pets are chronically underhydrated — place multiple water stations." },
    { i: "ri-sun-line",         t: "Morning health checks",     c: "Daily Care",  d: "Spend 60 seconds each morning observing posture, appetite, and eyes." },
    { i: "ri-scissors-line",    t: "Nail trimming frequency",    c: "Daily Care",  d: "Dogs every 3–4 weeks; cats every 2–3; birds every 4–6 weeks." },
    { i: "ri-alert-line",       t: "Toxic household plants",     c: "Prevention", d: "Lilies, aloe vera and sago palm are fatal to cats — remove them." },
    { i: "ri-thermometer-line", t: "Fever without a thermometer",c: "Emergency",  d: "Pale or very red gums indicate shock — head to emergency immediately." },
    { i: "ri-restaurant-line",  t: "Foods to never feed pets",   c: "Prevention", d: "Onion, garlic, grapes, chocolate and xylitol are toxic across species." },
    { i: "ri-heart-line",       t: "Enrichment for mental health", c: "Daily Care", d: "Bored pets develop destructive behaviors — rotate toys weekly." },
    { i: "ri-cloud-line",       t: "Rainy-season disease surge", c: "Prevention", d: "Leptospirosis spikes during floods — vaccinate before the rains." }
  ];

  const promos = [
    { tag: "April",     title: "Vaccination Drive",        desc: "Bring three pets, get the third vaccinated free.",        img: img("photo-1626524525854-d9b2dac6ed95") },
    { tag: "Beauty",    title: "Grooming Bundle 30% off",  desc: "Bath + cut + nail trim package every Wednesday.",         img: img("photo-1591946614720-90a587da4a36") },
    { tag: "Birthday",  title: "Pet Birthday Health",      desc: "Free wellness check on your pet's birthday month.",       img: img("photo-1450778869180-41d0601e046e") },
    { tag: "Awareness", title: "Rabies Awareness Month",   desc: "Subsidized rabies shots all of September.",                img: img("photo-1612531386530-97286d97c2d2") },
    { tag: "Senior",    title: "Senior Pet Wellness",       desc: "Special panel for pets 7+ — bloodwork, joints, dental.", img: img("photo-1583337130417-3346a1be7dee") }
  ];

  return { services, species, doctors, facility, knowledge, gallery, trust, reviews, testimonials, tips, promos };
})();
