using Microsoft.AspNetCore.Cors.Infrastructure;
using Microsoft.EntityFrameworkCore;
using SwiftCommerce.API.DTOs;
using SwiftCommerce.API.Models;

public class CartService : ICartService
{
    private readonly ApplicationDbContext _context;

    public CartService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<CartItem> AddToCartAsync(int userId, int productId)
    {
        var existingItem = await _context.CartItems
            .FirstOrDefaultAsync(c => c.UserId == userId && c.ProductId == productId);

        if (existingItem != null)
        {
            existingItem.Quantity += 1;
        }
        else
        {
            existingItem = new CartItem
            {
                UserId = userId,
                ProductId = productId,
                Quantity = 1
            };
            _context.CartItems.Add(existingItem);
        }

        await _context.SaveChangesAsync();
        return existingItem;
    }
    //public async Task<List<CartItem>> GetCartItemsAsync(int userId)
    //{
    //    return await _context.CartItems
    //        .Include(c => c.Product)
    //        .Where(c => c.UserId == userId)
    //        .ToListAsync();
    //}




    










    //public async Task<bool> RemoveFromCartAsync(int userId, int productId)
    //{
    //    var item = await _context.CartItems
    //        .FirstOrDefaultAsync(c => c.UserId == userId && c.ProductId == productId);

    //    if (item == null) return false;

    //    if (item.Quantity > 1)
    //        item.Quantity -= 1;
    //    else
    //        _context.CartItems.Remove(item);

    //    await _context.SaveChangesAsync();
    //    return true;
    //}


    public async Task<bool> RemoveFromCartAsync(int userId, int productId)
    {
        var item = await _context.CartItems
            .FirstOrDefaultAsync(c => c.UserId == userId && c.ProductId == productId);

        if (item == null) return false;

        // Always remove the record from the DB
        _context.CartItems.Remove(item);

        await _context.SaveChangesAsync();
        return true;
    }











    public async Task<bool> UpdateQuantityAsync(int userId, int productId, int quantity)
    {
        var item = await _context.CartItems
            .FirstOrDefaultAsync(c => c.UserId == userId && c.ProductId == productId);

        if (item == null) return false;

        if (quantity == 0)
        {
            _context.CartItems.Remove(item);
        }
        else
        {
            item.Quantity = quantity;
        }

        await _context.SaveChangesAsync();
        return true;
    }


    public async Task<List<CartItemDto>> GetCartItemsForUserAsync(int userId)
    {
        return await _context.CartItems
            .Include(c => c.Product)   // ensures Product is loaded
            .Where(c => c.UserId == userId)
            .Select(c => new CartItemDto
            {
                ProductId = c.ProductId,           // ✅ add productId
                Quantity = c.Quantity,
                Title = c.Product.Title,
                Price = c.Product.Price,
                ImageUrl = c.Product.ImageUrl      // ✅ add imageUrl (if Product has it)
            })
            .ToListAsync();
    }

    public async Task<decimal> GetCartTotalAsync(int userId)
    {
        var cartItems = await _context.CartItems
            .Include(c => c.Product)
            .Where(c => c.UserId == userId)
            .ToListAsync();

        return cartItems.Sum(item => item.Product.Price * item.Quantity);
    }

    async Task<List<CartItem>> ICartService.GetCartItemsAsync(int userId)
    {
        return await _context.CartItems
          .Include(c => c.Product)
     .Where(c => c.UserId == userId)
        .ToListAsync();
    }

}
