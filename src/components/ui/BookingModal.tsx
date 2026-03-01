'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar as CalendarIcon, MapPin, Clock } from 'lucide-react';
import { useBookingStore } from '@/store/useBookingStore';

const CATEGORIES = ['hair', 'skin', 'bridal', 'nails', 'makeup'];
const TIMES = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM'];

export default function BookingModal() {
  const {
    isOpen, step, closeModal, nextStep, prevStep,
    selectedCategory, setCategory,
    selectedService, setService,
    selectedLocation, setLocation,
    selectedDate, setDate,
    selectedTime, setTime,
    reset,
    locations, services, isFetching, isSubmitting, submitBooking
  } = useBookingStore();

  const [dates] = useState<Date[]>(() =>
    Array.from({ length: 14 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i + 1); // Start from tomorrow
      return d;
    })
  );
  const [isSuccess, setIsSuccess] = useState(false);

  const handleClose = () => {
    closeModal();
    setTimeout(() => {
      reset();
      setIsSuccess(false);
    }, 300);
  };

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const email = formData.get('email') as string;
    const notes = formData.get('notes') as string;

    const result = await submitBooking({ name, phone, email, notes });
    if (result.success) {
      setIsSuccess(true);
    } else {
      alert(result.error);
    }
  };

  const getDayName = (date: Date) => date.toLocaleDateString('en-US', { weekday: 'short' });
  const getDayNumber = (date: Date) => date.getDate();
  const getMonthName = (date: Date) => date.toLocaleDateString('en-US', { month: 'short' });

  return (
    <AnimatePresence>
    { isOpen && (
      <div className= "fixed inset-0 z-[100] flex items-start justify-center pt-8 md:pt-16 px-4 pb-8 overflow-y-auto" >
      {/* Backdrop */ }
    < motion.div
  initial = {{ opacity: 0 }
}
animate = {{ opacity: 1 }}
exit = {{ opacity: 0 }}
onClick = { handleClose }
className = "fixed inset-0 bg-mocha-500/60 backdrop-blur-sm"
  />

  {/* Modal Panel */ }
  < motion.div
initial = {{ opacity: 0, y: 60, scale: 0.95 }}
animate = {{ opacity: 1, y: 0, scale: 1 }}
exit = {{ opacity: 0, scale: 0.95, y: 20 }}
className = "relative w-full max-w-2xl bg-warmwhite rounded-3xl shadow-2xl flex flex-col my-auto border border-champagne-300/30 overflow-hidden"
  >
  {/* Header */ }
  < div className = "flex items-center justify-between p-6 md:p-8 shrink-0" >
    <div>
    <h2 className="font-serif text-3xl md:text-4xl text-mocha-500 tracking-tight" >
      { isSuccess? 'Booking Confirmed': 'Book Your Session' }
      </h2>
{
  !isSuccess && (
    <p className="text-mocha-300 mt-2 font-light" >
      { step === 1 && 'Select your service & location'
}
{ step === 2 && 'Choose preferred date & time' }
{ step === 3 && 'Provide your contact details' }
</p>
                                )}
</div>
  < button
onClick = { handleClose }
className = "p-2 rounded-full hover:bg-mocha-100/50 text-mocha-400 transition-colors"
  >
  <X size={ 24 } />
    </button>
    </div>

{/* Progress Bar (if not success) */ }
{
  !isSuccess && (
    <div className="px-6 md:px-8 shrink-0" >
      <div className="flex gap-2 h-1 w-full bg-mocha-100 rounded-full overflow-hidden" >
        <motion.div 
                                        className="h-full bg-gold"
  initial = {{ width: '33%' }
}
animate = {{ width: `${(step / 3) * 100}%` }}
transition = {{ ease: "easeInOut" }}
                                    />
  </div>
  </div>
                        )}

{/* Scrollable Content Area */ }
<div className="p-6 md:p-8 overflow-y-auto max-h-[60vh]" >
{
  isSuccess?(
                                <div className = "flex flex-col items-center justify-center py-12 text-center animate-fade-up" >
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
  <svg className="w-10 h-10" fill = "none" viewBox = "0 0 24 24" stroke = "currentColor" >
    <path strokeLinecap="round" strokeLinejoin = "round" strokeWidth = { 2} d = "M5 13l4 4L19 7" />
      </svg>
      </div>
      < h3 className = "font-serif text-2xl text-mocha-500 mb-2" > We can & apos;t wait to see you! </h3>
        < p className = "text-mocha-300 max-w-sm mb-8" >
          Your booking has been received.You will receive a confirmation message shortly.
                                    </p>
            < button onClick = { handleClose } className = "btn-primary w-full max-w-xs" >
              Done
              </button>
              </div>
                            ) : (
  <>
  {/* STEP 1: Service & Location */ }
                                    {
  step === 1 && (
    <div className="space-y-8 animate-fade-in" >
      {/* Categories */ }
      < div className = "flex overflow-x-auto pb-2 scrollbar-hide gap-3" >
      {
        CATEGORIES.map(cat => (
          <button
                                                        key= { cat }
                                                        onClick = {() => setCategory(cat)}
  className = {`px-5 py-2.5 rounded-full capitalize whitespace-nowrap transition-colors border ${selectedCategory === cat
    ? 'bg-mocha-500 text-white border-mocha-500'
    : 'bg-transparent text-mocha-400 border-champagne-300 hover:border-mocha-300'
    }`
}
                                                    >
  { cat }
  </button>
                                                ))}
</div>

{/* Services Grid */ }
<div className="space-y-3" >
  <h3 className="font-medium text-mocha-400 text-sm uppercase tracking-wider" > Select Service </h3>
    < div className = "grid sm:grid-cols-2 gap-3" >
    {
      services.filter(s => s.category === selectedCategory).map(service => (
        <button
                                                            key= { service.id }
                                                            onClick = {() => setService(service.id)}
className = {`text-left p-4 rounded-xl border transition-all ${selectedService === service.id
  ? 'border-gold bg-gold/5 ring-1 ring-gold/50'
  : 'border-champagne-300 hover:border-gold/50 hover:bg-white/50 bg-transparent'
  }`}
                                                        >
  <div className="flex justify-between items-start mb-2" >
    <h4 className="font-serif text-lg text-mocha-500" > { service.name } </h4>
{
  service.slots_remaining < 5 && (
    <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium whitespace-nowrap ml-2" >
                                                                        🔥 { service.slots_remaining } left
    </span>
                                                                )
}
</div>
  < div className = "text-sm text-mocha-300 flex items-center justify-between mt-4" >
    <span>{ service.duration_minutes } min </span>
      < span className = "font-medium text-mocha-400" > Rs { service.price_min.toLocaleString() } </span>
        </div>
        </button>
                                                    ))}
</div>
  </div>

{/* Locations */ }
<div className="space-y-3" >
  <h3 className="font-medium text-mocha-400 text-sm uppercase tracking-wider mt-6" > Select Location </h3>
    < div className = "grid gap-3" >
    {
      locations.map(loc => (
        <button
                                                            key= { loc.id }
                                                            onClick = {() => setLocation(loc.id)}
className = {`text-left p-4 rounded-xl border flex items-center gap-4 transition-all ${selectedLocation === loc.id
  ? 'border-gold bg-gold/5 ring-1 ring-gold/50'
  : 'border-champagne-300 hover:border-gold/50 hover:bg-white/50 bg-transparent'
  }`}
                                                        >
  <div className={
  `p-3 rounded-full ${selectedLocation === loc.id ? 'bg-gold text-white' : 'bg-mocha-100 text-mocha-400'
    }`
}>
  <MapPin size={ 20 } />
    </div>
    < div >
    <h4 className="font-medium text-mocha-500" > { loc.name } </h4>
      < p className = "text-sm text-mocha-300 mt-1" > { loc.address } </p>
        </div>
        </button>
                                                    ))}
</div>
  </div>
  </div>
                                    )}

{/* STEP 2: Date & Time */ }
{
  step === 2 && (
    <div className="space-y-8 animate-fade-in" >
      {/* Dates */ }
      < div className = "space-y-3" >
        <h3 className="font-medium text-mocha-400 text-sm uppercase tracking-wider" > Select Date </h3>
          < div className = "flex overflow-x-auto pb-4 pt-1 scrollbar-hide gap-3" >
          {
            dates.map((date, i) => {
              const isSelected = selectedDate?.toDateString() === date.toDateString();
              return (
                <button
                                                                key= { i }
              onClick = {() => setDate(date)
            }
                                                                className = {`flex flex-col items-center justify-center min-w-[72px] h-24 rounded-2xl border transition-all ${isSelected
                ? 'border-gold bg-gold text-white shadow-gold scale-105'
                : 'border-champagne-300 bg-white/50 text-mocha-400 hover:border-gold/50'
                }`}
            >
            <span className="text-xs uppercase font-medium opacity-80 mb-1" > { getDayName(date) } </span>
              < span className = "font-serif text-2xl" > { getDayNumber(date) } </span>
                < span className = "text-[10px] uppercase mt-1 opacity-80" > { getMonthName(date) } </span>
                  </button>
                                                        );
})}
</div>
  </div>

{/* Times */ }
{
  selectedDate && (
    <div className="space-y-3 animate-fade-in" >
      <h3 className="font-medium text-mocha-400 text-sm uppercase tracking-wider flex items-center gap-2" >
        <Clock size={ 16 } /> Available Times
          </h3>
          < div className = "grid grid-cols-3 sm:grid-cols-4 gap-3" >
          {
            TIMES.map(time => (
              <button
                                                                key= { time }
                                                                onClick = {() => setTime(time)}
  className = {`py-3 px-2 rounded-xl text-sm transition-all border ${selectedTime === time
    ? 'bg-mocha-500 text-white border-mocha-500'
    : 'border-champagne-300 bg-transparent text-mocha-400 hover:border-mocha-300 hover:bg-white/50'
    }`
}
                                                            >
  { time }
  </button>
                                                        ))}
</div>
  </div>
                                            )}
</div>
                                    )}

{/* STEP 3: Contact Details */ }
{
  step === 3 && (
    <form id="booking-form" onSubmit = { handleConfirm } className = "space-y-6 animate-fade-in" >
      <div>
      <input 
                                                    type="text"
  name = "name"
  required
  placeholder = "Full Name *"
  className = "w-full bg-transparent border-b-2 border-champagne-300 focus:border-gold py-3 px-1 outline-none transition-colors text-mocha-500 placeholder:text-mocha-200"
    />
    </div>
    < div >
    <input 
                                                    type="tel"
  name = "phone"
  required
  placeholder = "Phone Number *"
  className = "w-full bg-transparent border-b-2 border-champagne-300 focus:border-gold py-3 px-1 outline-none transition-colors text-mocha-500 placeholder:text-mocha-200"
    />
    </div>
    < div >
    <input 
                                                    type="email"
  name = "email"
  placeholder = "Email Address (Optional)"
  className = "w-full bg-transparent border-b-2 border-champagne-300 focus:border-gold py-3 px-1 outline-none transition-colors text-mocha-500 placeholder:text-mocha-200"
    />
    </div>
    < div >
    <textarea 
                                                    name="notes"
  placeholder = "Any special requests or notes? (Optional)"
  rows = { 3}
  className = "w-full bg-transparent border-b-2 border-champagne-300 focus:border-gold py-3 px-1 outline-none transition-colors text-mocha-500 placeholder:text-mocha-200 resize-none"
    />
    </div>
    </form>
                                    )
}
</>
                            )}
</div>

{/* Footer / Actions */ }
{
  !isSuccess && (
    <div className="p-6 md:p-8 shrink-0 bg-white/50 backdrop-blur-md border-t border-champagne-200" >
      <div className="flex items-center gap-4" >
        { step > 1 && (
          <button 
                                            onClick={ prevStep }
  className = "px-6 py-4 rounded-xl text-mocha-400 font-medium hover:bg-mocha-100 transition-colors"
    >
    Back
    </button>
                                    )
}

{
  step < 3 ? (
    <button 
                                            onClick= { nextStep }
                                            disabled = {
                                                (step === 1 && (!selectedService || !selectedLocation)) ||
    (step === 2 && (!selectedDate || !selectedTime))
}
className = "flex-1 btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
  >
  Continue
  </button>
                                    ) : (
  <button 
                                            type= "submit"
form = "booking-form"
disabled = { isSubmitting }
className = "flex-1 btn-primary py-4 flex items-center justify-center disabled:opacity-70"
  >
{
  isSubmitting?(
                                                <div className = "w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            ): (
      'Confirm Booking'
    )
}
  </button>
                                    )}
</div>

{
  step === 1 && (
    <div className="mt-4 text-center" >
      <a 
                                            href="https://wa.me/923001234567"
  target = "_blank"
  rel = "noreferrer"
  className = "text-sm text-mocha-300 hover:text-gold transition-colors underline underline-offset-4"
    >
    Or book directly via WhatsApp
      </a>
      </div>
                                )
}
</div>
                        )}
</motion.div>
  </div>
            )}
</AnimatePresence>
    );
}
