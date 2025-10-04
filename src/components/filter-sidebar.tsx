'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import type { FilterState } from './vehicle-listings';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

interface FilterSidebarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  makes: string[];
  types: string[];
  drivetrains: string[];
  transmissions: string[];
}

export default function FilterSidebar({
  filters,
  setFilters,
  makes,
  types,
  drivetrains,
  transmissions,
}: FilterSidebarProps) {
  const handlePriceChange = (value: number[]) => {
    setFilters((prev) => ({ ...prev, price: value[0] }));
  };

  const handleMakeChange = (value: string) => {
    setFilters((prev) => ({ ...prev, make: value === 'all' ? '' : value }));
  };

  const handleTypeChange = (type: string) => {
    setFilters((prev) => {
      const newTypes = prev.types.includes(type)
        ? prev.types.filter((t) => t !== type)
        : [...prev.types, type];
      return { ...prev, types: newTypes };
    });
  };

  const handleDrivetrainChange = (value: string) => {
    setFilters((prev) => ({ ...prev, drivetrain: value === 'all' ? '' : value }));
  }

  const handleTransmissionChange = (value: string) => {
    setFilters((prev) => ({ ...prev, transmission: value === 'all' ? '' : value }));
  }

  const handleEngineSizeChange = (value: number[]) => {
    setFilters((prev) => ({ ...prev, engineSize: value[0] }));
  }

  const clearFilters = () => {
    setFilters({
      price: 500,
      make: '',
      types: [],
      drivetrain: '',
      engineSize: 6,
      transmission: '',
    });
  };

  return (
    <Card className="h-fit sticky top-24">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="font-headline text-xl">Filters</CardTitle>
        <Button variant="link" onClick={clearFilters} className="p-0 h-auto text-accent">
          Clear
        </Button>
      </CardHeader>
      <Separator />
      <CardContent className="p-6 space-y-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <Label htmlFor="price-range" className="font-semibold">Max Price</Label>
            <span className="text-sm font-bold text-primary">${filters.price}/day</span>
          </div>
          <Slider
            id="price-range"
            max={500}
            step={10}
            value={[filters.price]}
            onValueChange={handlePriceChange}
            className="[&>span:first-child]:h-1"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="make" className="font-semibold">Make</Label>
          <Select value={filters.make || 'all'} onValueChange={handleMakeChange}>
            <SelectTrigger id="make">
              <SelectValue placeholder="All Makes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Makes</SelectItem>
              {makes.map((make) => (
                <SelectItem key={make} value={make}>
                  {make}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          <Label className="font-semibold">Vehicle Type</Label>
          <div className="grid grid-cols-2 gap-2">
            {types.map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={type}
                  checked={filters.types.includes(type)}
                  onCheckedChange={() => handleTypeChange(type)}
                />
                <Label
                  htmlFor={type}
                  className="text-sm font-normal text-muted-foreground"
                >
                  {type}
                </Label>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="transmission" className="font-semibold">Transmission</Label>
          <Select value={filters.transmission || 'all'} onValueChange={handleTransmissionChange}>
            <SelectTrigger id="transmission">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {transmissions.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="drivetrain" className="font-semibold">Drivetrain</Label>
          <Select value={filters.drivetrain || 'all'} onValueChange={handleDrivetrainChange}>
            <SelectTrigger id="drivetrain">
              <SelectValue placeholder="All Drivetrains" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Drivetrains</SelectItem>
              {drivetrains.map((dt) => (
                <SelectItem key={dt} value={dt}>
                  {dt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <Label htmlFor="engine-size-range" className="font-semibold">Max Engine Size</Label>
            <span className="text-sm font-bold text-primary">{filters.engineSize.toFixed(1)}L</span>
          </div>
          <Slider
            id="engine-size-range"
            max={6}
            step={0.1}
            value={[filters.engineSize]}
            onValueChange={handleEngineSizeChange}
            className="[&>span:first-child]:h-1"
          />
        </div>

      </CardContent>
    </Card>
  );
}
