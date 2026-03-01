import { create } from 'zustand';
import { createClient } from '@/lib/supabase/client';

export interface Location {
    id: string;
    name: string;
    address: string;
    city: string;
    phone: string | null;
    whatsapp: string | null;
    google_maps_url: string | null;
    is_active: boolean;
}

export interface Service {
    id: string;
    name: string;
    category: string;
    description: string | null;
    duration_minutes: number;
    price_min: number;
    price_max: number | null;
    is_popular: boolean;
    slots_remaining: number;
    image_url: string | null;
}

interface BookingState {
    isOpen: boolean;
    step: number;
    selectedCategory: string;
    selectedService: string | null;
    selectedLocation: string | null;
    selectedDate: Date | null;
    selectedTime: string | null;

    locations: Location[];
    services: Service[];
    isFetching: boolean;
    isSubmitting: boolean;
    hasFetched: boolean;

    openModal: () => void;
    closeModal: () => void;
    nextStep: () => void;
    prevStep: () => void;
    setCategory: (category: string) => void;
    setService: (id: string) => void;
    setLocation: (id: string) => void;
    setDate: (date: Date) => void;
    setTime: (time: string) => void;
    reset: () => void;

    fetchData: () => Promise<void>;
    submitBooking: (details: { name: string; phone: string; email?: string; notes?: string }) => Promise<{ success: boolean; error?: string }>;
}

export const useBookingStore = create<BookingState>((set, get) => ({
    isOpen: false,
    step: 1,
    selectedCategory: 'hair',
    selectedService: null,
    selectedLocation: null,
    selectedDate: null,
    selectedTime: null,

    locations: [],
    services: [],
    isFetching: false,
    isSubmitting: false,
    hasFetched: false,

    openModal: () => {
        set({ isOpen: true });
        // Auto fetch if not fetched yet
        if (!get().hasFetched) {
            get().fetchData();
        }
    },
    closeModal: () => set({ isOpen: false, step: 1 }),
    nextStep: () => set((state) => ({ step: state.step + 1 })),
    prevStep: () => set((state) => ({ step: Math.max(1, state.step - 1) })),

    setCategory: (category) => set({ selectedCategory: category, selectedService: null }),
    setService: (id) => set({ selectedService: id }),
    setLocation: (id) => set({ selectedLocation: id }),
    setDate: (date) => set({ selectedDate: date, selectedTime: null }),
    setTime: (time) => set({ selectedTime: time }),

    reset: () => set({
        step: 1,
        selectedCategory: get().selectedCategory,
        selectedService: null,
        selectedLocation: null,
        selectedDate: null,
        selectedTime: null
    }),

    fetchData: async () => {
        set({ isFetching: true });
        try {
            const supabase = createClient();

            const [locationsRes, servicesRes] = await Promise.all([
                supabase.from('locations').select('*').eq('is_active', true).order('name', { ascending: true }),
                supabase.from('services').select('*').order('category', { ascending: true }).order('name', { ascending: true })
            ]);

            if (locationsRes.error) throw locationsRes.error;
            if (servicesRes.error) throw servicesRes.error;

            set({
                locations: locationsRes.data as Location[],
                services: servicesRes.data as Service[],
                hasFetched: true
            });
        } catch (error) {
            console.error("Error fetching booking data:", error);
        } finally {
            set({ isFetching: false });
        }
    },

    submitBooking: async (details) => {
        const { selectedService, selectedLocation, selectedDate, selectedTime } = get();

        if (!selectedService || !selectedLocation || !selectedDate || !selectedTime) {
            return { success: false, error: 'Missing booking details' };
        }

        set({ isSubmitting: true });

        try {
            const supabase = createClient();

            // Format time and date for postgres
            // Date is a JS Date object, time is string like "10:30 AM"
            // Convert time to 24h format for Postgres TIME type
            const timeObj = new Date(`1970-01-01 ${selectedTime}`);
            const timeString = timeObj.toTimeString().split(' ')[0]; // "10:30:00"
            const dateString = selectedDate.toISOString().split('T')[0];

            const { error } = await supabase.from('bookings').insert({
                customer_name: details.name,
                customer_phone: details.phone,
                customer_email: details.email || null,
                notes: details.notes || null,
                service_id: selectedService,
                location_id: selectedLocation,
                booking_date: dateString,
                booking_time: timeString,
                status: 'pending'
            });

            if (error) throw error;

            return { success: true };
        } catch (error) {
            console.error("Error submitting booking:", error);
            const message = error instanceof Error ? error.message : 'Failed to submit booking';
            return { success: false, error: message };
        } finally {
            set({ isSubmitting: false });
        }
    }
}));
