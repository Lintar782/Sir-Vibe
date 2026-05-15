import { useState } from "react";
import { Users, Mail, Phone, MoreVertical, Trash2, UserPlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalSpent: number;
  visits: number;
}

const INITIAL_MEMBERS: Member[] = [
  { id: "1", name: "Alex Rivera", email: "alex@example.com", phone: "+1 234 567 890", totalSpent: 1250, visits: 12 },
  { id: "2", name: "Sarah Jenkins", email: "sarah@example.com", phone: "+1 234 567 891", totalSpent: 840, visits: 8 },
  { id: "3", name: "Mike Thompson", email: "mike@example.com", phone: "+1 234 567 892", totalSpent: 2100, visits: 24 },
];

export default function CustomersPage() {
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  const handleAddMember = () => {
    if (!formData.name || !formData.email) {
      toast.error("Please fill in required fields");
      return;
    }
    const newMember: Member = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      totalSpent: 0,
      visits: 0,
    };
    setMembers([newMember, ...members]);
    toast.success(`Welcome ${newMember.name} to Sir Vibe!`);
    setIsModalOpen(false);
    setFormData({ name: "", email: "", phone: "" });
  };

  const handleDeleteMember = (id: string) => {
    if (window.confirm("Are you sure you want to remove this member?")) {
      setMembers(members.filter(m => m.id !== id));
      toast.success("Member removed");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">Customers</h1>
        <Button className="gap-2" onClick={() => setIsModalOpen(true)}>
          <UserPlus size={18} /> New Member
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((customer) => (
          <Card key={customer.id} className="hover:border-primary/50 transition-colors bg-card/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg border border-primary/20">
                  {customer.name[0]}
                </div>
                <div>
                  <CardTitle className="text-lg">{customer.name}</CardTitle>
                  <p className="text-xs text-muted-foreground">ID: #CUST-{customer.id.slice(0, 4).toUpperCase()}</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon"><MoreVertical size={18} /></Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem 
                    className="text-destructive focus:bg-destructive/10 focus:text-destructive gap-2 cursor-pointer"
                    onClick={() => handleDeleteMember(customer.id)}
                  >
                    <Trash2 size={14} /> Remove Member
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2"><Mail size={14} /> {customer.email}</div>
                <div className="flex items-center gap-2"><Phone size={14} /> {customer.phone}</div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Total Spent</p>
                  <p className="font-bold text-primary">${customer.totalSpent.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Visits</p>
                  <p className="font-bold">{customer.visits}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* New Member Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Member</DialogTitle>
            <DialogDescription>Create a new loyalty account for your customer.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Full Name</label>
              <Input 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                placeholder="Jane Doe" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email Address</label>
              <Input 
                type="email" 
                value={formData.email} 
                onChange={(e) => setFormData({...formData, email: e.target.value})} 
                placeholder="jane@example.com" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone Number</label>
              <Input 
                value={formData.phone} 
                onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                placeholder="+62 812..." 
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={handleAddMember}>Create Account</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
