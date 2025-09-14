import { Dish } from "@/data/mockDishes";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, X } from "lucide-react";

interface SelectedDishesBarProps {
  selectedDishes: Dish[];
  onRemoveDish: (dishId: number) => void;
}

export const SelectedDishesBar = ({ selectedDishes, onRemoveDish }: SelectedDishesBarProps) => {
  if (selectedDishes.length === 0) {
    return (
      <Card className="p-4 mb-8 bg-muted/50">
        <div className="flex items-center justify-center text-muted-foreground">
          <ShoppingCart className="w-5 h-5 mr-2" />
          <span>No items selected for your party yet. Browse and add your favorites!</span>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4 mb-8 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-primary" />
          <span className="font-semibold text-foreground">
            Party Menu ({selectedDishes.length} item{selectedDishes.length !== 1 ? 's' : ''})
          </span>
        </div>
        
        <div className="flex flex-wrap gap-2 max-w-2xl">
          {selectedDishes.map((dish) => (
            <Badge 
              key={dish.id} 
              variant="secondary" 
              className="flex items-center gap-1 pr-1 bg-primary/10 text-primary hover:bg-primary/20"
            >
              <span className="text-sm">{dish.name}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemoveDish(dish.id)}
                className="h-4 w-4 p-0 hover:bg-destructive/20 hover:text-destructive"
              >
                <X className="w-3 h-3" />
              </Button>
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
};