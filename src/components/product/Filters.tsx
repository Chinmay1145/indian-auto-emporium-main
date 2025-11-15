
import React, { useState } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { categories, brands, formatPrice } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface FiltersProps {
  minPrice: number;
  maxPrice: number;
  selectedCategories: string[];
  selectedBrands: string[];
  onPriceChange: (min: number, max: number) => void;
  onCategoryChange: (category: string) => void;
  onBrandChange: (brand: string) => void;
  onResetFilters: () => void;
}

const Filters: React.FC<FiltersProps> = ({
  minPrice,
  maxPrice,
  selectedCategories,
  selectedBrands,
  onPriceChange,
  onCategoryChange,
  onBrandChange,
  onResetFilters,
}) => {
  const [priceRange, setPriceRange] = useState<[number, number]>([minPrice, maxPrice]);
  const [isOpenPriceFilter, setIsOpenPriceFilter] = useState(true);
  const [isOpenCategoryFilter, setIsOpenCategoryFilter] = useState(true);
  
  const handlePriceChange = (values: number[]) => {
    setPriceRange([values[0], values[1]]);
  };

  const handlePriceChangeComplete = () => {
    onPriceChange(priceRange[0], priceRange[1]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        <Button variant="outline" size="sm" onClick={onResetFilters}>
          Reset All
        </Button>
      </div>

      <Collapsible 
        open={isOpenPriceFilter} 
        onOpenChange={setIsOpenPriceFilter}
      >
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2">
          <h3 className="font-medium">Price Range</h3>
          {isOpenPriceFilter ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 pb-2">
          <div className="space-y-6">
            <Slider
              defaultValue={[minPrice, maxPrice]}
              min={0}
              max={350000000}
              step={1000000}
              value={priceRange}
              onValueChange={handlePriceChange}
              onValueCommit={handlePriceChangeComplete}
              className="py-4"
            />
            <div className="flex items-center justify-between">
              <span>{formatPrice(priceRange[0])}</span>
              <span>{formatPrice(priceRange[1])}</span>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
      
      <Collapsible 
        open={isOpenCategoryFilter} 
        onOpenChange={setIsOpenCategoryFilter}
      >
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2">
          <h3 className="font-medium">Categories</h3>
          {isOpenCategoryFilter ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category.id}
                variant={selectedCategories.includes(category.name) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => onCategoryChange(category.name)}
              >
                {category.name}
              </Badge>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
      
      <div>
        <h3 className="font-medium mb-4">Brands</h3>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-between">
              <span>Select Brands</span>
              <ChevronDown className="h-4 w-4 ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 max-h-60 overflow-auto">
            {brands.map((brand) => (
              <DropdownMenuCheckboxItem
                key={brand.id}
                checked={selectedBrands.includes(brand.name)}
                onCheckedChange={() => onBrandChange(brand.name)}
              >
                {brand.name}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        
        {selectedBrands.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {selectedBrands.map((brand) => (
              <Badge key={brand} className="py-1">
                {brand}
                <button
                  className="ml-2 text-xs"
                  onClick={() => onBrandChange(brand)}
                >
                  ×
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Filters;
