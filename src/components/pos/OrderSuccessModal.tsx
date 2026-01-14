import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface OrderSuccessModalProps {
  isOpen: boolean;
  orderId: string;
  onGoToOrderDetails: () => void;
  onPlaceNewOrder: () => void;
}

export function OrderSuccessModal({
  isOpen,
  orderId,
  onGoToOrderDetails,
  onPlaceNewOrder,
}: OrderSuccessModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md bg-card" hideCloseButton>
        <div className="flex flex-col items-center text-center py-6">
          {/* Success Icon */}
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mb-4">
            <CheckCircle2 className="h-10 w-10 text-success" />
          </div>

          {/* Title */}
          <DialogHeader className="text-center">
            <DialogTitle className="text-xl font-semibold">
              Order Placed Successfully!
            </DialogTitle>
          </DialogHeader>

          {/* Order Number */}
          <p className="text-sm text-muted-foreground mt-2">
            Order Number
          </p>
          <p className="text-lg font-bold text-primary mt-1">
            #{orderId}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 w-full mt-6">
            <Button
              variant="outline"
              onClick={onPlaceNewOrder}
              className="flex-1"
            >
              Place New Order
            </Button>
            <Button
              onClick={onGoToOrderDetails}
              className="flex-1"
            >
              Go to Order Details
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}