import { useState } from "react";
import { Save, Store, Globe, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "react-hot-toast";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [isLowStockAlertEnabled, setIsLowStockAlertEnabled] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.success("Configuration updated successfully!");
    }, 1000);
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-sm text-muted-foreground">Manage your store preferences and system configuration.</p>
        </div>
        <Button className="gap-2 min-w-[140px]" onClick={handleSave} disabled={isSaving}>
          {isSaving ? (
             <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
          ) : <><Save size={18} /> Save Changes</>}
        </Button>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary"><Store size={20} /> Store Identity</CardTitle>
            <CardDescription>Update how your store appears to customers and on receipts.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Legal Store Name</label>
                <Input defaultValue="Sir Vibe Coffee & Roastery" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Business Email</label>
                <Input defaultValue="support@sirvibe.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Physical Address</label>
              <Input defaultValue="Grand Indonesia, East Mall, Jakarta" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary"><Globe size={20} /> Localization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Currency Symbol</label>
                <Input defaultValue="$" className="font-mono" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Default Tax Rate (%)</label>
                <Input type="number" defaultValue="11" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary"><Bell size={20} /> System Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-xl border border-border/50">
              <div className="space-y-0.5">
                <p className="text-sm font-bold">Real-time Stock Alerts</p>
                <p className="text-xs text-muted-foreground max-w-[280px]">Automatically notify management when inventory levels fall below defined safety thresholds.</p>
              </div>
              
              {/* Custom Stateful Toggle */}
              <button 
                onClick={() => setIsLowStockAlertEnabled(!isLowStockAlertEnabled)}
                className={cn(
                  "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                  isLowStockAlertEnabled ? "bg-primary" : "bg-muted"
                )}
              >
                <span
                  className={cn(
                    "pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform",
                    isLowStockAlertEnabled ? "translate-x-5" : "translate-x-1"
                  )}
                />
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
