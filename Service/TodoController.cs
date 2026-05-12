using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ReactEmbed.Service
{
    [Route("api/[controller]")]
    [ApiController]
    public class TodoController : ControllerBase
    {
        private readonly IHttpClientFactory _httpClientFactory;

        public TodoController(IHttpClientFactory httpClientFactory)
        {
            _httpClientFactory = httpClientFactory;
        }

        [HttpGet("first")]
        public async Task<IActionResult> GetFirstTodo()
         {
            // 1. Create a client to talk to the internet/internal network
            var client = _httpClientFactory.CreateClient();

            // 2. Make the call to the external API
            var targetUrl = "https://jsonplaceholder.typicode.com/todos/1";
            var response = await client.GetAsync(targetUrl);

            // 3. Handle errors if the downstream API is broken
            if (!response.IsSuccessStatusCode)
            {
                return StatusCode((int)response.StatusCode, "Failed to fetch from external API.");
            }

            // 4. Read the raw JSON string
            var data = await response.Content.ReadAsStringAsync();

            // 5. Pass the raw JSON directly back to the React frontend
            return Content(data, "application/json");
        }
    }
}
