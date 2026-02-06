import { supabase } from './supabaseClient';

export interface Plan {
  id: string;
  name: string;
  data: string;
  validity: string;
  region: string;
  price: number;
  originalPrice?: number;
  features: string[];
  popular?: boolean;
  description?: string;
}

export interface OrderItem {
  plan_id: string;
  plan_name: string;
  plan_description?: string;
  data_amount: string;
  validity_period: string;
  coverage_region: string;
  unit_price_cents: number;
  quantity: number;
  total_price_cents: number;
  features: string[];
}

export interface Order {
  id?: string;
  user_id?: string;
  order_number?: string;
  customer_email: string;
  customer_name?: string;
  customer_phone?: string;
  customer_country?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled' | 'refunded';
  currency: string;
  subtotal_cents: number;
  tax_cents: number;
  total_cents: number;
  payment_method?: string;
  payment_provider?: string;
  payment_provider_id?: string;
  payment_status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled' | 'refunded';
  notes?: string;
  metadata?: Record<string, any>;
  created_at?: string;
  updated_at?: string;
  completed_at?: string;
  items: OrderItem[];
}

export interface CheckoutSession {
  plan: Plan;
  customerInfo: {
    name: string;
    email: string;
    phone?: string;
    country?: string;
  };
  paymentInfo: {
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    cardholderName: string;
    billingAddress: string;
  };
}

class CheckoutService {
  private static instance: CheckoutService;
  private currentSession: CheckoutSession | null = null;

  static getInstance(): CheckoutService {
    if (!CheckoutService.instance) {
      CheckoutService.instance = new CheckoutService();
    }
    return CheckoutService.instance;
  }

  // Initialize checkout session with selected plan
  initializeCheckout(plan: Plan): void {
    this.currentSession = {
      plan,
      customerInfo: {
        name: '',
        email: '',
        phone: '',
        country: ''
      },
      paymentInfo: {
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardholderName: '',
        billingAddress: ''
      }
    };
  }

  // Get current checkout session
  getSession(): CheckoutSession | null {
    return this.currentSession;
  }

  // Update customer information
  updateCustomerInfo(customerInfo: Partial<CheckoutSession['customerInfo']>): void {
    if (this.currentSession) {
      this.currentSession.customerInfo = {
        ...this.currentSession.customerInfo,
        ...customerInfo
      };
    }
  }

  // Update payment information
  updatePaymentInfo(paymentInfo: Partial<CheckoutSession['paymentInfo']>): void {
    if (this.currentSession) {
      this.currentSession.paymentInfo = {
        ...this.currentSession.paymentInfo,
        ...paymentInfo
      };
    }
  }

  // Validate checkout session
  validateSession(): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!this.currentSession) {
      errors.push('No checkout session found');
      return { isValid: false, errors };
    }

    const { customerInfo, paymentInfo, plan } = this.currentSession;

    // Validate customer info
    if (!customerInfo.name.trim()) {
      errors.push('Customer name is required');
    }
    if (!customerInfo.email.trim()) {
      errors.push('Customer email is required');
    }
    if (customerInfo.email && !this.isValidEmail(customerInfo.email)) {
      errors.push('Invalid email format');
    }

    // Validate payment info
    if (!paymentInfo.cardNumber.trim()) {
      errors.push('Card number is required');
    }
    if (!paymentInfo.expiryDate.trim()) {
      errors.push('Expiry date is required');
    }
    if (!paymentInfo.cvv.trim()) {
      errors.push('CVV is required');
    }
    if (!paymentInfo.cardholderName.trim()) {
      errors.push('Cardholder name is required');
    }
    if (!paymentInfo.billingAddress.trim()) {
      errors.push('Billing address is required');
    }

    // Validate plan
    if (!plan || !plan.id) {
      errors.push('No plan selected');
    }

    return { isValid: errors.length === 0, errors };
  }

  // Process checkout and create order
  async processCheckout(): Promise<{ success: boolean; orderId?: string; error?: string }> {
    try {
      const validation = this.validateSession();
      if (!validation.isValid) {
        return { success: false, error: validation.errors.join(', ') };
      }

      if (!this.currentSession) {
        return { success: false, error: 'No checkout session found' };
      }

      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        return { success: false, error: 'User authentication required' };
      }

      const { plan, customerInfo, paymentInfo } = this.currentSession;

      // Calculate pricing
      const unitPriceCents = Math.round(plan.price * 100);
      const quantity = 1;
      const totalPriceCents = unitPriceCents * quantity;
      const taxCents = 0; // You can implement tax calculation here
      const subtotalCents = totalPriceCents;

      const orderData = {
        user_id: user.id,
        customer_email: customerInfo.email,
        customer_name: customerInfo.name,
        customer_phone: customerInfo.phone || null,
        customer_country: customerInfo.country || null,
        status: 'pending' as const,
        currency: 'USD',
        subtotal_cents: subtotalCents,
        tax_cents: taxCents,
        total_cents: subtotalCents + taxCents,
        payment_provider: 'stripe_test',
        payment_status: 'pending' as const,
        metadata: {
          checkout_session: {
            plan_id: plan.id,
            plan_name: plan.name,
          }
        }
      };

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert(orderData)
        .select()
        .single();

      if (orderError) {
        console.error('Order creation error:', orderError);
        return { success: false, error: 'Failed to create order' };
      }

      // Create order item
      const orderItem: OrderItem = {
        plan_id: plan.id,
        plan_name: plan.name,
        plan_description: plan.description || `${plan.data} data plan for ${plan.validity}`,
        data_amount: plan.data,
        validity_period: plan.validity,
        coverage_region: plan.region,
        unit_price_cents: unitPriceCents,
        quantity: quantity,
        total_price_cents: totalPriceCents,
        features: plan.features
      };

      const { error: itemError } = await supabase
        .from('order_items')
        .insert({
          order_id: order.id,
          ...orderItem
        });

      if (itemError) {
        console.error('Order item creation error:', itemError);
        // Try to clean up the order
        await supabase.from('orders').delete().eq('id', order.id);
        return { success: false, error: 'Failed to create order item' };
      }

      // Simulate payment processing
      const paymentResult = await this.simulatePaymentProcessing(order.id, paymentInfo);
      
      if (paymentResult.success) {
        // Update order status to completed
        await supabase
          .from('orders')
          .update({
            status: 'completed',
            payment_status: 'completed',
            payment_provider_id: paymentResult.transactionId,
            completed_at: new Date().toISOString()
          })
          .eq('id', order.id);

        // Clear checkout session
        this.currentSession = null;

        return { success: true, orderId: order.id };
      } else {
        // Update order status to failed
        await supabase
          .from('orders')
          .update({
            status: 'failed',
            payment_status: 'failed'
          })
          .eq('id', order.id);

        return { success: false, error: paymentResult.error || 'Payment processing failed' };
      }

    } catch (error) {
      console.error('Checkout processing error:', error);
      return { success: false, error: 'An unexpected error occurred during checkout' };
    }
  }

  // Get order by ID
  async getOrder(orderId: string): Promise<{ order: Order | null; error?: string }> {
    try {
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (*)
        `)
        .eq('id', orderId)
        .single();

      if (orderError) {
        return { order: null, error: 'Order not found' };
      }

      const order: Order = {
        ...orderData,
        items: orderData.order_items || []
      };

      return { order };
    } catch (error) {
      console.error('Get order error:', error);
      return { order: null, error: 'Failed to retrieve order' };
    }
  }

  // Get user orders
  async getUserOrders(): Promise<{ orders: Order[]; error?: string }> {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        return { orders: [], error: 'User authentication required' };
      }

      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (ordersError) {
        return { orders: [], error: 'Failed to retrieve orders' };
      }

      const orders: Order[] = ordersData.map(orderData => ({
        ...orderData,
        items: orderData.order_items || []
      }));

      return { orders };
    } catch (error) {
      console.error('Get user orders error:', error);
      return { orders: [], error: 'Failed to retrieve orders' };
    }
  }

  // Simulate payment processing (replace with real payment provider)
  private async simulatePaymentProcessing(
    orderId: string, 
    paymentInfo: CheckoutSession['paymentInfo']
  ): Promise<{ success: boolean; transactionId?: string; error?: string }> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate payment success/failure (90% success rate)
    const isSuccess = Math.random() > 0.1;

    if (isSuccess) {
      return {
        success: true,
        transactionId: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      };
    } else {
      return {
        success: false,
        error: 'Payment declined by bank'
      };
    }
  }

  // Utility function to validate email
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Clear checkout session
  clearSession(): void {
    this.currentSession = null;
  }
}

export const checkoutService = CheckoutService.getInstance();