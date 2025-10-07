using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using SwiftCommerce.API.Services;
using SwiftCommerce.API.DTOs;

[ApiController]
[Route("api/[controller]")]
[Authorize] // 🔒 Protect all endpoints in this controller
public class CartController : ControllerBase
{
    private readonly ICartService _cartService;

    public CartController(ICartService cartService)
    {
        _cartService = cartService;
    }

    // Helper: Get logged-in user's ID from token
    private int GetUserId()
    {
        var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (string.IsNullOrEmpty(userIdClaim))
            throw new UnauthorizedAccessException("User ID not found in token.");

        return int.Parse(userIdClaim);
    }

    [HttpPost("add")]
    public async Task<IActionResult> AddToCart([FromQuery] int productId)
    {
        var userId = GetUserId();
        var cartItem = await _cartService.AddToCartAsync(userId, productId);
        return Ok(cartItem);
    }

    [HttpGet("all")]
    public async Task<IActionResult> GetAllCart()
    {
        var userId = GetUserId();
        var items = await _cartService.GetCartItemsAsync(userId);
        return Ok(items);
    }

    [HttpGet("user")]
    public async Task<IActionResult> GetCart()
    {
        var userId = GetUserId();
        if (userId == 0) return Unauthorized("User not authenticated.");

        var items = await _cartService.GetCartItemsForUserAsync(userId);
        return Ok(items);
    }

    [HttpDelete("remove")]
    public async Task<IActionResult> RemoveFromCart([FromQuery] int productId)
    {
        var userId = GetUserId();
        var result = await _cartService.RemoveFromCartAsync(userId, productId);
        return result ? Ok("Removed") : NotFound("Item not found");
    }

    [HttpPut("update")]
    public async Task<IActionResult> UpdateQuantity([FromQuery] int productId, [FromQuery] int quantity)
    {
        var userId = GetUserId();
        var result = await _cartService.UpdateQuantityAsync(userId, productId, quantity);
        return result ? Ok("Quantity updated") : NotFound("Item not found");
    }

    [HttpGet("total")]
    public async Task<IActionResult> GetCartTotal()
    {
        var userId = GetUserId();
        var total = await _cartService.GetCartTotalAsync(userId);
        return Ok(new { total });
    }
}


