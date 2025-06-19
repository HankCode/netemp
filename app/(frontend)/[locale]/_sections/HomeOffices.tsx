"use client";

import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import { MapPin, Phone, Mail, Building2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import react-leaflet components
const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), {
  ssr: false,
});
const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), {
  ssr: false,
});
const Marker = dynamic(() => import("react-leaflet").then((mod) => mod.Marker), {
  ssr: false,
});
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), {
  ssr: false,
});

interface Office {
  name: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  coordinates: [number, number];
}

const MapComponent = ({ office }: { office: Office }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Setup Leaflet only on client side
    const setupLeaflet = async () => {
      if (typeof window !== "undefined") {
        // Dynamically load Leaflet CSS
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.7.1/dist/leaflet.css";
        document.head.appendChild(link);

        // Load Leaflet library
        const L = (await import("leaflet")).default;

        // Fix for default markers
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
          iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
          shadowUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
        });

        setIsClient(true);
      }
    };

    setupLeaflet();
  }, []);

  if (!isClient) {
    return (
      <div className="w-full h-full bg-gray-700 flex items-center justify-center">
        <div className="text-zinc-400 text-sm">Loading map...</div>
      </div>
    );
  }

  return (
    <MapContainer
      center={office.coordinates}
      zoom={13}
      style={{ height: "100%", width: "100%", zIndex: 1 }}
      zoomControl={false}
      scrollWheelZoom={false}
      doubleClickZoom={false}
      dragging={true}
      attributionControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution=""
        subdomains="abcd"
        maxZoom={18}
      />
      <Marker position={office.coordinates}>
        <Popup>
          <div className="text-center">
            <h4 className="font-medium text-gray-900 mb-1">{office.name}</h4>
            <p className="text-sm text-gray-600">{office.address}</p>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
};

export default function HomeOffices() {
  const offices: Office[] = [
    {
      name: "3D Scandinavia Poland",
      country: "Poland",
      address: "ul. Grochowska 39A 31-516 Kraków, Poland",
      phone: "(+48) 799 024 261",
      email: "info@3d-scandinavia.com",
      coordinates: [50.0647, 19.945],
    },
    {
      name: "3D Scandinavia Norway",
      country: "Norway",
      address: "Karl Johans Gate 25 0159 Oslo, Norway",
      phone: "(+47) 412 44 446",
      email: "info@3d-scandinavia.com",
      coordinates: [59.9139, 10.7522],
    },
    {
      name: "3D Scandinavia Sweden",
      country: "Sweden",
      address: "Österlånggatan 27 111 31 Stockholm, Sweden",
      phone: "(+46) 73 927 82 13",
      email: "info@3d-scandinavia.com",
      coordinates: [59.3293, 18.0686],
    },
  ];

  return (
    <Container className="relative lg:!pb-48" section>
      <div className="text-center">
        <HeadingKicker>
          <Building2 className="w-4 h-4" />
          Global Presence
        </HeadingKicker>
        <h1 className="relative max-w-4xl mx-auto">
          Our{" "}
          <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
            Office Locations
          </span>
        </h1>
        <p className="text-zinc-400 mt-6 max-w-3xl mx-auto text-lg">
          Strategically positioned across Scandinavia and Poland to serve you better with local
          expertise and global reach.
        </p>
      </div>

      <div className="relative lg:mt-12 mt-10">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {offices.map((office, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg group"
            >
              {/* Office Info */}
              <div className="mb-6 transform transition-transform duration-300 group-hover:scale-[1.02]">
                <div className="text-primary border border-primary rounded-full p-3 w-fit mb-4">
                  <Building2 size={20} />
                </div>
                <h3 className="text-lg xl:text-xl text-white font-medium tracking-tighter mb-3">
                  {office.name}
                </h3>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                    <p className="text-zinc-400 text-sm leading-relaxed">{office.address}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                    <a
                      href={`tel:${office.phone}`}
                      className="text-zinc-400 text-sm hover:text-primary transition-colors"
                    >
                      {office.phone}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                    <a
                      href={`mailto:${office.email}`}
                      className="text-zinc-400 text-sm hover:text-primary transition-colors"
                    >
                      {office.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Map - No transform to prevent flickering */}
              <div className="h-48 rounded-lg overflow-hidden bg-gray-700 relative">
                <MapComponent office={office} />

                {/* Google Maps Link Overlay */}
                <div className="absolute bottom-2 right-2 z-10">
                  <a
                    href={`https://www.google.com/maps?q=${office.coordinates[0]},${office.coordinates[1]}&z=15&t=m`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-black/70 hover:bg-black/90 text-white text-xs font-medium rounded-md transition-colors backdrop-blur-sm"
                  >
                    <MapPin className="w-3 h-3" />
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
