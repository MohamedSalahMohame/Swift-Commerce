namespace SwiftCommerce.API.DTOs
{
    namespace SwiftCommerce.API.DTOs
    {
        public class ProductFilterDto
        {
            public string? Category { get; set; }
            public string? Brand { get; set; }
            public string? Type { get; set; }
            public decimal? MinPrice { get; set; }
            public decimal? MaxPrice { get; set; }
            public bool? OnOffer { get; set; } // true = only products with Offer > 0
            public string? Search { get; set; } // keyword search in description

        }
    }

}
