using SwiftCommerce.API.DTOs;
using SwiftCommerce.API.Models;

public interface ICartService
{
    Task<CartItem> AddToCartAsync(int userId, int productId);
    Task<List<CartItem>> GetCartItemsAsync(int userId);
    Task<bool> RemoveFromCartAsync(int userId, int productId);
    Task<bool> UpdateQuantityAsync(int userId, int productId, int quantity);

    Task<decimal> GetCartTotalAsync(int userId);   // ← Add this
    Task<List<CartItemDto>> GetCartItemsForUserAsync(int userId);



}
