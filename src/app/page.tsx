import { vehicles, makes, types, drivetrains } from '@/lib/data';
import VehicleListings from '@/components/vehicle-listings';

export default function Home() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <VehicleListings allVehicles={vehicles} makes={makes} types={types} drivetrains={drivetrains} />
    </div>
  );
}
