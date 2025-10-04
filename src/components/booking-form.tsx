'use client';

import { useState } from 'react';
import { format, differenceInCalendarDays } from 'date-fns';
import { Calendar as CalendarIcon, MessageCircle } from 'lucide-react';
import { DateRange } from 'react-day-picker';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import type { Vehicle } from '@/lib/data';

export default function BookingForm({ vehicle }: { vehicle: Vehicle }) {
  const [date, setDate] = useState<DateRange | undefined>();

  const numberOfDays = date?.from && date?.to ? differenceInCalendarDays(date.to, date.from) + 1 : 0;
  const estimatedCost = numberOfDays * vehicle.pricePerDay;

  const handleWhatsAppBooking = () => {
    const phoneNumber = '+254713554487'; // Replace with your WhatsApp number
    let message = `Hi! I'd like to book the ${vehicle.make} ${vehicle.model}.`;
    if (date?.from) {
      message += `\n\nFrom: ${format(date.from, 'PPP')}`;
      if (date.to) {
        message += `\nTo: ${format(date.to, 'PPP')}`;
        message += `\n\nFor an estimated cost of $${estimatedCost}.`;
      }
    } else {
        message += `\n\nI'd like to inquire about its availability.`
    }

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex-grow w-full flex flex-col sm:flex-row items-center gap-4">
                <Popover>
                <PopoverTrigger asChild>
                    <Button
                    id="date"
                    variant={'outline'}
                    className={cn(
                        'w-full sm:w-[300px] justify-start text-left font-normal',
                        !date && 'text-muted-foreground'
                    )}
                    >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date?.from ? (
                        date.to ? (
                        <>
                            {format(date.from, 'LLL dd, y')} -{' '}
                            {format(date.to, 'LLL dd, y')}
                        </>
                        ) : (
                        format(date.from, 'LLL dd, y')
                        )
                    ) : (
                        <span>Pick a date range</span>
                    )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={date?.from}
                    selected={date}
                    onSelect={setDate}
                    numberOfMonths={2}
                    disabled={{ before: new Date() }}
                    />
                </PopoverContent>
                </Popover>

                <div className='flex items-baseline gap-4'>
                    <p className="text-2xl font-bold">
                        ${vehicle.pricePerDay}
                        <span className="text-base font-normal text-muted-foreground">/day</span>
                    </p>
                    {estimatedCost > 0 && (
                        <div className="text-right">
                             <p className="text-muted-foreground text-sm">Est. Total ({numberOfDays} {numberOfDays > 1 ? 'days' : 'day'})</p>
                             <p className="text-2xl font-bold text-primary">${estimatedCost}</p>
                        </div>
                    )}
                </div>
            </div>
            
            <Button
                size="lg"
                className="w-full md:w-auto bg-green-500 hover:bg-green-600 text-white shadow-lg"
                onClick={handleWhatsAppBooking}
            >
                <MessageCircle className="mr-2 h-5 w-5" />
                Book on WhatsApp
            </Button>
        </div>
    </div>
  );
}
