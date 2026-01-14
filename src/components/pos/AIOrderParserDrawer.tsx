import { useState } from "react";
import { Wand2, Loader2, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";
import { customers, products, CartItem } from "@/data/posData";

export interface ParsedOrderData {
  customerId?: string;
  locationId?: string;
  deliveryDate?: Date;
  deliveryTimeSlot?: string;
  orderType?: 'Delivery' | 'Pickup';
  cartItems?: Omit<CartItem, 'id'>[];
  additionalDetails?: {
    deliveryInstructions?: string;
    headCount?: number;
    receiverName?: string;
    contactNumber?: string;
  };
  highlightedFields: string[];
}

interface AIOrderParserDrawerProps {
  onParseComplete: (data: ParsedOrderData) => void;
  onClearAll: () => void;
}

export const AIOrderParserDrawer = ({ onParseComplete, onClearAll }: AIOrderParserDrawerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  // Mock AI parsing - simulates extracting order data from text
  const parseOrderText = async (text: string): Promise<ParsedOrderData> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const highlightedFields: string[] = [];
    const result: ParsedOrderData = { highlightedFields };

    const lowerText = text.toLowerCase();

    // Try to match customer by name or email
    const matchedCustomer = customers.find(c => 
      lowerText.includes(c.name.toLowerCase()) || 
      lowerText.includes(c.email.toLowerCase())
    );

    if (matchedCustomer) {
      result.customerId = matchedCustomer.id;
      highlightedFields.push('customer');
      
      // Try to find location hints
      const matchedLocation = matchedCustomer.locations.find(loc =>
        lowerText.includes(loc.name.toLowerCase()) ||
        lowerText.includes(loc.address.toLowerCase()) ||
        lowerText.includes(loc.city.toLowerCase())
      );
      
      if (matchedLocation) {
        result.locationId = matchedLocation.id;
        highlightedFields.push('location');
      } else if (matchedCustomer.locations.length > 0) {
        result.locationId = matchedCustomer.locations[0].id;
        highlightedFields.push('location');
      }
    }

    // Detect order type
    if (lowerText.includes('pickup') || lowerText.includes('pick up') || lowerText.includes('pick-up')) {
      result.orderType = 'Pickup';
      highlightedFields.push('orderType');
    } else if (lowerText.includes('deliver') || lowerText.includes('delivery')) {
      result.orderType = 'Delivery';
      highlightedFields.push('orderType');
    }

    // Parse date patterns
    const datePatterns = [
      /(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/,
      /(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s*(\d{4}))?/i,
      /(\d{1,2})(?:st|nd|rd|th)?\s+(?:of\s+)?(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*/i,
      /tomorrow/i,
      /next\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i,
    ];

    for (const pattern of datePatterns) {
      const match = text.match(pattern);
      if (match) {
        if (pattern.source.includes('tomorrow')) {
          const tomorrow = new Date();
          tomorrow.setDate(tomorrow.getDate() + 1);
          result.deliveryDate = tomorrow;
        } else {
          // Default to a reasonable future date for demo
          const futureDate = new Date();
          futureDate.setDate(futureDate.getDate() + 3);
          result.deliveryDate = futureDate;
        }
        highlightedFields.push('deliveryDate');
        break;
      }
    }

    // Parse time slots
    const timePatterns = [
      /(\d{1,2}):?(\d{2})?\s*(am|pm)?\s*(?:to|-)\s*(\d{1,2}):?(\d{2})?\s*(am|pm)?/i,
      /(?:around|at|by)\s+(\d{1,2}):?(\d{2})?\s*(am|pm)?/i,
      /morning|afternoon|evening|lunch|dinner/i,
    ];

    for (const pattern of timePatterns) {
      const match = text.match(pattern);
      if (match) {
        if (/morning/i.test(match[0])) {
          result.deliveryTimeSlot = "9:00 AM - 10:00 AM";
        } else if (/lunch/i.test(match[0])) {
          result.deliveryTimeSlot = "11:30 AM - 12:30 PM";
        } else if (/afternoon/i.test(match[0])) {
          result.deliveryTimeSlot = "2:00 PM - 3:00 PM";
        } else if (/dinner|evening/i.test(match[0])) {
          result.deliveryTimeSlot = "6:00 PM - 7:00 PM";
        } else {
          result.deliveryTimeSlot = "11:00 AM - 12:00 PM";
        }
        highlightedFields.push('deliveryTimeSlot');
        break;
      }
    }

    // Parse food items
    const cartItems: Omit<CartItem, 'id'>[] = [];
    
    for (const product of products) {
      const productNameLower = product.name.toLowerCase();
      const quantityPattern = new RegExp(`(\\d+)\\s*(?:x|×)?\\s*${productNameLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}|${productNameLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*(?:x|×)?\\s*(\\d+)?`, 'i');
      const match = text.match(quantityPattern);
      
      if (match || lowerText.includes(productNameLower)) {
        const quantity = match ? parseInt(match[1] || match[2] || '1') : 1;
        
        // Check for modifiers
        const selectedModifiers = product.modifiers?.filter(mod => 
          lowerText.includes(mod.name.toLowerCase())
        ) || [];

        const modifierTotal = selectedModifiers.reduce((sum, mod) => sum + mod.price, 0);
        const totalPrice = (product.price + modifierTotal) * quantity;

        cartItems.push({
          product,
          quantity,
          selectedModifiers,
          totalPrice,
        });
      }
    }

    if (cartItems.length > 0) {
      result.cartItems = cartItems;
      highlightedFields.push('cartItems');
    }

    // Parse additional details
    result.additionalDetails = {};

    // Delivery instructions
    const instructionPatterns = [
      /(?:instructions?|notes?|special requests?)[:\s]*([^.!?\n]+)/i,
      /(?:please|pls)[:\s]*([^.!?\n]+)/i,
      /(?:leave|drop)[:\s]*(?:at|by|near)?[:\s]*([^.!?\n]+)/i,
    ];

    for (const pattern of instructionPatterns) {
      const match = text.match(pattern);
      if (match) {
        result.additionalDetails.deliveryInstructions = match[1].trim();
        highlightedFields.push('deliveryInstructions');
        break;
      }
    }

    // Head count
    const headCountMatch = text.match(/(\d+)\s*(?:people|persons|guests|heads?|pax)/i);
    if (headCountMatch) {
      result.additionalDetails.headCount = parseInt(headCountMatch[1]);
      highlightedFields.push('headCount');
    }

    // Contact info
    const phoneMatch = text.match(/(?:call|phone|contact|tel)[:\s]*([+\d\s\-()]+)/i) || 
                       text.match(/(\d{3}[-.\s]?\d{3}[-.\s]?\d{4})/);
    if (phoneMatch) {
      result.additionalDetails.contactNumber = phoneMatch[1].trim();
      highlightedFields.push('contactNumber');
    }

    // Receiver name
    const receiverMatch = text.match(/(?:attention|attn|contact|receiver|recipient)[:\s]*([A-Za-z\s]+?)(?:\s*[,.\n]|$)/i);
    if (receiverMatch) {
      result.additionalDetails.receiverName = receiverMatch[1].trim();
      highlightedFields.push('receiverName');
    }

    return result;
  };

  const handleAnalyze = async () => {
    if (!inputText.trim()) {
      toast({
        title: "Empty Input",
        description: "Please paste order text to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      const parsedData = await parseOrderText(inputText);
      
      if (parsedData.highlightedFields.length === 0) {
        toast({
          title: "No Data Found",
          description: "Could not extract any order information from the text.",
          variant: "destructive",
        });
      } else {
        onParseComplete(parsedData);
        toast({
          title: "Order Parsed Successfully",
          description: `Extracted ${parsedData.highlightedFields.length} field(s) from the text.`,
        });
        setIsOpen(false);
        setInputText("");
      }
    } catch (error) {
      toast({
        title: "Parsing Error",
        description: "Failed to analyze the order text.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClearAll = () => {
    onClearAll();
    setInputText("");
    toast({
      title: "POS Cleared",
      description: "All fields have been reset.",
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 border-purple-200 hover:bg-purple-50 hover:border-purple-300 text-purple-700 dark:border-purple-700 dark:hover:bg-purple-900/30 dark:text-purple-400"
        >
          <Wand2 className="h-4 w-4" />
          <span className="hidden sm:inline">AI Email Parser</span>
        </Button>
      </SheetTrigger>
      <SheetContent 
        side="left" 
        className="w-[90%] sm:w-[400px] lg:w-[30%] lg:min-w-[380px] bg-card border-r p-0"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-purple-50 to-white dark:from-purple-950/30 dark:to-card">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/50 rounded-lg">
                <Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <SheetTitle className="text-lg font-semibold text-foreground">
                  AI Email Parser
                </SheetTitle>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Paste email or text to auto-fill order
                </p>
              </div>
            </div>
          </SheetHeader>

          {/* Content */}
          <div className="flex-1 p-6 flex flex-col gap-4 overflow-auto bg-card">
            <div className="space-y-2 flex-1 flex flex-col">
              <label className="text-sm font-medium text-foreground">
                Order Text
              </label>
              <Textarea
                placeholder="Paste customer email or order text here...

Example:
Hi, I'd like to order for Acme Corporation:
- 2x Caesar Salad
- 3x Margherita Pizza with extra cheese

Delivery to our Downtown Office on January 20th around lunch time.
Contact: John Smith, 555-123-4567
Please leave at front desk."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 min-h-[300px] resize-none text-sm"
                disabled={isProcessing}
              />
            </div>

            {/* Tips */}
            <div className="bg-muted/50 rounded-lg p-3 space-y-1.5">
              <p className="text-xs font-medium text-foreground">Tips for best results:</p>
              <ul className="text-xs text-muted-foreground space-y-0.5">
                <li>• Include customer name or email</li>
                <li>• Specify delivery date and time</li>
                <li>• List items with quantities (e.g., "3x Pizza")</li>
                <li>• Mention modifiers (e.g., "extra cheese")</li>
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t bg-muted/30 space-y-3">
            <Button
              onClick={handleAnalyze}
              disabled={isProcessing || !inputText.trim()}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Analyze & Fill POS
                </>
              )}
            </Button>
            
            <Button
              variant="outline"
              onClick={handleClearAll}
              className="w-full gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Clear All POS Data
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
