using Microsoft.AspNetCore.Mvc;
using SwiftCommerce.API.Models;

[ApiController]
[Route("api/[controller]")]
public class PaymentController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly PayPalService _payPalService;

    public PaymentController(ApplicationDbContext context, PayPalService payPalService)
    {
        _context = context;
        _payPalService = payPalService;
    }

    // ⬅️ إنشاء طلب دفع
    [HttpPost("create-paypal-order")]
    public async Task<IActionResult> CreatePaypalOrder([FromQuery] int orderId)
    {
        var order = await _context.Orders.FindAsync(orderId);
        if (order == null)
            return NotFound("Order not found");

        var approvalUrl = await _payPalService.CreateOrder(order.TotalAmount, order.Id);
        //var approvalUrl = await _payPalService.CreateOrder(order.TotalAmount);
        return Ok(new { approvalUrl });
    }

    // ⬅️ تأكيد الدفع بعد العودة من PayPal
    [HttpGet("confirm")]
    public async Task<IActionResult> ConfirmPaypalOrder([FromQuery] string token, [FromQuery] string orderId)
    {
        var success = await _payPalService.CaptureOrder(token);

        if (!success)
            return BadRequest("Payment failed");

        var order = await _context.Orders.FindAsync(int.Parse(orderId));
        if (order == null)
            return NotFound("Order not found");

        order.Status = "Paid";
        await _context.SaveChangesAsync();

        return Ok(new { message = "Payment successful", orderId = order.Id });
    }
}
