
using System;
using System.Linq;
using Xunit;

public class PasswordAnalyzerTests
{
    // TC-01: Empty password
    [Fact]
    public void EmptyPassword_ShouldBeWeak()
    {
        var result = PasswordAnalyzer.Analyze("");

        Assert.Equal("Weak", result.Strength);
        Assert.Equal(0, result.Score);
    }

    // TC-02: Short password
    [Fact]
    public void ShortPassword_ShouldBeWeak()
    {
        var result = PasswordAnalyzer.Analyze("abc123");

        Assert.Equal("Weak", result.Strength);
    }

    // TC-03: Moderate password
    [Fact]
    public void MediumPassword_ShouldBeModerate()
    {
        var result = PasswordAnalyzer.Analyze("Password1");

        Assert.Equal("Moderate", result.Strength);
    }

    // TC-04: Strong password
    [Fact]
    public void ComplexPassword_ShouldBeStrong()
    {
        var result = PasswordAnalyzer.Analyze("K9#mT2!vL7@q");

        Assert.Equal("Strong", result.Strength);
        Assert.Equal(100, result.Score);
    }

    // TC-05: Repeated characters
    [Fact]
    public void RepeatedCharacters_ShouldNotBeStrong()
    {
        var result = PasswordAnalyzer.Analyze("AAAA1234!xyz");

        Assert.Equal("Moderate", result.Strength);

        Assert.Contains(
            "repeating characters",
            result.Suggestion
        );
    }

    // TC-06: Predictable sequences
    [Fact]
    public void PredictableSequence_ShouldBeDetected()
    {
        var result = PasswordAnalyzer.Analyze("Abc!123456xy");

        Assert.NotEqual("Strong", result.Strength);

        Assert.Contains(
            "predictable sequences",
            result.Suggestion
        );
    }

    // TC-07: Missing uppercase letter
    [Fact]
    public void MissingUppercase_ShouldProvideSuggestion()
    {
        var result = PasswordAnalyzer.Analyze("secure9!word");

        Assert.False(result.HasUppercase);
        Assert.Contains("uppercase letter", result.Suggestion);
    }

    // TC-08: Missing number
    [Fact]
    public void MissingNumber_ShouldProvideSuggestion()
    {
        var result = PasswordAnalyzer.Analyze("Secure!Password");

        Assert.False(result.HasNumber);
        Assert.Contains("Add a number", result.Suggestion);
    }

    // TC-09: Missing special character
    [Fact]
    public void MissingSpecial_ShouldProvideSuggestion()
    {
        var result = PasswordAnalyzer.Analyze("SecurePassword92");

        Assert.False(result.HasSpecial);
        Assert.Contains("special character", result.Suggestion);
    }

    // TC-10: Score validation
    [Fact]
    public void PasswordScore_ShouldStayWithinRange()
    {
        var result = PasswordAnalyzer.Analyze("Test123!");

        Assert.InRange(result.Score, 0, 100);
    }

    // TC-11: Common password detection
    [Fact]
    public void CommonPassword_ShouldBeWeak()
    {
        var result = PasswordAnalyzer.Analyze("password123");

        Assert.Equal("Weak", result.Strength);
        Assert.Contains("commonly used passwords", result.Suggestion);
    }

    // TC-12: Missing lowercase letter
    [Fact]
    public void MissingLowercase_ShouldProvideSuggestion()
    {
        var result = PasswordAnalyzer.Analyze("SECURE92!WORD");

        Assert.False(result.HasLowercase);
        Assert.Contains("lowercase letter", result.Suggestion);
    }

    // TC-13: Null password handling
    [Fact]
    public void NullPassword_ShouldBeHandledSafely()
    {
        var result = PasswordAnalyzer.Analyze(null!);

        Assert.Equal("Weak", result.Strength);
        Assert.Equal(0, result.Score);
    }
}

public class PasswordGeneratorTests
{
    // TC-14: Minimum valid password length
    [Fact]
    public void Generate12Characters_ShouldReturnCorrectLength()
    {
        string password = PasswordGenerator.Generate(12);

        Assert.Equal(12, password.Length);
    }

    // TC-15: Generate a 16-character password
    [Fact]
    public void Generate16Characters_ShouldReturnCorrectLength()
    {
        string password = PasswordGenerator.Generate(16);

        Assert.Equal(16, password.Length);
    }

    // TC-16: Maximum valid password length
    [Fact]
    public void Generate128Characters_ShouldReturnCorrectLength()
    {
        string password = PasswordGenerator.Generate(128);

        Assert.Equal(128, password.Length);
    }

    // TC-17: Default password length
    [Fact]
    public void GenerateDefaultPassword_ShouldHave16Characters()
    {
        string password = PasswordGenerator.Generate();

        Assert.Equal(16, password.Length);
    }

    // TC-18: Character variety
[Fact]
public void GeneratedPassword_ShouldContainAllCharacterTypes()
{
    string password = PasswordGenerator.Generate(16);

    Assert.Contains(password, c => char.IsUpper(c));
    Assert.Contains(password, c => char.IsLower(c));
    Assert.Contains(password, c => char.IsDigit(c));
    Assert.Contains(password, c => !char.IsLetterOrDigit(c));
}
    // TC-19: Reject lengths below minimum
    [Fact]
    public void GenerateBelowMinimum_ShouldThrowException()
    {
        Assert.Throws<ArgumentException>(
            () => PasswordGenerator.Generate(11)
        );
    }

    // TC-20: Reject lengths above maximum
    [Fact]
    public void GenerateAboveMaximum_ShouldThrowException()
    {
        Assert.Throws<ArgumentException>(
            () => PasswordGenerator.Generate(129)
        );
    }

    // TC-21: Reject negative lengths
    [Fact]
    public void GenerateNegativeLength_ShouldThrowException()
    {
        Assert.Throws<ArgumentException>(
            () => PasswordGenerator.Generate(-1)
        );
    }

    // TC-22: Reject zero length
    [Fact]
    public void GenerateZeroLength_ShouldThrowException()
    {
        Assert.Throws<ArgumentException>(
            () => PasswordGenerator.Generate(0)
        );
    }

    // TC-23: Verify randomized password generation
    [Fact]
    public void GeneratedPasswords_ShouldBeDifferent()
    {
        var passwords = Enumerable.Range(0, 20)
            .Select(_ => PasswordGenerator.Generate(16))
            .ToList();

        Assert.Equal(20, passwords.Distinct().Count());
    }
}
