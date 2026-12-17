using BackToLegitKeeper.Data;
using BackToLegitKeeper.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BackToLegitKeeper.Controllers;

public class PortalController : Controller
{
    private readonly ApplicationDbContext _db;

    public PortalController(ApplicationDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public IActionResult Index()
    {
        return View();
    }

    [HttpGet]
    public async Task<IActionResult> GetState()
    {
        var users = await _db.Users.AsNoTracking().ToListAsync();
        var posts = await _db.Posts.AsNoTracking().ToListAsync();
        var archived = await _db.ArchivedItems.AsNoTracking().ToListAsync();
        var reports = await _db.FlagReports.AsNoTracking().ToListAsync();
        var meetups = await _db.MeetupRequests.AsNoTracking().ToListAsync();
        var notifications = await _db.Notifications.AsNoTracking().ToListAsync();
        var qrTags = await _db.QrTags.AsNoTracking().ToListAsync();

        bool hasSavedState =
            users.Count > 0 ||
            posts.Count > 0 ||
            archived.Count > 0 ||
            reports.Count > 0 ||
            meetups.Count > 0 ||
            notifications.Count > 0 ||
            qrTags.Count > 0;

        if (!hasSavedState)
        {
            return Ok(new { hasSavedState = false });
        }

        var snapshot = new PortalStateSnapshot
        {
            Users = users,
            Posts = posts,
            Archived = archived,
            Reports = reports,
            Meetups = meetups,
            Notifications = notifications,
            QrTags = qrTags,
            CurrentUserEmail = Request.Cookies["BalikUserEmail"]
        };

    
        return Ok(new { hasSavedState = true, state = snapshot });
    }

    [HttpPost]
    public IActionResult ValidatePost([FromBody] LostFoundPost post)
    {
        if (post is null)
        {
            return BadRequest(new { ok = false, message = "Invalid post payload." });
        }

        if (string.IsNullOrWhiteSpace(post.Title) ||
            string.IsNullOrWhiteSpace(post.Date) ||
            string.IsNullOrWhiteSpace(post.WhereFound) ||
            string.IsNullOrWhiteSpace(post.Material) ||
            string.IsNullOrWhiteSpace(post.Color))
        {
            return BadRequest(new { ok = false, message = "Please fill in all required item details." });
        }

        bool allowFallback = string.Equals(post.Type, "found", StringComparison.OrdinalIgnoreCase);
        if (!ContactValidationHelper.IsValidContactDetail(post.Contact, allowFallback))
        {
            return BadRequest(new
            {
                ok = false,
                message = "Please provide a valid phone number, email containing @, @handle, or Messenger link."
            });
        }

        return Ok(new { ok = true });
    }

    [HttpPost]
    public async Task<IActionResult> SaveState([FromBody] PortalStateSnapshot snapshot)
    {
        if (snapshot is null)
        {
            return BadRequest(new { ok = false, message = "Invalid state payload." });
        }

        await using var tx = await _db.Database.BeginTransactionAsync();

        // Replace current tables cleanly with the latest snapshot
        _db.Users.RemoveRange(await _db.Users.ToListAsync());
        _db.Posts.RemoveRange(await _db.Posts.ToListAsync());
        _db.ArchivedItems.RemoveRange(await _db.ArchivedItems.ToListAsync());
        _db.FlagReports.RemoveRange(await _db.FlagReports.ToListAsync());
        _db.MeetupRequests.RemoveRange(await _db.MeetupRequests.ToListAsync());
        _db.Notifications.RemoveRange(await _db.Notifications.ToListAsync());
        _db.QrTags.RemoveRange(await _db.QrTags.ToListAsync());

        await _db.SaveChangesAsync();

        // Deduplicate by primary key in case the frontend sent duplicates
        var distinctUsers = (snapshot.Users ?? new())
            .Where(u => !string.IsNullOrWhiteSpace(u.Email))
            .GroupBy(u => u.Email.Trim(), StringComparer.OrdinalIgnoreCase)
            .Select(g =>
            {
                var u = g.First();
                u.Email = u.Email.Trim();
                return u;
            })
            .ToList();

        var distinctPosts = (snapshot.Posts ?? new())
            .Where(p => !string.IsNullOrWhiteSpace(p.Id))
            .GroupBy(p => p.Id.Trim(), StringComparer.OrdinalIgnoreCase)
            .Select(g =>
            {
                var p = g.First();
                p.Id = p.Id.Trim();
                p.Comments ??= new List<PostComment>();
                return p;
            })
            .ToList();

        var distinctQrTags = (snapshot.QrTags ?? new())
            .Where(q => !string.IsNullOrWhiteSpace(q.TagId))
            .GroupBy(q => q.TagId.Trim(), StringComparer.OrdinalIgnoreCase)
            .Select(g =>
            {
                var q = g.First();
                q.TagId = q.TagId.Trim();
                return q;
            })
            .ToList();

        if (distinctUsers.Count > 0) await _db.Users.AddRangeAsync(distinctUsers);
        if (distinctPosts.Count > 0) await _db.Posts.AddRangeAsync(distinctPosts);
        if (snapshot.Archived?.Count > 0) await _db.ArchivedItems.AddRangeAsync(snapshot.Archived);
        if (snapshot.Reports?.Count > 0) await _db.FlagReports.AddRangeAsync(snapshot.Reports);
        if (snapshot.Meetups?.Count > 0) await _db.MeetupRequests.AddRangeAsync(snapshot.Meetups);
        if (snapshot.Notifications?.Count > 0) await _db.Notifications.AddRangeAsync(snapshot.Notifications);
        if (distinctQrTags.Count > 0) await _db.QrTags.AddRangeAsync(distinctQrTags);

        await _db.SaveChangesAsync();
        await tx.CommitAsync();

        if (string.IsNullOrWhiteSpace(snapshot.CurrentUserEmail))
        {
            Response.Cookies.Delete("BalikUserEmail");
        }
        else
        {
            Response.Cookies.Append("BalikUserEmail", snapshot.CurrentUserEmail.Trim(), new CookieOptions
            {
                HttpOnly = true,
                SameSite = SameSiteMode.Lax,
                Expires = DateTimeOffset.UtcNow.AddDays(7)
            });
        }

        return Ok(new { ok = true });
    }

    [HttpPost]
    public async Task<IActionResult> RegisterQrTag([FromBody] QrTag tag)
    {
        if (tag is null || string.IsNullOrWhiteSpace(tag.TagId))
        {
            return BadRequest(new { ok = false, message = "Tag ID is required." });
        }

        var cleanId = tag.TagId.Trim();
        var existing = await _db.QrTags
            .FirstOrDefaultAsync(t => t.TagId.ToLower() == cleanId.ToLower());

        if (existing is not null)
        {
            existing.ItemName = tag.ItemName?.Trim() ?? "";
            existing.Note = tag.Note?.Trim() ?? "";
            existing.OwnerEmail = tag.OwnerEmail?.Trim() ?? "";
            existing.OwnerName = tag.OwnerName?.Trim() ?? "";
        }
        else
        {
            existing = new QrTag
            {
                TagId = cleanId,
                ItemName = tag.ItemName?.Trim() ?? "",
                Note = tag.Note?.Trim() ?? "",
                OwnerEmail = tag.OwnerEmail?.Trim() ?? "",
                OwnerName = tag.OwnerName?.Trim() ?? ""
            };
            await _db.QrTags.AddAsync(existing);
        }

        await _db.SaveChangesAsync();
        return Ok(new { ok = true, tag = existing });
    }

    [HttpGet]
    public async Task<IActionResult> LookupQrTag([FromQuery] string tagId)
    {
        if (string.IsNullOrWhiteSpace(tagId))
        {
            return BadRequest(new { ok = false, message = "Please provide a QR Tag ID." });
        }

        var cleanId = tagId.Trim();
        var match = await _db.QrTags
            .AsNoTracking()
            .FirstOrDefaultAsync(t => t.TagId.ToLower() == cleanId.ToLower());

        if (match is null)
        {
            return NotFound(new { ok = false, message = "QR tag not found in registered records." });
        }

        return Ok(new { ok = true, tag = match });
    }
}