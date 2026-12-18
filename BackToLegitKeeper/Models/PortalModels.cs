using System.Text.Json.Serialization;
using System.Text.RegularExpressions;

namespace BackToLegitKeeper.Models;

public class UserAccount
{
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Contact { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string Role { get; set; } = "user"; // "user" or "admin"
    public string Avatar { get; set; } = string.Empty;
}

public class PostComment
{
    public string Author { get; set; } = string.Empty;
    public string AuthorEmail { get; set; } = string.Empty;
    public string Text { get; set; } = string.Empty;
    public string CreatedAt { get; set; } = string.Empty;
}

public class LostFoundPost
{
    public string Id { get; set; } = string.Empty;
    public string Type { get; set; } = "found"; // "found" or "lost"
    public string Title { get; set; } = string.Empty;
    public string Date { get; set; } = string.Empty;
    public string WhereFound { get; set; } = string.Empty;
    public List<string> LocationZones { get; set; } = new();
    public string Material { get; set; } = string.Empty;
    public string Color { get; set; } = string.Empty;
    public string Contact { get; set; } = string.Empty;
    public string MeetupSpot { get; set; } = string.Empty;
    public string Photo { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public bool IsAnonymous { get; set; }
    public string PosterName { get; set; } = string.Empty;
    public string PosterEmail { get; set; } = string.Empty;
    public string PosterAvatar { get; set; } = string.Empty;
    public string ApprovalStatus { get; set; } = "pending"; // "pending" or "approved"
    public List<PostComment> Comments { get; set; } = new();
}

public class ArchivedItem
{
    public string Id { get; set; } = string.Empty;
    public string Type { get; set; } = "found";
    public string ItemTitle { get; set; } = string.Empty;
    public string Status { get; set; } = "Claimed"; // "Claimed" or "Not Claimed"
    public string FoundBy { get; set; } = string.Empty;
    public string OwnerName { get; set; } = string.Empty;
    public string ClaimDate { get; set; } = string.Empty;
    public string ProofPhoto { get; set; } = string.Empty;
}

public class FlagReport
{
    public string Id { get; set; } = string.Empty;
    public string PostId { get; set; } = string.Empty;
    public string PostTitle { get; set; } = string.Empty;
    public string Reason { get; set; } = string.Empty;
    public string Details { get; set; } = string.Empty;
    public string ReportedBy { get; set; } = string.Empty;
    public string Status { get; set; } = "Open";
}

public class MeetupRequest
{
    public string Id { get; set; } = string.Empty;
    public string PostId { get; set; } = string.Empty;
    public string PostTitle { get; set; } = string.Empty;
    public string SenderName { get; set; } = string.Empty;
    public string SenderEmail { get; set; } = string.Empty;
    public string SenderAvatar { get; set; } = string.Empty;
    public string SenderContact { get; set; } = string.Empty;
    public string MeetupPlace { get; set; } = string.Empty;
    public string MeetupDateTime { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string SentAt { get; set; } = string.Empty;
}

public class PortalNotification
{
    public string Id { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string CreatedAt { get; set; } = string.Empty;
    public bool Read { get; set; }
    public string RecipientEmail { get; set; } = string.Empty;
    public List<string> RecipientEmails { get; set; } = new();
    public string TargetRole { get; set; } = string.Empty;
    public string ActorEmail { get; set; } = string.Empty;
    public string PostId { get; set; } = string.Empty;
    public string MeetupId { get; set; } = string.Empty;
}

public class PortalStateSnapshot
{
    [JsonPropertyName("users")]
    public List<UserAccount> Users { get; set; } = new();

    [JsonPropertyName("posts")]
    public List<LostFoundPost> Posts { get; set; } = new();

    [JsonPropertyName("archived")]
    public List<ArchivedItem> Archived { get; set; } = new();

    [JsonPropertyName("reports")]
    public List<FlagReport> Reports { get; set; } = new();

    [JsonPropertyName("meetups")]
    public List<MeetupRequest> Meetups { get; set; } = new();

    [JsonPropertyName("notifications")]
    public List<PortalNotification> Notifications { get; set; } = new();

    [JsonPropertyName("currentUserEmail")]
    public string? CurrentUserEmail { get; set; }

    [JsonPropertyName("qrTags")]
    public List<QrTag> QrTags { get; set; } = new();

}

public static class ContactValidationHelper
{
    public const string DefaultFoundFallback = "In-App Comments / Meetup Only";

    public static bool IsValidContactDetail(string? value, bool allowEmptyOrFallback = false)
    {
        var trimmed = value?.Trim() ?? string.Empty;

        if (string.IsNullOrEmpty(trimmed))
            return allowEmptyOrFallback;

        if (allowEmptyOrFallback && string.Equals(trimmed, DefaultFoundFallback, StringComparison.OrdinalIgnoreCase))
            return true;

        // 1. Valid email address containing '@'
        if (trimmed.Contains('@') && !trimmed.StartsWith('@'))
        {
            return Regex.IsMatch(trimmed, @"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$");
        }

        // 2. Valid phone number (7-15 digits with optional +, spaces, dashes, parentheses)
        var digitsOnly = Regex.Replace(trimmed, @"[\s\-\(\)\+]", "");
        if (Regex.IsMatch(trimmed, @"^[\d\s\-\(\)\+]+$") && digitsOnly.Length >= 7 && digitsOnly.Length <= 15)
        {
            return true;
        }

        // 3. Project-supported handles / Messenger links / campus office contacts
        if (Regex.IsMatch(trimmed, @"^@[A-Za-z0-9._]{2,}$") ||
            Regex.IsMatch(trimmed, @"^(https?:\/\/)?(www\.)?(m\.me|fb\.com|facebook\.com|t\.me)\/[^\s]+$", RegexOptions.IgnoreCase) ||
            string.Equals(trimmed, "PUP Admin Office", StringComparison.OrdinalIgnoreCase))
        {
            return true;
        }
        // 4. Allow general Messenger names / words and numbers (at least 3 characters)
        if (Regex.IsMatch(trimmed, @"^[A-Za-z0-9\s._\-@:\/]+$") && trimmed.Length >= 3)
        {
            return true;
        }

        return false;
    }
}