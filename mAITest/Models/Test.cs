public class Test
{
    public int TestID { get; set; }
    public DateTime? TestDate { get; set; }
    public string? Name { get; set; }
    public string? Topic { get; set; }
    public List<Question> Questions { get; set; } = new List<Question>();
    public int TotalSuccess { get; set; } = 0;
    public int TotalFailure { get; set; } = 0;
    public int TotalEmpty { get; set; } = 0;
}
