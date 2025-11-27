import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { CheckCircle } from "lucide-react";

export default function OrderConfirmationPage() {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
             <Card className="text-center max-w-2xl mx-auto">
                <CardHeader>
                    <div className="mx-auto bg-green-100 text-green-700 rounded-full p-3 w-fit">
                       <CheckCircle className="h-10 w-10" />
                    </div>
                    <CardTitle className="mt-4 text-3xl">¡Gracias por tu pedido!</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="mt-2 text-lg text-muted-foreground">
                        Tu pedido ha sido realizado con éxito. Hemos enviado una confirmación a tu correo electrónico.
                    </p>
                    <div className="mt-8 flex justify-center gap-4">
                        <Button asChild>
                            <Link href="/products">Seguir comprando</Link>
                        </Button>
                        <Button variant="outline" asChild>
                             <Link href="/account/orders">Ver mis pedidos</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
