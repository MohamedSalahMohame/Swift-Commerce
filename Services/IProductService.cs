 using System.Collections.Generic;
 using System.Threading.Tasks;
 using SwiftCommerce.API.Models;

    namespace SwiftCommerce.API.Services
    {
    public interface IProductService
    {
        Task<IEnumerable<Product>> GetAllProductsAsync();
        Task<Product?> GetProductByIdAsync(int id);
        Task<Product> CreateProductAsync(Product product);
        Task<Product?> UpdateProductAsync(int id, Product product);
        Task<bool> DeleteProductAsync(int id);
        //////////////////////
        Task<IEnumerable<ComputerProducts>> GetAllComAsync();
        Task<ComputerProducts?> GetComByIdAsync(int id);
        Task<ComputerProducts> CreatComAsync(ComputerProducts computerProducts);
        Task<ComputerProducts?> UpdateComAsync(int id, ComputerProducts computerProducts);
        Task<bool> DeleteComAsync(int id);

    }

}

