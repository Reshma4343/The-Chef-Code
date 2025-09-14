import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

interface FiltersProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  vegOnly: boolean;
  onVegOnlyChange: (vegOnly: boolean) => void;
}

const categories = ['ALL', 'STARTER', 'MAIN COURSE', 'SIDES', 'DESSERT'];

export const Filters = ({
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegOnly,
  onVegOnlyChange,
}: FiltersProps) => {
  return (
    <div className="bg-card p-6 rounded-lg shadow-warm mb-8">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Search Bar */}
        <div className="relative w-full lg:flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for dishes..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 bg-background border-border focus:ring-primary"
          />
        </div>
        
        {/* Veg Only Toggle */}
        <div className="flex items-center space-x-3">
          <Label htmlFor="veg-only" className="text-sm font-medium text-foreground whitespace-nowrap">
            Veg Only
          </Label>
          <Switch
            id="veg-only"
            checked={vegOnly}
            onCheckedChange={onVegOnlyChange}
          />
        </div>
      </div>
      
      {/* Category Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start">
        {categories.map((category) => (
          <Button
            key={category}
            onClick={() => onCategoryChange(category)}
            variant={activeCategory === category ? "default" : "outline"}
            className={`
              transition-all duration-200 font-semibold text-sm
              ${activeCategory === category
                ? 'bg-gradient-warm text-primary-foreground shadow-warm'
                : 'hover:bg-accent hover:text-accent-foreground'
              }
            `}
          >
            {category === 'ALL' ? 'All Items' : category.toLowerCase().replace(/\b\w/g, l => l.toUpperCase())}
          </Button>
        ))}
      </div>
    </div>
  );
};