import { Dish } from "@/data/mockDishes";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface DishCardProps {
  dish: Dish;
  onAddDish: (dish: Dish) => void;
  onRemoveDish: (dishId: number) => void;
  isSelected: boolean;
  onViewIngredients: (dish: Dish) => void;
}

export const DishCard = ({ dish, onAddDish, onRemoveDish, isSelected, onViewIngredients }: DishCardProps) => {
  return (
    <Card className="w-80 hover:shadow-elevated transition-all duration-300 transform hover:-translate-y-1 bg-card">
      <div className="relative overflow-hidden rounded-t-lg">
        <img 
          src={dish.image} 
          alt={dish.name} 
          className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105" 
        />
        <div className="absolute top-3 right-3">
          <Badge 
            variant={dish.type === 'VEG' ? 'default' : 'destructive'}
            className={dish.type === 'VEG' ? 'bg-success text-success-foreground' : ''}
          >
            {dish.type}
          </Badge>
        </div>
      </div>
      
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-bold text-foreground">{dish.name}</CardTitle>
        <CardDescription className="text-sm text-muted-foreground line-clamp-2">
          {dish.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex justify-between items-center">
          <Badge variant="outline" className="text-xs">
            {dish.mealType}
          </Badge>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewIngredients(dish)}
            className="text-primary hover:text-primary hover:bg-primary/10 text-xs"
          >
            View Ingredients
          </Button>
        </div>
      </CardContent>
      
      <CardFooter className="pt-2">
        <Button
          onClick={() => (isSelected ? onRemoveDish(dish.id) : onAddDish(dish))}
          className={`w-full font-semibold transition-all duration-200 ${
            isSelected 
              ? 'bg-destructive hover:bg-destructive/90 text-destructive-foreground' 
              : 'bg-gradient-warm hover:shadow-warm'
          }`}
        >
          {isSelected ? 'Remove from Party' : 'Add to Party'}
        </Button>
      </CardFooter>
    </Card>
  );
};