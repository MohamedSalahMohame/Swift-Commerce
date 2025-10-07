using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SwiftCommerce.API.Models;
using System.Security.Claims;

[ApiController]
[Route("api/[controller]")]
[Authorize] // 🔒 لازم المستخدم يكون مسجل دخول
public class OrderController : ControllerBase
{
    private readonly OrderService _orderService;
    private readonly ApplicationDbContext _context;

    public OrderController(OrderService orderService, ApplicationDbContext context)
    {
        _orderService = orderService;
        _context = context;
    }

    // Helper: Get logged-in user's ID from token
    private int GetUserId()
    {
        var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (string.IsNullOrEmpty(userIdClaim))
            throw new UnauthorizedAccessException("User ID not found in token.");

        return int.Parse(userIdClaim);
    }

    [HttpPost("create-order")]
    public async Task<IActionResult> CreateOrder()
    {
        try
        {
            var userId = GetUserId();
            var order = await _orderService.CreateOrderAsync(userId);
            return Ok(new { orderId = order.Id, totalAmount = order.TotalAmount });
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpGet("user")]
    public async Task<IActionResult> GetOrdersByUserId()
    {
        var userId = GetUserId();

        var orders = await _context.Orders
            .Include(o => o.Items)
            .ThenInclude(i => i.Product)
            .Where(o => o.UserId == userId)
            .ToListAsync();

        if (!orders.Any())
            return NotFound(new { Message = "No orders found for this user" });

        var result = orders.Select(order => new
        {
            order.OrderDate,
            order.TotalAmount,
            order.Status,
            order.Id,
            Items = order.Items.Select(i => new
            {
                ProductName = i.Product.Title,
                i.Quantity,
                i.UnitPrice
            }).ToList()
        });

        return Ok(result);
    }

    [HttpPut("{orderId}/cancel")]
    public async Task<IActionResult> CancelOrder(int orderId)
    {
        var userId = GetUserId();

        var order = await _context.Orders
            .Include(o => o.Items) // ✅ مهم عشان يحمل Items
            .FirstOrDefaultAsync(o => o.Id == orderId && o.UserId == userId);

        if (order == null)
            return NotFound(new { Message = "Order not found" });

        if (order.Status != "Pending")
            return BadRequest(new { Message = "Order cannot be cancelled because it is already processed" });

        order.Status = "Cancelled";
        await _context.SaveChangesAsync();

        return Ok(new
        {
            Message = "Order cancelled successfully",
            order.Id,
            order.Status
        });
    }
}
