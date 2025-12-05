public class ToastService
{
    public event Action<ToastLevel, string>? OnShow;
    public event Action? OnHide;

    public void ShowToast(ToastLevel level, string message)
    {
        OnShow?.Invoke(level, message);
    }

    public void HideToast()
    {
        OnHide?.Invoke();
    }
}

public enum ToastLevel
{
    Info,
    Success,
    Warning,
    Error
}