using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BakeryManager.Data;
using BakeryManager.Models;

namespace BakeryManager.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BanhController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BanhController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Banh>>> GetAll()
        {
            return await _context.Banhs.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Banh>> GetById(int id)
        {
            var banh = await _context.Banhs.FindAsync(id);

            if (banh == null)
            {
                return NotFound();
            }

            return banh;
        }

        [HttpPost]
        public async Task<ActionResult<Banh>> Create(Banh banh)
        {
            _context.Banhs.Add(banh);

            await _context.SaveChangesAsync();

            return Ok(banh);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, Banh banh)
        {
            var existingBanh = await _context.Banhs.FindAsync(id);

            if (existingBanh == null)
            {
                return NotFound();
            }

            existingBanh.Name = banh.Name;
            existingBanh.Description = banh.Description;
            existingBanh.Image = banh.Image;
            existingBanh.Price = banh.Price;

            await _context.SaveChangesAsync();

            return Ok(existingBanh);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var banh = await _context.Banhs.FindAsync(id);

            if (banh == null)
            {
                return NotFound();
            }

            _context.Banhs.Remove(banh);

            await _context.SaveChangesAsync();

            return Ok();
        }
    }
}