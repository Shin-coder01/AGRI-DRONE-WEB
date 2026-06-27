export const accessoryCategories = [
  { value: "all", label: "All" },
  { value: "battery", label: "Batteries" },
  { value: "nozzle", label: "Nozzles" },
  { value: "propeller", label: "Propellers" },
  { value: "controller", label: "Controllers" },
  { value: "case", label: "Cases" },
  { value: "kit", label: "Kits" },
];

const allCountries = {
  in: { price: "₹45,000", link: "#" },
  us: { price: "$550", link: "#" },
  au: { price: "A$800", link: "#" },
  uk: { price: "£450", link: "#" },
  br: { price: "R$2,800", link: "#" },
};

const allDroneIds = [
  "maverick-10l-hexacopter",
  "maverick-16l-hexacopter",
  "thanos-syena-h10i",
  "samrudhhi-10l-sprayer",
  "garuda-kisan-8l",
  "garuda-kisan-16l",
  "airbots-surya-shakti-15l",
  "marut-ag-365s",
  "iotechworld-agribot-a6",
  "dji-agras-t50",
  "dji-agras-t100",
  "hylio-ag-272",
  "xag-p100-pro",
  "dji-agras-t25p",
  "dji-agras-t20p",
  "dji-agras-t40",
  "xag-p150",
];

const portableDroneIds = [
  "maverick-10l-hexacopter",
  "maverick-16l-hexacopter",
  "thanos-syena-h10i",
  "samrudhhi-10l-sprayer",
  "garuda-kisan-8l",
  "garuda-kisan-16l",
  "airbots-surya-shakti-15l",
  "marut-ag-365s",
  "iotechworld-agribot-a6",
  "xag-p100-pro",
  "dji-agras-t25p",
  "dji-agras-t20p",
];

export const accessories = [
  {
    id: "dji-agras-battery-t40",
    name: "DJI Agras T40 Intelligent Battery",
    category: "battery",
    compatibleWith: ["dji-agras-t40"],
    countries: allCountries,
    image: null,
  },
  {
    id: "dji-agras-battery-t20p",
    name: "DJI Agras T20P Intelligent Battery",
    category: "battery",
    compatibleWith: ["dji-agras-t20p"],
    countries: {
      in: { price: "₹36,000", link: "#" },
      us: { price: "$430", link: "#" },
      au: { price: "A$650", link: "#" },
      uk: { price: "£360", link: "#" },
      br: { price: "R$2,200", link: "#" },
    },
    image: null,
  },
  {
    id: "universal-spray-nozzle-set",
    name: "Universal Spray Nozzle Set (4 pack)",
    category: "nozzle",
    compatibleWith: allDroneIds,
    countries: {
      in: { price: "₹1,800-3,500", link: "#" },
      us: { price: "$25-$45", link: "#" },
      au: { price: "A$40-A$70", link: "#" },
      uk: { price: "£22-£40", link: "#" },
      br: { price: "R$120-R$220", link: "#" },
    },
    image: null,
  },
  {
    id: "dji-agras-t40-propeller-set",
    name: "DJI Agras T40 Propeller Set",
    category: "propeller",
    compatibleWith: ["dji-agras-t40"],
    countries: {
      in: { price: "₹12,000", link: "#" },
      us: { price: "$150", link: "#" },
      au: { price: "A$230", link: "#" },
      uk: { price: "£125", link: "#" },
      br: { price: "R$760", link: "#" },
    },
    image: null,
  },
  {
    id: "agriculture-drone-carrying-case",
    name: "Agriculture Drone Carrying Case",
    category: "case",
    compatibleWith: portableDroneIds,
    countries: {
      in: { price: "₹8,000-15,000", link: "#" },
      us: { price: "$120-$220", link: "#" },
      au: { price: "A$180-A$320", link: "#" },
      uk: { price: "£100-£190", link: "#" },
      br: { price: "R$650-R$1,100", link: "#" },
    },
    image: null,
  },
  {
    id: "spray-tank-40l-replacement",
    name: "Spray Tank 40L Replacement",
    category: "kit",
    compatibleWith: ["dji-agras-t40"],
    countries: {
      in: { price: "₹18,000", link: "#" },
      us: { price: "$230", link: "#" },
      au: { price: "A$350", link: "#" },
      uk: { price: "£190", link: "#" },
      br: { price: "R$1,150", link: "#" },
    },
    image: null,
  },
  {
    id: "dji-remote-controller-rc-plus",
    name: "DJI Remote Controller RC Plus",
    category: "controller",
    compatibleWith: ["dji-agras-t50", "dji-agras-t100", "dji-agras-t25p", "dji-agras-t20p", "dji-agras-t40"],
    countries: {
      in: { price: "₹95,000", link: "#" },
      us: { price: "$1,150", link: "#" },
      au: { price: "A$1,750", link: "#" },
      uk: { price: "£950", link: "#" },
      br: { price: "R$5,900", link: "#" },
    },
    image: null,
  },
  {
    id: "drone-landing-pad-5m",
    name: "Drone Landing Pad (5m)",
    category: "kit",
    compatibleWith: allDroneIds,
    countries: {
      in: { price: "₹4,500", link: "#" },
      us: { price: "$60", link: "#" },
      au: { price: "A$95", link: "#" },
      uk: { price: "£52", link: "#" },
      br: { price: "R$310", link: "#" },
    },
    image: null,
  },
  {
    id: "nozzle-cleaning-kit",
    name: "Nozzle Cleaning Kit",
    category: "kit",
    compatibleWith: allDroneIds,
    countries: {
      in: { price: "₹900", link: "#" },
      us: { price: "$14", link: "#" },
      au: { price: "A$22", link: "#" },
      uk: { price: "£12", link: "#" },
      br: { price: "R$70", link: "#" },
    },
    image: null,
  },
  {
    id: "full-maintenance-kit",
    name: "Full Maintenance Kit",
    category: "kit",
    compatibleWith: allDroneIds,
    countries: {
      in: { price: "₹6,500-12,000", link: "#" },
      us: { price: "$85-$160", link: "#" },
      au: { price: "A$130-A$240", link: "#" },
      uk: { price: "£75-£140", link: "#" },
      br: { price: "R$450-R$850", link: "#" },
    },
    image: null,
  },
];

export const getAccessoriesForDrone = (droneId, countryCode) =>
  accessories.filter(
    (accessory) =>
      accessory.compatibleWith.includes(droneId) &&
      Boolean(accessory.countries[countryCode])
  );
