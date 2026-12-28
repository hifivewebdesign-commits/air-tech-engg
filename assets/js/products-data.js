// AIR TECH ENGG — Verified Product & Solution Portfolio Data
// Based strictly on AIR_TECH_ENGG_Website_Design_Brief.pptx and official product brochures.

window.AIRTECH_PRODUCTS = [
  {
    id: 'centrifugal-blowers',
    name: 'Centrifugal Blowers',
    group: 'air-movement',
    groupLabel: '01 Industrial Air Movement',
    image: 'assets/images/products/centrifugal-blower.jpg',
    brochureImage: 'assets/images/catalogues/centrifugal-blower.png',
    shortDesc: 'High-efficiency, rugged centrifugal blowers engineered for superior airflow, static pressure, and continuous industrial duty.',
    overview: 'AIR TECH ENGG Centrifugal Blowers are heavy-duty air movement machines built to deliver reliable airflow against high static pressure in demanding industrial environments.',
    principle: 'An electric motor drives a precision-balanced impeller inside a spiral scroll housing, drawing air axially into the center and accelerating it radially outward to generate high pressure and steady airflow.',
    features: [
      'High efficiency design for superior airflow and pressure',
      'Rugged heavy-duty construction for long service life',
      'Low noise and smooth operation with minimum vibration',
      'Simple, low-maintenance design for trouble-free operation',
      'Energy-efficient performance with lower power consumption',
      'Custom-built configurations for specific industrial duties'
    ],
    applications: [
      'Industrial exhaust & dust collection systems',
      'Furnace & process air supply',
      'Pneumatic conveying & drying systems',
      'Textile industry & general factory ventilation'
    ],
    options: [
      'Direct coupled or belt-driven arrangements',
      'Motor or engine driven configurations',
      'Various materials of construction (MS, SS, custom coatings)',
      'Tested for air flow, pressure & durability'
    ],
    specs: [
      { label: 'Drive Options', value: 'Direct Coupled / Belt Driven' },
      { label: 'Construction', value: 'Heavy-Duty Fabricated (Custom Material Options)' },
      { label: 'Supply Coverage', value: 'Pan-India Supply from Coimbatore' },
      { label: 'Performance Figures', value: 'Custom-sized per CFM / static pressure requirement — contact for datasheet' }
    ],
    related: ['axial-flow-fans', 'industrial-dust-collectors', 'wet-scrubbers']
  },
  {
    id: 'axial-flow-fans',
    name: 'Axial Flow Fans',
    group: 'air-movement',
    groupLabel: '01 Industrial Air Movement',
    image: 'assets/images/axial-flow-fan.jpg',
    brochureImage: 'assets/images/catalogues/axial-fan.png',
    shortDesc: 'High air volume, low-pressure industrial ventilation fans with aerodynamic aluminium alloy blades and powder-coated MS housing.',
    overview: 'Axial Flow Fans are designed for high air volume and low pressure applications, ideal for general ventilation, cooling, drying, and exhaust systems in commercial and industrial setups.',
    principle: 'Aerodynamic blades rotate around a central axis, moving large volumes of air parallel to the shaft with minimal resistance and low noise.',
    features: [
      'High air delivery with low noise operation',
      'Aerodynamic aluminium alloy blades',
      'Direct drive / belt drive options available',
      'Sturdy MS fabricated housing with powder-coated finish',
      'Easy installation and low maintenance',
      'Custom sizes available on request'
    ],
    applications: [
      'Industrial & factory ventilation',
      'Warehouses & workshops heat removal',
      'Cooling & drying systems',
      'Exhaust systems, agriculture & greenhouses'
    ],
    options: [
      'Multiple impeller diameters (450 mm to 900 mm standard)',
      'Wall or duct mounting configurations',
      'Suitable for continuous operation'
    ],
    specsTable: {
      headers: ['Model No', 'Power (kW)', 'Diameter D (mm)'],
      rows: [
        ['AT005', '0.75', '450'],
        ['AT010', '1.5', '600'],
        ['AT015', '2.2', '750'],
        ['AT020', '3.7', '900']
      ]
    },
    related: ['cabinet-fans', 'centrifugal-blowers', 'mushroom-farm-ventilation']
  },
  {
    id: 'ring-blowers',
    name: 'Ring Blowers',
    group: 'air-movement',
    groupLabel: '01 Industrial Air Movement',
    image: 'assets/images/products/ring-blower.jpg',
    brochureImage: 'assets/images/catalogues/ring-blowers.png',
    shortDesc: 'High-pressure, oil-free, maintenance-free regenerative ring blowers built for continuous vacuum and pressure duty.',
    overview: 'AIR TECH ENGG Ring Blowers deliver clean, oil-free air at high pressure or vacuum for precision industrial, pneumatic, and aeration processes.',
    principle: 'A contactless impeller rotates within a toroidal ring chamber, creating regenerative compression pulses that build high pressure or vacuum without internal lubrication.',
    features: [
      'High efficiency with low noise operation',
      'Oil-free clean air delivery',
      'Maintenance-free & compact design',
      'Designed for continuous duty operation'
    ],
    applications: [
      'Wastewater treatment & aquaculture aeration',
      'Pneumatic conveying & vacuum lifting',
      'Food & beverage processing',
      'Air knives, drying, packaging & textile machinery'
    ],
    options: [
      'Single-stage and two-stage models',
      'Pressure and vacuum configurations',
      'Custom duty selection on enquiry'
    ],
    specs: [
      { label: 'Air Quality', value: '100% Oil-Free Clean Air' },
      { label: 'Duty Cycle', value: 'Continuous Duty' },
      { label: 'Stages', value: 'Single Stage / Two Stage' },
      { label: 'Technical Data', value: 'Model & kW sized to required pressure/vacuum — contact for datasheet' }
    ],
    related: ['centrifugal-blowers', 'industrial-dust-collectors', 'rice-husk-conveyor']
  },
  {
    id: 'cabinet-fans',
    name: 'Cabinet Fans',
    group: 'air-movement',
    groupLabel: '01 Industrial Air Movement',
    image: 'assets/images/products/cabinet-fan.jpg',
    brochureImage: 'assets/images/catalogues/cabinet-fans.png',
    shortDesc: 'Compact, low-noise, high-airflow enclosed cabinet fans engineered for HVAC, commercial kitchens, and industrial ventilation.',
    overview: 'AIR TECH ENGG Cabinet Fans combine high airflow performance with acoustic enclosure design for quiet, reliable operation in commercial and industrial spaces.',
    principle: 'A centrifugal impeller housed inside an insulated heavy-duty cabinet draws air through ducting and discharges it smoothly with reduced noise and vibration.',
    features: [
      'High air flow with powerful, efficient performance',
      'Low noise — quiet and smooth operation',
      'Compact design for easy installation and maintenance',
      'Durable heavy-duty construction for long service life',
      'Energy efficient with low power consumption'
    ],
    applications: [
      'Industrial ventilation & HVAC systems',
      'Factories & workshops',
      'Commercial kitchens exhaust',
      'Basements & parking areas'
    ],
    options: [
      'Belt-driven enclosed motor-fan assembly',
      'Custom airflow & duct flange sizing',
      'Weatherproof / acoustic cabinet options'
    ],
    specs: [
      { label: 'Construction', value: 'Heavy-Duty Enclosed Cabinet' },
      { label: 'Noise Profile', value: 'Low-Noise Acoustic Design' },
      { label: 'Applications', value: 'HVAC, Commercial Kitchens, Industrial Ducting' },
      { label: 'Sizing', value: 'Customised to duct static pressure & airflow requirements' }
    ],
    related: ['kitchen-exhaust-systems', 'axial-flow-fans', 'centrifugal-blowers']
  },
  {
    id: 'industrial-dust-collectors',
    name: 'Industrial Dust Collectors',
    group: 'pollution-control',
    groupLabel: '02 Air Pollution Control',
    image: 'assets/images/products/dust-collector.jpg',
    shortDesc: 'Cyclone and bag filter dust extraction systems designed to capture grinding, cutting, woodworking, and process dust.',
    overview: 'Our Industrial Dust Collectors keep shop floors clean and compliant by capturing airborne particulate matter at the source or across centralized duct networks.',
    principle: 'Dust-laden air is drawn through capture hoods and ducting into a cyclone separator or bag filter chamber where heavy and fine particles are separated before clean air is exhausted.',
    features: [
      'Effective particulate capture for cleaner, safer workplaces',
      'Cyclone and bag filter system configurations',
      'Blower-integrated heavy-duty construction',
      'Custom ducting design and installation support'
    ],
    applications: [
      'Grinding, cutting & foundry processes',
      'Woodworking & furniture manufacturing',
      'Cement, mineral & rubber industries',
      'Material handling & general manufacturing'
    ],
    options: [
      'Cyclone dust collectors',
      'Bag filter systems',
      'Ducting design, blower integration & customized solutions'
    ],
    specs: [
      { label: 'System Types', value: 'Cyclone Dust Collectors / Bag Filter Systems' },
      { label: 'Integration', value: 'Blower-Integrated with Custom Ducting' },
      { label: 'Sizing', value: 'Engineered per dust load, hood count & CFM requirement' }
    ],
    related: ['wet-scrubbers', 'welding-fume-extractors', 'centrifugal-blowers']
  },
  {
    id: 'wet-scrubbers',
    name: 'Wet Scrubbers',
    group: 'pollution-control',
    groupLabel: '02 Air Pollution Control',
    image: 'assets/images/products/wet-scrubber.jpg',
    shortDesc: 'Industrial smoke, dust, and gas cleaning systems engineered for chemical plants, foundries, and process exhaust.',
    overview: 'AIR TECH ENGG Wet Scrubbers remove hazardous fumes, acidic gases, smoke, and fine dust from industrial exhaust streams using liquid scrubbing technology.',
    principle: 'Contaminated exhaust gas passes through a scrubbing chamber where recirculated water or neutralizing solution contacts the airstream, trapping particulates and absorbing soluble gases.',
    features: [
      'Complete system: scrubber unit, blower, ducting & water circulation',
      'Reliable smoke, dust-laden, and chemical fume control',
      'Corrosion-resistant construction options',
      'Custom-engineered to emission and process needs'
    ],
    applications: [
      'Chemical & pharmaceutical industries',
      'Foundries & metallurgical processes',
      'Industrial smoke & dust-laden exhaust',
      'Process exhaust in general manufacturing'
    ],
    options: [
      'Packed bed / venturi / spray tower configurations',
      'Matched centrifugal blower & ducting',
      'Water recirculation pump & supporting components'
    ],
    specs: [
      { label: 'System Scope', value: 'Scrubber Unit + Blower + Ducting + Water Circulation' },
      { label: 'Target Pollutants', value: 'Smoke, Dust, Acidic & Process Gases' },
      { label: 'Sizing', value: 'Custom-engineered per chemical & airflow parameters' }
    ],
    related: ['industrial-dust-collectors', 'centrifugal-blowers', 'welding-fume-extractors']
  },
  {
    id: 'welding-fume-extractors',
    name: 'Welding Fume Extractors',
    group: 'pollution-control',
    groupLabel: '02 Air Pollution Control',
    image: 'assets/images/products/welding-fume-extractor.jpg',
    brochureImage: 'assets/images/catalogues/welding-fume-extractor.png',
    shortDesc: 'Portable & fixed multi-stage welding fume extraction systems (Model WFE-1000) with 360° articulated arm and PTFE cartridge.',
    overview: 'Designed to capture, filter, and remove hazardous welding fumes at the source, protecting welders and maintaining a cleaner, safer fabrication floor.',
    principle: 'A high-suction fan draws fumes through a 360° flexible extraction arm and hood, passing them through a spark arrestor, washable aluminium pre-filter, PTFE-coated main cartridge, and optional HEPA filter.',
    features: [
      'High suction for effective fume capture at source',
      'Multi-stage filtration: Spark Arrestor + Pre-Filter + PTFE Cartridge (≥ 10 m²)',
      'Optional H13 HEPA filter (99.95% @ 0.3 µm)',
      '360° flexible extraction arm with ergonomic hood (Ø160 mm, L 2.5 m)',
      'Compact mobile unit on 4 heavy-duty castor wheels (2 with brake)'
    ],
    applications: [
      'MIG / MAG, TIG, Stick (SMAW) & FCAW welding',
      'Fabrication shops & structural steel workshops',
      'Automotive component & machinery manufacturing',
      'Maintenance & repair shops'
    ],
    options: [
      'Portable units (WFE-1000)',
      'Fixed extraction & centralized multi-station systems',
      'Optional H13 HEPA final filtration stage'
    ],
    specs: [
      { label: 'Model', value: 'WFE – 1000' },
      { label: 'Airflow Capacity', value: '1,000 m³/hr (≈ 590 CFM)' },
      { label: 'Static Pressure (Fan Duty)', value: 'Up to 1,700 Pa' },
      { label: 'Extraction Arm', value: '1 No., Ø160 mm, Length 2.5 m (Articulated)' },
      { label: 'Motor', value: '2.2 kW, 415 V, 3 Phase, 50 Hz, IE3' },
      { label: 'Construction & Noise', value: 'Powder-Coated MS Sheet | ≤ 75 dB(A) at 1 m' },
      { label: 'Dimensions & Weight', value: '750 × 650 × 1,350 mm (Approx.) | ≈ 110 kg' }
    ],
    related: ['industrial-dust-collectors', 'wet-scrubbers', 'painting-booths']
  },
  {
    id: 'painting-booths',
    name: 'Painting Booths',
    group: 'ventilation-process',
    groupLabel: '03 Ventilation & Process Solutions',
    image: 'assets/images/paint-booth.png',
    brochureImage: 'assets/images/catalogues/painting-booth.png',
    shortDesc: 'Dry-type and water-curtain industrial painting booths engineered for uniform airflow, overspray filtration, and flawless finishes.',
    overview: 'AIR TECH ENGG Painting Booths provide a clean, controlled, and dust-free environment for high-quality industrial paint application while protecting operators from paint mist.',
    principle: 'Uniform laminar exhaust airflow pulls overspray and harmful paint particles away from the workpiece through high-performance filtration or water-curtain scrubbing before exhausting clean air.',
    features: [
      'Uniform, consistent airflow for optimal paint coverage',
      'High-performance filtration removes paint mist & harmful particles',
      'Energy-efficient design with low power consumption',
      'Heavy-duty, robust construction for long service life',
      'Compact, user-friendly operation with low maintenance'
    ],
    applications: [
      'Automotive & metal components',
      'Sheet metal enclosures, cabinets & panels',
      'Fabricated frames, structures & industrial equipment',
      'Furniture & general industrial finishing'
    ],
    options: [
      'Dry type & Wet (water-curtain) type booths',
      'Customized booth dimensions & lighting',
      'Exhaust & filtration systems tailored to application'
    ],
    specs: [
      { label: 'Configurations', value: 'Dry Type / Wet (Water-Curtain) Type' },
      { label: 'Construction', value: 'Heavy-Duty Fabricated Steel with Integrated Exhaust' },
      { label: 'Dimensions', value: 'Custom-built to workpiece & shop floor size' }
    ],
    related: ['welding-fume-extractors', 'centrifugal-blowers', 'kitchen-exhaust-systems']
  },
  {
    id: 'kitchen-exhaust-systems',
    name: 'Kitchen Exhaust Systems',
    group: 'ventilation-process',
    groupLabel: '03 Ventilation & Process Solutions',
    image: 'assets/images/products/kitchen-exhaust.jpg',
    brochureImage: 'assets/images/catalogues/kitchen-exhaust.png',
    shortDesc: 'Complete commercial kitchen ventilation: SS 304/316 hoods, ESP smoke/oil units, GI/SS ducting, and low-noise cabinet fans.',
    overview: 'A complete turnkey solution for restaurants, hotels, cloud kitchens, and industrial canteens to remove smoke, grease, odour, and heat.',
    principle: 'Cooking fumes are captured by an SS baffle-filter hood, passed through an Electrostatic Precipitator (ESP) for smoke and oil mist removal, routed via leak-proof GI/SS ducting, and exhausted by a low-noise cabinet fan.',
    features: [
      'SS 304 / SS 316 kitchen hood with baffle grease filters',
      'ESP (Electrostatic Precipitator) captures fine oil mist & smoke',
      'Leak-proof GI / SS ducting with proper airflow design',
      'High-efficiency, low-noise cabinet exhaust fan',
      'Reduces grease accumulation & fire risk in ducts'
    ],
    applications: [
      'Hotels, restaurants & food courts',
      'Cloud kitchens & commercial bakeries',
      'Industrial canteens & institutional kitchens'
    ],
    options: [
      'Custom hood sizes for any kitchen layout',
      'ESP air purification & UV treatment integration',
      'Fresh air make-up systems & chimney exhaust stacks'
    ],
    specs: [
      { label: 'Hood Material', value: 'SS 304 / SS 316 with Baffle Filters' },
      { label: 'Air Purification', value: 'ESP (Electrostatic Precipitator) + Optional UV' },
      { label: 'Ducting & Fan', value: 'GI / SS Ducting + Low-Noise Cabinet Fan' },
      { label: 'Sizing', value: 'Customised to kitchen canopy length & cooking load' }
    ],
    related: ['cabinet-fans', 'axial-flow-fans', 'painting-booths']
  },
  {
    id: 'mushroom-farm-ventilation',
    name: 'Mushroom Farm Ventilation Systems',
    group: 'ventilation-process',
    groupLabel: '03 Ventilation & Process Solutions',
    image: 'assets/images/products/mushroom-ventilation.jpg',
    shortDesc: 'Controlled fresh-air circulation, CO₂ exhaust, and humidity-balanced ventilation engineered for commercial mushroom farms.',
    overview: 'Healthy mushroom cultivation depends on precise fresh air exchange, temperature balance, and CO₂ removal. AIR TECH ENGG designs practical, energy-efficient ventilation layouts tailored to grow rooms.',
    principle: 'Dedicated intake and exhaust fans paired with controlled ducting maintain uniform air distribution across grow racks without creating harsh drafts on the crop.',
    features: [
      'Controlled fresh air exchange and CO₂ removal',
      'Uniform air distribution across multi-tier grow racks',
      'Low-noise, continuous-duty energy-efficient fans',
      'Corrosion-resistant finishes for high-humidity grow rooms'
    ],
    applications: [
      'Button, oyster & milky mushroom grow rooms',
      'Controlled environment agriculture & greenhouses',
      'Spawning & cropping room ventilation'
    ],
    options: [
      'Axial flow & cabinet fan combinations',
      'Custom ducting & diffuser layouts',
      'Application-specific sizing support'
    ],
    specs: [
      { label: 'System Purpose', value: 'Fresh Air Exchange, CO₂ Control & Uniform Circulation' },
      { label: 'Equipment', value: 'Axial Flow Fans / Cabinet Fans + Custom Ducting' },
      { label: 'Sizing', value: 'Custom-calculated per grow room volume & crop stage' }
    ],
    related: ['axial-flow-fans', 'cabinet-fans', 'centrifugal-blowers']
  },
  {
    id: 'ribbon-mixer',
    name: 'Ribbon Mixer',
    group: 'ventilation-process',
    groupLabel: '03 Ventilation & Process Solutions',
    image: 'assets/images/products/ribbon-mixer.jpg',
    brochureImage: 'assets/images/catalogues/ribbon-mixer.png',
    shortDesc: 'Engineered for uniform, fast blending of powders, granules, and dry mixes across chemical, food, pharma, and agro industries.',
    overview: 'Built for performance and longevity, AIR TECH ENGG Ribbon Mixers deliver consistent, homogeneous blends in minimal cycle time with low maintenance.',
    principle: 'A precision-fabricated double-helical ribbon agitator moves material both radially and axially inside a U-shaped trough for thorough, uniform mixing.',
    features: [
      'Uniform mixing — consistent blend in less time',
      'Durable heavy-duty construction with quality materials',
      'Ideal for powders, granules & dry mixes',
      'Simple design for easy cleaning & servicing'
    ],
    applications: [
      'Chemical & pharmaceutical blending',
      'Food, spices & agro dry mixes',
      'Cosmetic & industrial powder processing'
    ],
    options: [
      'Custom batch capacities & motor sizing',
      'SS / MS contact parts as required'
    ],
    specs: [
      { label: 'Material Type', value: 'Powders, Granules & Dry Mixes' },
      { label: 'Industries', value: 'Chemical, Food, Pharma, Agro, Cosmetic' },
      { label: 'Capacity', value: 'Custom-built to batch volume requirement' }
    ],
    related: ['industrial-dust-collectors', 'ring-blowers', 'rice-husk-conveyor']
  },
  {
    id: 'rice-husk-conveyor',
    name: 'Rice Husk Blower Conveyor',
    group: 'air-movement',
    groupLabel: '01 Industrial Air Movement',
    image: 'assets/images/products/rice-husk-conveyor.jpg',
    brochureImage: 'assets/images/catalogues/rice-husk-conveyor.png',
    shortDesc: 'Diesel engine driven centrifugal blower conveyor delivering 600 kg/hr conveying capacity up to 50 feet for rice mills and boilers.',
    overview: 'A rugged, portable diesel-engine-driven pneumatic conveying unit engineered for fast, reliable rice husk transfer in mills, boilers, and storage yards.',
    principle: 'An air-cooled diesel engine belt-drives a heavy-duty centrifugal blower that propels rice husk through a 5-inch outlet hose up to 50 feet.',
    features: [
      '600 kg/hour conveying capacity',
      'Up to 50 feet rice husk travel length',
      '5 inch (125 mm) outlet hose size',
      'Independent air-cooled diesel engine drive'
    ],
    applications: [
      'Rice mills & grain processing plants',
      'Industrial biomass boilers',
      'Husk storage & yard transfer systems'
    ],
    options: [
      'Skid-mounted portable base frame',
      'Custom hose length & discharge accessories'
    ],
    specs: [
      { label: 'Overall Dimensions (L × W × H)', value: '55 × 40 × 32 in (1,397 × 1,016 × 813 mm)' },
      { label: 'Drive', value: 'Diesel Engine (Air-Cooled)' },
      { label: 'Blower Type', value: 'Centrifugal Blower' },
      { label: 'Conveying Capacity', value: '600 kg/hour' },
      { label: 'Outlet Hose Size', value: '5 inch (125 mm)' },
      { label: 'Travel Length', value: 'Up to 50 Feet' }
    ],
    related: ['centrifugal-blowers', 'ring-blowers', 'industrial-dust-collectors']
  }
];

window.AIRTECH_WHATSAPP = '919677363632';

window.getWhatsAppUrl = function (productName) {
  const msg = productName
    ? `Hello AIR TECH ENGG, I would like to request a quotation and technical details for: ${productName}.`
    : 'Hello AIR TECH ENGG, I would like to enquire about your industrial blowers and ventilation solutions.';
  return `https://wa.me/${window.AIRTECH_WHATSAPP}?text=${encodeURIComponent(msg)}`;
};
