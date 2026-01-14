import { useState, useMemo } from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Customer, DeliveryLocation, customers as initialCustomers } from "@/data/posData";
import { cn } from "@/lib/utils";

interface CustomerSelectorProps {
  selectedCustomerId: string | null;
  selectedLocationId: string | null;
  onCustomerChange: (customerId: string | null) => void;
  onLocationChange: (locationId: string | null) => void;
  isCustomerLocked?: boolean;
  isLocationLocked?: boolean;
  onUnlockCustomer?: () => void;
  onUnlockLocation?: () => void;
  highlightCustomer?: boolean;
  highlightLocation?: boolean;
}

export function CustomerSelector({
  selectedCustomerId,
  selectedLocationId,
  onCustomerChange,
  onLocationChange,
  isCustomerLocked = false,
  isLocationLocked = false,
  onUnlockCustomer,
  onUnlockLocation,
  highlightCustomer = false,
  highlightLocation = false,
}: CustomerSelectorProps) {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [customerSearch, setCustomerSearch] = useState("");
  const [locationSearch, setLocationSearch] = useState("");
  const [showNewCustomerModal, setShowNewCustomerModal] = useState(false);
  const [showNewLocationModal, setShowNewLocationModal] = useState(false);
  
  // New customer form
  const [newCustomerName, setNewCustomerName] = useState("");
  const [newCustomerPhone, setNewCustomerPhone] = useState("");
  const [newCustomerEmail, setNewCustomerEmail] = useState("");
  const [newCustomerCompany, setNewCustomerCompany] = useState("");
  
  // New location form
  const [newLocationName, setNewLocationName] = useState("");
  const [newLocationAddress, setNewLocationAddress] = useState("");
  const [newLocationCity, setNewLocationCity] = useState("");
  const [newLocationState, setNewLocationState] = useState("");
  const [newLocationPostalCode, setNewLocationPostalCode] = useState("");
  const [newLocationLandmark, setNewLocationLandmark] = useState("");

  const selectedCustomer = useMemo(() => 
    customers.find(c => c.id === selectedCustomerId),
    [customers, selectedCustomerId]
  );

  const filteredCustomers = useMemo(() => 
    customers.filter(c => 
      c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
      c.phone.includes(customerSearch) ||
      c.email?.toLowerCase().includes(customerSearch.toLowerCase()) ||
      c.company?.toLowerCase().includes(customerSearch.toLowerCase())
    ),
    [customers, customerSearch]
  );

  const filteredLocations = useMemo(() => 
    selectedCustomer?.locations.filter(l =>
      l.name.toLowerCase().includes(locationSearch.toLowerCase()) ||
      l.address.toLowerCase().includes(locationSearch.toLowerCase()) ||
      l.city.toLowerCase().includes(locationSearch.toLowerCase()) ||
      l.postalCode.includes(locationSearch)
    ) || [],
    [selectedCustomer, locationSearch]
  );

  const handleAddCustomer = () => {
    if (!newCustomerName.trim() || !newCustomerPhone.trim()) return;
    
    const newCustomer: Customer = {
      id: `cust-${Date.now()}`,
      name: newCustomerName.trim(),
      phone: newCustomerPhone.trim(),
      email: newCustomerEmail.trim() || undefined,
      company: newCustomerCompany.trim() || undefined,
      locations: [],
    };
    
    setCustomers(prev => [...prev, newCustomer]);
    onCustomerChange(newCustomer.id);
    onLocationChange(null);
    setShowNewCustomerModal(false);
    setNewCustomerName("");
    setNewCustomerPhone("");
    setNewCustomerEmail("");
    setNewCustomerCompany("");
  };

  const handleAddLocation = () => {
    if (!selectedCustomerId || !newLocationName.trim() || !newLocationAddress.trim() || !newLocationCity.trim() || !newLocationState.trim() || !newLocationPostalCode.trim()) return;
    
    const newLocation: DeliveryLocation = {
      id: `loc-${Date.now()}`,
      name: newLocationName.trim(),
      address: newLocationAddress.trim(),
      city: newLocationCity.trim(),
      state: newLocationState.trim(),
      postalCode: newLocationPostalCode.trim(),
      landmark: newLocationLandmark.trim() || undefined,
    };
    
    setCustomers(prev => prev.map(c => 
      c.id === selectedCustomerId 
        ? { ...c, locations: [...c.locations, newLocation] }
        : c
    ));
    onLocationChange(newLocation.id);
    setShowNewLocationModal(false);
    setNewLocationName("");
    setNewLocationAddress("");
    setNewLocationCity("");
    setNewLocationState("");
    setNewLocationPostalCode("");
    setNewLocationLandmark("");
  };

  const handleCustomerChange = (customerId: string) => {
    onCustomerChange(customerId);
    onLocationChange(null);
    setLocationSearch("");
  };

  const getCustomerInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="p-4 bg-card border-b border-border">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Customer Selection */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-medium text-muted-foreground">Customer</Label>
            <button
              type="button"
              onClick={() => setShowNewCustomerModal(true)}
              className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
              Add New
            </button>
          </div>
          <Select value={selectedCustomerId || ""} onValueChange={handleCustomerChange}>
            <SelectTrigger className={cn(
              "w-full bg-background h-10 transition-all duration-300",
              highlightCustomer && "ring-2 ring-purple-400 ring-offset-1 border-purple-400"
            )}>
              {selectedCustomer ? (
                <div className="flex items-center gap-2 min-w-0">
                  <Avatar className="h-6 w-6 shrink-0">
                    <AvatarImage src={selectedCustomer.avatar} alt={selectedCustomer.name} />
                    <AvatarFallback className="text-xs bg-primary/10 text-primary">
                      {getCustomerInitials(selectedCustomer.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm truncate">
                    <span className="font-medium">{selectedCustomer.name}</span>
                    <span className="text-muted-foreground"> | {selectedCustomer.phone}{selectedCustomer.email ? `, ${selectedCustomer.email}` : ''}</span>
                  </span>
                </div>
              ) : (
                <SelectValue placeholder="Select Customer" />
              )}
            </SelectTrigger>
            <SelectContent className="bg-popover max-h-80">
              <div className="p-2 sticky top-0 bg-popover z-10">
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search customers..."
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    className="pl-8 h-8 text-sm"
                  />
                </div>
              </div>
              {filteredCustomers.map((customer) => (
                <SelectItem key={customer.id} value={customer.id} className="p-0">
                  <div className="flex items-start gap-3 p-2 w-full">
                    <Avatar className="h-10 w-10 shrink-0">
                      <AvatarImage src={customer.avatar} alt={customer.name} />
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">
                        {getCustomerInitials(customer.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-medium text-foreground">{customer.name}</span>
                      {customer.email && (
                        <span className="text-xs text-muted-foreground truncate">{customer.email}</span>
                      )}
                      {customer.company && (
                        <span className="text-xs text-muted-foreground truncate">{customer.company}</span>
                      )}
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Location Selection */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-medium text-muted-foreground">Delivery Location</Label>
            <button
              type="button"
              onClick={() => setShowNewLocationModal(true)}
              disabled={!selectedCustomerId}
              className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="h-3.5 w-3.5" />
              Add New
            </button>
          </div>
          {(() => {
            const selectedLocation = selectedCustomer?.locations.find(l => l.id === selectedLocationId);
            return (
              <Select 
                value={selectedLocationId || ""} 
                onValueChange={onLocationChange}
                disabled={!selectedCustomerId}
              >
                <SelectTrigger className={cn(
                  "w-full bg-background h-10 transition-all duration-300",
                  highlightLocation && "ring-2 ring-purple-400 ring-offset-1 border-purple-400"
                )}>
                  {selectedLocation ? (
                    <span className="text-sm truncate">
                      <span className="font-medium">{selectedLocation.name}</span>
                      <span className="text-muted-foreground"> | {selectedLocation.postalCode}, {selectedLocation.address}, {selectedLocation.city}, {selectedLocation.state}</span>
                    </span>
                  ) : (
                    <SelectValue placeholder="Select Delivery Location" />
                  )}
                </SelectTrigger>
            <SelectContent className="bg-popover max-h-80">
              <div className="p-2 sticky top-0 bg-popover z-10">
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search locations..."
                    value={locationSearch}
                    onChange={(e) => setLocationSearch(e.target.value)}
                    className="pl-8 h-8 text-sm"
                  />
                </div>
              </div>
              {filteredLocations.map((location) => (
                <SelectItem key={location.id} value={location.id} className="p-0">
                  <div className="flex flex-col gap-0.5 p-2 w-full">
                    <span className="text-sm font-semibold text-foreground">{location.name}</span>
                    <span className="text-xs text-muted-foreground">{location.address}</span>
                    <span className="text-xs text-muted-foreground">
                      {location.city}, {location.state} {location.postalCode}
                    </span>
                  </div>
                </SelectItem>
              ))}
              </SelectContent>
            </Select>
            );
          })()}
        </div>
      </div>

      {/* New Customer Modal */}
      <Dialog open={showNewCustomerModal} onOpenChange={setShowNewCustomerModal}>
        <DialogContent className="sm:max-w-md bg-card">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">New Customer</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="customer-name" className="text-sm font-medium">Name *</Label>
              <Input
                id="customer-name"
                value={newCustomerName}
                onChange={(e) => setNewCustomerName(e.target.value)}
                placeholder="Enter customer name"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="customer-phone" className="text-sm font-medium">Phone *</Label>
              <Input
                id="customer-phone"
                value={newCustomerPhone}
                onChange={(e) => setNewCustomerPhone(e.target.value)}
                placeholder="Enter phone number"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="customer-email" className="text-sm font-medium">Email (Optional)</Label>
              <Input
                id="customer-email"
                type="email"
                value={newCustomerEmail}
                onChange={(e) => setNewCustomerEmail(e.target.value)}
                placeholder="Enter email address"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="customer-company" className="text-sm font-medium">Company (Optional)</Label>
              <Input
                id="customer-company"
                value={newCustomerCompany}
                onChange={(e) => setNewCustomerCompany(e.target.value)}
                placeholder="Enter company name"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowNewCustomerModal(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddCustomer}
              disabled={!newCustomerName.trim() || !newCustomerPhone.trim()}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* New Location Modal */}
      <Dialog open={showNewLocationModal} onOpenChange={setShowNewLocationModal}>
        <DialogContent className="sm:max-w-md bg-card">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">New Delivery Location</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="location-name" className="text-sm font-medium">Location Name *</Label>
              <Input
                id="location-name"
                value={newLocationName}
                onChange={(e) => setNewLocationName(e.target.value)}
                placeholder="e.g., Home, Office"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="location-address" className="text-sm font-medium">Address *</Label>
              <Input
                id="location-address"
                value={newLocationAddress}
                onChange={(e) => setNewLocationAddress(e.target.value)}
                placeholder="Street address"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-2">
                <Label htmlFor="location-city" className="text-sm font-medium">City *</Label>
                <Input
                  id="location-city"
                  value={newLocationCity}
                  onChange={(e) => setNewLocationCity(e.target.value)}
                  placeholder="City"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="location-state" className="text-sm font-medium">State *</Label>
                <Input
                  id="location-state"
                  value={newLocationState}
                  onChange={(e) => setNewLocationState(e.target.value)}
                  placeholder="State"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="location-postal" className="text-sm font-medium">Postal Code *</Label>
              <Input
                id="location-postal"
                value={newLocationPostalCode}
                onChange={(e) => setNewLocationPostalCode(e.target.value)}
                placeholder="ZIP Code"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="location-landmark" className="text-sm font-medium">Landmark (Optional)</Label>
              <Input
                id="location-landmark"
                value={newLocationLandmark}
                onChange={(e) => setNewLocationLandmark(e.target.value)}
                placeholder="Nearby landmark"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowNewLocationModal(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddLocation}
              disabled={!newLocationName.trim() || !newLocationAddress.trim() || !newLocationCity.trim() || !newLocationState.trim() || !newLocationPostalCode.trim()}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
