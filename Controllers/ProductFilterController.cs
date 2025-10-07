using Microsoft.AspNetCore.Mvc;
using SwiftCommerce.API.DTOs;
using SwiftCommerce.API.DTOs.SwiftCommerce.API.DTOs;
using SwiftCommerce.API.Services;

namespace SwiftCommerce.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductFilterController : ControllerBase
    {
        private readonly IFilteredProductService _productService;

        public ProductFilterController(IFilteredProductService productService)
        {
            _productService = productService;
        }

        [HttpGet]
        public async Task<IActionResult> GetFilteredProducts(
    [FromQuery] string? category,
    [FromQuery] string? brand,
    [FromQuery] string? type,
    [FromQuery] decimal? minPrice,
    [FromQuery] decimal? maxPrice,
    [FromQuery] bool? onOffer,
    [FromQuery] string? search)
        {
            var filters = new ProductFilterDto
            {
                Category = category,
                Brand = brand,
                Type = type,
                MinPrice = minPrice,
                MaxPrice = maxPrice,
                OnOffer = onOffer,
                Search = search
            };

            var products = await _productService.GetFilteredProductsAsync(filters);
            return Ok(products);
        }

    }
}
