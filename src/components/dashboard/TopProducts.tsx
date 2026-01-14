import { Package } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { topProducts } from "@/data/mockData";

export function TopProducts() {
  return (
    <Card className="border-border bg-card shadow-card">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-foreground">
          Top Products
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {topProducts.map((product) => (
          <div key={product.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Package className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {product.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {product.sales} sold
                  </p>
                </div>
              </div>
              <span className="text-sm font-semibold text-foreground">
                ${product.revenue.toLocaleString()}
              </span>
            </div>
            <Progress 
              value={product.progress} 
              className="h-1.5 bg-muted"
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
