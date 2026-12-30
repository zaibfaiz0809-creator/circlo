// Sample data for the demo. Supabase replaces this in a later milestone.
export const categories = ["Books & study", "Electronics", "Fashion", "Hostel & lifestyle", "Sports & fitness", "Music & hobbies", "Other essentials"];
export const cities = ["All India", "Vellore", "Chennai", "Bengaluru", "Kochi", "Pune", "Delhi"];
export type Item = { id: number; title: string; price: number; per?: "day" | "week" | "month"; deposit?: number; category: string; condition: "New" | "Like new" | "Used"; city: string; seller: string; about: string; popular?: boolean };
// Listed newest first
export const items: Item[] = [
 { id: 1, title: "Scientific calculator", price: 650, category: "Electronics", condition: "Like new", city: "Vellore", seller: "Ananya", about: "One semester old, with cover.", popular: true },
 { id: 2, title: "Acoustic guitar", price: 300, per: "week", deposit: 1500, category: "Music & hobbies", condition: "Used", city: "Bengaluru", seller: "Rahul", about: "Bag included. Return with all strings intact." },
 { id: 3, title: "Data structures textbook", price: 280, category: "Books & study", condition: "Used", city: "Kochi", seller: "Fathima", about: "Some pencil notes in the margins.", popular: true },
 { id: 4, title: "Study table lamp", price: 350, category: "Hostel & lifestyle", condition: "Like new", city: "Chennai", seller: "Karthik", about: "Three brightness levels, USB powered." },
 { id: 5, title: "DSLR camera", price: 500, per: "day", deposit: 5000, category: "Electronics", condition: "Used", city: "Pune", seller: "Sneha", about: "18-55 mm lens and one battery. ID check at pickup.", popular: true },
 { id: 6, title: "Badminton racket pair", price: 900, category: "Sports & fitness", condition: "New", city: "Vellore", seller: "Arjun", about: "Unused gift, still wrapped." },
 { id: 7, title: "Lab coat, size M", price: 200, category: "Fashion", condition: "Like new", city: "Delhi", seller: "Meera", about: "Washed and ready to wear." },
 { id: 8, title: "Electric kettle", price: 250, per: "month", deposit: 300, category: "Other essentials", condition: "Used", city: "Vellore", seller: "Vikram", about: "1.5 litre. Check your hostel rules first." },
];
