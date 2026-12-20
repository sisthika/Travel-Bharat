import type { RegionName } from "./indiaPaths";

export type ExperienceCategory = "Heritage" | "Nature" | "Adventure" | "Spirituality";

export interface StateCity {
  name: string;
  desc: string;
  img: string;
}

export interface StateDestinationHighlight {
  name: string;
  tag: string;
  desc: string;
  img: string;
}

export interface AtlasState {
  slug: string;
  name: string;
  capital: string;
  region: RegionName;
  type: "State" | "Union Territory";
  svgId: string;
  category: ExperienceCategory;
  tagline: string;
  heroImg: string;
  overviewHead: string;
  overview: string;
  cities: StateCity[];
  destinations: StateDestinationHighlight[];
  bestTime: string;
  related: string[];
}

export const ATLAS_IMAGES = {
  "taj": "/src/assets/images/hero_taj_mahal_1797753200399.jpg",
  "hampi": "/src/assets/images/hampi_vittala_chariot_1797753200804.jpg",
  "meenakshi": "/src/assets/images/tn_meenakshi_madurai_1797753201326.jpg",
  "kerala": "/src/assets/images/kerala_backwaters_1797753202069.jpg",
  "jharokha": "/src/assets/images/rajasthan_jharokha_1797753201697.jpg",
  "ladakh": "/src/assets/images/ladakh_pangong_lake_1797753203116.jpg",
  "goa": "/src/assets/images/goa_beach_coast_1797753855460.jpg",
  "punjab": "/src/assets/images/punjab_golden_temple_1797753853812.jpg",
  "maharashtra": "/src/assets/images/maharashtra_gateway_india_1797753853789.jpg",
  "meghalaya": "/src/assets/images/meghalaya_root_bridge_1797753854370.jpg",
  "westBengal": "/src/assets/images/west_bengal_victoria_1797753853920.jpg",
  "gujarat": "/src/assets/images/gujarat_rann_kutch_1797753855987.jpg",
  "andhraPradesh": "/src/assets/images/state_andhra_pradesh.jpg",
  "arunachalPradesh": "/src/assets/images/state_arunachal_pradesh.jpg",
  "assam": "/src/assets/images/state_assam.jpg",
  "bihar": "/src/assets/images/state_bihar.jpg",
  "chhattisgarh": "/src/assets/images/state_chhattisgarh.jpg",
  "haryana": "/src/assets/images/state_haryana.jpg",
  "himachalPradesh": "/src/assets/images/state_himachal_pradesh.jpg",
  "jharkhand": "/src/assets/images/state_jharkhand.jpg",
  "madhyaPradesh": "/src/assets/images/state_madhya_pradesh.jpg",
  "manipur": "/src/assets/images/state_manipur.jpg",
  "mizoram": "/src/assets/images/state_mizoram.jpg",
  "nagaland": "/src/assets/images/state_nagaland.jpg",
  "odisha": "/src/assets/images/state_odisha.jpg",
  "sikkim": "/src/assets/images/state_sikkim.jpg",
  "telangana": "/src/assets/images/state_telangana.jpg",
  "tripura": "/src/assets/images/state_tripura.jpg",
  "uttarakhand": "/src/assets/images/state_uttarakhand.jpg",
  "andamanNicobar": "/src/assets/images/state_andaman_nicobar.jpg",
  "chandigarh": "/src/assets/images/state_chandigarh.jpg",
  "dnhdd": "/src/assets/images/state_dnhdd.jpg",
  "delhi": "/src/assets/images/state_delhi.jpg",
  "jammuKashmir": "/src/assets/images/state_jammu_kashmir.jpg",
  "lakshadweep": "/src/assets/images/state_lakshadweep.jpg",
  "puducherry": "/src/assets/images/state_puducherry.jpg",
  "varanasi": "/src/assets/images/dest_varanasi_ghats.jpg",
  "chennai": "/src/assets/images/tn_chennai_kapaleeshwarar.jpg",
  "mahabalipuram": "/src/assets/images/tn_mahabalipuram_shore_temple.jpg",
  "thanjavur": "/src/assets/images/tn_thanjavur_brihadeeswara.jpg"
};

export const ATLAS_STATES: AtlasState[] = [
  {
    "slug": "andhra-pradesh",
    "name": "Andhra Pradesh",
    "capital": "Amaravati",
    "region": "South",
    "type": "State",
    "svgId": "IN-AP",
    "category": "Heritage",
    "tagline": "Where devotion meets the Bay of Bengal",
    "heroImg": "/src/assets/images/state_andhra_pradesh.jpg",
    "overviewHead": "Sacred Eastern Ghats, Kuchipudi grace, and coastal heritage.",
    "overview": "From the seven sacred hills of Tirumala to the misty coffee slopes of Araku Valley, Andhra Pradesh weaves ancient Buddhist stupas, temple architecture, and Bay of Bengal shorelines into one vibrant tapestry.",
    "cities": [
      {
        "name": "Visakhapatnam",
        "desc": "Port city framed by Dolphin's Nose, coastal beaches, and Eastern Ghats.",
        "img": "/src/assets/images/sub_ap_vizag.jpg"
      },
      {
        "name": "Tirupati",
        "desc": "Foothill pilgrimage town beneath the sacred Tirumala hills.",
        "img": "/src/assets/images/state_andhra_pradesh.jpg"
      },
      {
        "name": "Vijayawada",
        "desc": "Krishna River hub anchored by Kanaka Durga Temple and Kondapalli.",
        "img": "/src/assets/images/sub_ap_araku.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Tirumala Temple",
        "tag": "Spirituality",
        "desc": "Dravidian hilltop shrine of Lord Venkateswara visited by millions.",
        "img": "/src/assets/images/state_andhra_pradesh.jpg"
      },
      {
        "name": "Araku Valley",
        "tag": "Nature",
        "desc": "Misty Eastern Ghats plateau famed for organic shade-grown coffee.",
        "img": "/src/assets/images/sub_ap_araku.jpg"
      },
      {
        "name": "Borra Caves",
        "tag": "Adventure",
        "desc": "Million-year-old karst limestone caverns carved by the Gosthani River.",
        "img": "/src/assets/images/sub_ap_borra.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "telangana",
      "karnataka",
      "odisha"
    ]
  },
  {
    "slug": "arunachal-pradesh",
    "name": "Arunachal Pradesh",
    "capital": "Itanagar",
    "region": "North-East",
    "type": "State",
    "svgId": "IN-AR",
    "category": "Adventure",
    "tagline": "Land of the dawn-lit mountains",
    "heroImg": "/src/assets/images/state_arunachal_pradesh.jpg",
    "overviewHead": "Himalayan monasteries, orchid valleys, and living tribal craft.",
    "overview": "India's easternmost frontier greets the first sunrise over snow-capped passes, bamboo suspension bridges, and centuries-old Buddhist gompas perched above cloud-filled valleys.",
    "cities": [
      {
        "name": "Itanagar",
        "desc": "Hilltop capital home to Ita Fort and Ganga Lake's forest trails.",
        "img": "/src/assets/images/sub_ar_ziro.jpg"
      },
      {
        "name": "Tawang",
        "desc": "High-altitude monastery town ringed by prayer flags and glacial peaks.",
        "img": "/src/assets/images/state_arunachal_pradesh.jpg"
      },
      {
        "name": "Ziro",
        "desc": "Pine-rimmed valley of Apatani wet-rice terraces and music.",
        "img": "/src/assets/images/sub_ar_ziro.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Tawang Monastery",
        "tag": "Spirituality",
        "desc": "India's largest Buddhist monastery overlooking the Tawang Chu valley.",
        "img": "/src/assets/images/state_arunachal_pradesh.jpg"
      },
      {
        "name": "Ziro Valley",
        "tag": "Nature",
        "desc": "UNESCO-listed cultural landscape of pine hills and bamboo groves.",
        "img": "/src/assets/images/sub_ar_ziro.jpg"
      },
      {
        "name": "Sela Pass",
        "tag": "Adventure",
        "desc": "13,700-foot high-altitude pass beside the frozen Sela Lake.",
        "img": "/src/assets/images/sub_ar_sela.jpg"
      }
    ],
    "bestTime": "Oct – Apr",
    "related": [
      "assam",
      "sikkim",
      "nagaland"
    ]
  },
  {
    "slug": "assam",
    "name": "Assam",
    "capital": "Dispur",
    "region": "North-East",
    "type": "State",
    "svgId": "IN-AS",
    "category": "Nature",
    "tagline": "Tea gardens and the mighty Brahmaputra",
    "heroImg": "/src/assets/images/state_assam.jpg",
    "overviewHead": "River islands, one-horned rhinos, and golden Assam tea.",
    "overview": "Fed by the vast Brahmaputra, Assam pairs emerald tea estates and Bihu folk rhythms with lush floodplain sanctuaries and ancient Sakta shrines.",
    "cities": [
      {
        "name": "Guwahati",
        "desc": "Gateway to the North-East on the southern bank of the Brahmaputra.",
        "img": "/src/assets/images/sub_as_kamakhya.jpg"
      },
      {
        "name": "Jorhat",
        "desc": "Historic tea capital surrounded by century-old colonial bungalows.",
        "img": "/src/assets/images/sub_as_majuli.jpg"
      },
      {
        "name": "Dibrugarh",
        "desc": "Upper Assam river port known for tea estates and Dehing Patkai.",
        "img": "/src/assets/images/state_assam.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Kaziranga National Park",
        "tag": "Wildlife",
        "desc": "UNESCO tall-grass sanctuary sheltering the Indian one-horned rhino.",
        "img": "/src/assets/images/state_assam.jpg"
      },
      {
        "name": "Majuli Island",
        "tag": "Culture",
        "desc": "World's largest river island and seat of Neo-Vaishnavite satras.",
        "img": "/src/assets/images/sub_as_majuli.jpg"
      },
      {
        "name": "Kamakhya Temple",
        "tag": "Spirituality",
        "desc": "Sacred Nilachal Hill shrine overlooking Guwahati and the river.",
        "img": "/src/assets/images/sub_as_kamakhya.jpg"
      }
    ],
    "bestTime": "Nov – Apr",
    "related": [
      "meghalaya",
      "arunachal-pradesh",
      "nagaland"
    ]
  },
  {
    "slug": "bihar",
    "name": "Bihar",
    "capital": "Patna",
    "region": "East",
    "type": "State",
    "svgId": "IN-BR",
    "category": "Spirituality",
    "tagline": "The cradle of ancient wisdom",
    "heroImg": "/src/assets/images/state_bihar.jpg",
    "overviewHead": "Where Buddhism, Jainism, and ancient universities flourished.",
    "overview": "Along the fertile Gangetic plain, Bihar preserves the sacred Bodhi tree at Bodh Gaya, the brick monasteries of Nalanda, and the timeless heritage of Mithila art.",
    "cities": [
      {
        "name": "Patna",
        "desc": "Ancient Pataliputra on the Ganga, rich in Mauryan and Sikh heritage.",
        "img": "/src/assets/images/sub_br_nalanda.jpg"
      },
      {
        "name": "Gaya",
        "desc": "Sacred riverfront city beside the Phalgu and gateway to Bodh Gaya.",
        "img": "/src/assets/images/state_bihar.jpg"
      },
      {
        "name": "Rajgir",
        "desc": "Hill-ringed valley of hot springs, Vulture's Peak, and peace stupas.",
        "img": "/src/assets/images/sub_br_rajgir.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Mahabodhi Temple",
        "tag": "UNESCO",
        "desc": "Golden-spired sanctuary marking the site of Buddha's enlightenment.",
        "img": "/src/assets/images/state_bihar.jpg"
      },
      {
        "name": "Nalanda Ruins",
        "tag": "Heritage",
        "desc": "Fifth-century monastic university of red brick stupas and courtyards.",
        "img": "/src/assets/images/sub_br_nalanda.jpg"
      },
      {
        "name": "Rajgir",
        "tag": "Spirituality",
        "desc": "Vishwa Shanti Stupa and ancient Cyclopean walls in the hills.",
        "img": "/src/assets/images/sub_br_rajgir.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "jharkhand",
      "uttar-pradesh",
      "west-bengal"
    ]
  },
  {
    "slug": "chhattisgarh",
    "name": "Chhattisgarh",
    "capital": "Raipur",
    "region": "Central",
    "type": "State",
    "svgId": "IN-CT",
    "category": "Nature",
    "tagline": "Waterfalls, forests, and living tribal heritage",
    "heroImg": "/src/assets/images/state_chhattisgarh.jpg",
    "overviewHead": "Dense sal forests, horseshoe waterfalls, and Bastar craft.",
    "overview": "Heartland of central India's Bastar plateau, Chhattisgarh is celebrated for bell-metal Dhokra art, ancient brick temples, and roaring monsoon cataracts.",
    "cities": [
      {
        "name": "Raipur",
        "desc": "Central commercial hub near the ancient temple town of Sirpur.",
        "img": "/src/assets/images/sub_cg_sirpur.jpg"
      },
      {
        "name": "Jagdalpur",
        "desc": "Cultural heart of Bastar, gateway to Chitrakote and Kanger Valley.",
        "img": "/src/assets/images/state_chhattisgarh.jpg"
      },
      {
        "name": "Bilaspur",
        "desc": "Kosa silk weaving center near Achanakmar Tiger Reserve.",
        "img": "/src/assets/images/sub_cg_sirpur.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Chitrakote Falls",
        "tag": "Nature",
        "desc": "India's widest horseshoe waterfall thundering on the Indravati River.",
        "img": "/src/assets/images/state_chhattisgarh.jpg"
      },
      {
        "name": "Barnawapara Sanctuary",
        "tag": "Wildlife",
        "desc": "Teak and bamboo reserve home to gaur, leopard, and sloth bear.",
        "img": "/src/assets/images/sub_cg_sirpur.jpg"
      },
      {
        "name": "Sirpur",
        "tag": "Heritage",
        "desc": "Seventh-century Lakshmana brick temple and Buddhist viharas.",
        "img": "/src/assets/images/sub_cg_sirpur.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "madhya-pradesh",
      "odisha",
      "jharkhand"
    ]
  },
  {
    "slug": "goa",
    "name": "Goa",
    "capital": "Panaji",
    "region": "West",
    "type": "State",
    "svgId": "IN-GA",
    "category": "Nature",
    "tagline": "Sunlit coasts, spice hills, and susegad",
    "heroImg": "/src/assets/images/goa_beach_coast_1797753855460.jpg",
    "overviewHead": "Konkan coves, whitewashed chapels, and Western Ghats spice.",
    "overview": "Tucked between the Arabian Sea and the Sahyadri hills, Goa blends centuries-old Indo-Portuguese architecture in Fontainhas with quiet backwaters and forest waterfalls.",
    "cities": [
      {
        "name": "Panaji",
        "desc": "Mandovi riverside capital with ochre-painted Fontainhas lanes.",
        "img": "/src/assets/images/sub_ga_bomjesus.jpg"
      },
      {
        "name": "Margao",
        "desc": "South Goa's heritage market town of stately Indo-Portuguese mansions.",
        "img": "/src/assets/images/goa_beach_coast_1797753855460.jpg"
      },
      {
        "name": "Vasco da Gama",
        "desc": "Coastal harbour town beside Mormugao Bay and Bogmalo.",
        "img": "/src/assets/images/sub_ga_dudhsagar.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Basilica of Bom Jesus",
        "tag": "UNESCO",
        "desc": "Baroque laterite basilica in Old Goa built in 1605.",
        "img": "/src/assets/images/sub_ga_bomjesus.jpg"
      },
      {
        "name": "Palolem Beach",
        "tag": "Coast",
        "desc": "Crescent palm-fringed bay in Canacona with calm turquoise waters.",
        "img": "/src/assets/images/goa_beach_coast_1797753855460.jpg"
      },
      {
        "name": "Dudhsagar Falls",
        "tag": "Nature",
        "desc": "Four-tiered milky cascade plunging through Bhagwan Mahaveer Sanctuary.",
        "img": "/src/assets/images/sub_ga_dudhsagar.jpg"
      }
    ],
    "bestTime": "Nov – Feb",
    "related": [
      "maharashtra",
      "karnataka",
      "kerala"
    ]
  },
  {
    "slug": "gujarat",
    "name": "Gujarat",
    "capital": "Gandhinagar",
    "region": "West",
    "type": "State",
    "svgId": "IN-GJ",
    "category": "Heritage",
    "tagline": "White salt deserts, stepwells, and sacred shores",
    "heroImg": "/src/assets/images/gujarat_rann_kutch_1797753855987.jpg",
    "overviewHead": "Architectural stepwells, Asiatic lions, and the Great Rann.",
    "overview": "From the shimmering white salt flats of Kutch to the intricately carved Rani ki Vav stepwell and Gir's dry teak forests, Gujarat is a showcase of craft and resilience.",
    "cities": [
      {
        "name": "Ahmedabad",
        "desc": "UNESCO World Heritage walled city of pols, stepwells, and textiles.",
        "img": "/src/assets/images/sub_gj_ahmedabad.jpg"
      },
      {
        "name": "Surat",
        "desc": "Historic Tapi River port famed for silk, zari, and diamond craft.",
        "img": "/src/assets/images/gujarat_rann_kutch_1797753855987.jpg"
      },
      {
        "name": "Vadodara",
        "desc": "Cultural capital home to Laxmi Vilas Palace and Champaner.",
        "img": "/src/assets/images/sub_gj_somnath.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Rann of Kutch",
        "tag": "Nature",
        "desc": "Vast white salt marsh glowing beneath full-moon winter skies.",
        "img": "/src/assets/images/gujarat_rann_kutch_1797753855987.jpg"
      },
      {
        "name": "Gir National Park",
        "tag": "Wildlife",
        "desc": "The last wild refuge of the endangered Asiatic lion.",
        "img": "/src/assets/images/sub_gj_gir.jpg"
      },
      {
        "name": "Somnath Temple",
        "tag": "Spirituality",
        "desc": "Ancient seaside Jyotirlinga shrine facing the Arabian Sea.",
        "img": "/src/assets/images/sub_gj_somnath.jpg"
      }
    ],
    "bestTime": "Nov – Feb",
    "related": [
      "rajasthan",
      "maharashtra",
      "madhya-pradesh"
    ]
  },
  {
    "slug": "haryana",
    "name": "Haryana",
    "capital": "Chandigarh",
    "region": "North",
    "type": "State",
    "svgId": "IN-HR",
    "category": "Heritage",
    "tagline": "Ancient battlegrounds and living folk traditions",
    "heroImg": "/src/assets/images/state_haryana.jpg",
    "overviewHead": "Epic heritage of Kurukshetra, wetlands, and craft melas.",
    "overview": "Stretching from the Aravalli foothills to the Yamuna plains, Haryana preserves the sacred tanks of Kurukshetra alongside bird-rich Sultanpur wetlands and vibrant Phulkari craft.",
    "cities": [
      {
        "name": "Gurugram",
        "desc": "Modern skyline at the edge of the Aravalli biodiversity belt.",
        "img": "/src/assets/images/state_haryana.jpg"
      },
      {
        "name": "Kurukshetra",
        "desc": "Sacred land of Brahma Sarovar and ancient Indic philosophy.",
        "img": "/src/assets/images/sub_hr_brahma.jpg"
      },
      {
        "name": "Faridabad",
        "desc": "Host of the annual Surajkund International Crafts Mela.",
        "img": "/src/assets/images/state_haryana.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Brahma Sarovar",
        "tag": "Spirituality",
        "desc": "Vast sacred water tank in Kurukshetra illuminated during eclipses.",
        "img": "/src/assets/images/sub_hr_brahma.jpg"
      },
      {
        "name": "Sultanpur Bird Sanctuary",
        "tag": "Nature",
        "desc": "Winter haven for hundreds of migratory waterfowl near Gurugram.",
        "img": "/src/assets/images/state_haryana.jpg"
      },
      {
        "name": "Morni Hills",
        "tag": "Adventure",
        "desc": "Shivalik hill station with forested trails and Tikkar Taal lakes.",
        "img": "/src/assets/images/sub_hr_brahma.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "punjab",
      "rajasthan",
      "delhi"
    ]
  },
  {
    "slug": "himachal-pradesh",
    "name": "Himachal Pradesh",
    "capital": "Shimla",
    "region": "North",
    "type": "State",
    "svgId": "IN-HP",
    "category": "Adventure",
    "tagline": "Deodar valleys, monasteries, and Himalayan passes",
    "heroImg": "/src/assets/images/state_himachal_pradesh.jpg",
    "overviewHead": "Cedar-clad ridges, timber temples, and high-altitude Spiti.",
    "overview": "From the toy-train curves of Shimla and cedar valleys of Kullu to the stark lunar monasteries of Spiti, Himachal Pradesh is India's quintessential mountain sanctuary.",
    "cities": [
      {
        "name": "Shimla",
        "desc": "Ridge-top heritage capital connected by the Kalka–Shimla railway.",
        "img": "/src/assets/images/sub_hp_shimla.jpg"
      },
      {
        "name": "Manali",
        "desc": "Beas Valley base for pine forests, Hadimba temple, and Rohtang.",
        "img": "/src/assets/images/sub_hp_rohtang.jpg"
      },
      {
        "name": "Dharamshala",
        "desc": "Dhauladhar foothill home to McLeod Ganj and Tibetan monasteries.",
        "img": "/src/assets/images/state_himachal_pradesh.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Spiti Valley",
        "tag": "Adventure",
        "desc": "High-altitude cold desert dotted with Key and Tabo monasteries.",
        "img": "/src/assets/images/sub_hp_spiti.jpg"
      },
      {
        "name": "Rohtang Pass",
        "tag": "Nature",
        "desc": "Dramatic mountain gateway linking Kullu to Lahaul and Spiti.",
        "img": "/src/assets/images/sub_hp_rohtang.jpg"
      },
      {
        "name": "Key Monastery",
        "tag": "Spirituality",
        "desc": "Thousand-year-old Tibetan Buddhist gompa perched at 13,668 feet.",
        "img": "/src/assets/images/state_himachal_pradesh.jpg"
      }
    ],
    "bestTime": "Mar – Jun",
    "related": [
      "uttarakhand",
      "jammu-kashmir",
      "ladakh"
    ]
  },
  {
    "slug": "jharkhand",
    "name": "Jharkhand",
    "capital": "Ranchi",
    "region": "East",
    "type": "State",
    "svgId": "IN-JH",
    "category": "Nature",
    "tagline": "Forests, waterfalls, and sacred hilltops",
    "heroImg": "/src/assets/images/state_jharkhand.jpg",
    "overviewHead": "Chota Nagpur plateaus, misty falls, and Sohrai wall art.",
    "overview": "Blanketed in sal forests across the Chota Nagpur plateau, Jharkhand unites dramatic waterfalls around Ranchi with the sacred Jain peaks of Parasnath and Betla's wildlife.",
    "cities": [
      {
        "name": "Ranchi",
        "desc": "City of waterfalls on the Chota Nagpur plateau.",
        "img": "/src/assets/images/state_jharkhand.jpg"
      },
      {
        "name": "Jamshedpur",
        "desc": "Tree-lined planned city beside Jubilee Park and Dalma hills.",
        "img": "/src/assets/images/state_jharkhand.jpg"
      },
      {
        "name": "Deoghar",
        "desc": "Pilgrimage town centered on the sacred Baidyanath Jyotirlinga.",
        "img": "/src/assets/images/sub_jh_baidyanath.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Hundru Falls",
        "tag": "Nature",
        "desc": "320-foot cataract where the Subarnarekha plunges over granite.",
        "img": "/src/assets/images/state_jharkhand.jpg"
      },
      {
        "name": "Betla National Park",
        "tag": "Wildlife",
        "desc": "Sal-forest tiger reserve with historic Palamu fort ruins.",
        "img": "/src/assets/images/state_jharkhand.jpg"
      },
      {
        "name": "Baidyanath Dham",
        "tag": "Spirituality",
        "desc": "Revered Jyotirlinga complex in Deoghar.",
        "img": "/src/assets/images/sub_jh_baidyanath.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "bihar",
      "west-bengal",
      "odisha"
    ]
  },
  {
    "slug": "karnataka",
    "name": "Karnataka",
    "capital": "Bengaluru",
    "region": "South",
    "type": "State",
    "svgId": "IN-KA",
    "category": "Heritage",
    "tagline": "From Vijayanagara ruins to misty coffee hills",
    "heroImg": "/src/assets/images/hampi_vittala_chariot_1797753200804.jpg",
    "overviewHead": "Hoysala soapstone temples, Hampi boulders, and Kodagu estates.",
    "overview": "Karnataka spans the boulder-strewn Vijayanagara capital of Hampi, the sandalwood palaces of Mysuru, and the mist-drenched coffee plantations of Coorg.",
    "cities": [
      {
        "name": "Bengaluru",
        "desc": "Garden capital of Lalbagh botanicals, craft, and tech culture.",
        "img": "/src/assets/images/sub_ka_bengaluru.jpg"
      },
      {
        "name": "Mysuru",
        "desc": "Royal city of illuminated palaces, silk, and Dussehra pageantry.",
        "img": "/src/assets/images/sub_ka_mysore.jpg"
      },
      {
        "name": "Hampi",
        "desc": "UNESCO boulder-landscape of 15th-century Vijayanagara stone shrines.",
        "img": "/src/assets/images/hampi_vittala_chariot_1797753200804.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Hampi Ruins",
        "tag": "UNESCO",
        "desc": "Vittala Stone Chariot and Virupaksha Temple along the Tungabhadra.",
        "img": "/src/assets/images/hampi_vittala_chariot_1797753200804.jpg"
      },
      {
        "name": "Coorg (Kodagu)",
        "tag": "Nature",
        "desc": "Misty Western Ghats coffee and cardamom hills.",
        "img": "/src/assets/images/sub_ka_coorg.jpg"
      },
      {
        "name": "Mysore Palace",
        "tag": "Heritage",
        "desc": "Indo-Saracenic royal residence of stained glass and carved teak.",
        "img": "/src/assets/images/sub_ka_mysore.jpg"
      }
    ],
    "bestTime": "Oct – Feb",
    "related": [
      "kerala",
      "tamil-nadu",
      "goa"
    ]
  },
  {
    "slug": "kerala",
    "name": "Kerala",
    "capital": "Thiruvananthapuram",
    "region": "South",
    "type": "State",
    "svgId": "IN-KL",
    "category": "Nature",
    "tagline": "God's Own Country — backwaters, spices, and tea hills",
    "heroImg": "/src/assets/images/kerala_backwaters_1797753202069.jpg",
    "overviewHead": "Palm-fringed lagoons, Kathakali theatre, and cardamom peaks.",
    "overview": "Wedged between the Arabian Sea and the Western Ghats, Kerala flows from tranquil Alleppey houseboats and Fort Kochi spice warehouses up to Munnar's rolling tea terraces.",
    "cities": [
      {
        "name": "Kochi",
        "desc": "Historic spice port of Chinese fishing nets and Mattancherry lanes.",
        "img": "/src/assets/images/sub_kl_fortkochi.jpg"
      },
      {
        "name": "Thiruvananthapuram",
        "desc": "Coastal capital of Padmanabhaswamy Temple and Kovalam cliffs.",
        "img": "/src/assets/images/kerala_backwaters_1797753202069.jpg"
      },
      {
        "name": "Kozhikode",
        "desc": "Malabar coast spice city where Vasco da Gama landed in 1498.",
        "img": "/src/assets/images/sub_kl_munnar.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Alleppey Backwaters",
        "tag": "Nature",
        "desc": "Network of emerald canals, paddy fields, and wooden kettuvallams.",
        "img": "/src/assets/images/kerala_backwaters_1797753202069.jpg"
      },
      {
        "name": "Munnar Tea Gardens",
        "tag": "Hills",
        "desc": "High-altitude Western Ghats slopes carpeted in emerald tea.",
        "img": "/src/assets/images/sub_kl_munnar.jpg"
      },
      {
        "name": "Fort Kochi",
        "tag": "Heritage",
        "desc": "Colonial-era port of Kathakali stages and cantilevered nets.",
        "img": "/src/assets/images/sub_kl_fortkochi.jpg"
      }
    ],
    "bestTime": "Sep – Mar",
    "related": [
      "tamil-nadu",
      "karnataka",
      "lakshadweep"
    ]
  },
  {
    "slug": "madhya-pradesh",
    "name": "Madhya Pradesh",
    "capital": "Bhopal",
    "region": "Central",
    "type": "State",
    "svgId": "IN-MP",
    "category": "Heritage",
    "tagline": "The heart of India — forts, temples, and tiger reserves",
    "heroImg": "/src/assets/images/state_madhya_pradesh.jpg",
    "overviewHead": "UNESCO sandstone carvings, marble gorges, and wild tiger country.",
    "overview": "At the geographic center of India, Madhya Pradesh unites the erotic and celestial sculptures of Khajuraho, Sanchi's Mauryan stupas, and the sal forests of Kanha and Bandhavgarh.",
    "cities": [
      {
        "name": "Bhopal",
        "desc": "City of twin lakes blending Begum-era mosques and tribal museums.",
        "img": "/src/assets/images/sub_mp_kanha.jpg"
      },
      {
        "name": "Indore",
        "desc": "Malwa cultural and culinary hub near Mandu and Maheshwar.",
        "img": "/src/assets/images/state_madhya_pradesh.jpg"
      },
      {
        "name": "Gwalior",
        "desc": "Hilltop fortress city of classical Hindustani music.",
        "img": "/src/assets/images/sub_mp_gwalior.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Khajuraho Temples",
        "tag": "UNESCO",
        "desc": "10th-century Chandela sandstone temples of exquisite sculpture.",
        "img": "/src/assets/images/state_madhya_pradesh.jpg"
      },
      {
        "name": "Kanha National Park",
        "tag": "Wildlife",
        "desc": "Sal meadows sheltering Royal Bengal tigers and hardground barasingha.",
        "img": "/src/assets/images/sub_mp_kanha.jpg"
      },
      {
        "name": "Sanchi Stupa",
        "tag": "Heritage",
        "desc": "Great hemispherical Buddhist monument dating to Emperor Ashoka.",
        "img": "/src/assets/images/sub_mp_gwalior.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "rajasthan",
      "uttar-pradesh",
      "maharashtra"
    ]
  },
  {
    "slug": "maharashtra",
    "name": "Maharashtra",
    "capital": "Mumbai",
    "region": "West",
    "type": "State",
    "svgId": "IN-MH",
    "category": "Heritage",
    "tagline": "Caves, Sahyadri forts, and coastal heritage",
    "heroImg": "/src/assets/images/maharashtra_gateway_india_1797753853789.jpg",
    "overviewHead": "Monolithic basalt caves, Maratha hill forts, and Konkan shores.",
    "overview": "From the ancient Buddhist murals of Ajanta and Kailasa's monolithic rock-cut temple at Ellora to Sahyadri monsoon forts and Mumbai's Art Deco skyline, Maharashtra is endlessly layered.",
    "cities": [
      {
        "name": "Mumbai",
        "desc": "Harbour metropolis of Victorian Gothic, Art Deco, and seafronts.",
        "img": "/src/assets/images/maharashtra_gateway_india_1797753853789.jpg"
      },
      {
        "name": "Pune",
        "desc": "Deccan cultural capital ringed by Sahyadri hill forts.",
        "img": "/src/assets/images/sub_mh_lonavala.jpg"
      },
      {
        "name": "Chhatrapati Sambhajinagar",
        "desc": "Gateway to the UNESCO rock-cut caves of Ajanta and Ellora.",
        "img": "/src/assets/images/sub_mh_ellora.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Ajanta & Ellora Caves",
        "tag": "UNESCO",
        "desc": "Masterworks of ancient Buddhist, Hindu, and Jain rock-cut architecture.",
        "img": "/src/assets/images/sub_mh_ellora.jpg"
      },
      {
        "name": "Lonavala",
        "tag": "Nature",
        "desc": "Misty Sahyadri plateau of Bhaja caves and monsoon waterfalls.",
        "img": "/src/assets/images/sub_mh_lonavala.jpg"
      },
      {
        "name": "Mahabaleshwar",
        "tag": "Hills",
        "desc": "Strawberry-scented Western Ghats ridge overlooking Koyna valley.",
        "img": "/src/assets/images/sub_mh_lonavala.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "goa",
      "gujarat",
      "karnataka"
    ]
  },
  {
    "slug": "manipur",
    "name": "Manipur",
    "capital": "Imphal",
    "region": "North-East",
    "type": "State",
    "svgId": "IN-MN",
    "category": "Nature",
    "tagline": "The jewel of the North-East",
    "heroImg": "/src/assets/images/state_manipur.jpg",
    "overviewHead": "Floating phumdis, Raas Leela dance, and emerald valley.",
    "overview": "Encircled by nine blue hill ranges, Manipur cradles Loktak Lake's floating national park, the historic Kangla Fort, and one of India's most refined classical dance traditions.",
    "cities": [
      {
        "name": "Imphal",
        "desc": "Valley capital home to Kangla Fort and women-run Ima Keithel.",
        "img": "/src/assets/images/sub_mn_kangla.jpg"
      },
      {
        "name": "Bishnupur",
        "desc": "Lake-edge district bordering Loktak and Keibul Lamjao.",
        "img": "/src/assets/images/state_manipur.jpg"
      },
      {
        "name": "Ukhrul",
        "desc": "Tangkhul hill town famed for the rare Shirui Lily.",
        "img": "/src/assets/images/sub_mn_kangla.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Loktak Lake",
        "tag": "Nature",
        "desc": "Freshwater lake dotted with circular floating islands called phumdis.",
        "img": "/src/assets/images/state_manipur.jpg"
      },
      {
        "name": "Kangla Fort",
        "tag": "Heritage",
        "desc": "Ancient ceremonial seat of Manipur's rulers in central Imphal.",
        "img": "/src/assets/images/sub_mn_kangla.jpg"
      },
      {
        "name": "Keibul Lamjao",
        "tag": "Wildlife",
        "desc": "World's only floating national park, home to the Sangai deer.",
        "img": "/src/assets/images/state_manipur.jpg"
      }
    ],
    "bestTime": "Oct – Apr",
    "related": [
      "nagaland",
      "mizoram",
      "assam"
    ]
  },
  {
    "slug": "meghalaya",
    "name": "Meghalaya",
    "capital": "Shillong",
    "region": "North-East",
    "type": "State",
    "svgId": "IN-ML",
    "category": "Nature",
    "tagline": "Abode of clouds and living root bridges",
    "heroImg": "/src/assets/images/meghalaya_root_bridge_1797753854370.jpg",
    "overviewHead": "Bio-engineered Khasi root bridges, canyon falls, and pine hills.",
    "overview": "Across the Khasi, Jaintia, and Garo hills, Meghalaya turns monsoon abundance into crystal-clear rivers like Dawki and centuries-old living bridges woven from rubber-fig roots.",
    "cities": [
      {
        "name": "Shillong",
        "desc": "Pine-clad hill capital of Ward's Lake, cafés, and acoustic music.",
        "img": "/src/assets/images/sub_ml_dawki.jpg"
      },
      {
        "name": "Cherrapunji",
        "desc": "Dramatic limestone plateau overlooking the plains of Bangladesh.",
        "img": "/src/assets/images/sub_ml_nohkalikai.jpg"
      },
      {
        "name": "Tura",
        "desc": "Garo Hills hub near Nokrek Biosphere Reserve.",
        "img": "/src/assets/images/meghalaya_root_bridge_1797753854370.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Living Root Bridges",
        "tag": "Heritage",
        "desc": "Double-decker Ficus elastica bridges in Nongriat.",
        "img": "/src/assets/images/meghalaya_root_bridge_1797753854370.jpg"
      },
      {
        "name": "Dawki River",
        "tag": "Nature",
        "desc": "Umngot's glass-clear turquoise waters near the southern border.",
        "img": "/src/assets/images/sub_ml_dawki.jpg"
      },
      {
        "name": "Nohkalikai Falls",
        "tag": "Adventure",
        "desc": "India's tallest plunge waterfall cascading off Cherrapunji cliffs.",
        "img": "/src/assets/images/sub_ml_nohkalikai.jpg"
      }
    ],
    "bestTime": "Oct – May",
    "related": [
      "assam",
      "arunachal-pradesh",
      "tripura"
    ]
  },
  {
    "slug": "mizoram",
    "name": "Mizoram",
    "capital": "Aizawl",
    "region": "North-East",
    "type": "State",
    "svgId": "IN-MZ",
    "category": "Nature",
    "tagline": "Rolling blue hills and serene valleys",
    "heroImg": "/src/assets/images/state_mizoram.jpg",
    "overviewHead": "Ridgeline towns, bamboo craft, and Phawngpui peaks.",
    "overview": "Named for its highlanders, Mizoram unfolds across steep parallel ridges draped in bamboo groves, community-tended forests, and the sweeping vistas of Blue Mountain.",
    "cities": [
      {
        "name": "Aizawl",
        "desc": "Dramatic ridge-top capital overlooking the Tlawng valley.",
        "img": "/src/assets/images/state_mizoram.jpg"
      },
      {
        "name": "Lunglei",
        "desc": "Southern hill town named after a natural rock bridge.",
        "img": "/src/assets/images/sub_mz_vantawng.jpg"
      },
      {
        "name": "Champhai",
        "desc": "Borderland valley of terraced rice fields and vineyards.",
        "img": "/src/assets/images/state_mizoram.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Phawngpui Peak",
        "tag": "Adventure",
        "desc": "Mizoram's highest summit, known as Blue Mountain.",
        "img": "/src/assets/images/state_mizoram.jpg"
      },
      {
        "name": "Vantawng Falls",
        "tag": "Nature",
        "desc": "Two-tiered cascade plunging through dense bamboo forest.",
        "img": "/src/assets/images/sub_mz_vantawng.jpg"
      },
      {
        "name": "Reiek Heritage Village",
        "tag": "Culture",
        "desc": "Restored traditional Mizo huts atop a misty cliff.",
        "img": "/src/assets/images/state_mizoram.jpg"
      }
    ],
    "bestTime": "Nov – Mar",
    "related": [
      "tripura",
      "manipur",
      "assam"
    ]
  },
  {
    "slug": "nagaland",
    "name": "Nagaland",
    "capital": "Kohima",
    "region": "North-East",
    "type": "State",
    "svgId": "IN-NL",
    "category": "Adventure",
    "tagline": "Land of festivals and warrior heritage",
    "heroImg": "/src/assets/images/state_nagaland.jpg",
    "overviewHead": "Dzükou bamboo valleys, Hornbill songs, and Naga textiles.",
    "overview": "Across the Patkai hills, sixteen Naga tribes preserve distinctive shawls, morung woodcarvings, and terraced valleys—celebrated each December at Kisama's Hornbill Festival.",
    "cities": [
      {
        "name": "Kohima",
        "desc": "Hilltop capital of Kisama Heritage Village and War Cemetery.",
        "img": "/src/assets/images/sub_nl_kisama.jpg"
      },
      {
        "name": "Dimapur",
        "desc": "Foothill gateway preserving medieval Kachari monoliths.",
        "img": "/src/assets/images/state_nagaland.jpg"
      },
      {
        "name": "Mokokchung",
        "desc": "Cultural heart of the Ao Nagas in the northern hills.",
        "img": "/src/assets/images/sub_nl_kisama.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Dzükou Valley",
        "tag": "Adventure",
        "desc": "Emerald-green bamboo meadows carpeting a hidden highland crater.",
        "img": "/src/assets/images/state_nagaland.jpg"
      },
      {
        "name": "Kisama Heritage Village",
        "tag": "Culture",
        "desc": "Open-air amphitheatre of traditional Naga morungs.",
        "img": "/src/assets/images/sub_nl_kisama.jpg"
      },
      {
        "name": "Mon",
        "tag": "Heritage",
        "desc": "Remote Konyak region known for woodcarving and brass craft.",
        "img": "/src/assets/images/state_nagaland.jpg"
      }
    ],
    "bestTime": "Oct – May",
    "related": [
      "manipur",
      "assam",
      "arunachal-pradesh"
    ]
  },
  {
    "slug": "odisha",
    "name": "Odisha",
    "capital": "Bhubaneswar",
    "region": "East",
    "type": "State",
    "svgId": "IN-OR",
    "category": "Heritage",
    "tagline": "Sculpted temples, Chilika lagoons, and Odissi grace",
    "heroImg": "/src/assets/images/state_odisha.jpg",
    "overviewHead": "Kalinga sandstone spires, coastal lagoons, and ikat weaves.",
    "overview": "Along the Bay of Bengal, Odisha links the sun-chariot wheels of Konark and hundreds of Kalinga temples in Bhubaneswar with Chilika's brackish lagoon and Raghurajpur's Pattachitra artists.",
    "cities": [
      {
        "name": "Bhubaneswar",
        "desc": "Temple City of Kalinga sandstone shrines like Lingaraja.",
        "img": "/src/assets/images/state_odisha.jpg"
      },
      {
        "name": "Puri",
        "desc": "Sacred coastal town of Jagannath Temple and golden sands.",
        "img": "/src/assets/images/sub_od_jagannath.jpg"
      },
      {
        "name": "Cuttack",
        "desc": "Historic Mahanadi island city renowned for silver filigree.",
        "img": "/src/assets/images/sub_od_chilika.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Konark Sun Temple",
        "tag": "UNESCO",
        "desc": "13th-century stone chariot of Surya carved with 24 wheels.",
        "img": "/src/assets/images/state_odisha.jpg"
      },
      {
        "name": "Jagannath Temple",
        "tag": "Spirituality",
        "desc": "Iconic 12th-century Puri shrine and home of the Rath Yatra.",
        "img": "/src/assets/images/sub_od_jagannath.jpg"
      },
      {
        "name": "Chilika Lake",
        "tag": "Nature",
        "desc": "Asia's largest brackish lagoon sheltering Irrawaddy dolphins.",
        "img": "/src/assets/images/sub_od_chilika.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "west-bengal",
      "andhra-pradesh",
      "chhattisgarh"
    ]
  },
  {
    "slug": "punjab",
    "name": "Punjab",
    "capital": "Chandigarh",
    "region": "North",
    "type": "State",
    "svgId": "IN-PB",
    "category": "Spirituality",
    "tagline": "Golden shrines, fertile plains, and boundless warmth",
    "heroImg": "/src/assets/images/punjab_golden_temple_1797753853812.jpg",
    "overviewHead": "Gilded sarovars, Sufi melodies, and Phulkari embroidery.",
    "overview": "Land of five rivers, Punjab centers on Amritsar's luminous Harmandir Sahib, harvest-time Bhangra rhythms, and timeless hospitality along the Grand Trunk Road.",
    "cities": [
      {
        "name": "Amritsar",
        "desc": "Spiritual capital of the Golden Temple and historic bazaars.",
        "img": "/src/assets/images/punjab_golden_temple_1797753853812.jpg"
      },
      {
        "name": "Ludhiana",
        "desc": "Sutlej plain hub of textiles and rural heritage museums.",
        "img": "/src/assets/images/sub_pb_anandpur.jpg"
      },
      {
        "name": "Patiala",
        "desc": "Royal city of Qila Mubarak, juttis, and classical gharana music.",
        "img": "/src/assets/images/sub_pb_wagah.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Golden Temple",
        "tag": "Spirituality",
        "desc": "Harmandir Sahib gleaming over the sacred Amrit Sarovar.",
        "img": "/src/assets/images/punjab_golden_temple_1797753853812.jpg"
      },
      {
        "name": "Wagah Border",
        "tag": "Heritage",
        "desc": "Ceremonial sunset flag-lowering at the Attari–Wagah crossing.",
        "img": "/src/assets/images/sub_pb_wagah.jpg"
      },
      {
        "name": "Anandpur Sahib",
        "tag": "Culture",
        "desc": "Foothill citadel and site of the vibrant Hola Mohalla.",
        "img": "/src/assets/images/sub_pb_anandpur.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "himachal-pradesh",
      "haryana",
      "rajasthan"
    ]
  },
  {
    "slug": "rajasthan",
    "name": "Rajasthan",
    "capital": "Jaipur",
    "region": "North",
    "type": "State",
    "svgId": "IN-RJ",
    "category": "Heritage",
    "tagline": "Forts, desert dunes, and royal palaces",
    "heroImg": "/src/assets/images/rajasthan_jharokha_1797753201697.jpg",
    "overviewHead": "Sandstone citadels, jharokha facades, and Thar horizons.",
    "overview": "From Jaipur's rose-terracotta palaces and Udaipur's marble lake pavilions to Jaisalmer's golden-sandstone citadel rising from the Thar Desert, Rajasthan is India's grandest architectural canvas.",
    "cities": [
      {
        "name": "Jaipur",
        "desc": "The Pink City of Hawa Mahal, Amber Fort, and block-printed textiles.",
        "img": "/src/assets/images/rajasthan_jharokha_1797753201697.jpg"
      },
      {
        "name": "Udaipur",
        "desc": "City of Lakes framed by Aravalli hills and marble palaces.",
        "img": "/src/assets/images/sub_rj_udaipur.jpg"
      },
      {
        "name": "Jodhpur",
        "desc": "The Blue City beneath the towering Mehrangarh cliff fortress.",
        "img": "/src/assets/images/sub_rj_jaisalmer.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Amber Fort",
        "tag": "UNESCO",
        "desc": "Hilltop Rajput palace of Sheesh Mahal mirrors above Maota Lake.",
        "img": "/src/assets/images/sub_rj_amber.jpg"
      },
      {
        "name": "Lake Pichola",
        "tag": "Heritage",
        "desc": "Udaipur's shimmering lake crowned by the Taj Lake Palace.",
        "img": "/src/assets/images/sub_rj_udaipur.jpg"
      },
      {
        "name": "Jaisalmer Dunes",
        "tag": "Adventure",
        "desc": "Golden Thar Desert sands beside a living medieval fort.",
        "img": "/src/assets/images/sub_rj_jaisalmer.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "gujarat",
      "madhya-pradesh",
      "uttar-pradesh"
    ]
  },
  {
    "slug": "sikkim",
    "name": "Sikkim",
    "capital": "Gangtok",
    "region": "North-East",
    "type": "State",
    "svgId": "IN-SK",
    "category": "Adventure",
    "tagline": "Kanchenjunga peaks, prayer flags, and alpine lakes",
    "heroImg": "/src/assets/images/state_sikkim.jpg",
    "overviewHead": "Glacial lakes, rhododendron trails, and serene Buddhist gompas.",
    "overview": "Crowned by the 28,169-foot silhouette of Kanchenjunga, Sikkim is India's first fully organic state—a sanctuary of alpine lakes, terraced cardamom slopes, and Rumtek monasteries.",
    "cities": [
      {
        "name": "Gangtok",
        "desc": "Ridge-top capital with sweeping sunrise views of Kanchenjunga.",
        "img": "/src/assets/images/sub_sk_rumtek.jpg"
      },
      {
        "name": "Pelling",
        "desc": "West Sikkim hill town beside Pemayangtse Monastery and skywalks.",
        "img": "/src/assets/images/state_sikkim.jpg"
      },
      {
        "name": "Namchi",
        "desc": "South Sikkim cultural hub overlooking the Teesta valley.",
        "img": "/src/assets/images/sub_sk_nathula.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Tsomgo Lake",
        "tag": "Nature",
        "desc": "Glacial high-altitude lake reflecting snow-dusted eastern peaks.",
        "img": "/src/assets/images/state_sikkim.jpg"
      },
      {
        "name": "Nathula Pass",
        "tag": "Adventure",
        "desc": "Historic Silk Road mountain pass at 14,140 feet.",
        "img": "/src/assets/images/sub_sk_nathula.jpg"
      },
      {
        "name": "Rumtek Monastery",
        "tag": "Spirituality",
        "desc": "Grand Tibetan Buddhist dharma chakra center near Gangtok.",
        "img": "/src/assets/images/sub_sk_rumtek.jpg"
      }
    ],
    "bestTime": "Mar – May",
    "related": [
      "west-bengal",
      "arunachal-pradesh",
      "assam"
    ]
  },
  {
    "slug": "tamil-nadu",
    "name": "Tamil Nadu",
    "capital": "Chennai",
    "region": "South",
    "type": "State",
    "svgId": "IN-TN",
    "category": "Heritage",
    "tagline": "Land of temples and timeless Tamil culture",
    "heroImg": "/src/assets/images/tn_meenakshi_madurai_1797753201326.jpg",
    "overviewHead": "Two millennia of Sangam poetry, Chola bronze, and living ritual.",
    "overview": "Tamil Nadu holds one of the world's longest unbroken classical traditions. At dawn, rice-flour kolams bloom across thresholds from Mylapore to Madurai, while Carnatic ragas and Bharatanatyam temple dances carry stories first sung in ancient Sangam verse.",
    "cities": [
      {
        "name": "Chennai",
        "desc": "State capital of Carnatic music, Mylapore temples, and Marina avenues.",
        "img": "/src/assets/images/tn_chennai_kapaleeshwarar.jpg"
      },
      {
        "name": "Madurai",
        "desc": "Ancient Pandyan temple city along the Vaigai River, alive after dusk.",
        "img": "/src/assets/images/tn_meenakshi_madurai_1797753201326.jpg"
      },
      {
        "name": "Thanjavur",
        "desc": "Chola heartland of bronze casting, gold-leaf art, and granite vimanas.",
        "img": "/src/assets/images/tn_thanjavur_brihadeeswara.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Meenakshi Temple",
        "tag": "Heritage",
        "desc": "Towering polychrome gopurams and the Hall of a Thousand Pillars in Madurai.",
        "img": "/src/assets/images/tn_meenakshi_madurai_1797753201326.jpg"
      },
      {
        "name": "Brihadeeswara Temple",
        "tag": "UNESCO",
        "desc": "Rajaraja Chola's 11th-century granite marvel crowned by an 80-ton capstone.",
        "img": "/src/assets/images/tn_thanjavur_brihadeeswara.jpg"
      },
      {
        "name": "Mahabalipuram Shore Temple",
        "tag": "Coast & Stone",
        "desc": "Seventh-century Pallava rock-cut shrines overlooking the Bay of Bengal.",
        "img": "/src/assets/images/tn_mahabalipuram_shore_temple.jpg"
      }
    ],
    "bestTime": "Nov – Mar",
    "related": [
      "kerala",
      "karnataka",
      "puducherry"
    ]
  },
  {
    "slug": "telangana",
    "name": "Telangana",
    "capital": "Hyderabad",
    "region": "South",
    "type": "State",
    "svgId": "IN-TG",
    "category": "Heritage",
    "tagline": "Deccan forts, Kakatiya stone, and city of pearls",
    "heroImg": "/src/assets/images/state_telangana.jpg",
    "overviewHead": "Kakatiya star-shaped temples, Golconda citadels, and Bidriware.",
    "overview": "Set across the Deccan Plateau, Telangana pairs Hyderabad's Charminar minarets and Golconda acoustics with the UNESCO-listed Kakatiya Ramappa Temple of Warangal.",
    "cities": [
      {
        "name": "Hyderabad",
        "desc": "City of Charminar, Laad Bazaar pearls, and Deccani cuisine.",
        "img": "/src/assets/images/state_telangana.jpg"
      },
      {
        "name": "Warangal",
        "desc": "Kakatiya capital of carved stone toranas and Thousand Pillar Temple.",
        "img": "/src/assets/images/sub_ts_golconda.jpg"
      },
      {
        "name": "Nizamabad",
        "desc": "Godavari basin town near historic hilltop forts.",
        "img": "/src/assets/images/sub_ts_golconda.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Charminar",
        "tag": "Heritage",
        "desc": "Iconic 1591 four-minaret monument at the heart of Old Hyderabad.",
        "img": "/src/assets/images/state_telangana.jpg"
      },
      {
        "name": "Golconda Fort",
        "tag": "History",
        "desc": "Granite-hill citadel famed for its acoustic clapping pavilion.",
        "img": "/src/assets/images/sub_ts_golconda.jpg"
      },
      {
        "name": "Ramappa Temple",
        "tag": "UNESCO",
        "desc": "13th-century Kakatiya temple built with floating bricks.",
        "img": "/src/assets/images/sub_ts_golconda.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "andhra-pradesh",
      "karnataka",
      "maharashtra"
    ]
  },
  {
    "slug": "tripura",
    "name": "Tripura",
    "capital": "Agartala",
    "region": "North-East",
    "type": "State",
    "svgId": "IN-TR",
    "category": "Heritage",
    "tagline": "Lake palaces, rock carvings, and bamboo craft",
    "heroImg": "/src/assets/images/state_tripura.jpg",
    "overviewHead": "Manikya palaces, Unakoti rock reliefs, and woven bamboo.",
    "overview": "Surrounded on three sides by riverine plains, Tripura blends the white marble domes of Ujjayanta Palace and Neermahal water palace with colossal Shaivite reliefs at Unakoti.",
    "cities": [
      {
        "name": "Agartala",
        "desc": "Capital city anchored by Ujjayanta Palace and heritage museums.",
        "img": "/src/assets/images/state_tripura.jpg"
      },
      {
        "name": "Udaipur",
        "desc": "Temple town of Tripura Sundari and serene Rudrasagar Lake.",
        "img": "/src/assets/images/sub_tr_neermahal.jpg"
      },
      {
        "name": "Dharmanagar",
        "desc": "Northern gateway toward the forested cliffs of Unakoti.",
        "img": "/src/assets/images/sub_tr_unakoti.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Ujjayanta Palace",
        "tag": "Heritage",
        "desc": "Neoclassical royal palace of Mughal-inspired gardens in Agartala.",
        "img": "/src/assets/images/state_tripura.jpg"
      },
      {
        "name": "Neermahal",
        "tag": "Architecture",
        "desc": "Marble-and-sandstone water palace floating on Rudrasagar Lake.",
        "img": "/src/assets/images/sub_tr_neermahal.jpg"
      },
      {
        "name": "Unakoti",
        "tag": "History",
        "desc": "Forest hillside carved with monumental ancient rock-cut reliefs.",
        "img": "/src/assets/images/sub_tr_unakoti.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "assam",
      "mizoram",
      "meghalaya"
    ]
  },
  {
    "slug": "uttar-pradesh",
    "name": "Uttar Pradesh",
    "capital": "Lucknow",
    "region": "North",
    "type": "State",
    "svgId": "IN-UP",
    "category": "Spirituality",
    "tagline": "Where empires, rivers, and timeless devotion flow",
    "heroImg": "/src/assets/images/hero_taj_mahal_1797753200399.jpg",
    "overviewHead": "Mughal marble, Varanasi ghats, and Awadhi refinement.",
    "overview": "From the golden-hour symmetry of the Taj Mahal in Agra to the dawn lamps of Varanasi's Ganga ghats and Lucknow's tehzeeb, Uttar Pradesh holds India's most storied monuments.",
    "cities": [
      {
        "name": "Agra",
        "desc": "Yamuna river city of the Taj Mahal, Agra Fort, and Fatehpur Sikri.",
        "img": "/src/assets/images/sub_up_agra_fort.jpg"
      },
      {
        "name": "Varanasi",
        "desc": "World's oldest living city of crescent ghats and silk brocade.",
        "img": "/src/assets/images/dest_varanasi_ghats.jpg"
      },
      {
        "name": "Lucknow",
        "desc": "Awadhi capital of Bara Imambara, chikankari, and classical arts.",
        "img": "/src/assets/images/sub_up_lucknow.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Taj Mahal",
        "tag": "UNESCO",
        "desc": "Ivory-white marble mausoleum glowing beside the Yamuna in Agra.",
        "img": "/src/assets/images/hero_taj_mahal_1797753200399.jpg"
      },
      {
        "name": "Varanasi Ghats",
        "tag": "Spirituality",
        "desc": "Sacred stone steps illuminated by evening Ganga Aarti lamps.",
        "img": "/src/assets/images/dest_varanasi_ghats.jpg"
      },
      {
        "name": "Fatehpur Sikri",
        "tag": "Heritage",
        "desc": "Red-sandstone Mughal capital crowned by Buland Darwaza.",
        "img": "/src/assets/images/sub_up_fatehpur.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "uttarakhand",
      "rajasthan",
      "madhya-pradesh"
    ]
  },
  {
    "slug": "uttarakhand",
    "name": "Uttarakhand",
    "capital": "Dehradun",
    "region": "North",
    "type": "State",
    "svgId": "IN-UT",
    "category": "Spirituality",
    "tagline": "Devbhumi — Himalayan peaks, rivers, and sacred valleys",
    "heroImg": "/src/assets/images/state_uttarakhand.jpg",
    "overviewHead": "Garhwal glaciers, yoga riverbanks, and alpine meadows.",
    "overview": "Rising from the Shivalik foothills to Nanda Devi's snowfields, Uttarakhand is the source of the Ganga—uniting Rishikesh's suspension bridges, Nainital's lakes, and the Valley of Flowers.",
    "cities": [
      {
        "name": "Dehradun",
        "desc": "Doon Valley capital nestled between the Ganga and Yamuna.",
        "img": "/src/assets/images/sub_uk_vof.jpg"
      },
      {
        "name": "Rishikesh",
        "desc": "Himalayan river town of suspension bridges, ashrams, and rapids.",
        "img": "/src/assets/images/sub_uk_rishikesh.jpg"
      },
      {
        "name": "Nainital",
        "desc": "Kumaon lake town ringed by oak and deodar ridges.",
        "img": "/src/assets/images/state_uttarakhand.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Valley of Flowers",
        "tag": "UNESCO",
        "desc": "High-altitude Garhwal meadow blooming with rare alpine flora.",
        "img": "/src/assets/images/sub_uk_vof.jpg"
      },
      {
        "name": "Kedarnath",
        "tag": "Spirituality",
        "desc": "Sacred stone Jyotirlinga shrine beneath snow-clad peaks.",
        "img": "/src/assets/images/state_uttarakhand.jpg"
      },
      {
        "name": "Rishikesh",
        "tag": "Adventure",
        "desc": "White-water Ganga rafting and Himalayan meditation retreats.",
        "img": "/src/assets/images/sub_uk_rishikesh.jpg"
      }
    ],
    "bestTime": "Mar – Jun",
    "related": [
      "himachal-pradesh",
      "uttar-pradesh",
      "haryana"
    ]
  },
  {
    "slug": "west-bengal",
    "name": "West Bengal",
    "capital": "Kolkata",
    "region": "East",
    "type": "State",
    "svgId": "IN-WB",
    "category": "Nature",
    "tagline": "From Himalayan tea gardens to Sundarbans mangroves",
    "heroImg": "/src/assets/images/west_bengal_victoria_1797753853920.jpg",
    "overviewHead": "Literary Kolkata, Darjeeling toy trains, and tidal mangroves.",
    "overview": "Spanning from Darjeeling's misty Himalayan ridges to Kolkata's neoclassical boulevards and the Sundarbans delta, West Bengal celebrates literature, Durga Puja artistry, and terracotta craft.",
    "cities": [
      {
        "name": "Kolkata",
        "desc": "Cultural capital of Victoria Memorial, tramways, and book streets.",
        "img": "/src/assets/images/west_bengal_victoria_1797753853920.jpg"
      },
      {
        "name": "Darjeeling",
        "desc": "Queen of the Hills overlooking Kanchenjunga and heritage tea.",
        "img": "/src/assets/images/sub_wb_darjeeling.jpg"
      },
      {
        "name": "Siliguri",
        "desc": "Dooars foothill crossroads connecting Bengal to Sikkim and Bhutan.",
        "img": "/src/assets/images/sub_wb_sundarbans.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Darjeeling Tea Hills",
        "tag": "UNESCO",
        "desc": "Misty Himalayan estates and the Darjeeling Himalayan Railway.",
        "img": "/src/assets/images/sub_wb_darjeeling.jpg"
      },
      {
        "name": "Sundarbans",
        "tag": "Wildlife",
        "desc": "World's largest tidal mangrove forest and Royal Bengal tiger habitat.",
        "img": "/src/assets/images/sub_wb_sundarbans.jpg"
      },
      {
        "name": "Victoria Memorial",
        "tag": "Heritage",
        "desc": "White Makrana marble landmark set in lush Kolkata gardens.",
        "img": "/src/assets/images/west_bengal_victoria_1797753853920.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "sikkim",
      "odisha",
      "bihar"
    ]
  },
  {
    "slug": "andaman-nicobar",
    "name": "Andaman & Nicobar Islands",
    "capital": "Sri Vijaya Puram (Port Blair)",
    "region": "South",
    "type": "Union Territory",
    "svgId": "IN-AN",
    "category": "Nature",
    "tagline": "Emerald archipelago in the Bay of Bengal",
    "heroImg": "/src/assets/images/state_andaman_nicobar.jpg",
    "overviewHead": "Coral reefs, rainforest coves, and island heritage.",
    "overview": "Scattered across the Bay of Bengal, this 572-island archipelago pairs white-sand beaches and bioluminescent lagoons at Swaraj Dweep with tropical evergreen forests.",
    "cities": [
      {
        "name": "Sri Vijaya Puram",
        "desc": "Island capital with historic Cellular Jail and Ross Island.",
        "img": "/src/assets/images/sub_an_cellular.jpg"
      },
      {
        "name": "Swaraj Dweep",
        "desc": "Havelock Island of Radhanagar's curved white sands.",
        "img": "/src/assets/images/state_andaman_nicobar.jpg"
      },
      {
        "name": "Shaheed Dweep",
        "desc": "Quiet Neil Island ringed by natural coral bridges.",
        "img": "/src/assets/images/sub_an_ross.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Radhanagar Beach",
        "tag": "Nature",
        "desc": "Crescent white-sand shoreline framed by mahua rainforest.",
        "img": "/src/assets/images/state_andaman_nicobar.jpg"
      },
      {
        "name": "Cellular Jail",
        "tag": "Heritage",
        "desc": "Historic colonial-era memorial overlooking the harbour.",
        "img": "/src/assets/images/sub_an_cellular.jpg"
      },
      {
        "name": "Ross Island",
        "tag": "History",
        "desc": "Root-draped island ruins surrounded by emerald waters.",
        "img": "/src/assets/images/sub_an_ross.jpg"
      }
    ],
    "bestTime": "Oct – May",
    "related": [
      "tamil-nadu",
      "kerala",
      "lakshadweep"
    ]
  },
  {
    "slug": "chandigarh",
    "name": "Chandigarh",
    "capital": "Chandigarh",
    "region": "North",
    "type": "Union Territory",
    "svgId": "IN-CH",
    "category": "Heritage",
    "tagline": "India's modernist garden city",
    "heroImg": "/src/assets/images/state_chandigarh.jpg",
    "overviewHead": "Le Corbusier concrete geometry, Sukhna Lake, and Nek Chand's garden.",
    "overview": "Designed at the foot of the Shivaliks, Chandigarh balances modernist civic architecture and tree-lined sectors with the whimsical mosaic sculptures of the Rock Garden.",
    "cities": [
      {
        "name": "Sector 17",
        "desc": "Pedestrian plaza at the architectural heart of the city.",
        "img": "/src/assets/images/state_chandigarh.jpg"
      },
      {
        "name": "Capitol Complex",
        "desc": "UNESCO-listed modernist ensemble of the Open Hand Monument.",
        "img": "/src/assets/images/sub_ch_rockgarden.jpg"
      },
      {
        "name": "Sukhna",
        "desc": "Lakeside promenade beneath the Shivalik foothills.",
        "img": "/src/assets/images/sub_ch_sukhna.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Rock Garden",
        "tag": "Culture",
        "desc": "Nek Chand's 40-acre labyrinth of recycled ceramic sculptures.",
        "img": "/src/assets/images/sub_ch_rockgarden.jpg"
      },
      {
        "name": "Sukhna Lake",
        "tag": "Nature",
        "desc": "Serene man-made reservoir for morning walks and rowing.",
        "img": "/src/assets/images/sub_ch_sukhna.jpg"
      },
      {
        "name": "Capitol Complex",
        "tag": "UNESCO",
        "desc": "Le Corbusier's iconic Secretariat, High Court, and Open Hand.",
        "img": "/src/assets/images/state_chandigarh.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "punjab",
      "haryana",
      "himachal-pradesh"
    ]
  },
  {
    "slug": "dnhdd",
    "name": "Dadra & Nagar Haveli and Daman & Diu",
    "capital": "Daman",
    "region": "West",
    "type": "Union Territory",
    "svgId": "IN-DD",
    "category": "Heritage",
    "tagline": "Coastal forts, beaches, and quiet sanctuaries",
    "heroImg": "/src/assets/images/state_dnhdd.jpg",
    "overviewHead": "Sea-facing ramparts, Hoka palms, and Silvassa's green groves.",
    "overview": "Stretching from the Arabian Sea islands of Diu and Daman to the forested interiors of Silvassa, this coastal Union Territory blends maritime forts with quiet beaches.",
    "cities": [
      {
        "name": "Daman",
        "desc": "Twin-bank coastal town of Moti Daman Fort and Nani Daman.",
        "img": "/src/assets/images/sub_dn_diufort.jpg"
      },
      {
        "name": "Diu",
        "desc": "Breezy island of Hoka palms, limestone cliffs, and sea forts.",
        "img": "/src/assets/images/state_dnhdd.jpg"
      },
      {
        "name": "Silvassa",
        "desc": "Forest-fringed town of Vanganga Lake and tribal heritage.",
        "img": "/src/assets/images/sub_dn_diufort.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Diu Fort",
        "tag": "Heritage",
        "desc": "16th-century coastal citadel surrounded by the Arabian Sea.",
        "img": "/src/assets/images/sub_dn_diufort.jpg"
      },
      {
        "name": "Nagoa Beach",
        "tag": "Coast",
        "desc": "Horseshoe bay lined with branching Hoka palm trees.",
        "img": "/src/assets/images/state_dnhdd.jpg"
      },
      {
        "name": "Vanganga Lake Garden",
        "tag": "Nature",
        "desc": "Tranquil island garden connected by wooden bridges in Silvassa.",
        "img": "/src/assets/images/state_dnhdd.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "gujarat",
      "maharashtra",
      "goa"
    ]
  },
  {
    "slug": "delhi",
    "name": "Delhi",
    "capital": "New Delhi",
    "region": "North",
    "type": "Union Territory",
    "svgId": "IN-DL",
    "category": "Heritage",
    "tagline": "Seven cities, centuries of stories",
    "heroImg": "/src/assets/images/state_delhi.jpg",
    "overviewHead": "Red sandstone citadels, Lutyens avenues, and living bazaars.",
    "overview": "A palimpsest of seven historic capitals, Delhi layers Sultanate minarets and Mughal gardens beside Lutyens' sandstone boulevards, museums, and Chandni Chowk's spice lanes.",
    "cities": [
      {
        "name": "Old Delhi",
        "desc": "Shahjahanabad's Red Fort, Jama Masjid, and bustling spice markets.",
        "img": "/src/assets/images/sub_dl_redfort.jpg"
      },
      {
        "name": "New Delhi",
        "desc": "Tree-lined Lutyens avenues around India Gate and Rashtrapati Bhavan.",
        "img": "/src/assets/images/state_delhi.jpg"
      },
      {
        "name": "Mehrauli",
        "desc": "Delhi's oldest archaeological park around the Qutub Minar.",
        "img": "/src/assets/images/sub_dl_qutub.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Red Fort",
        "tag": "UNESCO",
        "desc": "Shah Jahan's 17th-century red sandstone imperial palace.",
        "img": "/src/assets/images/sub_dl_redfort.jpg"
      },
      {
        "name": "Qutub Minar",
        "tag": "UNESCO",
        "desc": "73-meter fluted sandstone victory tower in Mehrauli.",
        "img": "/src/assets/images/sub_dl_qutub.jpg"
      },
      {
        "name": "Humayun's Tomb",
        "tag": "Architecture",
        "desc": "Charbagh garden mausoleum that inspired the Taj Mahal.",
        "img": "/src/assets/images/sub_dl_humayun.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "haryana",
      "uttar-pradesh",
      "rajasthan"
    ]
  },
  {
    "slug": "jammu-kashmir",
    "name": "Jammu & Kashmir",
    "capital": "Srinagar / Jammu",
    "region": "North",
    "type": "Union Territory",
    "svgId": "IN-JK",
    "category": "Spirituality",
    "tagline": "Paradise on earth — lakes, meadows, and snow peaks",
    "heroImg": "/src/assets/images/state_jammu_kashmir.jpg",
    "overviewHead": "Shikara houseboats, Mughal chinar gardens, and alpine meadows.",
    "overview": "Cradled by the Pir Panjal and Great Himalayan ranges, Jammu & Kashmir blends Srinagar's mirror-still Dal Lake and Pashmina looms with Gulmarg's powder slopes and Jammu's hilltop shrines.",
    "cities": [
      {
        "name": "Srinagar",
        "desc": "Summer capital of cedar houseboats, Dal Lake, and Mughal gardens.",
        "img": "/src/assets/images/state_jammu_kashmir.jpg"
      },
      {
        "name": "Jammu",
        "desc": "City of temples on the Tawi River and Bahu Fort.",
        "img": "/src/assets/images/sub_jk_pahalgam.jpg"
      },
      {
        "name": "Pahalgam",
        "desc": "Lidder Valley pine town leading to Betaab Valley.",
        "img": "/src/assets/images/sub_jk_pahalgam.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Dal Lake",
        "tag": "Nature",
        "desc": "Iconic Himalayan lake of floating gardens and carved shikaras.",
        "img": "/src/assets/images/state_jammu_kashmir.jpg"
      },
      {
        "name": "Gulmarg",
        "tag": "Adventure",
        "desc": "Meadow of flowers and high-altitude Gondola snow slopes.",
        "img": "/src/assets/images/sub_jk_gulmarg.jpg"
      },
      {
        "name": "Vaishno Devi",
        "tag": "Spirituality",
        "desc": "Sacred Trikuta cave shrine above Katra.",
        "img": "/src/assets/images/sub_jk_pahalgam.jpg"
      }
    ],
    "bestTime": "Apr – Oct",
    "related": [
      "ladakh",
      "himachal-pradesh",
      "punjab"
    ]
  },
  {
    "slug": "ladakh",
    "name": "Ladakh",
    "capital": "Leh",
    "region": "North",
    "type": "Union Territory",
    "svgId": "IN-JK",
    "category": "Adventure",
    "tagline": "Land of high passes, turquoise lakes, and monasteries",
    "heroImg": "/src/assets/images/ladakh_pangong_lake_1797753203116.jpg",
    "overviewHead": "Trans-Himalayan plateaus, cliffside gompas, and cobalt lakes.",
    "overview": "High above 11,000 feet between the Karakoram and Himalayan ranges, Ladakh reveals stark ochre valleys, fluttering prayer flags, and the shifting blues of Pangong Tso.",
    "cities": [
      {
        "name": "Leh",
        "desc": "High-altitude town beneath the nine-story Leh Palace and Shanti Stupa.",
        "img": "/src/assets/images/sub_la_hemis.jpg"
      },
      {
        "name": "Kargil",
        "desc": "Suru River crossroads between Srinagar and Leh.",
        "img": "/src/assets/images/sub_la_nubra.jpg"
      },
      {
        "name": "Diskit",
        "desc": "Nubra Valley oasis of apricot orchards and sand dunes.",
        "img": "/src/assets/images/sub_la_nubra.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Pangong Lake",
        "tag": "Nature",
        "desc": "14,000-foot brackish lake shifting from azure to deep indigo.",
        "img": "/src/assets/images/ladakh_pangong_lake_1797753203116.jpg"
      },
      {
        "name": "Nubra Valley",
        "tag": "Adventure",
        "desc": "Silver sand dunes and Bactrian camels beneath Diskit Monastery.",
        "img": "/src/assets/images/sub_la_nubra.jpg"
      },
      {
        "name": "Hemis Monastery",
        "tag": "Spirituality",
        "desc": "Ladakh's wealthiest Drukpa monastery set in a quiet gorge.",
        "img": "/src/assets/images/sub_la_hemis.jpg"
      }
    ],
    "bestTime": "May – Sep",
    "related": [
      "jammu-kashmir",
      "himachal-pradesh",
      "uttarakhand"
    ]
  },
  {
    "slug": "lakshadweep",
    "name": "Lakshadweep",
    "capital": "Kavaratti",
    "region": "South",
    "type": "Union Territory",
    "svgId": "IN-LD",
    "category": "Nature",
    "tagline": "Coral atolls and crystal lagoons",
    "heroImg": "/src/assets/images/state_lakshadweep.jpg",
    "overviewHead": "Sun-drenched coral reefs, coconut atolls, and translucent seas.",
    "overview": "An archipelago of 36 coral islands in the Arabian Sea, Lakshadweep offers untouched turquoise lagoons, vibrant reef marine life, and serene island rhythms.",
    "cities": [
      {
        "name": "Kavaratti",
        "desc": "Lagoon-fringed administrative capital with Ujra Mosque.",
        "img": "/src/assets/images/state_lakshadweep.jpg"
      },
      {
        "name": "Agatti",
        "desc": "Coral runway island opening onto a vast turquoise lagoon.",
        "img": "/src/assets/images/state_lakshadweep.jpg"
      },
      {
        "name": "Minicoy",
        "desc": "Southernmost crescent atoll known for its 1885 lighthouse.",
        "img": "/src/assets/images/sub_ld_minicoy.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Bangaram Atoll",
        "tag": "Nature",
        "desc": "Uninhabited teardrop coral island ringed by glowing reefs.",
        "img": "/src/assets/images/state_lakshadweep.jpg"
      },
      {
        "name": "Agatti Island",
        "tag": "Adventure",
        "desc": "Kayaking, snorkeling, and glass-clear shallow lagoons.",
        "img": "/src/assets/images/state_lakshadweep.jpg"
      },
      {
        "name": "Minicoy Lighthouse",
        "tag": "Heritage",
        "desc": "Historic maritime beacon overlooking the Nine Degree Channel.",
        "img": "/src/assets/images/sub_ld_minicoy.jpg"
      }
    ],
    "bestTime": "Oct – May",
    "related": [
      "kerala",
      "goa",
      "andaman-nicobar"
    ]
  },
  {
    "slug": "puducherry",
    "name": "Puducherry",
    "capital": "Puducherry",
    "region": "South",
    "type": "Union Territory",
    "svgId": "IN-PY",
    "category": "Heritage",
    "tagline": "French boulevards meet serene coastal charm",
    "heroImg": "/src/assets/images/state_puducherry.jpg",
    "overviewHead": "Mustard-yellow villas, bougainvillea walls, and Auroville.",
    "overview": "Along the Coromandel coast, Puducherry blends Tamil heritage and tree-lined French Quarter streets with the tranquil promenade of Goubert Avenue and Auroville's Matrimandir.",
    "cities": [
      {
        "name": "White Town",
        "desc": "Grid of pastel colonial villas, cafés, and coastal promenades.",
        "img": "/src/assets/images/sub_py_promenade.jpg"
      },
      {
        "name": "Auroville",
        "desc": "Experimental international township centered on the Matrimandir.",
        "img": "/src/assets/images/state_puducherry.jpg"
      },
      {
        "name": "Karaikal",
        "desc": "Quiet coastal enclave of temples and fisherfolk harbours.",
        "img": "/src/assets/images/sub_py_promenade.jpg"
      }
    ],
    "destinations": [
      {
        "name": "Promenade Beach",
        "tag": "Coast",
        "desc": "1.5-kilometer boulder-lined seafront along the Bay of Bengal.",
        "img": "/src/assets/images/sub_py_promenade.jpg"
      },
      {
        "name": "Auroville",
        "tag": "Spirituality",
        "desc": "Golden spherical Matrimandir set in peaceful banyan gardens.",
        "img": "/src/assets/images/state_puducherry.jpg"
      },
      {
        "name": "Paradise Beach",
        "tag": "Nature",
        "desc": "Golden sandbar reached by boat across Chunnambar backwaters.",
        "img": "/src/assets/images/sub_py_promenade.jpg"
      }
    ],
    "bestTime": "Oct – Mar",
    "related": [
      "tamil-nadu",
      "andhra-pradesh",
      "kerala"
    ]
  }
];

export const STATES_BY_SLUG: Record<string, AtlasState> = Object.fromEntries(
  ATLAS_STATES.map((s) => [s.slug, s])
);
