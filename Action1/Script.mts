
'Opening a Shop[ping Cart applciation 


Dim iURL, objShell, fileSystemObj, browserPath, browserName

iURL = "https://www.saucedemo.com/"

Set objShell = CreateObject("Shell.Application")
Set fileSystemObj = CreateObject("Scripting.FileSystemObject")

If fileSystemObj.FileExists("C:\Program Files\Google\Chrome\Application\chrome.exe") Then
    browserPath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
    browserName = "chrome.exe"
Else
    Reporter.ReportEvent micFail, "Browser Launch", "No supported browser found"
    ExitTest
End If

objShell.ShellExecute browserPath, iURL, "", "", 1
Wait(5)

 @@ script infofile_;_ZIP::ssf7.xml_;_
