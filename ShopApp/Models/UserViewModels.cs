using System.ComponentModel.DataAnnotations;

namespace ShopApp.Models
{
    public class UserViewModel
    {
        public string Id { get; set; } = "";
        public string Email { get; set; } = "";
        public bool IsAdmin { get; set; }
    }

    public class EditEmailViewModel
    {
        public string Id { get; set; } = "";

        [Required]
        [EmailAddress]
        public string NewEmail { get; set; } = "";
    }

    public class ChangePasswordViewModel
    {
        public string Id { get; set; } = "";
        public string Email { get; set; } = "";

        [Required]
        [StringLength(100, MinimumLength = 4)]
        [DataType(DataType.Password)]
        public string NewPassword { get; set; } = "";
    }
}