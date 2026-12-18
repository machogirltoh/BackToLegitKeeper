using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BackToLegitKeeper.Migrations;

/// <inheritdoc />
public partial class _20261218155104_AddNotificationAndMeetupFields : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.Sql(@"
IF COL_LENGTH('MeetupRequests', 'SenderEmail') IS NULL
    ALTER TABLE [MeetupRequests] ADD [SenderEmail] nvarchar(max) NOT NULL DEFAULT N'';
IF COL_LENGTH('MeetupRequests', 'SenderAvatar') IS NULL
    ALTER TABLE [MeetupRequests] ADD [SenderAvatar] nvarchar(max) NOT NULL DEFAULT N'';

IF COL_LENGTH('Notifications', 'RecipientEmail') IS NULL
    ALTER TABLE [Notifications] ADD [RecipientEmail] nvarchar(max) NOT NULL DEFAULT N'';
IF COL_LENGTH('Notifications', 'RecipientEmails') IS NULL
    ALTER TABLE [Notifications] ADD [RecipientEmails] nvarchar(max) NOT NULL DEFAULT N'[]';
IF COL_LENGTH('Notifications', 'TargetRole') IS NULL
    ALTER TABLE [Notifications] ADD [TargetRole] nvarchar(max) NOT NULL DEFAULT N'';
IF COL_LENGTH('Notifications', 'ActorEmail') IS NULL
    ALTER TABLE [Notifications] ADD [ActorEmail] nvarchar(max) NOT NULL DEFAULT N'';
IF COL_LENGTH('Notifications', 'PostId') IS NULL
    ALTER TABLE [Notifications] ADD [PostId] nvarchar(max) NOT NULL DEFAULT N'';
IF COL_LENGTH('Notifications', 'MeetupId') IS NULL
    ALTER TABLE [Notifications] ADD [MeetupId] nvarchar(max) NOT NULL DEFAULT N'';

IF COL_LENGTH('PostComment', 'AuthorEmail') IS NULL
    ALTER TABLE [PostComment] ADD [AuthorEmail] nvarchar(max) NOT NULL DEFAULT N'';
");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(name: "SenderEmail", table: "MeetupRequests");
        migrationBuilder.DropColumn(name: "SenderAvatar", table: "MeetupRequests");

        migrationBuilder.DropColumn(name: "RecipientEmail", table: "Notifications");
        migrationBuilder.DropColumn(name: "RecipientEmails", table: "Notifications");
        migrationBuilder.DropColumn(name: "TargetRole", table: "Notifications");
        migrationBuilder.DropColumn(name: "ActorEmail", table: "Notifications");
        migrationBuilder.DropColumn(name: "PostId", table: "Notifications");
        migrationBuilder.DropColumn(name: "MeetupId", table: "Notifications");

        migrationBuilder.DropColumn(name: "AuthorEmail", table: "PostComment");
    }
}
