using System.ComponentModel.DataAnnotations;

namespace ShopApp.Models
{
    public class Book
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Введите название книги")]
        public string Title { get; set; } = string.Empty;

        [Required(ErrorMessage = "Введите автора")]
        public string Author { get; set; } = string.Empty;

        [Required(ErrorMessage = "Введите описание")]
        public string Description { get; set; } = string.Empty;

        [Range(0.01, 10000, ErrorMessage = "Цена должна быть больше 0")]
        public decimal Price { get; set; }

        public string ImageUrl { get; set; } = string.Empty;
    }
}