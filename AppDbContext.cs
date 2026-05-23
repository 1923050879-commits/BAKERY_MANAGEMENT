using Microsoft.EntityFrameworkCore;
using BakeryManager.Models;

namespace BakeryManager.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Banh> Banhs { get; set; }

        public DbSet<User> Users { get; set; }
    }
}