import { useState, useMemo } from "react";
import { Search, Grid3X3, List, RotateCcw, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Product, Category, categories, products } from "@/data/posData";

interface ProductGridProps {
  isLocked: boolean;
  onProductClick: (product: Product) => void;
}

export function ProductGrid({ isLocked, onProductClick }: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const selectedCategory = useMemo(() => 
    categories.find(c => c.id === selectedCategoryId),
    [selectedCategoryId]
  );

  const filteredProducts = useMemo(() => {
    // First filter out products without images
    let filtered = products.filter(p => p.image && p.image.trim() !== '');
    
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (selectedCategoryId) {
      filtered = filtered.filter(p => p.categoryId === selectedCategoryId);
    }
    
    if (selectedSubCategoryId) {
      filtered = filtered.filter(p => p.subCategoryId === selectedSubCategoryId);
    }
    
    return filtered;
  }, [searchQuery, selectedCategoryId, selectedSubCategoryId]);

  const handleCategoryClick = (categoryId: string | null) => {
    setSelectedCategoryId(categoryId);
    setSelectedSubCategoryId(null);
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategoryId(null);
    setSelectedSubCategoryId(null);
  };

  if (isLocked) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <ShoppingCart className="h-8 w-8 text-muted-foreground" />
        </div>
        <p className="text-base text-muted-foreground max-w-sm">
          Please select a customer and delivery location to view menu items.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Menu Navigation Container - White background block */}
      <div className="mx-4 mt-4 bg-card border border-border rounded-lg">
        {/* Search Bar */}
        <div className="p-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background"
            />
          </div>
        </div>

        {/* Category Navigation */}
        <div className="px-4">
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-2 pb-3">
              <Button
                variant={selectedCategoryId === null ? "default" : "outline"}
                size="sm"
                onClick={() => handleCategoryClick(null)}
                className="shrink-0"
              >
                Show All
              </Button>
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategoryId === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleCategoryClick(category.id)}
                  className="shrink-0"
                >
                  {category.name}
                </Button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>

        {/* Sub-Category Navigation */}
        {selectedCategory && (
          <div className="px-4 border-t border-border pt-3">
            <ScrollArea className="w-full whitespace-nowrap">
              <div className="flex gap-2 pb-3">
                <Button
                  variant={selectedSubCategoryId === null ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedSubCategoryId(null)}
                  className="shrink-0 h-7 text-xs"
                >
                  Show All
                </Button>
                {selectedCategory.subCategories.map((sub) => (
                  <Button
                    key={sub.id}
                    variant={selectedSubCategoryId === sub.id ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedSubCategoryId(sub.id)}
                    className="shrink-0 h-7 text-xs"
                  >
                    {sub.name}
                  </Button>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </div>
        )}

        {/* Action Bar */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-border">
        <Button variant="ghost" size="sm" onClick={handleReset} className="gap-1.5">
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </Button>
        <div className="flex items-center gap-1">
          <Button
            variant={viewMode === 'grid' ? "secondary" : "ghost"}
            size="icon"
            className="h-8 w-8"
            onClick={() => setViewMode('grid')}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? "secondary" : "ghost"}
            size="icon"
            className="h-8 w-8"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
          </div>
        </div>
      </div>

      {/* Product Grid/List */}
      <ScrollArea className="flex-1 p-4">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-sm text-muted-foreground">No items found</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {filteredProducts.map((product) => (
              <ProductListItem key={product.id} product={product} onClick={() => onProductClick(product)} />
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}

function ProductCard({ product, onClick }: { product: Product; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-lg border border-border bg-card overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="aspect-[4/3] relative overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        {/* Dietary Indicator */}
        <div className="absolute top-2 left-2">
          <span
            className={cn(
              "w-3 h-3 rounded-full block border-2 border-white shadow",
              product.isVeg ? "bg-success" : "bg-error"
            )}
          />
        </div>
      </div>
      <div className="p-2.5">
        <h3 className="text-sm font-medium text-foreground line-clamp-1">{product.name}</h3>
        <p className="text-sm font-semibold text-primary mt-1">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}

function ProductListItem({ product, onClick }: { product: Product; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card cursor-pointer hover:shadow-sm transition-shadow"
    >
      <div className="w-16 h-12 rounded overflow-hidden bg-muted shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "w-2.5 h-2.5 rounded-full shrink-0",
              product.isVeg ? "bg-success" : "bg-error"
            )}
          />
          <h3 className="text-sm font-medium text-foreground truncate">{product.name}</h3>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{product.description}</p>
      </div>
      <p className="text-sm font-semibold text-primary shrink-0">${product.price.toFixed(2)}</p>
    </div>
  );
}
