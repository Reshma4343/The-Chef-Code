export interface Ingredient {
  name: string;
  quantity: string;
}

export interface Dish {
  id: number;
  name: string;
  description: string;
  image: string;
  mealType: 'STARTER' | 'MAIN COURSE' | 'SIDES' | 'DESSERT';
  type: 'VEG' | 'NON-VEG';
  ingredients: Ingredient[];
}

export const dishes: Dish[] = [
  {
    id: 1,
    name: "Kadhai Paneer",
    description: "Paneer cubes in a rich, spicy onion-tomato gravy with onions and bell peppers.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop&crop=center",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "200g" },
      { name: "Onion", quantity: "2 large" },
      { name: "Capsicum", quantity: "1 large" },
      { name: "Tomato Puree", quantity: "1 cup" }
    ]
  },
  {
    id: 2,
    name: "Chicken Tikka",
    description: "Succulent chicken pieces marinated in spices and yogurt, grilled to perfection.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop&crop=center",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken Breast", quantity: "500g" },
      { name: "Yogurt", quantity: "1 cup" },
      { name: "Ginger-Garlic Paste", quantity: "2 tbsp" },
      { name: "Spices Mix", quantity: "1 tbsp" }
    ]
  },
  {
    id: 3,
    name: "Dal Makhani",
    description: "Black lentils and kidney beans slow-cooked with butter, cream, and a blend of spices.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&crop=center",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Black Lentils", quantity: "1 cup" },
      { name: "Kidney Beans", quantity: "1/4 cup" },
      { name: "Butter", quantity: "2 tbsp" },
      { name: "Cream", quantity: "2 tbsp" }
    ]
  },
  {
    id: 4,
    name: "Spring Rolls",
    description: "Crispy fried rolls filled with a mix of stir-fried vegetables and noodles.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop&crop=center",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Spring Roll Wrappers", quantity: "10 sheets" },
      { name: "Cabbage", quantity: "1 cup" },
      { name: "Carrots", quantity: "1/2 cup" },
      { name: "Soy Sauce", quantity: "1 tbsp" }
    ]
  },
  {
    id: 5,
    name: "Garlic Naan",
    description: "Soft and fluffy flatbread topped with fresh garlic and cilantro.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop&crop=center",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "All-Purpose Flour", quantity: "2 cups" },
      { name: "Yeast", quantity: "1 tsp" },
      { name: "Garlic", quantity: "3 cloves" },
      { name: "Cilantro", quantity: "1/4 cup" }
    ]
  },
  {
    id: 6,
    name: "Gulab Jamun",
    description: "Deep-fried milk-solids dumplings soaked in a rose-flavored sugar syrup.",
    image: "https://images.unsplash.com/photo-1571167185146-f16676ab6bcd?w=400&h=300&fit=crop&crop=center",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Khoya (milk solids)", quantity: "1 cup" },
      { name: "Sugar", quantity: "1.5 cups" },
      { name: "Rose Water", quantity: "1 tsp" },
      { name: "Cardamom Powder", quantity: "1/2 tsp" }
    ]
  },
  {
    id: 7,
    name: "Butter Chicken",
    description: "Tender chicken pieces simmered in a creamy, buttery tomato gravy.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop&crop=center",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    ingredients: [
      { name: "Chicken", quantity: "500g" },
      { name: "Tomato Puree", quantity: "2 cups" },
      { name: "Butter", quantity: "1/2 cup" },
      { name: "Cream", quantity: "1/4 cup" }
    ]
  },
  {
    id: 8,
    name: "Vegetable Biryani",
    description: "Fragrant basmati rice cooked with a variety of vegetables and aromatic spices.",
    image: "https://images.unsplash.com/photo-1563379091339-03246f7b7311?w=400&h=300&fit=crop&crop=center",
    mealType: "MAIN COURSE",
    type: "VEG",
    ingredients: [
      { name: "Basmati Rice", quantity: "1 cup" },
      { name: "Mixed Vegetables", quantity: "1.5 cups" },
      { name: "Fried Onions", quantity: "1/2 cup" },
      { name: "Mint Leaves", quantity: "1/4 cup" }
    ]
  },
  {
    id: 9,
    name: "Tandoori Prawns",
    description: "Jumbo prawns marinated in a spicy tandoori masala and grilled in a clay oven.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&crop=center",
    mealType: "STARTER",
    type: "NON-VEG",
    ingredients: [
      { name: "Prawns", quantity: "300g" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Tandoori Masala", quantity: "2 tbsp" },
      { name: "Lemon Juice", quantity: "1 tbsp" }
    ]
  },
  {
    id: 10,
    name: "Rasmalai",
    description: "Soft cheese dumplings soaked in a rich, sweet, and creamy milk sauce.",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop&crop=center",
    mealType: "DESSERT",
    type: "VEG",
    ingredients: [
      { name: "Paneer", quantity: "150g" },
      { name: "Milk", quantity: "1 litre" },
      { name: "Sugar", quantity: "1 cup" },
      { name: "Saffron Strands", quantity: "a pinch" }
    ]
  },
  {
    id: 11,
    name: "Samosa",
    description: "Crispy triangular pastries filled with spiced potatoes and peas.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop&crop=center",
    mealType: "STARTER",
    type: "VEG",
    ingredients: [
      { name: "Potatoes", quantity: "3 large" },
      { name: "Green Peas", quantity: "1/2 cup" },
      { name: "Pastry Sheets", quantity: "10 pieces" },
      { name: "Cumin Seeds", quantity: "1 tsp" }
    ]
  },
  {
    id: 12,
    name: "Jeera Rice",
    description: "Aromatic basmati rice cooked with cumin seeds and ghee.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop&crop=center",
    mealType: "SIDES",
    type: "VEG",
    ingredients: [
      { name: "Basmati Rice", quantity: "1 cup" },
      { name: "Cumin Seeds", quantity: "1 tsp" },
      { name: "Ghee", quantity: "2 tbsp" },
      { name: "Bay Leaves", quantity: "2 pieces" }
    ]
  }
];