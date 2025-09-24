// Mock data for development
export const categories = [
  { categoryID: 1, name: 'Bearings', description: 'Ball bearings, roller bearings, and specialized bearing components' },
  { categoryID: 2, name: 'Gears', description: 'Spur gears, helical gears, and custom gear assemblies' },
  { categoryID: 3, name: 'Fasteners', description: 'Bolts, screws, nuts, and specialized fastening hardware' },
  { categoryID: 4, name: 'Brackets', description: 'Mounting brackets, supports, and structural components' },
  { categoryID: 5, name: 'Couplings', description: 'Shaft couplings and connection hardware' },
  { categoryID: 6, name: 'Housings', description: 'Motor housings, enclosures, and protective covers' }
];

export const parts = [
  {
    partID: 1,
    name: 'Deep Groove Ball Bearing 6205',
    description: 'High-precision deep groove ball bearing, 25mm bore, 52mm OD, 15mm width. Steel construction with sealed design.',
    category: 'Bearings',
    tags: ['bearing', 'ball bearing', '6205', 'sealed', 'precision'],
    previewImageURL: '/api/placeholder/300/200',
    downloadURL_STEP: '/files/bearing-6205.step',
    downloadURL_IGES: '/files/bearing-6205.iges',
    fileSize: '2.4 MB',
    priceUSD: 4.99,
    manufacturer: 'SKF',
    categoryID: 1
  },
  {
    partID: 2,
    name: 'Spur Gear 32T Module 1.0',
    description: 'Precision spur gear with 32 teeth, module 1.0, 20° pressure angle. Steel construction suitable for medium-duty applications.',
    category: 'Gears',
    tags: ['gear', 'spur gear', '32 teeth', 'module 1.0', 'steel'],
    previewImageURL: '/api/placeholder/300/200',
    downloadURL_STEP: '/files/spur-gear-32t.step',
    downloadURL_IGES: '/files/spur-gear-32t.iges',
    fileSize: '1.8 MB',
    priceUSD: 12.99,
    manufacturer: 'Boston Gear',
    categoryID: 2
  },
  {
    partID: 3,
    name: 'M12 x 1.75 Hex Head Cap Screw',
    description: 'Grade 8.8 hex head cap screw, M12 x 1.75 thread, 50mm length. Zinc plated finish for corrosion resistance.',
    category: 'Fasteners',
    tags: ['screw', 'hex head', 'M12', 'cap screw', 'grade 8.8'],
    previewImageURL: '/api/placeholder/300/200',
    downloadURL_STEP: '/files/m12-hex-screw.step',
    downloadURL_IGES: '/files/m12-hex-screw.iges',
    fileSize: '0.9 MB',
    priceUSD: 2.49,
    manufacturer: 'McMaster-Carr',
    categoryID: 3
  },
  {
    partID: 4,
    name: 'Universal Motor Mount Bracket',
    description: 'Adjustable motor mounting bracket for NEMA 23/34 stepper motors. Aluminum construction with vibration dampening.',
    category: 'Brackets',
    tags: ['bracket', 'motor mount', 'NEMA 23', 'NEMA 34', 'aluminum'],
    previewImageURL: '/api/placeholder/300/200',
    downloadURL_STEP: '/files/motor-bracket.step',
    downloadURL_IGES: '/files/motor-bracket.iges',
    fileSize: '3.2 MB',
    priceUSD: 18.99,
    manufacturer: 'Custom Design',
    categoryID: 4
  },
  {
    partID: 5,
    name: 'Flexible Jaw Coupling 1/4"',
    description: 'Flexible jaw coupling for 1/4" shafts. Polyurethane spider insert for vibration dampening and misalignment compensation.',
    category: 'Couplings',
    tags: ['coupling', 'jaw coupling', '1/4 inch', 'flexible', 'polyurethane'],
    previewImageURL: '/api/placeholder/300/200',
    downloadURL_STEP: '/files/jaw-coupling.step',
    downloadURL_IGES: '/files/jaw-coupling.iges',
    fileSize: '1.5 MB',
    priceUSD: 8.99,
    manufacturer: 'Lovejoy',
    categoryID: 5
  },
  {
    partID: 6,
    name: 'IP65 Electronic Enclosure',
    description: 'Weatherproof electronic housing, 200x150x75mm. Polycarbonate construction with gasket seal and mounting flanges.',
    category: 'Housings',
    tags: ['enclosure', 'IP65', 'weatherproof', 'polycarbonate', 'electronic'],
    previewImageURL: '/api/placeholder/300/200',
    downloadURL_STEP: '/files/ip65-enclosure.step',
    downloadURL_IGES: '/files/ip65-enclosure.iges',
    fileSize: '4.1 MB',
    priceUSD: 24.99,
    manufacturer: 'Hammond',
    categoryID: 6
  },
  {
    partID: 7,
    name: 'Thrust Ball Bearing 51205',
    description: 'Single direction thrust ball bearing, 25mm bore, 47mm OD, 15mm height. High axial load capacity.',
    category: 'Bearings',
    tags: ['bearing', 'thrust bearing', '51205', 'axial load', 'ball'],
    previewImageURL: '/api/placeholder/300/200',
    downloadURL_STEP: '/files/thrust-bearing.step',
    downloadURL_IGES: '/files/thrust-bearing.iges',
    fileSize: '2.1 MB',
    priceUSD: 7.99,
    manufacturer: 'NSK',
    categoryID: 1
  },
  {
    partID: 8,
    name: 'Helical Gear 24T Module 1.5',
    description: 'Precision helical gear with 24 teeth, module 1.5, 20° pressure angle, 30° helix angle. Hardened steel construction.',
    category: 'Gears',
    tags: ['gear', 'helical gear', '24 teeth', 'module 1.5', 'hardened steel'],
    previewImageURL: '/api/placeholder/300/200',
    downloadURL_STEP: '/files/helical-gear.step',
    downloadURL_IGES: '/files/helical-gear.iges',
    fileSize: '2.3 MB',
    priceUSD: 15.99,
    manufacturer: 'Boston Gear',
    categoryID: 2
  }
];

export const manufacturingPartners = [
  {
    partnerID: 1,
    name: 'Precision CNC Solutions',
    services: ['CNC Machining', 'Turning', 'Milling'],
    contactInfo: 'contact@precisioncnc.com',
    pricingModel: 'Quote-based'
  },
  {
    partnerID: 2,
    name: 'RapidProto 3D',
    services: ['3D Printing', 'SLA', 'SLS', 'FDM'],
    contactInfo: 'orders@rapidproto3d.com',
    pricingModel: 'Per-part + setup'
  },
  {
    partnerID: 3,
    name: 'MetalWorks Manufacturing',
    services: ['Sheet Metal', 'Welding', 'Fabrication'],
    contactInfo: 'quotes@metalworksmfg.com',
    pricingModel: 'Material + labor'
  }
];