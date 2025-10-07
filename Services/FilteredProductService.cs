using Microsoft.EntityFrameworkCore;
using SwiftCommerce.API.DTOs;
using SwiftCommerce.API.DTOs.SwiftCommerce.API.DTOs;
using SwiftCommerce.API.Models;

namespace SwiftCommerce.API.Services
{
    public interface IFilteredProductService
    {
        Task<List<Product>> GetFilteredProductsAsync(ProductFilterDto filters);
    }

    public class FilteredProductService : IFilteredProductService
    {
        private readonly ApplicationDbContext _context;

        public FilteredProductService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<Product>> GetFilteredProductsAsync(ProductFilterDto filters)
        {
            var query = _context.Products.AsQueryable();

            if (!string.IsNullOrEmpty(filters.Category))
                query = query.Where(p => p.Category == filters.Category);

            if (!string.IsNullOrEmpty(filters.Brand))
                query = query.Where(p => p.Brand == filters.Brand);

            if (!string.IsNullOrEmpty(filters.Type))
                query = query.Where(p => p.Type == filters.Type);

            if (filters.MinPrice.HasValue)
                query = query.Where(p => p.Price >= filters.MinPrice.Value);

            if (filters.MaxPrice.HasValue)
                query = query.Where(p => p.Price <= filters.MaxPrice.Value);

            if (filters.OnOffer == true)
                query = query.Where(p => p.Offer > 0); // ✅ only products with offers

            if (!string.IsNullOrWhiteSpace(filters.Search))
                query = query.Where(p => p.Description.Contains(filters.Search)); // ✅ search in Description

            return await query.ToListAsync();
        }
    }
}
