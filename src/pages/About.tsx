import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Gift,
  Building2,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Navigation,
  ArrowRight,
} from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../data/catalog';

export default function About() {
  const now = new Date();
  const currentHour = now.getHours();
  const closeHour = now.getDay() === 0 ? STORE_INFO.sundayCloseHour : STORE_INFO.closeHour;
  const isOpenNow = currentHour >= STORE_INFO.openHour && currentHour < closeHour;

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2B1B17]">
      {/* Heritage Hero */}
      <section className="relative overflow-hidden bg-[#2B1B17] text-[#FBF8F3]">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/images/cat-comforters.jpg"
            alt="Balaji Handloom House Textiles"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C59B27]/20 border border-[#C59B27]/40 text-[#E7C873] text-xs font-semibold uppercase tracking-[0.2em] mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              Ramkote • Sultan Bazar • Hyderabad
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.08]">
              Woven for Everyday Comfort &amp; Grand Celebrations.
            </h1>
            <p className="mt-5 text-[#E7DDD0] text-base sm:text-lg leading-relaxed">
              Balaji Handloom House is Hyderabad’s trusted destination for pure cotton bedsheets,
              plush comforter sets, Korean mink blankets, dining linens, curtains, and curated
              wedding trousseaus—backed by honest pricing and personal in-store guidance.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hi Balaji Handloom House, I would like to visit your Ramkote showroom or enquire about your collections.'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EB858] text-white font-semibold text-sm shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp ({STORE_INFO.whatsappDisplay})
              </a>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#E7C873]" />
                Get Store Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Visit / Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-7 border border-[#E7DDD0] shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#8B1E24]/10 text-[#8B1E24] flex items-center justify-center mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#2B1B17]">Touch &amp; Feel First</h2>
            <p className="mt-2.5 text-sm text-[#5F4B43] leading-relaxed">
              We believe handlooms should be felt before you buy. Compare thread counts, velvet
              pile, and mink weight in person—or preview live photos on WhatsApp before visiting.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 border border-[#E7DDD0] shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#C59B27]/15 text-[#9A7412] flex items-center justify-center mb-5">
              <Gift className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#2B1B17]">
              Wedding Trousseau &amp; Gifting
            </h2>
            <p className="mt-2.5 text-sm text-[#5F4B43] leading-relaxed">
              Curated bridal gift boxes, satin-packed comforter sets, and matching bath towel
              hampers for weddings, housewarmings, and festive family gifting.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 border border-[#E7DDD0] shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#2B1B17]/10 text-[#2B1B17] flex items-center justify-center mb-5">
              <Building2 className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#2B1B17]">
              Wholesale, Hotels &amp; Bulk
            </h2>
            <p className="mt-2.5 text-sm text-[#5F4B43] leading-relaxed">
              Supplying boutique hotels, hostels, PGs, and corporate festive orders across Telangana
              with crisp micro-white sheets, dohars, and custom bulk rates.
            </p>
          </div>
        </div>
      </section>

      {/* Storefront Details & Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-white rounded-3xl border border-[#E7DDD0] overflow-hidden shadow-sm grid lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E24]">
                  Flagship Showroom
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    isOpenNow
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isOpenNow ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                    }`}
                  />
                  {isOpenNow ? 'Open Now' : 'Opens at 11:00 AM'}
                </span>
              </div>

              <h2 className="font-serif text-3xl font-bold text-[#2B1B17]">
                Visit {STORE_INFO.name}
              </h2>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#8B1E24] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#2B1B17]">Showroom Address</p>
                    <p className="text-[#5F4B43] leading-relaxed mt-0.5">{STORE_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#8B1E24] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#2B1B17]">Store Timings</p>
                    <p className="text-[#5F4B43] mt-0.5">{STORE_INFO.timings}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#8B1E24] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#2B1B17]">Store Phone &amp; WhatsApp</p>
                    <p className="text-[#5F4B43] mt-0.5">
                      Call:{' '}
                      <a
                        href={`tel:${STORE_INFO.phone}`}
                        className="font-medium text-[#2B1B17] hover:text-[#8B1E24]"
                      >
                        +91 {STORE_INFO.phone}
                      </a>
                      <br />
                      WhatsApp:{' '}
                      <a
                        href={buildWhatsAppUrl('Hi Balaji Handloom House!')}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-[#128C7E] hover:underline"
                      >
                        {STORE_INFO.whatsappDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <ExternalLink className="w-5 h-5 text-[#8B1E24] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#2B1B17]">Instagram</p>
                    <a
                      href={STORE_INFO.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#8B1E24] hover:underline font-medium mt-0.5 inline-block"
                    >
                      {STORE_INFO.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E7DDD0] flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hi Balaji Handloom House, I have a bulk / wedding gifting enquiry.'
                )}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#8B1E24] hover:bg-[#70161B] text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Bulk / Wedding Quote
              </a>
              <Link
                to="/collections"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-[#D8CBB8] hover:border-[#2B1B17] text-xs font-semibold text-[#2B1B17] transition-colors"
              >
                Browse Catalogue
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Embedded Google Map */}
          <div className="lg:col-span-7 min-h-[380px] lg:min-h-[480px] bg-[#F4ECE1] relative">
            <iframe
              title="Balaji Handloom House Location Map"
              src={STORE_INFO.mapsEmbedUrl}
              className="w-full h-full min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
