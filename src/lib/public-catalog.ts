export type DoctorCatalogItem = {
  name: string
  mrp: number
  hospital: string
  department: string
}

export const doctorCatalog: DoctorCatalogItem[] = [
  { name: "DR. RAMESH RAMAMOORTHY", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Rheumatologist" },
  { name: "DR. JEBIN ROGER S", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Pulmonology" },
  { name: "DR. MONIKA KHEMAKA", mrp: 600, hospital: "LOCAL", department: "Dermatologist" },
  { name: "DR. ARGHA CHATTERJEE", mrp: 500, hospital: "LOCAL", department: "Dental" },
  { name: "DR. AMRITA CHOUDHURY", mrp: 600, hospital: "LOCAL", department: "ENT" },
  { name: "DR. G VISHNU VANDANA", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Gynaecologist" },
  { name: "DR. PRIYANKA NATH", mrp: 600, hospital: "LOCAL", department: "Gynaecologist" },
  { name: "DR. BIDYUT PAL", mrp: 300, hospital: "LOCAL", department: "General Physician" },
  { name: "DR. S MADAN REDDY", mrp: 1500, hospital: "APOLLO HOSPITAL HYDERABAD", department: "Neuro Surgeon" },
  { name: "DR. SN CHAKRABORTY", mrp: 600, hospital: "LOCAL", department: "Diabetologist" },
  { name: "DR. ASHISH HOTA", mrp: 600, hospital: "LOCAL", department: "Cardiology" },
  { name: "DR. RUPAK BANERJEE", mrp: 600, hospital: "LOCAL", department: "MD Medicine" },
  { name: "DR. MUTHUKANI S", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Nurology" },
  { name: "DR. CHANDRABALI BASU", mrp: 500, hospital: "LOCAL", department: "Ophthalmologist" },
  { name: "DR. SHAMITA GUPTA", mrp: 500, hospital: "LOCAL", department: "Pediatrician" },
  { name: "DR. SOURAV BHATTACHERJEE", mrp: 600, hospital: "LOCAL", department: "Orthopeadic" },
  { name: "DR. SHIPLA ROY", mrp: 1000, hospital: "NRS HOSPITAL KOLKATA", department: "Hematology" },
  { name: "DR. TITAS CHAKRABORTY", mrp: 500, hospital: "LOCAL", department: "General Physician" },
  { name: "DR. BALAMURUGAN K", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Diabetologist" },
  { name: "DR. RATNAKAR RAO", mrp: 1500, hospital: "APOLLO HOSPITAL HYDERABAD", department: "Orthopeadic" },
  { name: "DR. SANJAY SINGH", mrp: 800, hospital: "LOCAL", department: "Cardiology" },
  { name: "DR. Y RADHAKRISHNA", mrp: 1000, hospital: "SIG HOSPITAL VIZAG", department: "Gastroenterologist" },
  { name: "DR. P SENTHILNATHAN", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Maxillofacial" },
  { name: "DR. MURALIDHARAN V", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Spine Surgeon" },
  { name: "DR. KUNAL PATEL", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Orthopeadic" },
  { name: "DR. SRINIVASAN PARAMASIVAM", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Neuro Surgeon" },
  { name: "DR. JIMMY SHAD", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Pediatrician Urologist" },
  { name: "DR. SUDHA EKAMBARAM", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Pediatrician Nephrologist" },
  { name: "DR. ASHA REDDY", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Breast Surgeon" },
  { name: "DR. VENKATESH RAJKUMAR S", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Nephrologist" },
  { name: "DR. JAMEEL AKHTER", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "General Surgeon" },
  { name: "DR. NITESH JAIN", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Urologist" },
  { name: "DR. KANNAN S", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "ENT" },
  { name: "DR. PRERONA ROY", mrp: 500, hospital: "LOCAL", department: "Ophthalmologist" },
  { name: "DR. PRIYANKA RANA PATGIRI", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Geriatrician" },
  { name: "DR. VIJAY KISHORE REDDY", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Orthopeadic" },
  { name: "DR. CHINMOY ROY", mrp: 500, hospital: "LOCAL", department: "General Physician" },
  { name: "DR. CHINMOYEE NANDI", mrp: 800, hospital: "LOCAL", department: "Cardiology" },
  { name: "DR. DEBDIP GANGULY", mrp: 600, hospital: "LOCAL", department: "Dental" },
  { name: "DR. DHAMODARAN K", mrp: 2000, hospital: "APOLLO HOSPITAL CHENNAI", department: "Cardiology" },
  { name: "DR. JAYANTA PAL", mrp: 800, hospital: "LOCAL", department: "Cardiology" },
  { name: "DR. KAZI HASINA", mrp: 500, hospital: "LOCAL", department: "Ophthalmologist" },
]

export type LabTestCatalogItem = {
  name: string
  category: string
  price: number
}

export const labTestCatalog: LabTestCatalogItem[] = [
  // Blood Tests
  { name: "Complete Hemogram", category: "Blood Tests", price: 400 },
  { name: "Blood Routine Examination", category: "Blood Tests", price: 150 },
  { name: "Hemoglobin (HB%)", category: "Blood Tests", price: 200 },
  { name: "WBC Count", category: "Blood Tests", price: 200 },
  { name: "Platelet Count", category: "Blood Tests", price: 220 },
  { name: "ESR", category: "Blood Tests", price: 200 },
  { name: "CRP", category: "Blood Tests", price: 600 },
  // Diabetes
  { name: "Fasting Blood Sugar (FBS)", category: "Diabetes", price: 80 },
  { name: "Post Prandial Blood Sugar (PPBS)", category: "Diabetes", price: 80 },
  { name: "Random Blood Sugar (RBS)", category: "Diabetes", price: 80 },
  { name: "HbA1c", category: "Diabetes", price: 600 },
  { name: "HbA1c Advance (HPLC)", category: "Diabetes", price: 1000 },
  // Thyroid
  { name: "TSH", category: "Thyroid", price: 350 },
  { name: "T3", category: "Thyroid", price: 400 },
  { name: "T4", category: "Thyroid", price: 400 },
  { name: "FT3", category: "Thyroid", price: 500 },
  { name: "FT4", category: "Thyroid", price: 500 },
  { name: "TFT", category: "Thyroid", price: 650 },
  { name: "TFT Free", category: "Thyroid", price: 900 },
  // Liver Function
  { name: "SGOT (AST)", category: "Liver Function", price: 360 },
  { name: "SGPT (ALT)", category: "Liver Function", price: 360 },
  { name: "Bilirubin Total", category: "Liver Function", price: 310 },
  { name: "Bilirubin Total/Direct/Indirect", category: "Liver Function", price: 400 },
  { name: "ALP", category: "Liver Function", price: 250 },
  { name: "GGT", category: "Liver Function", price: 560 },
  // Kidney Function
  { name: "Creatinine", category: "Kidney Function", price: 330 },
  { name: "Urea", category: "Kidney Function", price: 320 },
  { name: "BUN", category: "Kidney Function", price: 300 },
  { name: "eGFR", category: "Kidney Function", price: 200 },
  { name: "Uric Acid", category: "Kidney Function", price: 340 },
  // Lipid Profile Components
  { name: "Cholesterol", category: "Lipid Profile", price: 380 },
  { name: "HDL", category: "Lipid Profile", price: 310 },
  { name: "LDL", category: "Lipid Profile", price: 310 },
  { name: "VLDL", category: "Lipid Profile", price: 210 },
  { name: "Triglycerides", category: "Lipid Profile", price: 410 },
  // Vitamins
  { name: "Vitamin B12", category: "Vitamins", price: 1500 },
  { name: "Vitamin D", category: "Vitamins", price: 1600 },
  { name: "Folic Acid (B9)", category: "Vitamins", price: 2400 },
  // Hormones
  { name: "Testosterone Total", category: "Hormones", price: 900 },
  { name: "AMH", category: "Hormones", price: 2300 },
  { name: "FSH", category: "Hormones", price: 650 },
  { name: "LH", category: "Hormones", price: 660 },
  { name: "Prolactin", category: "Hormones", price: 750 },
  { name: "Cortisol", category: "Hormones", price: 1700 },
  { name: "Insulin (Fasting/Random/PP)", category: "Hormones", price: 1100 },
  // Infection Tests
  { name: "Dengue NS1", category: "Infection Tests", price: 1500 },
  { name: "Dengue IgM", category: "Infection Tests", price: 1300 },
  { name: "Dengue IgG", category: "Infection Tests", price: 1300 },
  { name: "HIV 1 & 2", category: "Infection Tests", price: 800 },
  { name: "HBsAg", category: "Infection Tests", price: 700 },
  { name: "HCV", category: "Infection Tests", price: 1950 },
  { name: "Widal", category: "Infection Tests", price: 410 },
  { name: "Typhidot IgM & IgG", category: "Infection Tests", price: 900 },
  { name: "TB Gold", category: "Infection Tests", price: 6400 },
  // Health Packages
  { name: "Apollo Primary Health @ Home", category: "Health Packages", price: 4000 },
  { name: "Apollo Primary Health @ Clinic", category: "Health Packages", price: 6000 },
  { name: "Apollo Executive Health @ Home", category: "Health Packages", price: 6000 },
  { name: "Apollo Executive Health @ Clinic", category: "Health Packages", price: 8000 },
  { name: "Apollo Wholebody Health @ Home", category: "Health Packages", price: 9000 },
  { name: "Apollo Wholebody Health @ Clinic", category: "Health Packages", price: 16000 },

  // Breath Tests
  { name: "AMMONIA BREATH TEST (ABT)", category: "Breath Tests", price: 3900 },
  { name: "HYDROGEN BREATH TEST (HBT)", category: "Breath Tests", price: 2500 },

  // Hearing Tests
  { name: "AUDIOMETRY HEARING TEST (AHT)", category: "Hearing Tests", price: 800 },

  // Pulmonary
  { name: "PH MANOMETRY", category: "Pulmonary", price: 12000 },
  { name: "PULMONARY FUNCTION TEST (PFT)", category: "Pulmonary", price: 1200 },

  // Cardiac Diagnostics
  { name: "ECG 6 CHANNEL", category: "Cardiac Diagnostics", price: 200 },
  { name: "ECG 12 CHANNEL", category: "Cardiac Diagnostics", price: 300 },
  { name: "ECHO COLOR DOPPLER", category: "Cardiac Diagnostics", price: 2000 },
  { name: "ECHO FOETAL", category: "Cardiac Diagnostics", price: 2000 },
  { name: "HOLTER MONITORING 12 HOURS", category: "Cardiac Diagnostics", price: 2500 },
  { name: "HOLTER MONITORING 24 HOURS", category: "Cardiac Diagnostics", price: 3000 },
  { name: "HOLTER MONITORING 48 HOURS", category: "Cardiac Diagnostics", price: 5000 },
  { name: "HOLTER MONITORING 72 HOURS", category: "Cardiac Diagnostics", price: 7500 },
  { name: "TREADMILL TEST", category: "Cardiac Diagnostics", price: 1800 },

  // Neuro-Diagnostics
  { name: "ELECTROENCEPHALOGRAM (EEG)", category: "Neuro-Diagnostics", price: 4000 },
  { name: "NCV BOTH HAND", category: "Neuro-Diagnostics", price: 4000 },
  { name: "NCV BOTH LEG", category: "Neuro-Diagnostics", price: 4000 },
  { name: "NCV BOTH LIMB", category: "Neuro-Diagnostics", price: 7000 },
  { name: "NCV BOTH LOWER LIMB", category: "Neuro-Diagnostics", price: 4000 },
  { name: "NCV BOTH UPPER LIMB", category: "Neuro-Diagnostics", price: 4000 },

  // CT Scan
  { name: "CONTRAST", category: "CT Scan", price: 1500 },
  { name: "CT NECK", category: "CT Scan", price: 4900 },
  { name: "CT WRIST", category: "CT Scan", price: 4100 },
  { name: "CT SHOULDER", category: "CT Scan", price: 5000 },
  { name: "CT SCAN ANKLE", category: "CT Scan", price: 5000 },
  { name: "CT SCAN BRAIN", category: "CT Scan", price: 2500 },
  { name: "CT SCAN CERVICAL SPINE", category: "CT Scan", price: 6000 },
  { name: "CT SCAN CHEST", category: "CT Scan", price: 5000 },
  { name: "CT SCAN KNEE JOINT", category: "CT Scan", price: 5000 },
  { name: "CT SCAN KUB", category: "CT Scan", price: 4800 },
  { name: "CT SCAN LEFT XT", category: "CT Scan", price: 7000 },
  { name: "CT SCAN LUMBAR SPINE", category: "CT Scan", price: 6000 },
  { name: "CT SCAN PELVIS", category: "CT Scan", price: 5000 },
  { name: "CT SCAN PNS", category: "CT Scan", price: 5000 },
  { name: "CT SCAN THORAX", category: "CT Scan", price: 4900 },
  { name: "CT SCAN TRIPLE PHASE", category: "CT Scan", price: 14000 },
  { name: "CT SCAN WHOLE ABDOMEN", category: "CT Scan", price: 6000 },

  // X-Ray
  { name: "XRAY (LT) ARM AP/LAT", category: "X-Ray", price: 500 },
  { name: "XRAY ABDOMEN", category: "X-Ray", price: 600 },
  { name: "XRAY ANKLE AP/LAT", category: "X-Ray", price: 300 },
  { name: "XRAY ANKLE JOINT BOTH AP/LAT", category: "X-Ray", price: 800 },
  { name: "XRAY BOTH FEMUR", category: "X-Ray", price: 800 },
  { name: "XRAY BOTH SHOULDER AP/LAT", category: "X-Ray", price: 1200 },
  { name: "XRAY CALCANEUS AP/LAT", category: "X-Ray", price: 600 },
  { name: "XRAY CERVICAL SPINE AP/LAT", category: "X-Ray", price: 600 },
  { name: "XRAY CHEST AP/LAT", category: "X-Ray", price: 300 },
  { name: "XRAY CHEST PA", category: "X-Ray", price: 300 },
  { name: "XRAY DORSAL SPINE AP/LAT", category: "X-Ray", price: 600 },
  { name: "XRAY ELBOW AP/LAT", category: "X-Ray", price: 300 },
  { name: "XRAY FOOT AP/LAT", category: "X-Ray", price: 300 },
  { name: "XRAY FOOT AP/OBL", category: "X-Ray", price: 300 },
  { name: "XRAY HAND AP/LAT", category: "X-Ray", price: 600 },
  { name: "XRAY HEEL AP/LAT", category: "X-Ray", price: 550 },
  { name: "XRAY HIP JOINT AP/LAT", category: "X-Ray", price: 600 },
  { name: "XRAY KNEE AP/LAT", category: "X-Ray", price: 300 },
  { name: "XRAY KNEE JOINT BOTH AP/LAT", category: "X-Ray", price: 800 },
  { name: "XRAY KUB", category: "X-Ray", price: 300 },
  { name: "XRAY LEFT ELBOW", category: "X-Ray", price: 300 },
  { name: "XRAY LEFT KNEE AP/LAT", category: "X-Ray", price: 300 },
  { name: "XRAY LEFT SHOULDER AP/LAT", category: "X-Ray", price: 600 },
  { name: "XRAY LS SPINE AP/LAT", category: "X-Ray", price: 600 },
  { name: "XRAY NECK LATERAL VIEW", category: "X-Ray", price: 400 },
  { name: "XRAY PELVIS", category: "X-Ray", price: 400 },
  { name: "XRAY PELVIS BL HIP LAT", category: "X-Ray", price: 800 },
  { name: "XRAY PNS", category: "X-Ray", price: 500 },
  { name: "XRAY RIGHT HEEL AP/LAT", category: "X-Ray", price: 300 },
  { name: "XRAY RIGHT KNEE AP/LAT", category: "X-Ray", price: 400 },
  { name: "XRAY RIGHT LEG AP/LAT", category: "X-Ray", price: 600 },
  { name: "XRAY RIGHT SHOULDER AP/LAT", category: "X-Ray", price: 600 },
  { name: "XRAY RIGHT WRIST AP/LAT", category: "X-Ray", price: 600 },
  { name: "XRAY THIGH AP/LAT", category: "X-Ray", price: 600 },

  // Ultrasound (USG)
  { name: "USG ANOMALY SCAN", category: "Ultrasound (USG)", price: 1800 },
  { name: "USG BOTH BREAST", category: "Ultrasound (USG)", price: 1800 },
  { name: "USG DOPLER B/L VENOUS", category: "Ultrasound (USG)", price: 5000 },
  { name: "USG FNAC GUIDED", category: "Ultrasound (USG)", price: 3000 },
  { name: "USG FOETAL DOPPLER", category: "Ultrasound (USG)", price: 1800 },
  { name: "USG FOETAL PROFILE (FPP)", category: "Ultrasound (USG)", price: 1800 },
  { name: "USG FOOT", category: "Ultrasound (USG)", price: 2200 },
  { name: "USG FPP", category: "Ultrasound (USG)", price: 1100 },
  { name: "USG KUB", category: "Ultrasound (USG)", price: 1100 },
  { name: "USG LEFT KNEE", category: "Ultrasound (USG)", price: 2100 },
  { name: "USG LEG (L/R)", category: "Ultrasound (USG)", price: 2100 },
  { name: "USG LOWER ABDOMEN", category: "Ultrasound (USG)", price: 1100 },
  { name: "USG NECK", category: "Ultrasound (USG)", price: 2500 },
  { name: "USG NT/NB SCAN", category: "Ultrasound (USG)", price: 1500 },
  { name: "USG OF PELVIS", category: "Ultrasound (USG)", price: 1100 },
  { name: "USG RENAL DOPPLER", category: "Ultrasound (USG)", price: 2500 },
  { name: "USG SCROTUM", category: "Ultrasound (USG)", price: 2500 },
  { name: "USG SOFT TISSUE", category: "Ultrasound (USG)", price: 2500 },
  { name: "USG THYROID", category: "Ultrasound (USG)", price: 2500 },
  { name: "USG TRANSVAGINAL (TVS)", category: "Ultrasound (USG)", price: 1800 },
  { name: "USG UPPER ABDOMEN", category: "Ultrasound (USG)", price: 1100 },
  { name: "USG WHOLE ABDOMEN", category: "Ultrasound (USG)", price: 1400 },
  { name: "USG WRIST", category: "Ultrasound (USG)", price: 2000 },

  // Endoscopy
  { name: "ENDOSCOPY (ENT)", category: "Endoscopy", price: 1500 },
  { name: "ENDOSCOPY UPPER GI PROFILE", category: "Endoscopy", price: 3100 },
  { name: "UPPER GI ENDOSCOPY", category: "Endoscopy", price: 2500 },

  // Gastrointestinal
  { name: "COLON TRANSIT STUDY", category: "Gastrointestinal", price: 2500 },
  { name: "COLONOSCOPY", category: "Gastrointestinal", price: 6000 },
  { name: "LIVER FIBROSCAN", category: "Gastrointestinal", price: 3000 },
  { name: "RUT", category: "Gastrointestinal", price: 300 },
  { name: "SIGMOIDOSCOPY", category: "Gastrointestinal", price: 3000 },

  // Dental
  { name: "BRACES", category: "Dental", price: 2500 },
  { name: "DENTAL EXTRACTION", category: "Dental", price: 1000 },
  { name: "DENTAL FILLING", category: "Dental", price: 2000 },
  { name: "DENTAL PFM CROWN", category: "Dental", price: 8000 },
  { name: "DENTAL ROOT CANAL TREATMENT (RCT)", category: "Dental", price: 4000 },
  { name: "DENTAL SCALING & CLEANING", category: "Dental", price: 2500 },
  { name: "DENTAL ZIRCONIA CROWN", category: "Dental", price: 14000 },

  // Skin Treatment
  { name: "CRYOTHERAPY", category: "Skin Treatment", price: 12000 },

  // Footcare
  { name: "FOOTCARE EXAMINATION (PODO)", category: "Footcare", price: 2100 },

  // Urology
  { name: "PLASTER MAKING CHARGE", category: "Urology", price: 2500 },
  { name: "TAPPING CHARGE", category: "Urology", price: 8000 },
  { name: "UROFLOWMETRY", category: "Urology", price: 800 },
]
