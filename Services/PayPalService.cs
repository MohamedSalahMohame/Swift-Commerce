using PayPalCheckoutSdk.Core;
using PayPalCheckoutSdk.Orders;
using Microsoft.Extensions.Configuration;

public class PayPalService
{
    private readonly IConfiguration _configuration;

    public PayPalService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    private PayPalEnvironment GetEnvironment()
    {
        return new SandboxEnvironment(
            _configuration["PayPal:ClientId"],
            _configuration["PayPal:Secret"]
        );
    }

    private PayPalHttpClient GetClient()
    {
        return new PayPalHttpClient(GetEnvironment());
    }


    // إنشاء طلب دفع
    public async Task<string> CreateOrder(decimal totalAmount, int internalOrderId)

    //public async Task<string> CreateOrder(decimal totalAmount)
    {
        var request = new OrdersCreateRequest();
        request.Prefer("return=representation");
        request.RequestBody(new OrderRequest
        {
            CheckoutPaymentIntent = "CAPTURE",
            PurchaseUnits = new List<PurchaseUnitRequest>
            {
                new PurchaseUnitRequest
                {
                    AmountWithBreakdown = new AmountWithBreakdown
                    {
                        CurrencyCode = "USD",
                        Value = totalAmount.ToString("F2")
                    }
                }
            },
            ApplicationContext = new ApplicationContext
            {
               // ReturnUrl = "https://localhost:7017/api/payment/confirm",
                ReturnUrl = $"https://localhost:7017/api/payment/confirm?orderId={internalOrderId}",

                //ReturnUrl = "https://yourdomain.com/api/payment/confirm", // بعد الدفع الناجح
                CancelUrl = "https://localhost:7017/api/payment/cancel"
            }
        });

        var response = await GetClient().Execute(request);
        var result = response.Result<Order>();
        var approvalUrl = result.Links.FirstOrDefault(l => l.Rel == "approve")?.Href;
        return approvalUrl;
    }

    // تأكيد الدفع بعد العودة من PayPal
    public async Task<bool> CaptureOrder(string paypalOrderId)
    {
        var request = new OrdersCaptureRequest(paypalOrderId);
        request.RequestBody(new OrderActionRequest());

        var response = await GetClient().Execute(request);
        var result = response.Result<Order>();
        return result.Status == "COMPLETED";
    }
}
