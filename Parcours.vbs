' Parcours desktop launcher: starts the local server (hidden) and opens the app in its own window.
Option Explicit
Dim sh, fso, here, url, edge, chrome, browser, i

Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
here = fso.GetParentFolderName(WScript.ScriptFullName)
url = "http://localhost:4321"

Function ServerUp()
  On Error Resume Next
  Dim http : Set http = CreateObject("MSXML2.ServerXMLHTTP.6.0")
  http.setTimeouts 500, 500, 500, 500
  http.Open "GET", url & "/api/ping", False
  http.Send
  ServerUp = (Err.Number = 0 And http.Status = 200)
  On Error GoTo 0
End Function

If Not ServerUp() Then
  sh.CurrentDirectory = here
  sh.Run "node """ & here & "\server.js"" --auto-stop", 0, False
  For i = 1 To 40
    WScript.Sleep 150
    If ServerUp() Then Exit For
  Next
  If Not ServerUp() Then
    MsgBox "Parcours could not start. Is Node.js installed?" & vbCrLf & "(Try double-clicking 'Start French.bat' to see the error.)", vbExclamation, "Parcours"
    WScript.Quit 1
  End If
End If

edge = sh.ExpandEnvironmentStrings("%ProgramFiles(x86)%") & "\Microsoft\Edge\Application\msedge.exe"
If Not fso.FileExists(edge) Then edge = sh.ExpandEnvironmentStrings("%ProgramFiles%") & "\Microsoft\Edge\Application\msedge.exe"
chrome = sh.ExpandEnvironmentStrings("%ProgramFiles%") & "\Google\Chrome\Application\chrome.exe"

If fso.FileExists(edge) Then
  browser = edge
ElseIf fso.FileExists(chrome) Then
  browser = chrome
End If

If browser <> "" Then
  sh.Run """" & browser & """ --app=" & url & " --window-size=1280,860", 1, False
Else
  sh.Run url, 1, False
End If
