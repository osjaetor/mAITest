public class TopicStat
{
    public int TopicStatID { get; set; }
    public string? Name { get; set; }
    public int TotalSuccessPercent { get; set; } = 0;
    public int TotalFailurePercent { get; set; } = 0;
    public int TotalEmptyPercent { get; set; } = 0;
}
