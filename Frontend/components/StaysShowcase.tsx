import React from 'react';

// Types
interface Accommodation {
    id: string;
    name: string;
    type: 'Hotel' | 'Homestay' | 'Airbnb' | 'Resort';
    category: '3-Star Hotel' | '4-Star Hotel' | '5-Star Hotel' | 'Budget' | 'Luxury' | 'Boutique' | 'Mid-range';
    price: string;
    image: string;
    location: string;
    link: string;
    description: string;
}

type Theme = 'light' | 'dark';

interface StaysShowcaseProps {
    theme: Theme;
}

// Sample accommodations data
const ACCOMMODATIONS: Accommodation[] = [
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
        image: 'https://images.trvl-media.com/lodging/24000000/23560000/23552400/23552375/d9f0dd5a.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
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
        image: 'https://cf.bstatic.com/xdata/images/hotel/max500/271503232.jpg?k=e01fb42ab673c814507cad238f4bf28531429acd4eb31964852aea91ef21d07f&o=&hp=1',
        link: 'https://www.google.com/maps/search/The+Alcor+Hotel+Jamshedpur',
        description: 'A well-known hotel in Jamshedpur offering elegant rooms, fine dining, and excellent amenities for business travelers and tourists.'
    },
    {
        id: 'h4',
        name: 'Hotel Cocoon',
        location: 'Dhanbad, Jharkhand',
        type: 'Hotel',
        category: 'Boutique',
        price: '₹3,800/night',
        image: 'https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/room-imgs/201201201648393620-1270680-77992256321711ea90920242ac110007.jpg?downsize=540:*',
        link: 'https://maps.app.goo.gl/yBvt8GJDBrL6eS9V9',
        description: 'A stylish and comfortable boutique hotel in Dhanbad, popular for its warm hospitality, clean interiors, and value-for-money stays.'
    }
];

const StaysShowcase: React.FC<StaysShowcaseProps> = ({ theme }) => {
    const topStays = ACCOMMODATIONS.slice(0, 4);

    return (
        <section
            id="stays-showcase"
            className={`py-32 overflow-hidden transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0d0d0d]' : 'bg-[#f4f3ef]'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 mb-20 flex flex-col md:flex-row justify-between items-end gap-10">
                <div>
                    <h2 className="text-emerald-600 uppercase tracking-widest text-sm mb-6 font-black">
                        Premier Stays
                    </h2>
                    <h3 className={`font-serif text-6xl md:text-7xl font-medium ${theme === 'dark' ? 'text-white' : 'text-emerald-950'
                        }`}>
                        Finest <span className="italic">Retreats</span>.
                    </h3>
                </div>
                <p className={`max-w-sm text-lg ${theme === 'dark' ? 'text-white/40' : 'text-emerald-900/50'
                    }`}>
                    Experience Jharkhand in absolute comfort. From colonial heritage hotels to contemporary luxury escapes.
                </p>
            </div>

            <div className="flex overflow-x-auto pb-16 px-6 md:px-12 gap-10 scroll-smooth" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {topStays.map((stay) => (
                    <div key={stay.id} className="min-w-[340px] md:min-w-[420px] group cursor-pointer">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] mb-8 shadow-2xl transition-all duration-500 hover:rounded-[1.5rem]">
                            <img
                                src={stay.image}
                                alt={stay.name}
                                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute top-8 left-8 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20">
                                <span className="text-[10px] font-black uppercase text-white tracking-[0.2em]">
                                    {stay.category}
                                </span>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                                <a
                                    href={stay.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full py-4 bg-emerald-600 text-white font-black uppercase tracking-widest text-xs rounded-2xl text-center hover:bg-emerald-500 transition-colors"
                                >
                                    View on Map
                                </a>

                            </div>
                        </div>
                        <div className="px-2">
                            <div className="flex items-center gap-2 mb-3">
                                <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                                </svg>
                                <span className={`text-[10px] uppercase tracking-widest font-black ${theme === 'dark' ? 'text-white/30' : 'text-emerald-950/40'
                                    }`}>
                                    {stay.location}
                                </span>
                            </div>
                            <h4 className={`font-serif text-3xl mb-2 transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-emerald-950'
                                }`}>
                                {stay.name}
                            </h4>
                            <div className="flex gap-2 mt-4">
                                <div className="w-10 h-[2px] bg-emerald-600/30"></div>
                                <div className="w-2 h-[2px] bg-emerald-600"></div>
                            </div>
                        </div>
                    </div>
                ))}

            </div>

            <style>{`
        .scroll-smooth::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </section>
    );
};

export default StaysShowcase;