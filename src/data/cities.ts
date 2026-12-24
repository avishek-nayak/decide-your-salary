import type { Density, SectorId } from './sectors'

export interface City {
  id: string
  name: string
  state: string
  lat: number
  lon: number
  /** Pixel nudge on the map for cities that would sit on top of each other. */
  nudge?: [number, number]

  jobs: Record<SectorId, Density>
  /** Named employers or clusters behind the ratings of 3 and above. */
  clusters: Partial<Record<SectorId, string>>

  /** Urban area population, 2023. */
  population: number
  populationNote?: string
  /** Annual mean PM2.5 in µg/m³, 2023, district. */
  pm25: number
  /** BIS tap water test, 2019. Null when the city was not tested. */
  water: { passed: number; tested: number } | null
  /** NFHS-5 (2019-21), % of [women, men] over 15. Overweight covers women aged 15 to 49. */
  health: { area: string; bloodPressure: [number, number]; bloodSugar: [number, number]; overweightWomen: number }
  /** Hospitals mapped in OpenStreetMap within 15 km of the centre. */
  hospitals: { private: number; government: number; community: number } | null

  /** Numbeo city averages, December 2026, rupees. */
  rent: { one: number; three: number; oneCentral: number; threeCentral: number }
  utilities: number
  broadband: number
  mealForTwo: number
  petrol: number
  gym: number
  transitPass: number
  preschool: number
  internationalSchoolYear: number
  /** Eleven everyday groceries against the 18-city median. */
  groceryIndex: number

  /** Rupees a year at professional salary levels. */
  professionalTax: number
}

const jobs = (
  it: Density, bfsi: Density, chem: Density, pharma: Density, auto: Density, mfg: Density,
  textile: Density, health: Density, media: Density, logistics: Density, energy: Density, edu: Density,
): Record<SectorId, Density> => ({ it, bfsi, chem, pharma, auto, mfg, textile, health, media, logistics, energy, edu })

export const CITIES: City[] = [
  {
    id: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', lat: 12.97, lon: 77.59,
    jobs: jobs(5, 3, 1, 4, 3, 4, 3, 4, 2, 3, 1, 5),
    clusters: {
      it: 'Electronic City, Whitefield, Outer Ring Road', bfsi: 'Global capability centres of banks',
      pharma: 'Biocon, Syngene, Bommasandra', auto: 'Toyota at Bidadi, Bosch', mfg: 'HAL, BEL, Peenya estate',
      textile: 'Garment exporters on Mysuru Road', health: 'Narayana Health City, Manipal', logistics: 'Hoskote and Nelamangala warehouses',
      edu: 'IISc, IIM Bangalore',
    },
    population: 15_257_000, pm25: 26.2, water: { passed: 0, tested: 10 },
    health: { area: 'Bangalore district', bloodPressure: [30.7, 33.5], bloodSugar: [19.4, 21.3], overweightWomen: 40.1 },
    hospitals: { private: 800, government: 55, community: 30 },
    rent: { one: 18221, three: 48968, oneCentral: 29244, threeCentral: 78458 },
    utilities: 3150, broadband: 887, mealForTwo: 2000, petrol: 109.7, gym: 3090, transitPass: 1500,
    preschool: 11923, internationalSchoolYear: 705775, groceryIndex: 1.04, professionalTax: 2400,
  },
  {
    id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', lat: 17.39, lon: 78.49,
    jobs: jobs(5, 4, 2, 5, 2, 3, 1, 4, 3, 3, 1, 4),
    clusters: {
      it: 'HITEC City, Gachibowli', bfsi: 'Financial District at Nanakramguda', pharma: "Genome Valley, Dr Reddy's, Aurobindo",
      mfg: 'BHEL, defence labs and suppliers', health: 'Apollo, AIG, Yashoda', media: 'Telugu film industry, Ramoji Film City',
      logistics: 'Shamshabad airport cargo', edu: 'IIT Hyderabad, ISB, University of Hyderabad',
    },
    population: 9_797_000, pm25: 37.2, water: { passed: 9, tested: 10 },
    health: { area: 'Hyderabad district', bloodPressure: [30.2, 41.7], bloodSugar: [21.2, 26.8], overweightWomen: 51.0 },
    hospitals: { private: 720, government: 40, community: 18 },
    rent: { one: 14110, three: 32556, oneCentral: 22373, threeCentral: 60944 },
    utilities: 3564, broadband: 778, mealForTwo: 1500, petrol: 110.9, gym: 2635, transitPass: 1200,
    preschool: 14884, internationalSchoolYear: 557579, groceryIndex: 1.04, professionalTax: 2400,
  },
  {
    id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', lat: 13.08, lon: 80.27,
    jobs: jobs(4, 3, 4, 3, 5, 5, 2, 5, 3, 5, 3, 4),
    clusters: {
      it: 'OMR corridor, Taramani', bfsi: 'Bank back offices and insurers', chem: 'Manali petrochemical belt', pharma: 'Alathur pharma park',
      auto: 'Hyundai, Renault Nissan, Oragadam', mfg: 'Sriperumbudur electronics, L&T', health: 'Apollo, MIOT, Sankara Nethralaya',
      media: 'Tamil film industry', logistics: 'Chennai, Ennore and Kattupalli ports', energy: 'CPCL refinery, Ennore power', edu: 'IIT Madras, Anna University',
    },
    population: 11_570_000, pm25: 27.7, water: { passed: 0, tested: 10 },
    health: { area: 'Chennai district', bloodPressure: [28.8, 33.2], bloodSugar: [27.2, 22.1], overweightWomen: 41.9 },
    hospitals: { private: 560, government: 35, community: 9 },
    rent: { one: 12494, three: 33865, oneCentral: 19133, threeCentral: 59388 },
    utilities: 3694, broadband: 753, mealForTwo: 1450, petrol: 107.7, gym: 1552, transitPass: 1000,
    preschool: 8385, internationalSchoolYear: 403201, groceryIndex: 1.01, professionalTax: 2500,
  },
  {
    id: 'pune', name: 'Pune', state: 'Maharashtra', lat: 18.52, lon: 73.86, nudge: [7, 5],
    jobs: jobs(4, 3, 2, 4, 5, 5, 1, 3, 2, 3, 1, 5),
    clusters: {
      it: 'Hinjawadi, Kharadi, Magarpatta', bfsi: 'Bank technology centres, Bajaj Finserv', pharma: 'Serum Institute, Lupin research',
      auto: 'Chakan, Tata Motors, Bajaj Auto', mfg: 'Cummins, Thermax, Kirloskar', health: 'Ruby Hall, Sahyadri',
      logistics: 'Chakan and Talegaon warehouses', edu: 'Pune University, IISER, NCL',
    },
    population: 6_819_000, pm25: 37.9, water: null,
    health: { area: 'Pune district', bloodPressure: [22.4, 25.8], bloodSugar: [12.3, 15.1], overweightWomen: 31.0 },
    hospitals: { private: 510, government: 25, community: 10 },
    rent: { one: 17129, three: 38908, oneCentral: 24331, threeCentral: 61621 },
    utilities: 4754, broadband: 768, mealForTwo: 2000, petrol: 108.9, gym: 2216, transitPass: 1500,
    preschool: 13538, internationalSchoolYear: 1043671, groceryIndex: 1.04, professionalTax: 2500,
  },
  {
    id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', lat: 19.08, lon: 72.88, nudge: [-4, 0],
    jobs: jobs(4, 5, 4, 4, 2, 3, 3, 5, 5, 5, 4, 4),
    clusters: {
      it: 'Powai, Airoli, BKC', bfsi: 'RBI, NSE, BSE and most bank head offices', chem: 'Thane-Belapur, Taloja, Trombay',
      pharma: 'Sun, Cipla and Lupin head offices', mfg: 'L&T, Godrej', textile: 'Apparel brands, Bhiwandi looms',
      health: 'Tata Memorial, Kokilaben, Hinduja', media: 'Hindi film, television and ad agencies', logistics: 'JNPA port, Bhiwandi warehouses',
      energy: 'Reliance, BPCL, HPCL, Tata Power', edu: 'IIT Bombay, TISS, TIFR',
    },
    population: 25_189_000, pm25: 36.3, water: { passed: 10, tested: 10 },
    health: { area: 'Mumbai Suburban district', bloodPressure: [26.6, 28.0], bloodSugar: [19.7, 21.0], overweightWomen: 40.4 },
    hospitals: { private: 680, government: 40, community: 25 },
    rent: { one: 34400, three: 88000, oneCentral: 56876, threeCentral: 205611 },
    utilities: 6747, broadband: 822, mealForTwo: 2250, petrol: 108.9, gym: 3055, transitPass: 425,
    preschool: 10995, internationalSchoolYear: 582365, groceryIndex: 1.01, professionalTax: 2500,
  },
  {
    id: 'delhi', name: 'Delhi', state: 'Delhi', lat: 28.61, lon: 77.21, nudge: [0, -6],
    jobs: jobs(3, 3, 1, 2, 1, 2, 3, 5, 5, 4, 3, 5),
    clusters: {
      it: 'Okhla, Jasola, Nehru Place', bfsi: 'Public sector banks and lenders', textile: 'Okhla and Gandhi Nagar apparel',
      health: 'AIIMS, Safdarjung, Max, Sir Ganga Ram', media: 'News networks, publishers, agencies', logistics: 'Air cargo and Tughlakabad depot',
      energy: 'NTPC, ONGC and IndianOil offices', edu: 'Delhi University, JNU, IIT Delhi',
    },
    population: 31_190_000, populationNote: 'Whole urban area, including Gurugram and Noida', pm25: 88.4, water: { passed: 0, tested: 11 },
    health: { area: 'all of Delhi', bloodPressure: [24.1, 32.8], bloodSugar: [12.2, 14.1], overweightWomen: 41.3 },
    hospitals: { private: 440, government: 35, community: 12 },
    rent: { one: 15768, three: 42133, oneCentral: 24943, threeCentral: 79779 },
    utilities: 3753, broadband: 690, mealForTwo: 2000, petrol: 105.0, gym: 3562, transitPass: 1000,
    preschool: 10240, internationalSchoolYear: 1059777, groceryIndex: 0.98, professionalTax: 0,
  },
  {
    id: 'gurugram', name: 'Gurugram', state: 'Haryana', lat: 28.46, lon: 77.03, nudge: [-10, 5],
    jobs: jobs(5, 4, 1, 2, 5, 4, 3, 4, 3, 4, 2, 2),
    clusters: {
      it: 'Cyber City, Udyog Vihar, Golf Course Road', bfsi: 'American Express, card and fintech firms', auto: 'Maruti Suzuki, Hero, Manesar suppliers',
      mfg: 'IMT Manesar', textile: 'Udyog Vihar garment exporters', health: 'Medanta, Fortis, Artemis', media: 'Agencies and digital media',
      logistics: 'Bilaspur and Pataudi warehouses',
    },
    population: 1_824_000, populationNote: 'District estimate. Part of the 31 million Delhi urban area', pm25: 77.3, water: null,
    health: { area: 'Gurgaon district', bloodPressure: [16.5, 22.4], bloodSugar: [13.5, 15.4], overweightWomen: 24.3 },
    hospitals: { private: 130, government: 7, community: 3 },
    rent: { one: 18335, three: 47213, oneCentral: 35255, threeCentral: 86735 },
    utilities: 3993, broadband: 722, mealForTwo: 2000, petrol: 106.1, gym: 5924, transitPass: 860,
    preschool: 17000, internationalSchoolYear: 1262557, groceryIndex: 1.06, professionalTax: 0,
  },
  {
    id: 'noida', name: 'Noida', state: 'Uttar Pradesh', lat: 28.54, lon: 77.39, nudge: [11, 5],
    jobs: jobs(4, 2, 1, 2, 2, 4, 4, 3, 4, 3, 1, 3),
    clusters: {
      it: 'Sectors 62, 125 and 135, HCLTech', mfg: 'Samsung, Dixon, phone makers', textile: 'Noida apparel export cluster',
      health: 'Jaypee, Fortis, Kailash', media: 'Film City, news channels', logistics: 'Greater Noida freight and Jewar airport', edu: 'Amity, Knowledge Park',
    },
    population: 2_704_000, populationNote: 'District estimate. Part of the 31 million Delhi urban area', pm25: 83.9, water: null,
    health: { area: 'Gautam Buddha Nagar district', bloodPressure: [16.4, 20.9], bloodSugar: [14.8, 17.2], overweightWomen: 34.7 },
    hospitals: { private: 190, government: 5, community: 4 },
    rent: { one: 18277, three: 36000, oneCentral: 22247, threeCentral: 47862 },
    utilities: 3538, broadband: 790, mealForTwo: 1500, petrol: 105.4, gym: 3353, transitPass: 800,
    preschool: 15800, internationalSchoolYear: 821341, groceryIndex: 1.02, professionalTax: 0,
  },
  {
    id: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', lat: 23.02, lon: 72.57, nudge: [-3, -3],
    jobs: jobs(2, 3, 4, 5, 3, 3, 4, 3, 1, 3, 3, 4),
    clusters: {
      bfsi: 'GIFT City', chem: 'Vatva, Naroda and Odhav estates', pharma: 'Zydus, Torrent, Intas', auto: 'Sanand plants', mfg: 'Sanand and Changodar',
      textile: 'Arvind, Narol mills', health: 'Apollo, Zydus, Civil Hospital', logistics: 'Changodar warehouses', energy: 'Adani and Torrent Power', edu: 'IIM Ahmedabad, NID',
    },
    population: 8_006_000, pm25: 36.3, water: null,
    health: { area: 'Ahmedabad district', bloodPressure: [18.5, 16.2], bloodSugar: [20.3, 20.1], overweightWomen: 30.1 },
    hospitals: { private: 690, government: 13, community: 11 },
    rent: { one: 13730, three: 27840, oneCentral: 16990, threeCentral: 38970 },
    utilities: 4274, broadband: 740, mealForTwo: 1650, petrol: 105.7, gym: 2829, transitPass: 1000,
    preschool: 5375, internationalSchoolYear: 151111, groceryIndex: 1.01, professionalTax: 2400,
  },
  {
    id: 'vadodara', name: 'Vadodara', state: 'Gujarat', lat: 22.31, lon: 73.18, nudge: [6, 0],
    jobs: jobs(1, 1, 5, 4, 3, 4, 1, 2, 1, 2, 4, 3),
    clusters: {
      chem: 'GSFC, GACL, Nandesari, Dahej belt', pharma: 'Alembic, Sun Pharma', auto: 'Halol plants', mfg: 'L&T, ABB, transformer makers',
      energy: 'IndianOil Gujarat Refinery', edu: 'MS University',
    },
    population: 2_182_000, pm25: 33.1, water: null,
    health: { area: 'Vadodara district', bloodPressure: [24.3, 23.8], bloodSugar: [16.6, 15.1], overweightWomen: 27.6 },
    hospitals: { private: 360, government: 7, community: 5 },
    rent: { one: 8245, three: 24408, oneCentral: 10559, threeCentral: 35050 },
    utilities: 5114, broadband: 733, mealForTwo: 1000, petrol: 105.7, gym: 2481, transitPass: 675,
    preschool: 6500, internationalSchoolYear: 421541, groceryIndex: 1.01, professionalTax: 2400,
  },
  {
    id: 'surat', name: 'Surat', state: 'Gujarat', lat: 21.17, lon: 72.83,
    jobs: jobs(1, 1, 4, 2, 1, 3, 5, 2, 1, 3, 4, 2),
    clusters: {
      chem: 'Hazira, Sachin and nearby Ankleshwar', mfg: 'Diamond cutting, L&T Hazira', textile: 'Synthetic fabric mills and markets',
      logistics: 'Hazira port', energy: 'ONGC, Reliance and AM/NS at Hazira',
    },
    population: 6_601_000, pm25: 35.0, water: null,
    health: { area: 'Surat district', bloodPressure: [23.4, 22.6], bloodSugar: [14.6, 16.1], overweightWomen: 25.1 },
    hospitals: { private: 740, government: 6, community: 30 },
    rent: { one: 14050, three: 23594, oneCentral: 17750, threeCentral: 35323 },
    utilities: 4125, broadband: 747, mealForTwo: 1000, petrol: 106.0, gym: 1724, transitPass: 300,
    preschool: 4500, internationalSchoolYear: 186140, groceryIndex: 1.0, professionalTax: 2400,
  },
  {
    id: 'kolkata', name: 'Kolkata', state: 'West Bengal', lat: 22.57, lon: 88.36,
    jobs: jobs(3, 3, 2, 2, 1, 3, 3, 4, 3, 4, 3, 4),
    clusters: {
      it: 'Salt Lake Sector V, New Town', bfsi: 'Bandhan Bank, UCO Bank', mfg: 'Howrah foundries, rail wagons', textile: 'Metiabruz garments, jute mills',
      health: 'SSKM, AMRI, Apollo', media: 'Bengali film and ABP group', logistics: 'Kolkata port, Dankuni', energy: 'Coal India, CESC', edu: 'Jadavpur, IIM Calcutta, ISI',
    },
    population: 21_747_000, pm25: 47.2, water: { passed: 0, tested: 9 },
    health: { area: 'Kolkata district', bloodPressure: [23.9, 23.8], bloodSugar: [21.6, 24.3], overweightWomen: 29.0 },
    hospitals: { private: 260, government: 35, community: 8 },
    rent: { one: 11073, three: 26764, oneCentral: 16169, threeCentral: 41782 },
    utilities: 5102, broadband: 701, mealForTwo: 1300, petrol: 109.6, gym: 1606, transitPass: 500,
    preschool: 3875, internationalSchoolYear: 410212, groceryIndex: 1.0, professionalTax: 2400,
  },
  {
    id: 'kochi', name: 'Kochi', state: 'Kerala', lat: 9.98, lon: 76.3,
    jobs: jobs(3, 2, 3, 1, 1, 3, 2, 4, 3, 4, 4, 3),
    clusters: {
      it: 'Infopark, SmartCity', chem: 'FACT, Eloor and Ambalamugal', mfg: 'Cochin Shipyard', health: 'Amrita, Aster Medcity',
      media: 'Malayalam film industry', logistics: 'Vallarpadam container terminal', energy: 'BPCL Kochi Refinery', edu: 'CUSAT',
    },
    population: 2_381_000, pm25: 23.8, water: null,
    health: { area: 'Ernakulam district', bloodPressure: [29.6, 30.2], bloodSugar: [25.8, 25.5], overweightWomen: 39.6 },
    hospitals: { private: 140, government: 20, community: 60 },
    rent: { one: 13931, three: 31060, oneCentral: 21608, threeCentral: 48815 },
    utilities: 4686, broadband: 713, mealForTwo: 900, petrol: 108.6, gym: 1784, transitPass: 600,
    preschool: 4833, internationalSchoolYear: 260250, groceryIndex: 0.99, professionalTax: 2500,
  },
  {
    id: 'jaipur', name: 'Jaipur', state: 'Rajasthan', lat: 26.91, lon: 75.79,
    jobs: jobs(2, 2, 1, 1, 2, 3, 4, 3, 2, 2, 2, 3),
    clusters: {
      mfg: 'Gems and jewellery, NBC Bearings', textile: 'Sanganer prints, Sitapura garments', health: 'SMS Hospital, Fortis', edu: 'MNIT, Manipal, Rajasthan University',
    },
    population: 4_360_000, pm25: 44.3, water: { passed: 0, tested: 10 },
    health: { area: 'Jaipur district', bloodPressure: [14.7, 16.5], bloodSugar: [7.9, 8.5], overweightWomen: 18.1 },
    hospitals: { private: 380, government: 19, community: 5 },
    rent: { one: 12800, three: 25208, oneCentral: 19192, threeCentral: 49000 },
    utilities: 4791, broadband: 725, mealForTwo: 1200, petrol: 109.1, gym: 2458, transitPass: 950,
    preschool: 7653, internationalSchoolYear: 245268, groceryIndex: 0.99, professionalTax: 0,
  },
  {
    id: 'visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh', lat: 17.69, lon: 83.22,
    jobs: jobs(2, 1, 4, 4, 1, 3, 2, 3, 1, 5, 5, 3),
    clusters: {
      chem: 'Atchutapuram, Coromandel', pharma: 'JN Pharma City at Parawada', mfg: 'Hindustan Shipyard, BHEL', health: 'KGH, Apollo',
      logistics: 'Visakhapatnam and Gangavaram ports', energy: 'Vizag Steel, HPCL refinery', edu: 'Andhra University, IIM',
    },
    population: 2_005_000, pm25: 30.7, water: null,
    health: { area: 'Visakhapatnam district', bloodPressure: [23.9, 29.2], bloodSugar: [17.0, 18.2], overweightWomen: 23.8 },
    hospitals: { private: 200, government: 9, community: 9 },
    rent: { one: 6951, three: 18614, oneCentral: 13403, threeCentral: 33343 },
    utilities: 3978, broadband: 696, mealForTwo: 800, petrol: 108.6, gym: 2465, transitPass: 1300,
    preschool: 4896, internationalSchoolYear: 216667, groceryIndex: 1.0, professionalTax: 2400,
  },
  {
    id: 'bhubaneswar', name: 'Bhubaneswar', state: 'Odisha', lat: 20.3, lon: 85.82,
    jobs: jobs(2, 1, 1, 1, 1, 2, 2, 3, 1, 2, 4, 4),
    clusters: { health: 'AIIMS, KIMS, SUM', energy: 'NALCO and mining head offices', edu: 'IIT, KIIT, NISER' },
    population: 1_112_000, pm25: 34.7, water: { passed: 9, tested: 10 },
    health: { area: 'Khordha district', bloodPressure: [20.2, 25.1], bloodSugar: [22.1, 25.0], overweightWomen: 39.3 },
    hospitals: { private: 90, government: 12, community: 1 },
    rent: { one: 9259, three: 23425, oneCentral: 12819, threeCentral: 33150 },
    utilities: 3747, broadband: 659, mealForTwo: 969, petrol: 107.9, gym: 2169, transitPass: 825,
    preschool: 4708, internationalSchoolYear: 315831, groceryIndex: 0.93, professionalTax: 2500,
  },
  {
    id: 'coimbatore', name: 'Coimbatore', state: 'Tamil Nadu', lat: 11.02, lon: 76.96,
    jobs: jobs(3, 1, 1, 1, 4, 5, 5, 4, 1, 2, 2, 4),
    clusters: {
      it: 'TIDEL Park, Saravanampatti', auto: 'Pricol, Roots and component makers', mfg: 'Pumps, motors, LMW', textile: 'Spinning mills, nearby Tiruppur',
      health: 'KMCH, PSG, Ganga', edu: 'PSG Tech, Amrita, TNAU',
    },
    population: 2_551_000, pm25: 20.3, water: null,
    health: { area: 'Coimbatore district', bloodPressure: [29.2, 33.3], bloodSugar: [19.1, 18.3], overweightWomen: 50.0 },
    hospitals: { private: 260, government: 9, community: 5 },
    rent: { one: 11280, three: 22667, oneCentral: 16858, threeCentral: 35867 },
    utilities: 3819, broadband: 686, mealForTwo: 1000, petrol: 108.5, gym: 2167, transitPass: 650,
    preschool: 5517, internationalSchoolYear: 367000, groceryIndex: 0.97, professionalTax: 2500,
  },
  {
    id: 'indore', name: 'Indore', state: 'Madhya Pradesh', lat: 22.72, lon: 75.86,
    jobs: jobs(2, 2, 2, 4, 4, 3, 3, 3, 1, 3, 1, 4),
    clusters: {
      pharma: 'Lupin and Cipla at Pithampur', auto: 'Eicher and Force Motors at Pithampur', mfg: 'Pithampur estate', textile: 'Readymade garment units',
      health: 'Bombay Hospital, CHL, Choithram', logistics: 'Pithampur logistics park', edu: 'IIT Indore, IIM Indore',
    },
    population: 3_765_000, pm25: 38.4, water: null,
    health: { area: 'Indore district', bloodPressure: [20.7, 21.3], bloodSugar: [9.9, 10.5], overweightWomen: 19.0 },
    hospitals: { private: 260, government: 15, community: 3 },
    rent: { one: 12643, three: 26950, oneCentral: 16033, threeCentral: 34650 },
    utilities: 3855, broadband: 760, mealForTwo: 1500, petrol: 110.3, gym: 3343, transitPass: 300,
    preschool: 4167, internationalSchoolYear: 537895, groceryIndex: 0.97, professionalTax: 2500,
  },
]

export const cityById = (id: string): City => CITIES.find((c) => c.id === id) ?? CITIES[0]
