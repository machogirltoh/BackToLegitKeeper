using System.Text.Json;
using BackToLegitKeeper.Models;
using Microsoft.AspNetCore.Mvc;

namespace BackToLegitKeeper.Controllers;

public class PortalController : Controller
{
    private readonly string _stateFilePath;
    private static readonly object FileLock = new();
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true,
        WriteIndented = true
    };

    public PortalController(IWebHostEnvironment env)
    {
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
    public IActionResult SaveState([FromBody] PortalStateSnapshot snapshot)
    {
        if (snapshot is null)
        {
            return BadRequest(new { ok = false, message = "Invalid state payload." });
        }

        lock (FileLock)
        {
            var json = JsonSerializer.Serialize(snapshot, JsonOptions);
            System.IO.File.WriteAllText(_stateFilePath, json);
        }

        return Ok(new { ok = true });
    }


}