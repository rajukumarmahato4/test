export interface Room {
  id: number;
  title: string;
  price: number;
  location: string;
  area: string;
  type: string;
  badge?: string;
  verified: boolean;
  rating: number;
  ratingCount: number;
  amenities: string[];
  description: string;
  landlordId: number;
  available: boolean;
  negotiable: boolean;
  sqft?: number;
}

export const rooms: Room[] = [
  {
    id: 1, title: "1BHK flat near Civil Mall", price: 8500,
    location: "New Baneshwor, Kathmandu", area: "New Baneshwor", type: "1BHK", badge: "New",
    verified: true, rating: 4.2, ratingCount: 18, amenities: ["WiFi", "Parking", "Furnished"],
    description: "A well-maintained 1BHK flat located 5 minutes from Civil Mall. Bright and airy with great natural light. Includes a modern kitchen, attached bathroom, and a small balcony with city views. Ideal for a working professional or a young couple.",
    landlordId: 1, available: true, negotiable: false, sqft: 450,
  },
  {
    id: 2, title: "Spacious 1BHK with balcony near Kupondole", price: 12000,
    location: "Kupondole, Lalitpur", area: "Patan", type: "1BHK", badge: "Featured",
    verified: true, rating: 5.0, ratingCount: 42, amenities: ["WiFi", "AC", "Water Heater", "Balcony", "Kitchen"],
    description: "Stunning 1BHK flat with a beautiful balcony overlooking Kupondole. Top-floor apartment with excellent views, brand new appliances, and high-speed fiber internet. Close to Patan Durbar Square, international restaurants, and excellent transport links.",
    landlordId: 2, available: true, negotiable: true, sqft: 560,
  },
  {
    id: 3, title: "Single room with meals, Lagankhel", price: 6000,
    location: "Lagankhel, Lalitpur", area: "Lagankhel", type: "Single", badge: "Best Value",
    verified: true, rating: 4.7, ratingCount: 31, amenities: ["WiFi", "Meals", "Laundry", "Water Heater"],
    description: "Cozy single room in a family home. Dal bhat with sabji (lunch and dinner) included in the rent. Perfect for students. The room is quiet, well-furnished, and the host family is very friendly and helpful.",
    landlordId: 3, available: true, negotiable: false, sqft: 160,
  },
  {
    id: 4, title: "2BHK flat near Tribhuvan University", price: 15000,
    location: "Kirtipur, Kathmandu", area: "Kirtipur", type: "2BHK",
    verified: true, rating: 4.4, ratingCount: 12, amenities: ["WiFi", "Parking", "Kitchen", "Balcony"],
    description: "Modern 2BHK flat ideal for two working professionals or a small family. Just 10 minutes from TU campus by local bus. Spacious living room, fully equipped kitchen, and two good-sized bedrooms with ample storage.",
    landlordId: 4, available: true, negotiable: true, sqft: 720,
  },
  {
    id: 5, title: "Studio apartment, Thamel", price: 18000,
    location: "Thamel, Kathmandu", area: "Thamel", type: "Studio", badge: "New",
    verified: false, rating: 3.9, ratingCount: 7, amenities: ["WiFi", "AC", "Furnished"],
    description: "Modern studio apartment in the heart of Thamel. Fully furnished with a kitchenette, dedicated workspace, and fast fiber internet. Great for expats, digital nomads, and short-term stays.",
    landlordId: 1, available: true, negotiable: false, sqft: 320,
  },
  {
    id: 6, title: "Shared room near Koteshwor", price: 4500,
    location: "Koteshwor, Kathmandu", area: "Koteshwor", type: "Shared",
    verified: true, rating: 4.1, ratingCount: 22, amenities: ["WiFi", "Water Heater"],
    description: "Affordable shared room in a clean flat with two other young professionals. Safe, quiet neighborhood with excellent bus connectivity to major areas. Shared kitchen and bathrooms maintained to a high standard.",
    landlordId: 2, available: true, negotiable: false, sqft: 180,
  },
  {
    id: 7, title: "Furnished 1BHK with mountain view", price: 11500,
    location: "Suryabinayak, Bhaktapur", area: "Suryabinayak", type: "1BHK",
    verified: true, rating: 4.8, ratingCount: 29, amenities: ["WiFi", "Furnished", "Parking", "Balcony"],
    description: "Stunning mountain view from this fully furnished 1BHK. The balcony is perfect for morning tea. Quiet location with easy highway access — only 25 minutes to Kathmandu. New construction with 24/7 security.",
    landlordId: 3, available: true, negotiable: true, sqft: 490,
  },
  {
    id: 8, title: "Premium 2BHK in Sanepa", price: 22000,
    location: "Sanepa, Lalitpur", area: "Sanepa", type: "2BHK", badge: "Featured",
    verified: true, rating: 4.9, ratingCount: 38, amenities: ["WiFi", "AC", "Water Heater", "Kitchen", "Parking", "Balcony"],
    description: "Premium top-floor 2BHK in upscale Sanepa. Brand new appliances, designer interiors, and a spectacular terrace. 24/7 security, covered parking, and dedicated generator backup. Walking distance to UN offices and international schools.",
    landlordId: 4, available: true, negotiable: false, sqft: 880,
  },
];

export interface Landlord {
  id: number; name: string; initials: string; verified: boolean;
  responseTime: string; responseRate: number; rating: number;
  ratingCount: number; listings: number; memberSince: string; about: string;
}

export const landlords: Landlord[] = [
  { id: 1, name: "Mohan KC", initials: "MK", verified: true, responseTime: "~1 hour", responseRate: 92, rating: 4.7, ratingCount: 34, listings: 3, memberSince: "January 2022", about: "I've been renting rooms in Kathmandu for 5+ years. I believe in transparent pricing and maintaining well-maintained properties. All my listings have real photos and accurate descriptions — no surprises on moving day." },
  { id: 2, name: "Sunita Sharma", initials: "SS", verified: true, responseTime: "~2 hours", responseRate: 87, rating: 4.5, ratingCount: 22, listings: 2, memberSince: "March 2023", about: "Professional landlord with properties in Lalitpur and Koteshwor. I prioritize tenant comfort and am always available for maintenance issues. Quick to respond and flexible on move-in dates." },
  { id: 3, name: "Ramesh Thapa", initials: "RT", verified: true, responseTime: "~3 hours", responseRate: 78, rating: 4.6, ratingCount: 18, listings: 4, memberSince: "June 2021", about: "Family-owned properties offering a homely environment. We serve home-cooked meals for students and young professionals. Our tenants feel like family — many have stayed for 2+ years." },
  { id: 4, name: "Puja Adhikari", initials: "PA", verified: false, responseTime: "~5 hours", responseRate: 65, rating: 4.2, ratingCount: 8, listings: 2, memberSince: "September 2024", about: "New to RoomRent Nepal but experienced in managing quality properties in Kirtipur and Sanepa. Currently completing the verification process. Happy to provide references from existing tenants." },
];

export interface ChatMessage {
  id: number; text: string; sent: boolean; time: string; read?: boolean;
}

export interface Conversation {
  id: number; landlordId: number; roomId: number;
  messages: ChatMessage[]; unread: number; lastMessage: string; lastTime: string;
}

export const conversations: Conversation[] = [
  {
    id: 1, landlordId: 1, roomId: 2, unread: 2,
    lastMessage: "Sure, you can visit tomorrow at 4pm", lastTime: "2h ago",
    messages: [
      { id: 1, text: "Hi, I'm interested in your room in Lalitpur. Is it still available?", sent: true, time: "Yesterday, 2:30 PM" },
      { id: 2, text: "Yes, it's available! When would you like to visit?", sent: false, time: "Yesterday, 3:15 PM" },
      { id: 3, text: "Can I visit this weekend? Saturday afternoon works best for me.", sent: true, time: "Yesterday, 3:20 PM" },
      { id: 4, text: "Sure, you can visit tomorrow at 4pm", sent: false, time: "2h ago", read: true },
    ],
  },
  {
    id: 2, landlordId: 3, roomId: 3, unread: 0,
    lastMessage: "Dal bhat + sabji twice a day", lastTime: "1d ago",
    messages: [
      { id: 1, text: "What kind of meals are included in the rent?", sent: true, time: "1d ago, 10:00 AM" },
      { id: 2, text: "Dal bhat + sabji twice a day", sent: false, time: "1d ago, 11:30 AM" },
    ],
  },
  {
    id: 3, landlordId: 2, roomId: 6, unread: 1,
    lastMessage: "We have parking for 2 bikes and 1 car", lastTime: "3d ago",
    messages: [
      { id: 1, text: "Is there parking available near the flat?", sent: true, time: "3d ago, 9:00 AM" },
      { id: 2, text: "We have parking for 2 bikes and 1 car", sent: false, time: "3d ago, 10:15 AM" },
    ],
  },
];

export const testimonials = [
  { id: 1, name: "Priya Shrestha", initials: "PS", rating: 5, text: "Found my dream flat in Patan within a week. The verified badge gave me confidence, and the landlord was exactly as responsive as listed. No hidden fees, no scams.", location: "Renter in Lalitpur" },
  { id: 2, name: "Aakash Tamang", initials: "AT", rating: 5, text: "As a student from Dharan, I was nervous about finding a room in Kathmandu. RoomRent Nepal made it easy — the in-app chat meant I never had to share my phone number.", location: "Student in Kathmandu" },
  { id: 3, name: "Nisha Gurung", initials: "NG", rating: 4, text: "I've used multiple rental platforms but this is the most trustworthy. The real photo requirement is a game-changer — what you see is actually what you get.", location: "Working professional in Lalitpur" },
];
