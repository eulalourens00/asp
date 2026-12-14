using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.ComponentModel.DataAnnotations;

namespace ShopApp.Areas.Identity.Pages.Account
{
    public class RegisterModel : PageModel
    {
        private readonly UserManager<IdentityUser> _userManager;
        private readonly SignInManager<IdentityUser> _signInManager;

        public RegisterModel(UserManager<IdentityUser> userManager, SignInManager<IdentityUser> signInManager)
        {
            _userManager = userManager;
            _signInManager = signInManager;
        }

        [BindProperty]
        public InputModel Input { get; set; } = default!;

        public class InputModel
        {
            [Required]
            [EmailAddress]
            public string Email { get; set; } = default!;

            [Required]
            [StringLength(100, MinimumLength = 4)]
            [DataType(DataType.Password)]
            public string Password { get; set; } = default!;

            [DataType(DataType.Password)]
            [Compare("Password", ErrorMessage = "Пароли не совпадают.")]
            public string ConfirmPassword { get; set; } = default!;
        }

        public async Task<IActionResult> OnPostAsync()
        {
            Console.WriteLine("=== REGISTER POST STARTED ===");

            // Читаем данные напрямую из формы
            var email = Request.Form["Input.Email"].ToString();
            var password = Request.Form["Input.Password"].ToString();
            var confirmPassword = Request.Form["Input.ConfirmPassword"].ToString();

            Console.WriteLine($"Email: {email}, Password length: {password?.Length}");

            // Проверяем, что поля заполнены
            if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
            {
                Console.WriteLine("ОШИБКА: Поля пустые!");
                ModelState.AddModelError(string.Empty, "Заполните все поля.");
                return Page();
            }

            if (password != confirmPassword)
            {
                Console.WriteLine("ОШИБКА: Пароли не совпадают!");
                ModelState.AddModelError(string.Empty, "Пароли не совпадают.");
                return Page();
            }

            var user = new IdentityUser { UserName = email, Email = email, EmailConfirmed = true };
            var result = await _userManager.CreateAsync(user, password);

            Console.WriteLine($"CreateAsync result: Succeeded={result.Succeeded}");

            if (result.Succeeded)
            {
                Console.WriteLine("User CREATED!");
                await _userManager.AddToRoleAsync(user, "User");
                await _signInManager.SignInAsync(user, isPersistent: false);
                Console.WriteLine("User SIGNED IN!");
                return RedirectToAction("Index", "Home");
            }

            foreach (var error in result.Errors)
            {
                Console.WriteLine($"ERROR: {error.Code} - {error.Description}");
                ModelState.AddModelError(string.Empty, error.Description);
            }

            return Page();
        }
    }
}