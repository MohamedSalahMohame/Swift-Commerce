using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace SwiftCommerce.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UploadController : ControllerBase
    {
        private readonly IWebHostEnvironment _env;

        public UploadController(IWebHostEnvironment env)
        {
            _env = env;
        }

        [HttpPost("image")]
        public async Task<IActionResult> UploadImage(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            // Optional: Validate file type
            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif" };
            var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (!allowedExtensions.Contains(extension))
                return BadRequest("Invalid file type.");

            // Generate a unique filename to avoid collisions
            // var uniqueFileName = Guid.NewGuid().ToString() + extension;
            var uniqueFileName = Path.GetFileName(file.FileName);

            // Full path to save the image
            var path = Path.Combine(_env.WebRootPath, "images", uniqueFileName);

            using (var stream = new FileStream(path, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            // Return the public image URL
            var imageUrl = $"{Request.Scheme}://{Request.Host}/images/{uniqueFileName}";

            return Ok(new { imageUrl });
        }
    }
}

