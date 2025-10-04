'use client';

import { useState, useMemo } from 'react';
import { Vehicle, transmissions } from '@/lib/data';
import VehicleCard from '@/components/vehicle-card';
import FilterSidebar from '@/components/filter-sidebar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Filter } from 'lucide-react';

export interface FilterState {
  price: number;
  make: string;
  types: string[];
  drivetrain: string;
  engineSize: number;
  transmission: string;
}

interface VehicleListingsProps {
  allVehicles: Vehicle[];
  makes: string[];
  types: string[];
  drivetrains: string[];
}

export default function VehicleListings({
  allVehicles,
  makes,
  types,
  drivetrains,
}: VehicleListingsProps) {
  const [filters, setFilters] = useState<FilterState>({
    price: 500,
    make: '',
    types: [],
    drivetrain: '',
    engineSize: 6,
    transmission: '',
  });

  const filteredVehicles = useMemo(() => {
    return allVehicles.filter((vehicle) => {
      const { price, make, types, drivetrain, engineSize, transmission } = filters;
      const isPriceMatch = vehicle.pricePerDay <= price;
      const isMakeMatch = make ? vehicle.make === make : true;
      const isTypeMatch =
        types.length > 0 ? types.includes(vehicle.type) : true;
      const isDrivetrainMatch = drivetrain ? vehicle.drivetrain === drivetrain : true;
      const isEngineSizeMatch = vehicle.engineSize <= engineSize;
      const isTransmissionMatch = transmission ? vehicle.transmission === transmission : true;
      
      return isPriceMatch && isMakeMatch && isTypeMatch && isDrivetrainMatch && isEngineSizeMatch && isTransmissionMatch;
    });
  }, [allVehicles, filters]);

  const FilterComponent = () => (
    <FilterSidebar
      filters={filters}
      setFilters={setFilters}
      makes={makes}
      types={types}
      drivetrains={drivetrains}
      transmissions={transmissions}
    />
  );

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-headline font-bold">Our Fleet</h1>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <FilterComponent />
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="hidden md:block md:col-span-1">
          <FilterComponent />
        </div>
        <div className="md:col-span-3">
          {filteredVehicles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center col-span-full h-96 bg-card rounded-lg shadow-sm">
                <h3 className="text-2xl font-headline font-bold">No Vehicles Found</h3>
                <p className="text-muted-foreground mt-2">Try adjusting your filters to find the perfect vehicle.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
