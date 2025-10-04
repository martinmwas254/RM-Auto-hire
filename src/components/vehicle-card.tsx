import Link from 'next/link';
import Image from 'next/image';
import type { Vehicle } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Gauge, Fuel } from 'lucide-react';
import { Badge } from './ui/badge';

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Link href={`/vehicles/${vehicle.id}`} className="group">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            <Image
              src={vehicle.image.url}
              alt={`${vehicle.make} ${vehicle.model}`}
              fill
              className="object-cover"
              data-ai-hint={vehicle.image.hint}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{vehicle.make}</p>
              <h3 className="text-lg font-headline font-bold">{vehicle.model}</h3>
            </div>
            <Badge variant="outline">{vehicle.type}</Badge>
          </div>
          <div className="mt-4 flex space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{vehicle.seats}</span>
            </div>
            <div className="flex items-center gap-1">
              <Gauge className="h-4 w-4" />
              <span className="truncate">{vehicle.transmission}</span>
            </div>
            <div className="flex items-center gap-1">
              <Fuel className="h-4 w-4" />
              <span>{vehicle.fuel}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
            <p className="text-xl font-bold">
                ${vehicle.pricePerDay}
                <span className="text-sm font-normal text-muted-foreground">/day</span>
            </p>
            <Button variant="default" className="bg-primary hover:bg-primary/90 text-primary-foreground group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                View Details
            </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
