using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BackToLegitKeeper.Migrations;

/// <inheritdoc />
public partial class _20261217065202_InitialCreate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "ArchivedItems",
            columns: table => new
            {
                Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                Type = table.Column<string>(type: "nvarchar(max)", nullable: false),
                ItemTitle = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Status = table.Column<string>(type: "nvarchar(max)", nullable: false),
                FoundBy = table.Column<string>(type: "nvarchar(max)", nullable: false),
                OwnerName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                ClaimDate = table.Column<string>(type: "nvarchar(max)", nullable: false),
                ProofPhoto = table.Column<string>(type: "nvarchar(max)", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_ArchivedItems", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "FlagReports",
            columns: table => new
            {
                Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                PostId = table.Column<string>(type: "nvarchar(max)", nullable: false),
                PostTitle = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Reason = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Details = table.Column<string>(type: "nvarchar(max)", nullable: false),
                ReportedBy = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Status = table.Column<string>(type: "nvarchar(max)", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_FlagReports", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "MeetupRequests",
            columns: table => new
            {
                Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                PostId = table.Column<string>(type: "nvarchar(max)", nullable: false),
                PostTitle = table.Column<string>(type: "nvarchar(max)", nullable: false),
                SenderName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                SenderContact = table.Column<string>(type: "nvarchar(max)", nullable: false),
                MeetupPlace = table.Column<string>(type: "nvarchar(max)", nullable: false),
                MeetupDateTime = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Message = table.Column<string>(type: "nvarchar(max)", nullable: false),
                SentAt = table.Column<string>(type: "nvarchar(max)", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_MeetupRequests", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "Notifications",
            columns: table => new
            {
                Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                Type = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Message = table.Column<string>(type: "nvarchar(max)", nullable: false),
                CreatedAt = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Read = table.Column<bool>(type: "bit", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Notifications", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "Posts",
            columns: table => new
            {
                Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                Type = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Date = table.Column<string>(type: "nvarchar(max)", nullable: false),
                WhereFound = table.Column<string>(type: "nvarchar(max)", nullable: false),
                LocationZones = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Material = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Color = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Contact = table.Column<string>(type: "nvarchar(max)", nullable: false),
                MeetupSpot = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Photo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                IsAnonymous = table.Column<bool>(type: "bit", nullable: false),
                PosterName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                PosterEmail = table.Column<string>(type: "nvarchar(max)", nullable: false),
                PosterAvatar = table.Column<string>(type: "nvarchar(max)", nullable: false),
                ApprovalStatus = table.Column<string>(type: "nvarchar(max)", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Posts", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "QrTags",
            columns: table => new
            {
                TagId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                ItemName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Note = table.Column<string>(type: "nvarchar(max)", nullable: false),
                OwnerEmail = table.Column<string>(type: "nvarchar(max)", nullable: false),
                OwnerName = table.Column<string>(type: "nvarchar(max)", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_QrTags", x => x.TagId);
            });

        migrationBuilder.CreateTable(
            name: "Users",
            columns: table => new
            {
                Email = table.Column<string>(type: "nvarchar(450)", nullable: false),
                Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Contact = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Password = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Role = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Avatar = table.Column<string>(type: "nvarchar(max)", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Users", x => x.Email);
            });

        migrationBuilder.CreateTable(
            name: "PostComment",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                Author = table.Column<string>(type: "nvarchar(max)", nullable: false),
                Text = table.Column<string>(type: "nvarchar(max)", nullable: false),
                CreatedAt = table.Column<string>(type: "nvarchar(max)", nullable: false),
                LostFoundPostId = table.Column<string>(type: "nvarchar(450)", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_PostComment", x => x.Id);
                table.ForeignKey(
                    name: "FK_PostComment_Posts_LostFoundPostId",
                    column: x => x.LostFoundPostId,
                    principalTable: "Posts",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_PostComment_LostFoundPostId",
            table: "PostComment",
            column: "LostFoundPostId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "ArchivedItems");

        migrationBuilder.DropTable(
            name: "FlagReports");

        migrationBuilder.DropTable(
            name: "MeetupRequests");

        migrationBuilder.DropTable(
            name: "Notifications");

        migrationBuilder.DropTable(
            name: "PostComment");

        migrationBuilder.DropTable(
            name: "QrTags");

        migrationBuilder.DropTable(
            name: "Users");

        migrationBuilder.DropTable(
            name: "Posts");
    }
}
