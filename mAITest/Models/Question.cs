public class Question
{
    public int QuestionID { get; set; }
    public int Number { get; set; } 
    public string Title { get; set; } = "";
    public int Answer { get; set; } 
    public bool Checked { get; set; } = false;
    public int UserAnswer { get; set; } = 0;
    public List<QuestionOption> Options { get; set; } = new List<QuestionOption>();
}
