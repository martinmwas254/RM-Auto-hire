import { vehicles } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Users, Gauge, Fuel, Cog, CalendarDays, CheckCircle } from 'lucide-react';
import BookingForm from '@/components/booking-form';

export async function generateStaticParams() {
  return vehicles.map((vehicle) => ({
    id: vehicle.id,
  }));
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const vehicle = vehicles.find((v) => v.id === params.id);
  if (!vehicle) {
    return {
      title: 'Not Found',
    };
  }
  return {
    title: `${vehicle.make} ${vehicle.model}`,
  };
}


export default function VehicleDetailPage({ params }: { params: { id: string } }) {
  const vehicle = vehicles.find(v => v.id === params.id);

  if (!vehicle) {
    notFound();
  }

  const specs = [
    { icon: Users, label: 'Seats', value: vehicle.seats },
    { icon: Cog, label: 'Transmission', value: vehicle.transmission },
    { icon: Fuel, label: 'Fuel Type', value: vehicle.fuel },
    { icon: Gauge, label: 'Year', value: vehicle.year },
  ];

  return (
    <div className="container mx-auto max-w-6xl py-8 px-4 md:px-6">
      <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
        <div className="md:col-span-3">
          <div className="relative aspect-[3/2] rounded-lg overflow-hidden shadow-lg">
            <Image
              src={vehicle.image.url}
              alt={`${vehicle.make} ${vehicle.model}`}
              fill
              className="object-cover"
              data-ai-hint={vehicle.image.hint}
              sizes="(max-width: 768px) 100vw, 60vw"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold text-primary">{vehicle.make}</p>
              <h1 className="text-3xl lg:text-4xl font-headline font-bold">{vehicle.model}</h1>
            </div>
            <Badge variant="secondary" className="text-lg">{vehicle.type}</Badge>
          </div>
          <p className="text-muted-foreground mt-4">{vehicle.description}</p>
          
          <Separator className="my-6" />

          <div className="grid grid-cols-2 gap-4 text-sm">
            {specs.map(spec => (
              <div key={spec.label} className="flex items-center gap-2">
                <spec.icon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">{spec.label}</p>
                  <p className="font-semibold">{spec.value}</p>
                </div>
              </div>
            ))}
          </div>

          <Separator className="my-6" />
          
          <Card className="bg-secondary/20">
            <CardHeader>
              <CardTitle className="font-headline text-lg">Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {vehicle.features.map(feature => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 md:relative md:mt-8 bg-card/95 backdrop-blur-sm border-t md:border-none p-4 md:p-0">
        <BookingForm vehicle={vehicle} />
      </div>
    </div>
  );
}
