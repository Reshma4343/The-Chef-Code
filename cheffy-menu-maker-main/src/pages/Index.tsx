import { useState } from "react";
import { dishes, Dish } from "@/data/mockDishes";
import { DishCard } from "@/components/DishCard";
import { Filters } from "@/components/Filters";
import { IngredientModal } from "@/components/IngredientModal";
import { SelectedDishesBar } from "@/components/SelectedDishesBar";
import { ChefHat, Utensils } from "lucide-react";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState<Dish[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDish, setCurrentDish] = useState<Dish | null>(null);

  const handleAddDish = (dish: Dish) => {
    setSelectedDishes((prev) => [...prev, dish]);
  };

  const handleRemoveDish = (dishId: number) => {
    setSelectedDishes((prev) => prev.filter((d) => d.id !== dishId));
  };

  const handleViewIngredients = (dish: Dish) => {
    setCurrentDish(dish);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentDish(null);
  };

  // Filtering logic
  const filteredDishes = dishes
    .filter((dish) => {
      // Category filter
      if (selectedCategory !== 'ALL' && dish.mealType !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchTerm && !dish.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      // Veg-only filter
      if (vegOnly && dish.type !== 'VEG') {
        return false;
      }
      return true;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <ChefHat className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              The Chefkart
            </h1>
            <Utensils className="w-8 h-8 text-primary" />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Create the perfect party menu with our curated selection of delicious dishes. 
            Browse, filter, and select your favorites for an unforgettable feast!
          </p>
        </header>

        {/* Filters */}
        <Filters
          activeCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          vegOnly={vegOnly}
          onVegOnlyChange={setVegOnly}
        />

        {/* Selected Dishes Bar */}
        <SelectedDishesBar
          selectedDishes={selectedDishes}
          onRemoveDish={handleRemoveDish}
        />

        {/* Dish Grid */}
        <main>
          {filteredDishes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
              {filteredDishes.map((dish) => (
                <DishCard
                  key={dish.id}
                  dish={dish}
                  onAddDish={handleAddDish}
                  onRemoveDish={handleRemoveDish}
                  isSelected={selectedDishes.some((d) => d.id === dish.id)}
                  onViewIngredients={handleViewIngredients}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No dishes found</h3>
              <p className="text-muted-foreground">
                Try adjusting your filters or search term to discover more delicious options.
              </p>
            </div>
          )}
        </main>

        {/* Ingredient Modal */}
        <IngredientModal
          dish={currentDish}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </div>
  );
};

export default Index;
