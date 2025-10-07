using Microsoft.EntityFrameworkCore;
using SwiftCommerce.API.Models;

namespace SwiftCommerce.API.Services
{
    public class ProductService : IProductService
    {
        private readonly ApplicationDbContext _context;

        public ProductService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Product>> GetAllProductsAsync()
            => await _context.Products.ToListAsync();

        public async Task<Product?> GetProductByIdAsync(int id)
            => await _context.Products.FindAsync(id);

        public async Task<Product> CreateProductAsync(Product product)
        {
            _context.Products.Add(product);
            await _context.SaveChangesAsync();
            return product;
        }

        public async Task<Product?> UpdateProductAsync(int id, Product product)
        {
            var existing = await _context.Products.FindAsync(id);
            if (existing == null) return null;

            existing.Title = product.Title;
            existing.Price = product.Price;
            existing.Description = product.Description;

            await _context.SaveChangesAsync();
            return existing;
        }

        public async Task<bool> DeleteProductAsync(int id)
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null) return false;

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();
            return true;
        }
        /////////////////////////////////////////////////////
        public async Task<IEnumerable<ComputerProducts>> GetAllComAsync()
            => await _context.ComputerProductss.ToListAsync();
        public async Task<ComputerProducts?> GetComByIdAsync(int id)
          => await _context.ComputerProductss.FindAsync(id);

        public async Task<ComputerProducts> CreatComAsync(ComputerProducts computerProducts)
        {
            _context.ComputerProductss.Add(computerProducts);
            await _context.SaveChangesAsync();
            return computerProducts;
        }

        public async Task<ComputerProducts?> UpdateComAsync(int id, ComputerProducts computerProducts)
        {
            var existing = await _context.ComputerProductss.FindAsync(id);
            if (existing == null) return null;

            existing.Title = computerProducts.Title;
            existing.Price = computerProducts.Price;
            existing.Description = computerProducts.Description;

            await _context.SaveChangesAsync();
            return existing;
        }

        public async Task<bool> DeleteComAsync(int id)
        {
            var computerProducts = await _context.ComputerProductss.FindAsync(id);
            if (computerProducts == null) return false;

            _context.ComputerProductss.Remove(computerProducts);
            await _context.SaveChangesAsync();
            return true;
        }

    }

}
