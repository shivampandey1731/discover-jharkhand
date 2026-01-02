
import { Destination, Artisan, Itinerary, CommercialPlace, Accommodation } from './types';

export const DESTINATIONS: Destination[] = [
{
  id: '1',
  name: 'Baidyanath Dham',
  description: 'One of the holiest Hindu pilgrimage sites, revered as one of the 12 Jyotirlingas of Lord Shiva.',
  fullHistory: 'Baidyanath Dham, also known as Baba Baidyanath Temple, is one of the twelve Jyotirlingas mentioned in ancient Hindu scriptures such as the Shiva Purana. Located in Deoghar, it is believed that Ravana worshipped Lord Shiva here and offered his ten heads. Every year during the Shravan month, millions of devotees participate in the Kanwar Yatra, making it the most visited religious site in Jharkhand.',
  image: 'https://media.tripinvites.com/places/deoghar/baidyanath-dham/the-baidyanath-dham.jpg',
  link: 'https://maps.app.goo.gl/mNREKTyjBHZiiokg6',
  category: 'Religious',
  location: 'Deoghar'
},
{
  id: '2',
  name: 'Hundru Falls',
  description: 'The highest waterfall in Jharkhand, offering breathtaking views especially during monsoon.',
  fullHistory: 'Hundru Falls is formed by the Subarnarekha River as it descends from the Chotanagpur Plateau. With a height of around 98 meters, it is the tallest waterfall in the state. The falls become extremely powerful during the rainy season and have long been a major attraction for nature lovers, photographers, and trekkers visiting Jharkhand.',
  image: 'https://media.istockphoto.com/id/1268650403/photo/hundru-falls-jharkhand.jpg?s=612x612&w=0&k=20&c=Dt-RrXh_l9xPJ_BiSBA5RHk_xqtPVFN2YjYzdIsU0Ac=',
  link: 'https://maps.app.goo.gl/h3RWk95whJegMEFG9',
  category: 'Nature',
  location: 'Near Ranchi'
},
{
  id: '3',
  name: 'Dassam Falls',
  description: 'A massive and thunderous waterfall on the Subarnarekha River, popular among tourists and locals.',
  fullHistory: 'Dassam Falls, also called Dassam Ghaghri, is created when the Subarnarekha River drops suddenly over hard rock formations of the Chotanagpur Plateau. The waterfall plays a crucial role in the region’s hydroelectric projects and is one of the most accessible and frequently visited waterfalls in Jharkhand, especially during monsoon months.',
  image: 'https://thumbs.dreamstime.com/b/waterfall-kanchi-river-falls-height-ft-dassam-fall-ranchi-india-46587650.jpg',
  link: 'https://maps.app.goo.gl/BdLBfQfTzu3TWWfs5',
  category: 'Nature',
  location: 'Near Ranchi'
},
{
  id: '4',
  name: 'Betla National Park',
  description: 'A dense forest reserve known for wildlife safaris, ancient forts, and rich biodiversity.',
  fullHistory: 'Betla National Park is part of the Palamu Tiger Reserve and was one of India’s first national parks. Spread across thick sal forests, it is home to deer, bison, elephants, and numerous bird species. The historic Betla Fort inside the park dates back to the Chero dynasty, blending natural beauty with cultural heritage.',
  image: 'https://s7ap1.scene7.com/is/image/incredibleindia/Cycling-Routes-around-Ranchi9-popular?qlt=82&ts=1726723858689',
  category: 'Wildlife',
  location: 'Latehar (Palamu)'
}
];

export const ARTISANS: Artisan[] = [
  {
    id: 'a1',
    name: 'Santi Devi',
    craft: 'Sohrai Painting',
    community: 'Kurmi Tribe',
    image: 'https://images.unsplash.com/photo-1582559930351-240a6b108502?auto=format&fit=crop&q=80&w=600',
    bio: 'Preserving the ancient murals of Hazaribagh for over 40 years, using natural earth pigments like yellow clay and charcoal.'
  }
];

export const ACCOMMODATIONS: Accommodation[] = [
  {
    id: 'h1',
    name: 'Le Lac Sarovar Portico',
    location: 'Ranchi, Jharkhand',
    type: 'Hotel',
    category: '4-Star Hotel',
    price: '₹4,500/night',
    image: 'https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3333/x_0,y_260,w_5000,h_2813,c_crop,q_80,fl_progressive/w_900,h_506,f_auto,c_fit/le-lac-sarovar-portico-ranchi/Facade_Le_Lac_Sarovar_Portico_Ranchi_uaoyv2',
    link: 'https://www.google.com/maps/search/Le+Lac+Sarovar+Portico+Ranchi',
    description: 'A premium business and leisure hotel in the heart of Ranchi, known for modern rooms, excellent service, and proximity to major city attractions.'
  },
  {
    id: 'h2',
    name: 'Chanakya BNR Hotel',
    location: 'Ranchi, Jharkhand',
    type: 'Hotel',
    category: 'Luxury',
    price: '₹6,000/night',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=600',
    link: 'https://www.google.com/maps/search/Chanakya+BNR+Hotel+Ranchi',
    description: 'One of the oldest and most iconic hotels in Jharkhand, offering colonial charm, lush gardens, and a blend of heritage and comfort.'
  },
  {
    id: 'h3',
    name: 'The Alcor Hotel',
    location: 'Jamshedpur, Jharkhand',
    type: 'Hotel',
    category: '4-Star Hotel',
    price: '₹5,200/night',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=600',
    link: 'https://www.google.com/maps/search/The+Alcor+Hotel+Jamshedpur',
    description: 'A well-known hotel in Jamshedpur offering elegant rooms, fine dining, and excellent amenities for business travelers and tourists.'
  }
];


export const ITINERARIES: Itinerary[] = [
{
  id: 'i3',
  duration: 3,
  title: 'The Ranchi Weekend',
  description: 'Perfect for a weekend getaway focused on Ranchi and its surrounding waterfalls.',
  schedule: [
    { 
      day: 1, 
      activity: 'The Waterfalls Circuit', 
      details: 'Start your morning at Hundru Falls (45km from Ranchi), one of the highest waterfalls in Jharkhand at 98m. The cascade creates a misty atmosphere perfect for photography. Continue to Jonha Falls (Gautamdhara) where you can descend 700 steps to reach the base. End your day at Dasham Falls, witnessing the golden hour as the sun sets over the rocky terrain. Return to Ranchi for an authentic dinner at local dhuska and aloo chokha stalls in Main Road area.' 
    },
    { 
      day: 2, 
      activity: 'Spiritual & Scenic', 
      details: 'Begin with an early morning visit to Pahari Mandir, perched 2,140 feet high offering panoramic views of Ranchi city. The 468 steps climb is invigorating and rewards you with sunrise vistas. After breakfast, drive to Patratu Valley (40km away) for boat rides on the reservoir created by the Patratu Dam. Visit the valley viewpoint for breathtaking canyon-like landscapes. Evening can be spent at Rock Garden, a perfect spot for leisure walks among sculpted rocks and waterfalls.' 
    },
    { 
      day: 3, 
      activity: 'Heritage & Shopping', 
      details: 'Dedicate your morning to the Tribal Research Institute & Museum (TAG) on Morabadi Road to understand the rich indigenous culture through exhibits of art, musical instruments, and traditional artifacts. Explore the collection of Sohrai and Khovar paintings. Post-lunch, head to Jharcraft Emporium for authentic handicrafts including bamboo work, tribal jewelry, dokra art, and tussar silk. Don\'t miss the local markets in Upper Bazaar for tribal produce and authentic Jharkhand souvenirs before departure.' 
    }
  ]
},
{
  id: 'i5',
  duration: 5,
  title: 'The Cultural Mosaic',
  description: 'Experience the vibrant tribal heritage, ancient temples, and natural wonders of Jharkhand.',
  schedule: [
    { 
      day: 1, 
      activity: 'Arrival & City Orientation', 
      details: 'Arrive in Ranchi and settle into your accommodation. Start with a visit to Jagannath Temple, a smaller replica of Puri\'s famous temple. Explore the bustling Albert Ekka Chowk for street food - try litti chokha, malpua, and local sweets. Evening visit to Kanke Dam for a peaceful sunset. The reservoir, surrounded by hills, offers boating facilities and a serene environment. Dinner at a traditional Jharkhandi restaurant to sample handia (rice beer) and dhuska (rice fritters).' 
    },
    { 
      day: 2, 
      activity: 'Waterfall Trail', 
      details: 'Full day dedicated to exploring Jharkhand\'s spectacular waterfalls. Start with Hundru Falls early morning when crowds are minimal. The drive offers scenic rural landscapes. Move to Panch Gagh Falls (a cluster of five streams cascading together), then Sita Falls, hidden in dense sal forests. Each waterfall has its unique charm - from powerful torrents to gentle streams. Pack a picnic lunch to enjoy near one of the falls. Return via Jonha Falls for the evening, where you can witness the interplay of light on water as the sun sets.' 
    },
    { 
      day: 3, 
      activity: 'Tribal Village Experience', 
      details: 'Drive to nearby tribal villages in Khunti district (60km from Ranchi) for an immersive cultural experience. Visit authentic Munda or Oraon villages where you can witness traditional thatched houses, interact with artisans creating Sohrai wall paintings, observe dokra metal casting, and learn about their agricultural practices. Participate in a traditional dance performance if your visit coincides with local festivities. Enjoy a home-cooked tribal meal featuring bamboo shoots, mushrooms, and local greens. Return to Ranchi by evening.' 
    },
    { 
      day: 4, 
      activity: 'Sacred Heights', 
      details: 'Early morning trek to Pahari Mandir for sunrise - the climb is meditative and the 360-degree views are spectacular. After breakfast, drive to Rajrappa (80km), where the Bhera and Bhairavi rivers converge. Visit the ancient Chinnamasta Temple, perched on a hillock. The temple\'s unique architecture and the scenic confluence make it spiritually significant. Witness the evening aarti at the temple. En route back, stop at Bhadrakali Temple. The drive through rural Jharkhand offers glimpses of daily village life.' 
    },
    { 
      day: 5, 
      activity: 'Art, Heritage & Farewell', 
      details: 'Visit the Tribal Research Institute Museum to delve deeper into Jharkhand\'s 32 tribal communities. Explore exhibits showcasing their lifestyle, festivals, and artistic traditions. Continue to Ranchi Science Centre for interactive displays. Shopping time at Jharcraft and local markets - pick up authentic Paitkar paintings, tribal jewelry, bamboo artifacts, and sabai grass products. Visit Birsa Zoological Park if time permits to see regional wildlife. Conclude your trip with a farewell dinner featuring local delicacies before departure.' 
    }
  ]
},
{
  id: 'i7',
  duration: 7,
  title: 'The Grand Jharkhand Odyssey',
  description: 'A comprehensive journey through forests, waterfalls, temples, and tribal heartlands.',
  schedule: [
    { 
      day: 1, 
      activity: 'Ranchi Discovery', 
      details: 'Begin your week-long adventure with a comprehensive Ranchi tour. Morning visit to Tagore Hill (Morabadi Hill) where Rabindranath Tagore spent time writing. The hilltop offers excellent city views. Continue to the Tribal Research Institute Museum for an introduction to Jharkhand\'s indigenous culture. Afternoon at Rock Garden, a beautifully landscaped park with waterfalls, sculptures, and lakeside paths. Evening at Nakshatra Van, an astronomical garden themed around constellations. End with dinner at a rooftop restaurant overlooking the cityscape.' 
    },
    { 
      day: 2, 
      activity: 'Sacred Deoghar', 
      details: 'Early departure for Deoghar (250km, 5-6 hours). Known as the "abode of Gods," this is one of India\'s most important pilgrimage sites. Upon arrival, take a holy dip at Shivganga pond. Visit the Baidyanath Jyotirlinga Temple, one of the 12 sacred Shiva shrines. The temple complex is architecturally stunning with 22 smaller temples. Explore the narrow lanes filled with shops selling religious items, rudraksha beads, and local sweets. Evening aarti at the main temple is a deeply spiritual experience. Overnight in Deoghar to experience the town\'s divine energy.' 
    },
    { 
      day: 3, 
      activity: 'Trikut & Hills', 
      details: 'Experience the thrilling ropeway ride to Trikut Pahar (Trikut Hills), one of India\'s highest cable car rides offering breathtaking aerial views. At the summit, visit the Trikutachal Temple complex. The panoramic vistas of surrounding landscapes are mesmerizing. Descend and drive to Basukinath Temple (43km), another significant Shiva shrine believed to be where Vasuki, the serpent, performed penance. The temple\'s peaceful surroundings and the natural hot water spring nearby add to its spiritual appeal. Return to Deoghar or start journey toward Giridih.' 
    },
    { 
      day: 4, 
      activity: 'Parasnath Pilgrimage', 
      details: 'Early morning drive to Parasnath Hills, the highest mountain peak in Jharkhand (4,477 feet) and most sacred Jain pilgrimage site. Begin the 27km trek (or take doli/palanquin) to Sammed Shikharji, where 20 of 24 Jain Tirthankaras attained Nirvana. The trail passes through dense forests and 20 temples marking different Tirtha spots. The spiritual energy and panoramic mountain views are transformative. The complete pilgrimage takes 8-10 hours. Alternatively, go halfway to experience the sacred atmosphere. Evening rest at base camps with simple accommodations.' 
    },
    { 
      day: 5, 
      activity: 'Netarhat - The Queen of Chotanagpur', 
      details: 'Long but scenic drive to Netarhat (180km from Parasnath area), passing through dense forests and tribal villages. Netarhat, at 3,700 feet elevation, is Jharkhand\'s hill station known for breathtaking sunrises and sunsets. Check into a forest rest house or hotel. Evening visit to Magnolia Point for sunset - the sky transforms into brilliant orange and pink hues over endless forested valleys. The temperature drops significantly here, offering a refreshing change. Enjoy local cuisine and the mountain silence.' 
    },
    { 
      day: 6, 
      activity: 'Waterfalls & Wildlife', 
      details: 'Morning at Netarhat\'s Sunrise Point - an unforgettable experience as the sun emerges from the misty valleys. After breakfast, trek to Upper Ghaghri Falls, a spectacular 320-foot waterfall surrounded by sal forests. The trek is moderately challenging but rewarding. Visit the Pine Forest area and local pear orchards if in season. Afternoon drive to Betla National Park (100km). Check into forest lodge. Evening jungle safari to spot elephants, Indian bison (gaur), sambars, leopards, and diverse birdlife. The park\'s mix of dense forests and grasslands creates perfect wildlife habitat.' 
    },
    { 
      day: 7, 
      activity: 'Palamu Heritage & Return', 
      details: 'Morning safari in Betla National Park for another wildlife encounter. Post breakfast, explore the historic Palamu Fort complex - both Old Fort (built in 16th century) and New Fort, set deep within the forest. The ruins tell stories of the Chero dynasty and offer architectural marvels including a Sita Kund reservoir. Drive to Lodh Falls (60km), Jharkhand\'s highest waterfall at 469 feet. The Burha River plunges dramatically into a gorge surrounded by pristine forest. Perfect spot for final photos. Begin return journey to Ranchi (170km) with memories of an incredible Jharkhand odyssey.' 
    }
  ]
}
];

export const COMMERCIAL_PLACES: CommercialPlace[] = [
  {
    id: 'c1',
    name: 'The Woods Cafe',
    category: 'Cafe',
    location: 'Kanke Road, Ranchi',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    tags: ['Cozy', 'Native Coffee', 'Tribal Art']
  },
  {
    id: 'c2',
    name: 'Jharcraft Emporium',
    category: 'Handicrafts',
    location: 'Main Road, Ranchi',
    image: 'https://images.unsplash.com/photo-1610116303244-6239f88d6310?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    tags: ['Silk', 'Dokra', 'Sohrai']
  },
  {
    id: 'c3',
    name: 'Adivasi Rasoi',
    category: 'Restaurant',
    location: 'Dipatoli, Ranchi',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    tags: ['Dhuska', 'Madua Roti', 'Traditional']
  },
  {
    id: 'c4',
    name: 'Upper Bazar Market',
    category: 'Market',
    location: 'Kotwali, Ranchi',
    image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    tags: ['Street Food', 'Wholesale', 'Vibrant']
  }
];

