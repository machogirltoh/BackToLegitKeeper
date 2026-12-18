using BackToLegitKeeper.Models;
using NUnit.Framework;

namespace BackToLegitKeeper.Tests;

public class Tests
{
    [Test]
    public void ValidEmail_ReturnsTrue()
    {
        bool result = ContactValidationHelper.IsValidContactDetail("csantos.pup@example.com");
        Assert.That(result, Is.True);
    }

    [Test]
    public void ValidPhoneNumber_ReturnsTrue()
    {
        bool result = ContactValidationHelper.IsValidContactDetail("09171234567");
        Assert.That(result, Is.True);
    }

    [Test]
    public void EmptyContact_ReturnsFalse_WhenFallbackDisabled()
    {
        bool result = ContactValidationHelper.IsValidContactDetail("", allowEmptyOrFallback: false);
        Assert.That(result, Is.False);
    }
}