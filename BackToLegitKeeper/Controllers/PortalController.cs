using BackToLegitKeeper.Data;
using BackToLegitKeeper.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace BackToLegitKeeper.Controllers;

public class PortalController : Controller
{
    private readonly ApplicationDbContext _context;
    private readonly string _stateFilePath;
    private static readonly object FileLock = new();
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        WriteIndented = true
    };

    public PortalController(ApplicationDbContext context, IWebHostEnvironment env)
    {
        _context = context;
        var dataFolder = Path.Combine(env.ContentRootPath, "App_Data");
        Directory.CreateDirectory(dataFolder);
        _stateFilePath = Path.Combine(dataFolder, "portal-state.json");
    }

    [HttpGet]
    public IActionResult Index()
    {
        return View();
    }

    [HttpGet]
    public IActionResult GetState()
    {
        lock (FileLock)
        {
            if (!System.IO.File.Exists(_stateFilePath))
            {
                return Ok(new { hasSavedState = false });
            }

            var json = System.IO.File.ReadAllText(_stateFilePath);
            var snapshot = JsonSerializer.Deserialize<PortalStateSnapshot>(json, JsonOptions);
            return Ok(new { hasSavedState = snapshot is not null, state = snapshot });
        }
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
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
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> SaveState([FromBody] PortalStateSnapshot state)
    {
        if (state == null)
            return BadRequest();

        lock (FileLock)
        {
            var json = JsonSerializer.Serialize(state, JsonOptions);
            System.IO.File.WriteAllText(_stateFilePath, json);
        }

        if (state.Users != null)
        {
            var incomingEmails = state.Users
                .Select(u => (u.Email ?? "").Trim().ToLower())
                .Where(e => !string.IsNullOrEmpty(e))
                .ToHashSet();

            var usersToRemove = await _context.Users
                .Where(u => !incomingEmails.Contains(u.Email.ToLower()))
                .ToListAsync();
            if (usersToRemove.Count > 0)
            {
                _context.Users.RemoveRange(usersToRemove);
            }

            foreach (var incomingUser in state.Users)
            {
                var normalizedEmail = (incomingUser.Email ?? "").Trim().ToLower();
                if (string.IsNullOrEmpty(normalizedEmail)) continue;

                var existingUser = await _context.Users
                    .FirstOrDefaultAsync(u => u.Email.ToLower() == normalizedEmail);

                if (existingUser == null)
                {
                    incomingUser.Email = normalizedEmail;
                    _context.Users.Add(incomingUser);
                }
                else
                {
                    existingUser.Name = incomingUser.Name;
                    existingUser.Contact = incomingUser.Contact;
                    existingUser.Password = incomingUser.Password;
                    existingUser.Role = incomingUser.Role;
                    existingUser.Avatar = incomingUser.Avatar;
                }
            }

            await _context.SaveChangesAsync();
        }

        if (state.Meetups != null)
        {
            var incomingMeetupIds = state.Meetups
                .Where(m => !string.IsNullOrWhiteSpace(m.Id))
                .Select(m => m.Id)
                .ToHashSet();

            var meetupsToRemove = await _context.MeetupRequests
                .Where(m => !incomingMeetupIds.Contains(m.Id))
                .ToListAsync();
            if (meetupsToRemove.Count > 0)
            {
                _context.MeetupRequests.RemoveRange(meetupsToRemove);
            }

            foreach (var incomingMeetup in state.Meetups)
            {
                if (string.IsNullOrWhiteSpace(incomingMeetup.Id)) continue;
                var existingMeetup = await _context.MeetupRequests
                    .FirstOrDefaultAsync(m => m.Id == incomingMeetup.Id);

                if (existingMeetup == null)
                {
                    _context.MeetupRequests.Add(incomingMeetup);
                }
                else
                {
                    existingMeetup.PostId = incomingMeetup.PostId;
                    existingMeetup.PostTitle = incomingMeetup.PostTitle;
                    existingMeetup.SenderName = incomingMeetup.SenderName;
                    existingMeetup.SenderEmail = incomingMeetup.SenderEmail;
                    existingMeetup.SenderAvatar = incomingMeetup.SenderAvatar;
                    existingMeetup.SenderContact = incomingMeetup.SenderContact;
                    existingMeetup.MeetupPlace = incomingMeetup.MeetupPlace;
                    existingMeetup.MeetupDateTime = incomingMeetup.MeetupDateTime;
                    existingMeetup.Message = incomingMeetup.Message;
                    existingMeetup.SentAt = incomingMeetup.SentAt;
                }
            }

            await _context.SaveChangesAsync();
        }

        if (state.Notifications != null)
        {
            var incomingIds = state.Notifications
                .Where(n => !string.IsNullOrWhiteSpace(n.Id))
                .Select(n => n.Id)
                .ToHashSet();

            var toRemove = await _context.Notifications
                .Where(n => !incomingIds.Contains(n.Id))
                .ToListAsync();
            if (toRemove.Count > 0)
            {
                _context.Notifications.RemoveRange(toRemove);
            }

            foreach (var incomingNotif in state.Notifications)
            {
                if (string.IsNullOrWhiteSpace(incomingNotif.Id)) continue;
                var existingNotif = await _context.Notifications
                    .FirstOrDefaultAsync(n => n.Id == incomingNotif.Id);

                if (existingNotif == null)
                {
                    _context.Notifications.Add(incomingNotif);
                }
                else
                {
                    existingNotif.Type = incomingNotif.Type;
                    existingNotif.Title = incomingNotif.Title;
                    existingNotif.Message = incomingNotif.Message;
                    existingNotif.CreatedAt = incomingNotif.CreatedAt;
                    existingNotif.Read = incomingNotif.Read;
                    existingNotif.RecipientEmail = incomingNotif.RecipientEmail;
                    existingNotif.RecipientEmails = incomingNotif.RecipientEmails ?? new List<string>();
                    existingNotif.TargetRole = incomingNotif.TargetRole;
                    existingNotif.ActorEmail = incomingNotif.ActorEmail;
                    existingNotif.PostId = incomingNotif.PostId;
                    existingNotif.MeetupId = incomingNotif.MeetupId;
                }
            }

            await _context.SaveChangesAsync();
        }

        return Ok(new { success = true });
    }

    private PortalStateSnapshot LoadSnapshotUnsafe()
    {
        if (!System.IO.File.Exists(_stateFilePath))
        {
            return new PortalStateSnapshot();
        }

        var json = System.IO.File.ReadAllText(_stateFilePath);
        return JsonSerializer.Deserialize<PortalStateSnapshot>(json, JsonOptions) ?? new PortalStateSnapshot();
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult RegisterQrTag([FromBody] QrTag tag)
    {
        if (tag is null || string.IsNullOrWhiteSpace(tag.TagId))
        {
            return BadRequest(new { ok = false, message = "Tag ID is required." });
        }

        lock (FileLock)
        {
            var snapshot = LoadSnapshotUnsafe();
            snapshot.QrTags ??= new List<QrTag>();

            var existingIndex = snapshot.QrTags.FindIndex(t =>
                string.Equals(t.TagId, tag.TagId.Trim(), StringComparison.OrdinalIgnoreCase));

            var normalizedTag = new QrTag
            {
                TagId = tag.TagId.Trim(),
                ItemName = tag.ItemName?.Trim() ?? "",
                Note = tag.Note?.Trim() ?? "",
                OwnerEmail = tag.OwnerEmail?.Trim() ?? "",
                OwnerName = tag.OwnerName?.Trim() ?? ""
            };

            if (existingIndex >= 0)
            {
                snapshot.QrTags[existingIndex] = normalizedTag;
            }
            else
            {
                snapshot.QrTags.Add(normalizedTag);
            }

            var json = JsonSerializer.Serialize(snapshot, JsonOptions);
            System.IO.File.WriteAllText(_stateFilePath, json);

            return Ok(new { ok = true, tag = normalizedTag });
        }
    }

    [HttpGet]
    public IActionResult LookupQrTag([FromQuery] string tagId)
    {
        if (string.IsNullOrWhiteSpace(tagId))
        {
            return BadRequest(new { ok = false, message = "Please provide a QR Tag ID." });
        }

        lock (FileLock)
        {
            var snapshot = LoadSnapshotUnsafe();
            var match = snapshot.QrTags?.FirstOrDefault(t =>
                string.Equals(t.TagId, tagId.Trim(), StringComparison.OrdinalIgnoreCase));

            if (match is null)
            {
                return NotFound(new { ok = false, message = "QR tag not found in registered records." });
            }

            return Ok(new { ok = true, tag = match });
        }
    }
}