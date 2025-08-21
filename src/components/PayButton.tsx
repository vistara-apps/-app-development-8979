import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { usePaymentContext } from '@/hooks/usePaymentContext';
import { useToast } from '@/components/ui/use-toast';
import { DollarSign, Check } from 'lucide-react';

interface PayButtonProps {
  variant: 'usdc' | 'fiat';
  amount: string;
  onPaymentSuccess?: () => void;
  disabled?: boolean;
}

export function PayButton({ variant, amount, onPaymentSuccess, disabled }: PayButtonProps) {
  const [paid, setPaid] = useState(false);
  const [processing, setProcessing] = useState(false);
  const { createSession } = usePaymentContext();
  const { toast } = useToast();

  const handlePayment = async () => {
    setProcessing(true);
    
    try {
      await createSession(amount);
      setPaid(true);
      onPaymentSuccess?.();
      
      toast({
        title: 'Payment Successful',
        description: `Paid ${amount} USDC successfully!`,
      });
    } catch (error) {
      toast({
        title: 'Payment Failed',
        description: error instanceof Error ? error.message : 'Payment failed',
        variant: 'destructive',
      });
    } finally {
      setProcessing(false);
    }
  };

  if (paid) {
    return (
      <Button variant="outline" disabled className="flex items-center space-x-2">
        <Check className="h-4 w-4 text-green-500" />
        <span>Paid</span>
      </Button>
    );
  }

  return (
    <Button 
      onClick={handlePayment} 
      disabled={disabled || processing}
      className="flex items-center space-x-2"
    >
      <DollarSign className="h-4 w-4" />
      <span>
        {processing 
          ? 'Processing...' 
          : `Pay ${amount} ${variant === 'usdc' ? 'USDC' : 'USD'}`
        }
      </span>
    </Button>
  );
}