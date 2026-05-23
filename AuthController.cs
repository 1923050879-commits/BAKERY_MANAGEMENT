using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BakeryManager.Data;
using BakeryManager.Models;

namespace BakeryManager.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        // REGISTER
        [HttpPost("register")]
        public IActionResult Register([FromBody] User user)
        {
            var checkUser = _context.Users
                .FirstOrDefault(x => x.Username == user.Username);

            if (checkUser != null)
            {
                return BadRequest("Tài khoản đã tồn tại");
            }

            user.Role = "Customer";

            _context.Users.Add(user);

            _context.SaveChanges();

            return Ok(user);
        }

        // LOGIN
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest loginUser)
        {
            // ADMIN
            if (loginUser.username == "admin" &&
                loginUser.password == "Admin123")
            {
                return Ok(new
                {
                    username = "admin",
                    role = "Admin"
                });
            }

            // CUSTOMER
            var user = _context.Users
                .FirstOrDefault(x =>
                    x.Username == loginUser.username &&
                    x.Password == loginUser.password);

            if (user == null)
            {
                return BadRequest("Sai tài khoản hoặc mật khẩu");
            }

            return Ok(new
            {
                username = user.Username,
                role = user.Role
            });
        }
    }
}