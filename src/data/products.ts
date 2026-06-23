export interface Product {
  id: string;
  title: string;
  category: 'COFFEE' | 'GROCERIES';
  subCategory: string;
  price: string;
  unit: string;
  description: string;
  imageUrl: string;
  inStock: boolean;
  origin?: string;
  packaging?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    title: "Selaras Signature Arabica Blend",
    category: "COFFEE",
    subCategory: "Premium Coffee Beans",
    price: "230,000",
    unit: "/KG",
    description: "An elegant blend of West Java Preanger and Gayo Arabica beans. Medium-dark roast with notes of brown sugar, citrus acidity, and a smooth chocolate finish.",
    imageUrl: "https://images.unsplash.com/photo-1559056199-641a02830264?auto=format&fit=crop&q=80&w=600",
    inStock: true,
    origin: "Bogor & Aceh, Indonesia",
    packaging: "Resealable Foil Bag with Valve"
  },
  {
    id: "prod-2",
    title: "Bogor Local Fine Robusta roast",
    category: "COFFEE",
    subCategory: "Local Coffee Beans",
    price: "95,000",
    unit: "/KG",
    description: "High-quality robusta grown locally in Bogor heights. Bold flavor profile with thick crema, heavy body, and notes of roasted peanuts and dark cocoa.",
    imageUrl: "https://images.unsplash.com/photo-1580933079451-9545b072ff37?auto=format&fit=crop&q=80&w=600",
    inStock: true,
    origin: "Bogor, West Java",
    packaging: "Degassing Valve Bag"
  },
  {
    id: "prod-3",
    title: "Single Origin West Java Preanger",
    category: "COFFEE",
    subCategory: "Micro-Lot Coffee Beans",
    price: "275,000",
    unit: "/KG",
    description: "Hand-picked, fully washed single origin arabica. Featuring sweet honey undertones, complex floral aroma, and a refined tea-like body.",
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600",
    inStock: true,
    origin: "Preanger Highland, West Java",
    packaging: "Resealable Zipper Bag"
  },
  {
    id: "prod-4",
    title: "Golden Shoestring French Fries",
    category: "GROCERIES",
    subCategory: "Frozen Food Starters",
    price: "47,000",
    unit: "/KG",
    description: "Super crispy shoestring cut French Fries. Imported premium variety engineered for supreme crunch recovery, perfect for cafe menu starters.",
    imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600",
    inStock: true,
    packaging: "1KG Pack (Bulk Carton Available)"
  },
  {
    id: "prod-5",
    title: "Selaras Classic Vanilla Café Syrup",
    category: "GROCERIES",
    subCategory: "Specialty Liquid Syrups",
    price: "115,000",
    unit: "/Bot",
    description: "A highly concentrated premium cafe syrup with intense bourbon vanilla pods flavor. Mixes seamlessly into both espresso drinks and non-coffee mixes.",
    imageUrl: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600",
    inStock: true,
    packaging: "750ml Recyclable Plastic Bottle"
  },
  {
    id: "prod-6",
    title: "Selaras Sweet Caramel Drizzle Sauce",
    category: "GROCERIES",
    subCategory: "Specialty Liquid Syrups",
    price: "120,000",
    unit: "/Bot",
    description: "Rich, gooey authentic caramel drizzle. Exceptional viscosity designed specifically for cold foam toppings, cup walls art, and dessert garnishes.",
    imageUrl: "https://images.unsplash.com/photo-1608228079906-4a34780242b2?auto=format&fit=crop&q=80&w=600",
    inStock: true,
    packaging: "1.2KG Squeeze Bottle"
  },
  {
    id: "prod-7",
    title: "Uji Kyoto Premium Matcha Powder",
    category: "COFFEE",
    subCategory: "Beverage Base Ingredients",
    price: "340,000",
    unit: "/Pack",
    description: "Pure Japanese ceremonial grade matcha powder. Intense umami flavor, sweet vegetation scent, and vibrant emerald hue with 0% absolute sugar additives.",
    imageUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=600",
    inStock: true,
    packaging: "500g Sealed Moisture-Proof Foil"
  },
  {
    id: "prod-8",
    title: "Belgian Dark Cocoa Powder 100%",
    category: "GROCERIES",
    subCategory: "Beverage Base Ingredients",
    price: "135,000",
    unit: "/KG",
    description: "Alkalized cocoa powder with 22-24% fat content. Deep mahogany shade, intensely rich flavor, ideal for creating signature chocolate frappes or pastries.",
    imageUrl: "https://images.unsplash.com/photo-1600411832986-5a44d1659a1c?auto=format&fit=crop&q=80&w=600",
    inStock: true,
    packaging: "1KG Heavy-Duty Sealed Bag"
  },
  {
    id: "prod-9",
    title: "Café Barista Grade Oat Milk",
    category: "GROCERIES",
    subCategory: "Non-Dairy Alternatives",
    price: "42,000",
    unit: "/Ltr",
    description: "Rich, neutral-taste oat drink specifically formulated for barista foam steaming. Resists curdling and stretches into beautiful, silky latte microfoam.",
    imageUrl: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&q=80&w=600",
    inStock: true,
    packaging: "1 Liter Tetrapak"
  },
  {
    id: "prod-10",
    title: "Crushed Sweet Red Bean Paste",
    category: "GROCERIES",
    subCategory: "Desert & Beverage Toppings",
    price: "72,000",
    unit: "/Can",
    description: "Premium course-ground sweetened red bean tsubuan. A perfect ready-to-use topping for Asian matcha lattes, waffles, shaved ice, and sweet pastries.",
    imageUrl: "https://images.unsplash.com/photo-1582211594533-268f4f1edeb9?auto=format&fit=crop&q=80&w=600",
    inStock: false,
    packaging: "850g Sealed Can"
  },
  {
    id: "prod-11",
    title: "Palm Sugar Liquid Syrup (Gula Aren)",
    category: "COFFEE",
    subCategory: "Specialty Liquid Syrups",
    price: "60,000",
    unit: "/Bot",
    description: "100% natural organic liquid Gula Aren palm sugar. Clean viscosity with characteristic butterscotch notes, perfect for traditional Indonesian iced Kopi Susu.",
    imageUrl: "https://images.unsplash.com/photo-1616690710400-a16d5466a8c5?auto=format&fit=crop&q=80&w=600",
    inStock: true,
    packaging: "1 Liter Bottle"
  },
  {
    id: "prod-12",
    title: "Gourmet Savory Chicken Nuggets",
    category: "GROCERIES",
    subCategory: "Frozen Food Starters",
    price: "68,000",
    unit: "/Pack",
    description: "Premium breaded chicken breast nuggets. Crafted with fresh seasoned breast meat, crisp exterior texture, ready for deep fry catering uses.",
    imageUrl: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=600",
    inStock: true,
    packaging: "1KG Pack (Frozen)"
  }
];
