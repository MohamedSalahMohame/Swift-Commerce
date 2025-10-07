using Microsoft.EntityFrameworkCore;
using SwiftCommerce.API.Models;

public class OrderService
{
    private readonly ApplicationDbContext _context;
    private readonly ICartService _cartService;

    public OrderService(ApplicationDbContext context, ICartService cartService)
    {
        _context = context;
        _cartService = cartService;
    }

    public async Task<Order> CreateOrderAsync(int userId)
    {
        var cartItems = await _cartService.GetCartItemsAsync(userId);

        if (!cartItems.Any())
            throw new Exception("Cart is empty");

        var orderItems = cartItems.Select(ci => new OrderItem
        {
            ProductId = ci.ProductId,
            Quantity = ci.Quantity,
            UnitPrice = ci.Product.Price
        }).ToList();

        var total = orderItems.Sum(oi => oi.UnitPrice * oi.Quantity);

        var order = new Order
        {
            UserId = userId,
            TotalAmount = total,
            Items = orderItems
        };

        _context.Orders.Add(order);
        await _context.SaveChangesAsync();

        return order;
    }
}
