import React, { useState } from 'react';
import { Heart, Share, Trash2, ArrowLeft, Image as ImageIcon, Sparkles, Folder, Search } from 'lucide-react';

export const PhotosApp: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'library' | 'foryou' | 'albums' | 'search'>('library');
  const [isFavorite, setIsFavorite] = useState(false);

  const photos = [
    {
      id: 'p1',
      url: '/src/assets/images/ios_wallpaper_nebula_1793170867386.jpg',
      title: 'Chromatic Nebula Flow',
      date: 'Today',
    },
    {
      id: 'p2',
      url: '/src/assets/images/ios_wallpaper_mountain_1793170867554.jpg',
      title: 'Alpine Twilight Sunset',
      date: 'Yesterday',
    },
    {
      id: 'p3',
      url: '/src/assets/images/ios_album_cover_1793170868249.jpg',
      title: 'Echoes of Neon Artwork',
      date: 'Oct 24',
    },
    {
      id: 'p4',
      url: 'https://i.pinimg.com/736x/7a/8c/84/7a8c84c53b8ca55e020255c532f3ab5a.jpg',
      title: 'Golden Hour Silhouette',
      date: 'Oct 20',
    },
    {
      id: 'p5',
      url: 'https://i.pinimg.com/736x/4e/4f/09/4e4f09408a94b4eb9295860c0cc284d7.jpg',
      title: 'Prism Refraction',
      date: 'Oct 18',
    },
    {
      id: 'p6',
      url: 'https://i.pinimg.com/736x/0d/05/34/0d053429aa88f9121ae46daec10acb52.jpg',
      title: 'Studio Lighting Study',
      date: 'Oct 15',
    },
    {
      id: 'p7',
      url: 'https://i.pinimg.com/1200x/35/66/3c/35663c325647a53eed2a0a7c90596bc7.jpg',
      title: 'Nebula Prism Ribbon',
      date: 'Oct 12',
    },
    {
      id: 'p8',
      url: 'https://i.pinimg.com/736x/f6/27/02/f6270244c1b3b3da88f635959a73287c.jpg',
      title: 'Aurora Silk Wave',
      date: 'Oct 10',
    },
    {
      id: 'p9',
      url: '/src/assets/images/photo_liquid_indigo_1797304756416.jpg',
      title: 'Liquid Indigo Glass',
      date: 'Oct 08',
    },
    {
      id: 'p10',
      url: 'https://i.pinimg.com/736x/3b/76/84/3b7684fe53d52dd4713521519cefa3c3.jpg',
      title: 'Nebula Violet Loop',
      date: 'Oct 06',
    },
    {
      id: 'p11',
      url: 'https://i.pinimg.com/1200x/7d/43/4a/7d434ad005508e214d3dd3a755ff1fd5.jpg',
      title: 'Cobalt Crystal Stream',
      date: 'Oct 05',
    },
    {
      id: 'p12',
      url: 'https://i.pinimg.com/736x/c0/7f/d2/c07fd20de8db49bb0de54dee353c652c.jpg',
      title: 'Starlight Silk Arc',
      date: 'Oct 04',
    },
    {
      id: 'p13',
      url: 'https://i.pinimg.com/1200x/06/af/58/06af5887a302fe8977529b19bcf92b18.jpg',
      title: 'Prism Glass Helix',
      date: 'Oct 02',
    },
    {
      id: 'p14',
      url: 'https://i.pinimg.com/736x/a9/1c/c1/a91cc1abdf8e5fa9fb1f54b486f5182d.jpg',
      title: 'Cosmic Amethyst Ripple',
      date: 'Oct 01',
    },
    {
      id: 'p15',
      url: 'https://i.pinimg.com/736x/a0/7c/ca/a07cca5b91cd24b673e8d7d0f9561ae6.jpg',
      title: 'Velvet Nebula Strands',
      date: 'Sep 28',
    },
  ];

  return (
    <div className="absolute inset-0 z-40 bg-black text-white flex flex-col justify-between select-none">
      {/* Top Header */}
      <div className="pt-14 px-4 pb-2 flex items-center justify-between border-b border-white/10 bg-neutral-900/50 backdrop-blur-md">
        <h2 className="text-lg font-bold">
          {activeTab === 'library'
            ? 'Library'
            : activeTab === 'foryou'
            ? 'For You'
            : activeTab === 'albums'
            ? 'Albums'
            : 'Search'}
        </h2>
        <span className="text-xs font-semibold text-blue-400 cursor-pointer">Select</span>
      </div>

      {/* Grid Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-1">
        <div className="grid grid-cols-3 gap-1">
          {photos.map((p) => (
            <div
              key={p.id}
              onClick={() => setSelectedPhoto(p.url)}
              className="aspect-square bg-neutral-900 overflow-hidden cursor-pointer relative group active:scale-95 transition-transform"
            >
              <img
                src={p.url}
                alt={p.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Tabs */}
      <div className="bg-neutral-900/90 backdrop-blur-xl border-t border-white/10 px-6 py-2 pb-6 flex items-center justify-between text-[10px] text-neutral-400">
        <button
          onClick={() => setActiveTab('library')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'library' ? 'text-blue-400' : ''}`}
        >
          <ImageIcon className="w-5 h-5" />
          <span>Library</span>
        </button>
        <button
          onClick={() => setActiveTab('foryou')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'foryou' ? 'text-blue-400' : ''}`}
        >
          <Sparkles className="w-5 h-5" />
          <span>For You</span>
        </button>
        <button
          onClick={() => setActiveTab('albums')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'albums' ? 'text-blue-400' : ''}`}
        >
          <Folder className="w-5 h-5" />
          <span>Albums</span>
        </button>
        <button
          onClick={() => setActiveTab('search')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'search' ? 'text-blue-400' : ''}`}
        >
          <Search className="w-5 h-5" />
          <span>Search</span>
        </button>
      </div>

      {/* Full Photo Modal */}
      {selectedPhoto && (
        <div className="absolute inset-0 z-50 bg-black flex flex-col justify-between animate-in fade-in duration-200">
          <div className="pt-14 px-4 flex items-center justify-between z-10">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="flex items-center gap-1 text-sm font-semibold text-blue-400"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <span className="text-xs text-neutral-400">Oct 28, 2026</span>
          </div>

          <div className="flex-1 flex items-center justify-center p-2">
            <img
              src={selectedPhoto}
              alt="Full view"
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
            />
          </div>

          <div className="pb-8 pt-3 px-8 flex items-center justify-between text-neutral-300 border-t border-white/10 bg-black/60 backdrop-blur-md">
            <button className="p-2 hover:text-white">
              <Share className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-2 transition-colors ${isFavorite ? 'text-red-500' : 'hover:text-white'}`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500' : ''}`} />
            </button>
            <button className="p-2 hover:text-white">
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
