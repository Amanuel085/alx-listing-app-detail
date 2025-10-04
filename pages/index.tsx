import { PROPERTYLISTINGSAMPLE } from "@/constants";
import Pill from "@/components/common/Pill";
import PropertyCard from "@/components/common/PropertyCard";

const filters = ["Top Villa", "Self Checkin", "Free Parking", "Pet Friendly"];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[url('/hero.jpg')] bg-cover bg-center text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Find your favorite place here!</h1>
        <p className="text-lg">The best prices for over 2 million properties worldwide.</p>
      </section>

      {/* Filter Section */}
      <section className="flex flex-wrap gap-2 p-4 justify-center">
        {filters.map((label, index) => (
          <Pill key={index} label={label} />
        ))}
      </section>

      {/* Listing Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {PROPERTYLISTINGSAMPLE.map((property, index) => (
          <PropertyCard key={index} {...property} />
        ))}
      </section>
    </div>
  );
}