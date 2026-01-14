import { format } from "date-fns";
import { CheckCircle, XCircle, Clock, AlertTriangle, Code, ChevronDown, ChevronUp, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Order } from "@/data/ordersData";

interface AcumaticaLogsTabProps {
  order: Order;
}

type SyncStatus = "success" | "error" | "pending" | "warning";

interface ApiLog {
  id: string;
  timestamp: Date;
  endpoint: string;
  method: "POST" | "GET" | "PUT" | "DELETE";
  status: SyncStatus;
  statusCode?: number;
  duration: number;
  requestPayload: object;
  responsePayload: object;
  errorMessage?: string;
}

// Mock API logs - in production this would come from actual API integrations
const generateApiLogs = (order: Order): ApiLog[] => [
  {
    id: "log-1",
    timestamp: new Date(order.deliveryDate.getTime() - 7 * 24 * 60 * 60 * 1000),
    endpoint: "/api/v2/customers/sync",
    method: "POST",
    status: "success",
    statusCode: 200,
    duration: 245,
    requestPayload: {
      customerId: order.customer.id,
      customerName: order.customer.name,
      company: order.customer.company,
      email: order.customer.email,
      phone: order.customer.phone,
      source: "ALONTI_POS"
    },
    responsePayload: {
      success: true,
      acumaticaId: "ACU-CUST-" + order.customer.id.toUpperCase(),
      syncedAt: new Date().toISOString(),
      message: "Customer synchronized successfully"
    }
  },
  {
    id: "log-2",
    timestamp: new Date(order.deliveryDate.getTime() - 6 * 24 * 60 * 60 * 1000 + 60000),
    endpoint: "/api/v2/orders/create",
    method: "POST",
    status: "success",
    statusCode: 201,
    duration: 512,
    requestPayload: {
      orderId: order.id,
      customerId: order.customer.id,
      items: order.items.map(item => ({
        sku: `SKU-${item.name.replace(/\s+/g, '-').toUpperCase()}`,
        name: item.name,
        quantity: item.quantity,
        unitPrice: item.price,
        modifiers: item.modifiers
      })),
      total: order.total,
      taxAmount: order.salesTax,
      deliveryFee: order.deliveryFee,
      orderType: order.orderType,
      deliveryDate: order.deliveryDate.toISOString(),
      deliveryAddress: order.deliveryAddress
    },
    responsePayload: {
      success: true,
      acumaticaOrderId: "ACU-ORD-" + order.id,
      orderNumber: "SO-2026-" + Math.floor(Math.random() * 10000),
      status: "Created",
      syncedAt: new Date().toISOString()
    }
  },
  {
    id: "log-3",
    timestamp: new Date(order.deliveryDate.getTime() - 5 * 24 * 60 * 60 * 1000),
    endpoint: "/api/v2/inventory/check",
    method: "GET",
    status: "warning",
    statusCode: 200,
    duration: 189,
    requestPayload: {
      items: order.items.map(item => ({
        sku: `SKU-${item.name.replace(/\s+/g, '-').toUpperCase()}`,
        requiredQty: item.quantity
      }))
    },
    responsePayload: {
      success: true,
      warnings: [
        {
          sku: "SKU-CAESAR-SALAD",
          message: "Stock level below reorder point",
          currentStock: 15,
          reorderPoint: 20
        }
      ],
      allItemsAvailable: true
    }
  },
  {
    id: "log-4",
    timestamp: new Date(order.deliveryDate.getTime() - 4 * 24 * 60 * 60 * 1000),
    endpoint: "/api/v2/payments/process",
    method: "POST",
    status: "success",
    statusCode: 200,
    duration: 1234,
    requestPayload: {
      orderId: order.id,
      amount: order.total,
      currency: "USD",
      paymentMethod: order.paymentMethod,
      billingAddress: order.deliveryAddress,
      customerEmail: order.customer.email
    },
    responsePayload: {
      success: true,
      transactionId: "TXN-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
      paymentStatus: "Captured",
      processedAt: new Date().toISOString(),
      paymentGateway: "Stripe"
    }
  },
  {
    id: "log-5",
    timestamp: new Date(order.deliveryDate.getTime() - 3 * 24 * 60 * 60 * 1000),
    endpoint: "/api/v2/orders/update-status",
    method: "PUT",
    status: order.status === "Cancelled" ? "error" : "success",
    statusCode: order.status === "Cancelled" ? 400 : 200,
    duration: 156,
    requestPayload: {
      orderId: order.id,
      newStatus: "Processing",
      updatedBy: "kitchen_staff"
    },
    responsePayload: order.status === "Cancelled" ? {
      success: false,
      error: "Order has been cancelled",
      errorCode: "ORDER_CANCELLED"
    } : {
      success: true,
      previousStatus: "Pending",
      newStatus: "Processing",
      updatedAt: new Date().toISOString()
    },
    errorMessage: order.status === "Cancelled" ? "Failed to update status: Order has been cancelled by customer" : undefined
  },
  {
    id: "log-6",
    timestamp: new Date(order.deliveryDate.getTime() - 1 * 24 * 60 * 60 * 1000),
    endpoint: "/api/v2/invoices/generate",
    method: "POST",
    status: "pending",
    duration: 0,
    requestPayload: {
      orderId: order.id,
      customerId: order.customer.id,
      invoiceType: "Standard",
      dueDate: new Date(order.deliveryDate.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString()
    },
    responsePayload: {
      status: "pending",
      message: "Invoice generation in progress",
      estimatedCompletion: "2-3 minutes"
    }
  }
];

export function AcumaticaLogsTab({ order }: AcumaticaLogsTabProps) {
  const [expandedLogs, setExpandedLogs] = useState<string[]>([]);
  const apiLogs = generateApiLogs(order);

  const toggleLogExpansion = (logId: string) => {
    setExpandedLogs(prev => 
      prev.includes(logId) 
        ? prev.filter(id => id !== logId)
        : [...prev, logId]
    );
  };

  const getStatusIcon = (status: SyncStatus) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />;
      case "error":
        return <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />;
      case "pending":
        return <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
    }
  };

  const getStatusBadge = (status: SyncStatus, statusCode?: number) => {
    const variants: Record<SyncStatus, string> = {
      success: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30",
      error: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30",
      pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30",
      warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30"
    };

    return (
      <Badge className={cn("border", variants[status])}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
        {statusCode && ` (${statusCode})`}
      </Badge>
    );
  };

  const getMethodBadge = (method: string) => {
    const colors: Record<string, string> = {
      GET: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      POST: "bg-green-500/10 text-green-600 dark:text-green-400",
      PUT: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      DELETE: "bg-red-500/10 text-red-600 dark:text-red-400"
    };

    return (
      <Badge className={cn("font-mono text-xs", colors[method])}>
        {method}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-green-500/10 flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {apiLogs.filter(l => l.status === "success").length}
              </p>
              <p className="text-xs text-muted-foreground">Successful</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-red-500/10 flex items-center justify-center">
              <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {apiLogs.filter(l => l.status === "error").length}
              </p>
              <p className="text-xs text-muted-foreground">Failed</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-amber-500/10 flex items-center justify-center">
              <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {apiLogs.filter(l => l.status === "pending" || l.status === "warning").length}
              </p>
              <p className="text-xs text-muted-foreground">Pending/Warning</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <RefreshCw className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{apiLogs.length}</p>
              <p className="text-xs text-muted-foreground">Total Syncs</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Logs List */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg">API Sync Logs</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Acumatica ERP synchronization history
            </p>
          </div>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry Failed
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {apiLogs.map((log) => {
              const isExpanded = expandedLogs.includes(log.id);

              return (
                <div key={log.id} className="p-4">
                  {/* Log Header */}
                  <div 
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => toggleLogExpansion(log.id)}
                  >
                    <div className="flex items-center gap-4">
                      {getStatusIcon(log.status)}
                      <div>
                        <div className="flex items-center gap-2">
                          {getMethodBadge(log.method)}
                          <code className="text-sm font-mono text-foreground">
                            {log.endpoint}
                          </code>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {format(log.timestamp, "MMM dd, yyyy 'at' h:mm:ss a")}
                          {log.duration > 0 && ` • ${log.duration}ms`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(log.status, log.statusCode)}
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                  </div>

                  {/* Error Message */}
                  {log.errorMessage && (
                    <div className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                      <p className="text-sm text-red-600 dark:text-red-400">
                        {log.errorMessage}
                      </p>
                    </div>
                  )}

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="mt-4 space-y-4">
                      <Separator />
                      
                      {/* Request Payload */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Code className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium text-foreground">Request Payload</span>
                        </div>
                        <pre className="p-4 bg-muted/50 rounded-lg overflow-x-auto text-xs font-mono text-foreground">
                          {JSON.stringify(log.requestPayload, null, 2)}
                        </pre>
                      </div>

                      {/* Response Payload */}
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Code className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium text-foreground">Response Payload</span>
                        </div>
                        <pre className={cn(
                          "p-4 rounded-lg overflow-x-auto text-xs font-mono",
                          log.status === "error" 
                            ? "bg-red-500/5 border border-red-500/20 text-red-600 dark:text-red-400" 
                            : "bg-muted/50 text-foreground"
                        )}>
                          {JSON.stringify(log.responsePayload, null, 2)}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
