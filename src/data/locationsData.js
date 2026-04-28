import { createSlug } from '@/utils/locationUtils';

const requestedTowns = [
  "Stockport", "Macclesfield", "Congleton", "Middlewich", "Holmes Chapel", "Frodsham", "Sandbach",
  "Manchester", "Liverpool", "Preston", "Blackpool", "Wigan", "Bolton", "Oldham", "Salford", "Bury", "Rochdale",
  "Birmingham", "Coventry", "Wolverhampton", "Stoke-on-Trent", "Derby", "Nottingham", "Leicester", "Tamworth", "Dudley", "Solihull",
  "Leeds", "Sheffield", "Bradford", "York", "Wakefield", "Halifax", "Huddersfield", "Barnsley", "Doncaster", "Rotherham",
  "London", "Reading", "Oxford", "Cambridge", "Brighton", "Guildford", "Croydon", "Slough", "Watford", "Southend-on-Sea",
  "Bristol", "Plymouth", "Exeter", "Bath", "Gloucester", "Swindon", "Bournemouth", "Poole", "Taunton", "Torquay",
  "Norwich", "Peterborough", "King's Lynn", "Great Yarmouth",
  "Cardiff", "Swansea", "Newport", "Wrexham", "Caerphilly",
  "Edinburgh", "Glasgow", "Aberdeen", "Dundee", "Perth",
  "Newcastle", "Sunderland", "Durham", "Darlington", "Hartlepool", "Middlesbrough", "Stockton-on-Tees", "Gateshead", "South Shields", "Washington"
];

// Coordinate map for locations
const coordinatesMap = {
  "Stockport": { lat: 53.4084, lng: -2.1493 },
  "Macclesfield": { lat: 53.2591, lng: -2.1273 },
  "Congleton": { lat: 53.1623, lng: -2.2120 },
  "Middlewich": { lat: 53.1923, lng: -2.4439 },
  "Holmes Chapel": { lat: 53.2016, lng: -2.3564 },
  "Frodsham": { lat: 53.2952, lng: -2.7369 },
  "Sandbach": { lat: 53.1432, lng: -2.3666 },
  "Manchester": { lat: 53.4808, lng: -2.2426 },
  "Liverpool": { lat: 53.4084, lng: -2.9916 },
  "Preston": { lat: 53.7632, lng: -2.7031 },
  "Blackpool": { lat: 53.8193, lng: -3.0528 },
  "Wigan": { lat: 53.5451, lng: -2.6293 },
  "Bolton": { lat: 53.5769, lng: -2.4282 },
  "Oldham": { lat: 53.5409, lng: -2.1114 },
  "Salford": { lat: 53.4875, lng: -2.2901 },
  "Bury": { lat: 53.5928, lng: -2.2981 },
  "Rochdale": { lat: 53.6136, lng: -2.1610 },
  "Birmingham": { lat: 52.4862, lng: -1.8904 },
  "Coventry": { lat: 52.4068, lng: -1.5197 },
  "Wolverhampton": { lat: 52.5870, lng: -2.1284 },
  "Stoke-on-Trent": { lat: 53.0027, lng: -2.1794 },
  "Derby": { lat: 52.9225, lng: -1.4746 },
  "Nottingham": { lat: 52.9548, lng: -1.1581 },
  "Leicester": { lat: 52.6369, lng: -1.1398 },
  "Tamworth": { lat: 52.6340, lng: -1.6961 },
  "Dudley": { lat: 52.5123, lng: -2.0811 },
  "Solihull": { lat: 52.4128, lng: -1.7782 },
  "Leeds": { lat: 53.8008, lng: -1.5491 },
  "Sheffield": { lat: 53.3811, lng: -1.4701 },
  "Bradford": { lat: 53.7928, lng: -1.7515 },
  "York": { lat: 53.9599, lng: -1.0873 },
  "Wakefield": { lat: 53.6800, lng: -1.4900 },
  "Halifax": { lat: 53.7210, lng: -1.8576 },
  "Huddersfield": { lat: 53.6458, lng: -1.7850 },
  "Barnsley": { lat: 53.5526, lng: -1.4797 },
  "Doncaster": { lat: 53.5228, lng: -1.1285 },
  "Rotherham": { lat: 53.4300, lng: -1.3571 },
  "London": { lat: 51.5074, lng: -0.1278 },
  "Reading": { lat: 51.4543, lng: -0.9781 },
  "Oxford": { lat: 51.7520, lng: -1.2577 },
  "Cambridge": { lat: 52.2053, lng: 0.1218 },
  "Brighton": { lat: 50.8225, lng: -0.1372 },
  "Guildford": { lat: 51.2362, lng: -0.5704 },
  "Croydon": { lat: 51.3714, lng: -0.0978 },
  "Slough": { lat: 51.5105, lng: -0.5950 },
  "Watford": { lat: 51.6565, lng: -0.3903 },
  "Southend-on-Sea": { lat: 51.5386, lng: 0.7136 },
  "Bristol": { lat: 51.4545, lng: -2.5879 },
  "Plymouth": { lat: 50.3755, lng: -4.1427 },
  "Exeter": { lat: 50.7184, lng: -3.5339 },
  "Bath": { lat: 51.3758, lng: -2.3599 },
  "Gloucester": { lat: 51.8642, lng: -2.2381 },
  "Swindon": { lat: 51.5558, lng: -1.7797 },
  "Bournemouth": { lat: 50.7205, lng: -1.8808 },
  "Poole": { lat: 50.7151, lng: -1.9873 },
  "Taunton": { lat: 51.0140, lng: -3.1028 },
  "Torquay": { lat: 50.4638, lng: -3.5143 },
  "Norwich": { lat: 52.6309, lng: 1.2974 },
  "Peterborough": { lat: 52.5710, lng: -0.2408 },
  "King's Lynn": { lat: 52.7543, lng: 0.3986 },
  "Great Yarmouth": { lat: 52.6083, lng: 1.7305 },
  "Cardiff": { lat: 51.4816, lng: -3.1791 },
  "Swansea": { lat: 51.6214, lng: -3.9436 },
  "Newport": { lat: 51.5877, lng: -2.9984 },
  "Wrexham": { lat: 53.0429, lng: -2.9925 },
  "Caerphilly": { lat: 51.5714, lng: -3.2206 },
  "Edinburgh": { lat: 55.9533, lng: -3.1883 },
  "Glasgow": { lat: 55.8642, lng: -4.2518 },
  "Aberdeen": { lat: 57.1497, lng: -2.0943 },
  "Dundee": { lat: 56.4620, lng: -2.9707 },
  "Perth": { lat: 56.3950, lng: -3.4308 },
  "Newcastle": { lat: 54.9783, lng: -1.6178 },
  "Sunderland": { lat: 54.9069, lng: -1.3838 },
  "Durham": { lat: 54.7753, lng: -1.5849 },
  "Darlington": { lat: 54.5242, lng: -1.5556 },
  "Hartlepool": { lat: 54.6841, lng: -1.2110 },
  "Middlesbrough": { lat: 54.5742, lng: -1.2328 },
  "Stockton-on-Tees": { lat: 54.5681, lng: -1.3182 },
  "Gateshead": { lat: 54.9621, lng: -1.6017 },
  "South Shields": { lat: 54.9966, lng: -1.4316 },
  "Washington": { lat: 54.9000, lng: -1.5167 }
};

const determineRegion = (town) => {
  if (["Stockport", "Macclesfield", "Congleton", "Middlewich", "Holmes Chapel", "Frodsham", "Sandbach"].includes(town)) return "Cheshire";
  if (["Manchester", "Liverpool", "Preston", "Blackpool", "Wigan", "Bolton", "Oldham", "Salford", "Bury", "Rochdale"].includes(town)) return "North West";
  if (["Birmingham", "Coventry", "Wolverhampton", "Stoke-on-Trent", "Derby", "Nottingham", "Leicester", "Tamworth", "Dudley", "Solihull"].includes(town)) return "Midlands";
  if (["Leeds", "Sheffield", "Bradford", "York", "Wakefield", "Halifax", "Huddersfield", "Barnsley", "Doncaster", "Rotherham"].includes(town)) return "Yorkshire";
  if (["London", "Reading", "Oxford", "Cambridge", "Brighton", "Guildford", "Croydon", "Slough", "Watford", "Southend-on-Sea"].includes(town)) return "South East";
  if (["Bristol", "Plymouth", "Exeter", "Bath", "Gloucester", "Swindon", "Bournemouth", "Poole", "Taunton", "Torquay"].includes(town)) return "South West";
  if (["Norwich", "Peterborough", "King's Lynn", "Great Yarmouth"].includes(town)) return "East Anglia";
  if (["Cardiff", "Swansea", "Newport", "Wrexham", "Caerphilly"].includes(town)) return "Wales";
  if (["Edinburgh", "Glasgow", "Aberdeen", "Dundee", "Perth"].includes(town)) return "Scotland";
  if (["Newcastle", "Sunderland", "Durham", "Darlington", "Hartlepool", "Middlesbrough", "Stockton-on-Tees", "Gateshead", "South Shields", "Washington"].includes(town)) return "North East";
  return "UK";
};

const getNearby = (index, allTowns) => {
  const nearby = [];
  for (let i = 1; i <= 4; i++) {
    const targetIdx = (index + i) % allTowns.length;
    nearby.push(allTowns[targetIdx]);
  }
  return nearby;
};

const defaultImages = [
  "https://images.unsplash.com/photo-1627476743208-a500b16efee0?w=1920&q=80",
  "https://images.unsplash.com/photo-1568542183086-1c13f79e1b6e?w=1920&q=80",
  "https://images.unsplash.com/photo-1698651777346-30cf41527268?w=1920&q=80",
  "https://images.unsplash.com/photo-1564478891551-3fa752b8b92f?w=1920&q=80",
  "https://images.unsplash.com/photo-1670206550025-959f2cf67e59?w=1920&q=80"
];

export const locationsData = requestedTowns.map((town, index) => {
  const region = determineRegion(town);
  const basePrice = region === "South East" || region === "London" ? 550000 : 
                    region === "Cheshire" ? 320000 : 250000;
  const nearby = getNearby(index, requestedTowns);
  
  // Default to London coords if missing
  const coords = coordinatesMap[town] || { lat: 51.5074, lng: -0.1278 };
  
  return {
    id: `loc-${index}`,
    name: town,
    slug: createSlug(town),
    region: region,
    lat: coords.lat,
    lng: coords.lng,
    nearbyTowns: nearby || [],
    nearbyAreas: nearby || [],
    averagePropertyPrice: basePrice + (Math.random() * 100000 - 50000),
    homeImprovementPercentage: Math.floor(Math.random() * 10) + 15,
    uniqueFacts: `${town} boasts a rich cultural heritage within the ${region}. Known for its distinctive architectural styles, it continues to be a highly sought-after area for homeowners and property investors alike.`,
    localLandmarks: [
      { name: `Historic ${town} Centre`, description: `The heart of ${town} featuring period architecture.` },
      { name: `${town} Central Park`, description: `A popular local green space for residents.` },
      { name: `The ${town} Museum`, description: `Documenting the local history and industrial heritage.` }
    ],
    serviceCoverageArea: `We provide comprehensive spray painting coverage within a 15-mile radius of central ${town}, including all suburban residential estates and commercial business parks.`,
    uniqueParagraph: `The character of ${town} is defined by its unique mix of classic and contemporary properties. As property values in the ${region} continue to shift, more residents in ${town} are looking for cost-effective ways to modernize their homes. Professional spray painting offers a perfect solution for revitalizing tired UPVC windows, updating classic kitchen cabinets, and refreshing exterior facades without the hefty price tag of complete replacements. Whether you live in a traditional terrace or a modern detached house in ${town}, our bespoke color-matching technology ensures a flawless, durable finish tailored perfectly to your home's aesthetic.`,
    heroImage: defaultImages[index % defaultImages.length] || defaultImages[0],
    services: [
      'Residential Spray Painting',
      'Commercial Spray Painting',
      'Industrial & Warehouse Spraying',
      'Building Maintenance',
      'Specialist Services',
      'UPVC Window and Door Spraying',
      'Kitchen and Bedroom Furniture Spraying'
    ]
  };
});

export const locationsWithSlugs = locationsData;