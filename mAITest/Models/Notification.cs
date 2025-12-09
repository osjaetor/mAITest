public class Notification
{
    public int NotificationID { get; set; }
    public DateTime NotificationDate { get; set; }
    public string? Title { get; set; } 
    public string? Description { get; set; } 
    public bool Readed { get; set; } = false;
}
