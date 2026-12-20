import React, { useState } from 'react';
import { Sun, Moon, MessageCircle, Sparkles, Check } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';

const ROOM_SCENES = [
  {
    id: 'master',
    name: 'Master Bedroom Suite',
    image: '/images/hero-bedroom.jpg',
    recommended: 'Percal Block Print (9×9) + Shine Comforter',
    sizes: ['Queen (8×9 ft)', 'King (9×9 ft)', 'Fitted Elastic'],
  },
  {
    id: 'velvet',
    name: 'Royal Velvet Suite',
    image: '/images/cat-comforters.jpg',
    recommended: 'Emporio Velvet Set + Quilted Pillow Shams',
    sizes: ['Double Set', 'King Set', 'Gift Box'],
  },
  {
    id: 'winter',
    name: 'Cozy Blanket & Dohar',
    image: '/images/cat-blankets.jpg',
    recommended: 'Embossed Mink Blanket + 3-Layer Cotton Dohar',
    sizes: ['Single', 'Double Heavy', 'AC Dohar'],
  },
  {
    id: 'dining',
    name: '6-Seater Dining Table',
    image: '/images/cat-dining.jpg',
    recommended: 'Jacquard Table Cover, Runner & Place Mats',
    sizes: ['4-Seater', '6-Seater', '8-Seater'],
  },
];

const COLOR_MOODS = [
  { id: 'heritage', name: 'Original Heritage', swatch: '#991B1B', overlay: 'transparent', blend: 'normal' as const },
  { id: 'indigo', name: 'Royal Indigo', swatch: '#1E3A8A', overlay: 'rgba(30, 58, 138, 0.18)', blend: 'color' as const },
  { id: 'emerald', name: 'Emerald Velvet', swatch: '#065F46', overlay: 'rgba(6, 95, 70, 0.18)', blend: 'color' as const },
  { id: 'gold', name: 'Warm Champagne', swatch: '#B45309', overlay: 'rgba(180, 83, 9, 0.16)', blend: 'soft-light' as const },
  { id: 'rose', name: 'Crimson Rose', swatch: '#881337', overlay: 'rgba(136, 19, 55, 0.18)', blend: 'soft-light' as const },
];

const RoomVisualizer: React.FC = () => {
  const [scene, setScene] = useState(ROOM_SCENES[0]);
  const [mood, setMood] = useState(COLOR_MOODS[0]);
  const [lighting, setLighting] = useState<'day' | 'evening'>('day');
  const [size, setSize] = useState(ROOM_SCENES[0].sizes[1]);

  const handleSceneChange = (nextScene: (typeof ROOM_SCENES)[number]) => {
    setScene(nextScene);
    setSize(nextScene.sizes[0]);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#991B1B] inline-flex items-center gap-1.5">
              <Sparkles size={14} /> Interactive Room Studio
            </span>
            <h1 className="font-serif-royal text-3xl sm:text-5xl font-bold text-gray-900 mt-1">
              Preview Lighting, Mood &amp; Size
            </h1>
          </div>

          <div className="inline-flex rounded-xl bg-white border border-gray-200 p-1 shadow-xs self-start">
            <button
              onClick={() => setLighting('day')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                lighting === 'day' ? 'bg-amber-50 text-amber-900 border border-amber-200' : 'text-gray-600'
              }`}
            >
              <Sun size={15} /> Morning Daylight
            </button>
            <button
              onClick={() => setLighting('evening')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                lighting === 'evening' ? 'bg-gray-900 text-amber-200' : 'text-gray-600'
              }`}
            >
              <Moon size={15} /> Warm Evening Lamp
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Room Canvas */}
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden shadow-xl border border-gray-200 aspect-[16/10] bg-gray-900">
            <img
              src={scene.image}
              alt={scene.name}
              className="w-full h-full object-cover transition-all duration-500"
              style={{
                filter:
                  lighting === 'evening'
                    ? 'brightness(0.76) contrast(1.06) sepia(0.18)'
                    : 'brightness(1.03) contrast(1.02)',
              }}
            />

            {/* Color Mood Layer */}
            {mood.overlay !== 'transparent' && (
              <div
                className="absolute inset-0 transition-all duration-500 pointer-events-none"
                style={{
                  backgroundColor: mood.overlay,
                  mixBlendMode: mood.blend,
                }}
              />
            )}

            {/* Warm Evening Lamp Glow */}
            {lighting === 'evening' && (
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                style={{
                  background:
                    'radial-gradient(circle at 75% 30%, rgba(255, 195, 110, 0.25), rgba(15, 10, 8, 0.35) 70%)',
                }}
              />
            )}

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <div className="bg-black/65 backdrop-blur-md text-white px-4 py-2.5 rounded-2xl border border-white/15">
                <p className="text-[10px] uppercase tracking-widest text-amber-300 font-bold">
                  {scene.name} &bull; {lighting === 'day' ? 'Daylight' : 'Evening Lamp'}
                </p>
                <p className="text-sm font-bold">
                  {mood.name} &bull; {size}
                </p>
              </div>
            </div>
          </div>

          {/* Configurator Panel */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-2.5">
                1. Choose Room
              </p>
              <div className="grid grid-cols-2 gap-2">
                {ROOM_SCENES.map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => handleSceneChange(sc)}
                    className={`p-2.5 rounded-xl border text-left text-xs font-bold transition ${
                      scene.id === sc.id
                        ? 'bg-[#991B1B] text-white border-[#991B1B]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {sc.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-2.5">
                2. Color Mood
              </p>
              <div className="space-y-2">
                {COLOR_MOODS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMood(m)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-bold transition ${
                      mood.id === m.id
                        ? 'border-[#991B1B] bg-red-50/50 text-[#991B1B]'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-full border border-black/15" style={{ backgroundColor: m.swatch }} />
                      {m.name}
                    </span>
                    {mood.id === m.id && <Check size={14} />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-2.5">
                3. Preferred Size
              </p>
              <div className="flex flex-wrap gap-2">
                {scene.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSize(sz)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                      size === sz ? 'bg-gray-900 text-white border-gray-900' : 'bg-gray-50 text-gray-700 border-gray-200'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 space-y-2">
              <p className="text-xs text-gray-500">
                Recommended: <strong className="text-gray-800">{scene.recommended}</strong>
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Namaste Balaji Handloom House! I styled a *${scene.name}* in *${mood.name}* (${size}) in your Room Studio (${scene.recommended}). Please share matching stock photos & prices!`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md transition"
              >
                <MessageCircle size={18} />
                Ask Stock &amp; Price on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomVisualizer;
