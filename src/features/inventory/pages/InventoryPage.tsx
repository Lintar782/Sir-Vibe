import { useState } from "react";
import { Package, AlertTriangle, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";

const INITIAL_INVENTORY = [
  { id: "1", name: "Coffee Beans (Arabica)", stock: 5, unit: "kg" },
  { id: "2", name: "Paper Cups 12oz", stock: 1200, unit: "pcs" },
  { id: "3", name: "Milk (Full Cream)", stock: 12, unit: "liters" },
  { id: "4", name: "Sugar Packets", stock: 5000, unit: "pcs" },
];

export default function InventoryPage() {
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);

  const handleRestock = (id: string) => {
    setInventory(prev => prev.map(item => {
      if (item.id === id) {
        const increment = item.unit === 'pcs' ? 100 : 5;
        toast.success(`Restocked ${item.name} (+${increment} ${item.unit})`);
        return { ...item, stock: item.stock + increment };
      }
      return item;
    }));
  };

  const criticalItems = inventory.filter(i => (i.unit === 'kg' || i.unit === 'liters' ? i.stock < 10 : i.stock < 500));

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">Inventory</h1>
        <Button className="gap-2" onClick={() => toast.success("Opening Supply Order portal...")}>
          <Package size={18} /> Order Supplies
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className={`${criticalItems.length > 0 ? "bg-rose-500/10 border-rose-500/20" : "bg-emerald-500/10 border-emerald-500/20"}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${criticalItems.length > 0 ? "text-rose-500" : "text-emerald-500"}`}>
                  {criticalItems.length > 0 ? "Critical Stock" : "Stock Levels Healthy"}
                </p>
                <h3 className="text-2xl font-bold">{criticalItems.length} Items</h3>
              </div>
              <AlertTriangle className={criticalItems.length > 0 ? "text-rose-500" : "text-emerald-500"} size={32} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Stock Levels</CardTitle></CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground">
              <tr>
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Current Stock</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inventory.map((item) => {
                const isCritical = (item.unit === 'kg' || item.unit === 'liters' ? item.stock < 10 : item.stock < 500);
                return (
                  <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium">{item.name}</td>
                    <td className="px-6 py-4">{item.stock} {item.unit}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] uppercase font-bold ${
                        isCritical ? 'bg-rose-500/20 text-rose-500' : 'bg-emerald-500/20 text-emerald-500'
                      }`}>
                        {isCritical ? 'Low Stock' : 'Good'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="gap-1 text-primary hover:bg-primary/10"
                        onClick={() => handleRestock(item.id)}
                      >
                        Restock <ArrowUpRight size={14} />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
