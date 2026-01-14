import { useState } from "react";
import { CreditCard, CheckCircle, XCircle, Clock, AlertCircle, ChevronDown, ChevronUp, Plus, Lock, Unlock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { Order } from "@/data/ordersData";

interface PaymentDetailsTabProps {
  order: Order;
}

interface SavedCard {
  id: string;
  cardType: string;
  maskedNumber: string;
  expiryDate: string;
  cardholderName: string;
  billingZip: string;
  isAssigned?: boolean;
}

// Mock payment data
const initialSavedCards: SavedCard[] = [
  {
    id: "card-1",
    cardType: "Visa",
    maskedNumber: "•••• •••• •••• 4242",
    expiryDate: "12/25",
    cardholderName: "John Smith",
    billingZip: "75001",
    isAssigned: true,
  },
  {
    id: "card-2",
    cardType: "Mastercard",
    maskedNumber: "•••• •••• •••• 5555",
    expiryDate: "08/26",
    cardholderName: "John Smith",
    billingZip: "75001",
    isAssigned: false,
  },
];

// Mock Paytrace logs
const generatePaytraceLogs = (orderId: string, total: number) => [
  {
    id: "log-1",
    timestamp: new Date(Date.now() - 3600000 * 2),
    action: "Authorize",
    status: "success" as const,
    request: {
      transaction_type: "authorization",
      amount: total,
      credit_card: {
        number: "************4242",
        expiration_month: "12",
        expiration_year: "25"
      },
      order_id: orderId
    },
    response: {
      success: true,
      response_code: 101,
      status_message: "Approved",
      transaction_id: `TXN-${orderId}-AUTH`,
      authorization_code: "A12345"
    }
  },
  {
    id: "log-2",
    timestamp: new Date(Date.now() - 3600000),
    action: "Capture",
    status: "success" as const,
    request: {
      transaction_type: "capture",
      transaction_id: `TXN-${orderId}-AUTH`,
      amount: total
    },
    response: {
      success: true,
      response_code: 112,
      status_message: "Captured",
      transaction_id: `TXN-${orderId}-CAP`
    }
  }
];

export function PaymentDetailsTab({ order }: PaymentDetailsTabProps) {
  const [expandedLogs, setExpandedLogs] = useState<string[]>([]);
  const [isVoiding, setIsVoiding] = useState(false);
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [savedCards, setSavedCards] = useState<SavedCard[]>(initialSavedCards);
  const [selectedCardId, setSelectedCardId] = useState<string>(savedCards.find(c => c.isAssigned)?.id || "");
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);
  
  // New card form state
  const [newCardNumber, setNewCardNumber] = useState("");
  const [newCardExpiry, setNewCardExpiry] = useState("");
  const [newCardCvv, setNewCardCvv] = useState("");
  const [newCardName, setNewCardName] = useState("");
  const [newCardZip, setNewCardZip] = useState("");
  
  const paymentLogs = generatePaytraceLogs(order.id, order.total);
  const canVoid = order.status !== "Cancelled" && order.status !== "Completed";
  const assignedCard = savedCards.find(c => c.id === selectedCardId);

  const toggleLogExpanded = (logId: string) => {
    setExpandedLogs(prev => 
      prev.includes(logId) 
        ? prev.filter(id => id !== logId)
        : [...prev, logId]
    );
  };

  const handleVoidPayment = () => {
    setIsVoiding(true);
    setTimeout(() => {
      setIsVoiding(false);
      toast({
        title: "Payment Voided",
        description: `Payment for order ${order.id} has been voided successfully.`,
      });
    }, 1500);
  };

  const handleAuthorize = () => {
    if (!selectedCardId) {
      toast({
        title: "No Card Selected",
        description: "Please select or add a credit card first.",
        variant: "destructive",
      });
      return;
    }
    setIsAuthorizing(true);
    setTimeout(() => {
      setIsAuthorizing(false);
      toast({
        title: "Payment Authorized",
        description: `${formatCurrency(order.total)} has been authorized on ${assignedCard?.maskedNumber}.`,
      });
    }, 1500);
  };

  const handleCapture = () => {
    setIsCapturing(true);
    setTimeout(() => {
      setIsCapturing(false);
      toast({
        title: "Payment Captured",
        description: `${formatCurrency(order.total)} has been captured successfully.`,
      });
    }, 1500);
  };

  const handleAssignCard = (cardId: string) => {
    setSelectedCardId(cardId);
    setSavedCards(prev => prev.map(card => ({
      ...card,
      isAssigned: card.id === cardId
    })));
    const card = savedCards.find(c => c.id === cardId);
    toast({
      title: "Card Assigned",
      description: `${card?.cardType} ending in ${card?.maskedNumber.slice(-4)} has been assigned to this order.`,
    });
  };

  const detectCardBrand = (number: string): string => {
    const cleaned = number.replace(/\s/g, "");
    if (/^4/.test(cleaned)) return "Visa";
    if (/^5[1-5]/.test(cleaned)) return "Mastercard";
    if (/^3[47]/.test(cleaned)) return "Amex";
    if (/^6(?:011|5)/.test(cleaned)) return "Discover";
    return "Card";
  };

  const formatCardNumber = (value: string): string => {
    const cleaned = value.replace(/\D/g, "").slice(0, 16);
    const groups = cleaned.match(/.{1,4}/g);
    return groups ? groups.join(" ") : cleaned;
  };

  const handleAddCard = () => {
    if (!newCardNumber || !newCardExpiry || !newCardCvv || !newCardName || !newCardZip) {
      toast({
        title: "Missing Information",
        description: "Please fill in all card details.",
        variant: "destructive",
      });
      return;
    }

    const cardType = detectCardBrand(newCardNumber);
    const last4 = newCardNumber.replace(/\s/g, "").slice(-4);
    
    const newCard: SavedCard = {
      id: `card-${Date.now()}`,
      cardType,
      maskedNumber: `•••• •••• •••• ${last4}`,
      expiryDate: newCardExpiry,
      cardholderName: newCardName,
      billingZip: newCardZip,
      isAssigned: false,
    };

    setSavedCards(prev => [...prev, newCard]);
    
    // Reset form
    setNewCardNumber("");
    setNewCardExpiry("");
    setNewCardCvv("");
    setNewCardName("");
    setNewCardZip("");
    setIsAddCardOpen(false);
    
    toast({
      title: "Card Added",
      description: `${cardType} ending in ${last4} has been added. You can now assign it to this order.`,
    });
  };

  const getCardIcon = (cardType: string) => {
    const colors: Record<string, string> = {
      Visa: "from-blue-600 to-blue-800",
      Mastercard: "from-orange-500 to-red-600",
      Amex: "from-blue-400 to-blue-600",
      Discover: "from-orange-400 to-orange-600",
      Card: "from-gray-500 to-gray-700",
    };
    return (
      <div className={cn("flex items-center justify-center w-12 h-8 bg-gradient-to-r rounded text-white text-xs font-bold", colors[cardType] || colors.Card)}>
        {cardType.toUpperCase().slice(0, 4)}
      </div>
    );
  };

  const getStatusBadge = (status: "success" | "error" | "pending") => {
    const styles = {
      success: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      error: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
    };
    const icons = {
      success: CheckCircle,
      error: XCircle,
      pending: Clock
    };
    const Icon = icons[status];
    
    return (
      <Badge className={cn("gap-1", styles[status])}>
        <Icon className="h-3 w-3" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const formatTimestamp = (date: Date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column - Card Info & Logs */}
      <div className="lg:col-span-2 space-y-6">
        {/* Card Management */}
        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment Method
            </CardTitle>
            <Dialog open={isAddCardOpen} onOpenChange={setIsAddCardOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add New Card
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-background">
                <DialogHeader>
                  <DialogTitle>Add New Credit Card</DialogTitle>
                  <DialogDescription>
                    Enter the credit card details to add it to this order.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={newCardNumber}
                      onChange={(e) => setNewCardNumber(formatCardNumber(e.target.value))}
                      maxLength={19}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input
                        id="expiry"
                        placeholder="MM/YY"
                        value={newCardExpiry}
                        onChange={(e) => {
                          let value = e.target.value.replace(/\D/g, "").slice(0, 4);
                          if (value.length >= 2) {
                            value = value.slice(0, 2) + "/" + value.slice(2);
                          }
                          setNewCardExpiry(value);
                        }}
                        maxLength={5}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        type="password"
                        value={newCardCvv}
                        onChange={(e) => setNewCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                        maxLength={4}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cardName">Cardholder Name</Label>
                    <Input
                      id="cardName"
                      placeholder="John Smith"
                      value={newCardName}
                      onChange={(e) => setNewCardName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="billingZip">Billing ZIP Code</Label>
                    <Input
                      id="billingZip"
                      placeholder="12345"
                      value={newCardZip}
                      onChange={(e) => setNewCardZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                      maxLength={5}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddCardOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddCard}>
                    Add Card
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Card Selection */}
            <div className="space-y-2">
              <Label>Select Card for This Order</Label>
              <Select value={selectedCardId} onValueChange={handleAssignCard}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a payment card" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {savedCards.map((card) => (
                    <SelectItem key={card.id} value={card.id}>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{card.cardType}</span>
                        <span className="text-muted-foreground">{card.maskedNumber}</span>
                        <span className="text-xs text-muted-foreground">({card.expiryDate})</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Assigned Card Display */}
            {assignedCard && (
              <div className="flex items-center gap-6 p-4 bg-muted/30 rounded-lg border border-primary/20">
                {getCardIcon(assignedCard.cardType)}
                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Card Number</p>
                    <p className="text-sm font-mono font-medium">{assignedCard.maskedNumber}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Card Type</p>
                    <p className="text-sm font-medium">{assignedCard.cardType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Expiry Date</p>
                    <p className="text-sm font-medium">{assignedCard.expiryDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Cardholder</p>
                    <p className="text-sm font-medium">{assignedCard.cardholderName}</p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                  Assigned
                </Badge>
              </div>
            )}

            {/* Payment Actions */}
            <div className="flex flex-wrap gap-2 pt-2">
              <Button 
                variant="outline" 
                className="gap-2"
                onClick={handleAuthorize}
                disabled={isAuthorizing || !selectedCardId}
              >
                {isAuthorizing ? (
                  <Clock className="h-4 w-4 animate-spin" />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
                Authorize
              </Button>
              <Button 
                variant="outline" 
                className="gap-2"
                onClick={handleCapture}
                disabled={isCapturing}
              >
                {isCapturing ? (
                  <Clock className="h-4 w-4 animate-spin" />
                ) : (
                  <Unlock className="h-4 w-4" />
                )}
                Capture
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Paytrace Transaction Logs */}
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Paytrace Transaction Logs</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-muted/50 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wide">
                <div className="col-span-3">Timestamp</div>
                <div className="col-span-2">Action</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-5">Details</div>
              </div>
              
              {/* Table Body */}
              <div className="divide-y divide-border">
                {paymentLogs.map((log) => (
                  <div key={log.id}>
                    <div 
                      className="grid grid-cols-12 gap-4 px-6 py-4 items-center cursor-pointer hover:bg-muted/30 transition-colors"
                      onClick={() => toggleLogExpanded(log.id)}
                    >
                      <div className="col-span-3 text-sm text-muted-foreground">
                        {formatTimestamp(log.timestamp)}
                      </div>
                      <div className="col-span-2">
                        <Badge variant="outline" className="font-medium">
                          {log.action}
                        </Badge>
                      </div>
                      <div className="col-span-2">
                        {getStatusBadge(log.status)}
                      </div>
                      <div className="col-span-5 flex items-center justify-between">
                        <span className="text-sm text-muted-foreground font-mono">
                          {log.response.transaction_id}
                        </span>
                        {expandedLogs.includes(log.id) ? (
                          <ChevronUp className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                    
                    {/* Expanded JSON View */}
                    {expandedLogs.includes(log.id) && (
                      <div className="px-6 pb-4 grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-2">Request JSON</p>
                          <pre className="text-xs bg-muted/50 rounded-lg p-4 overflow-x-auto font-mono text-foreground">
                            {JSON.stringify(log.request, null, 2)}
                          </pre>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-2">Response JSON</p>
                          <pre className="text-xs bg-muted/50 rounded-lg p-4 overflow-x-auto font-mono text-foreground">
                            {JSON.stringify(log.response, null, 2)}
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column - Payment Summary & Actions */}
      <div className="space-y-6">
        <Card className="sticky top-6 bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Payment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Amount Authorized</span>
                <span className="font-medium">{formatCurrency(order.total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Amount Captured</span>
                <span className="font-medium">{formatCurrency(order.total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Amount Refunded</span>
                <span className="font-medium">{formatCurrency(0)}</span>
              </div>
            </div>
            
            <Separator />
            
            <div className="flex justify-between text-lg font-bold">
              <span>Net Amount</span>
              <span className="text-primary">{formatCurrency(order.total)}</span>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Payment Method</span>
                <span className="font-medium">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Transaction Status</span>
                {getStatusBadge("success")}
              </div>
            </div>

            <Separator />

            {/* Actions */}
            <div className="pt-2">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button 
                    variant="destructive" 
                    className="w-full"
                    disabled={!canVoid || isVoiding}
                  >
                    {isVoiding ? (
                      <>
                        <Clock className="mr-2 h-4 w-4 animate-spin" />
                        Voiding...
                      </>
                    ) : (
                      <>
                        <XCircle className="mr-2 h-4 w-4" />
                        Void Payment
                      </>
                    )}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-background">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-destructive" />
                      Void Payment
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to void this payment of {formatCurrency(order.total)}? 
                      This action cannot be undone and the customer will be refunded.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleVoidPayment} className="bg-destructive hover:bg-destructive/90">
                      Void Payment
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
              
              {!canVoid && (
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Payment cannot be voided for {order.status.toLowerCase()} orders
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}