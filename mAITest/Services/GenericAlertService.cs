using Microsoft.AspNetCore.Components;

public class GenericAlertService
{
    public event Action<string, string, Func<Task>?>? OnShow;
    public event Action? OnHide;

    public void Show(string title, string message, Func<Task>? confirm)
    {
        OnShow?.Invoke(title, message, confirm);
    }

    public void Hide()
    {
        OnHide?.Invoke();
    }
}
