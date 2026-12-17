using BackToLegitKeeper.Models;
using Microsoft.EntityFrameworkCore;

namespace BackToLegitKeeper.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<UserAccount> Users => Set<UserAccount>();
    public DbSet<LostFoundPost> Posts => Set<LostFoundPost>();
    public DbSet<ArchivedItem> ArchivedItems => Set<ArchivedItem>();
    public DbSet<FlagReport> FlagReports => Set<FlagReport>();
    public DbSet<MeetupRequest> MeetupRequests => Set<MeetupRequest>();
    public DbSet<PortalNotification> Notifications => Set<PortalNotification>();
    public DbSet<QrTag> QrTags => Set<QrTag>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // UserAccount uses Email as its Primary Key
        modelBuilder.Entity<UserAccount>()
            .HasKey(u => u.Email);

        // QrTag uses TagId as its Primary Key
        modelBuilder.Entity<QrTag>()
            .HasKey(q => q.TagId);

        // Store PostComments as a linked table owned by LostFoundPost
        modelBuilder.Entity<LostFoundPost>()
            .OwnsMany(p => p.Comments, c =>
            {
                c.WithOwner().HasForeignKey("LostFoundPostId");
                c.Property<int>("Id");
                c.HasKey("Id");
            });
    }
}