import { useState, useMemo } from "react";
import { 
  Search, 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  CreditCard, 
  Banknote,
  Package
} from "lucide-react";
import { useCartStore, Product } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "react-hot-toast";

// Dummy Data
const MOCK_PRODUCTS: Product[] = [
  { id: "1", name: "Classic Espresso", price: 3.5, category: "Coffee", sku: "CF-001", stock: 50 },
  { id: "2", name: "Cappuccino", price: 4.2, category: "Coffee", sku: "CF-002", stock: 30 },
  { id: "3", name: "Blueberry Muffin", price: 2.8, category: "Pastry", sku: "PS-001", stock: 15 },
  { id: "4", name: "Croissant", price: 2.5, category: "Pastry", sku: "PS-002", stock: 20 },
  { id: "5", name: "Iced Latte", price: 4.5, category: "Coffee", sku: "CF-003", stock: 25 },
  { id: "6", name: "Avocado Toast", price: 8.5, category: "Food", sku: "FD-001", stock: 10 },
];

export default function POSPage() {
  const [search, setSearch] = useState("");
  const { items, addItem, updateQuantity, total, clearCart } = useCartStore();

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) || 
      p.sku.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error("Cart is empty!");
      return;
    }
    toast.success("Transaction Processed!");
    clearCart();
  };

  return (
    <div className="h-full flex overflow-hidden bg-background">
      {/* Product Panel (Left) */}
      <div className="flex-1 flex flex-col p-4 overflow-hidden">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search products or scan barcode... (F1)" 
            className="pl-10 h-12 bg-card text-lg border-border/50"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
          />
        </div>

        <div className="flex-1 overflow-y-auto grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
          {filteredProducts.map((product) => (
            <Card 
              key={product.id} 
              className="cursor-pointer hover:border-primary transition-colors group flex flex-col"
              onClick={() => addItem(product)}
            >
              <div className="aspect-square bg-secondary/50 flex items-center justify-center rounded-t-xl group-hover:bg-primary/5 transition-colors">
                <Package className="text-muted-foreground/30 group-hover:text-primary/30" size={48} />
              </div>
              <CardContent className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-sm font-bold truncate">{product.name}</div>
                  <div className="text-xs text-muted-foreground uppercase">{product.sku}</div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-primary font-bold">${product.price.toFixed(2)}</div>
                  <div className="text-[10px] text-muted-foreground bg-muted px-1.5 rounded">Qty: {product.stock}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Cart Panel (Right) */}
      <div className="w-[400px] bg-card border-l border-border flex flex-col shadow-2xl">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg">
            <ShoppingCart size={20} className="text-primary" />
            Current Order
          </div>
          <Button variant="ghost" size="icon" onClick={clearCart} className="text-muted-foreground hover:text-destructive">
            <Trash2 size={20} />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground text-center space-y-2 opacity-50">
              <ShoppingCart size={48} />
              <p>Cart is empty</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 group">
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{item.name}</div>
                  <div className="text-xs text-muted-foreground">${item.price.toFixed(2)} / unit</div>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8 rounded-lg"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus size={14} />
                  </Button>
                  <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8 rounded-lg"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus size={14} />
                  </Button>
                </div>
                <div className="text-sm font-bold w-16 text-right">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Summary */}
        <div className="p-6 border-t border-border bg-secondary/20 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Subtotal</span>
              <span>${total().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Tax (0%)</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between text-xl font-black pt-2 border-t border-border/50">
              <span>Total</span>
              <span className="text-primary">${total().toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="h-12 gap-2">
              <Banknote size={18} /> Cash
            </Button>
            <Button variant="outline" className="h-12 gap-2">
              <CreditCard size={18} /> Card
            </Button>
          </div>
          
          <Button 
            className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20"
            onClick={handleCheckout}
            disabled={items.length === 0}
          >
            PROCESS PAYMENT
          </Button>
        </div>
      </div>
    </div>
  );
}
