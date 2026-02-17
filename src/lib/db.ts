
// This is a simulated database using local constants for now.
// In a real app, this might read from a JSON file or database.

export const PRODUCTS = [
    { id: 1, name: 'Adire Clutch', price: 25000, oldPrice: 28000, sale: true, image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&h=600&fit=crop&q=80', category: 'Bags', description: "Handcrafted Adire clutch with traditional indigo patterns." },
    { id: 2, name: 'Kente Tote', price: 35000, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop&q=80', category: 'Bags', description: "Spacious tote made from authentic Kente cloth." },
    { id: 3, name: 'Ankara Crossbody', price: 42000, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop&q=80', category: 'Bags', description: "Versatile crossbody bag with vibrant Ankara prints." },
    { id: 4, name: 'Indigo Shoulder Bag', price: 28000, oldPrice: 38000, sale: true, image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&h=600&fit=crop&q=80', category: 'Bags', description: "Stylish shoulder bag featuring deep indigo dyed fabric." },
    { id: 5, name: 'Lagos Woven Tote', price: 32000, image: 'https://images.unsplash.com/photo-1623849602217-7f189a681e7c?w=600&h=600&fit=crop&q=80', category: 'Bags', description: "Woven tote bag inspired by the bustling markets of Lagos." },
    { id: 6, name: 'Textile Messenger', price: 40000, image: 'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=600&h=600&fit=crop&q=80', category: 'Bags', description: "Durable messenger bag with unique textile patterns." },
    { id: 7, name: 'Braided Hobo', price: 29000, oldPrice: 45000, sale: true, image: 'https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=600&h=600&fit=crop&q=80', category: 'Bags', description: "Bohemian style hobo bag with braided details." },
    { id: 8, name: 'Heritage Leather Satchel', price: 55000, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop&q=80', category: 'Bags', description: "Premium leather satchel with heritage African design elements." },
];

export async function getProducts() {
    return PRODUCTS;
}

export async function getProductById(id: number) {
    return PRODUCTS.find(p => p.id === id);
}

// Simple in-memory user store (reset on restart, but good enough for demo)
let users: any[] = [];

export async function createUser(user: any) {
    users.push(user);
    return user;
}

export async function findUser(email: string) {
    return users.find(u => u.email === email);
}
