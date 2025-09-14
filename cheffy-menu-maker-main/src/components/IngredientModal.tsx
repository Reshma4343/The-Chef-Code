import { Dish } from "@/data/mockDishes";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface IngredientModalProps {
  dish: Dish | null;
  isOpen: boolean;
  onClose: () => void;
}

export const IngredientModal = ({ dish, isOpen, onClose }: IngredientModalProps) => {
  if (!dish) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-3">
          <DialogTitle className="text-2xl font-bold text-foreground">{dish.name}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {dish.description}
          </DialogDescription>
          <div className="flex gap-2">
            <Badge 
              variant={dish.type === 'VEG' ? 'default' : 'destructive'}
              className={dish.type === 'VEG' ? 'bg-success text-success-foreground' : ''}
            >
              {dish.type}
            </Badge>
            <Badge variant="outline">{dish.mealType}</Badge>
          </div>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-lg">
            <img 
              src={dish.image} 
              alt={dish.name} 
              className="w-full h-64 object-cover" 
            />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-3 text-foreground">Ingredients</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dish.ingredients.map((ingredient, index) => (
                <div 
                  key={index} 
                  className="flex justify-between items-center p-3 bg-accent rounded-md"
                >
                  <span className="font-medium text-accent-foreground capitalize">
                    {ingredient.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {ingredient.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};