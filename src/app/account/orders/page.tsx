import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package } from "lucide-react";

export default function OrdersPage() {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
             <Card className="text-center max-w-2xl mx-auto mt-10">
                <CardHeader>
                    <div className="mx-auto bg-primary text-primary-foreground rounded-full p-3 w-fit">
                       <Package className="h-8 w-8" />
                    </div>
                    <CardTitle className="mt-4 text-3xl">My Orders</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="mt-2 text-lg text-muted-foreground">
                        Order tracking and history will be available here soon. You'll be able to see your order status, track shipments, and view past purchases.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
