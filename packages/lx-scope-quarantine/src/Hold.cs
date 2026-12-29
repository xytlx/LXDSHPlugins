using System;
using System.Text;
using System.IO;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using Microsoft.Win32.SafeHandles;
using System.Windows.Forms;

namespace LX.Scope {
 public sealed class Transfer : IDisposable {
  [DllImport("kernel32.dll",CharSet=CharSet.Unicode,SetLastError=true)]
  static extern SafeFileHandle CreateFile(string path,uint access,uint share,IntPtr sec,uint mode,uint flags,IntPtr template);
  [DllImport("kernel32.dll",SetLastError=true)]
  static extern bool SetFileInformationByHandle(SafeFileHandle file,int kind,IntPtr buffer,uint length);
  [DllImport("kernel32.dll",SetLastError=true)]
  static extern bool GetFileInformationByHandle(SafeFileHandle file,out Info info);
  [StructLayout(LayoutKind.Sequential)]
  struct Info {
   public uint attrs,ct0,ct1,at0,at1,wt0,wt1,vol,hi,lo,links,idx0,idx1;
  }
  readonly Dictionary<string,SafeFileHandle> locked=new Dictionary<string,SafeFileHandle>(StringComparer.OrdinalIgnoreCase);
  readonly List<string> files=new List<string>();
  readonly HashSet<string> dirs=new HashSet<string>(StringComparer.OrdinalIgnoreCase);
  string root,from,to,basePath;
  public long Bytes {get;private set;}
  public int Moved {get;private set;}
  public string Target {get{return to;}}
  public string[] Items {get{return files.ToArray();}}
  public void Dispose(){foreach(var p in locked.Values)p.Dispose();locked.Clear();}
  static void Check(bool test){if (!test)throw new IOException("Unsafe or unavailable target");}
  static string Clean(string p){
   Check(!String.IsNullOrWhiteSpace(p) && Path.IsPathRooted(p) && Path.GetPathRoot(p).Length==3);
   string s=Path.GetFullPath(p).TrimEnd('\\');
   Check(s.Length>3 && s.Length<245 && s.IndexOf(':',2)<0 && !s.EndsWith(" ") && !s.EndsWith("."));
   return s;
  }
  void Pin(string p,bool dir){
   if (locked.ContainsKey(p)) {Check(dir && dirs.Contains(p));return;}
   Check(locked.Count<4096 && p.Length<245);
   SafeFileHandle h=CreateFile(p,dir?0x80u:0x80010000u,dir?3u:1u,IntPtr.Zero,3,0x02200000u,IntPtr.Zero);
   Info info;
   try{
    Check(!h.IsInvalid); if(!GetFileInformationByHandle(h,out info))throw new IOException();
    Check((info.attrs&0x404)==0 && ((info.attrs&16)!=0)==dir);
    if(!dir){Check(info.links==1);Bytes+=((long)info.hi<<32)+info.lo;}
    else dirs.Add(p);
    locked.Add(p,h);
   }catch{h.Dispose();throw;}
  }
  void Parents(string p,bool create){
   if (p.Length<=3)return;
   if(locked.ContainsKey(p)){Check(dirs.Contains(p));return;}
   Parents(Path.GetDirectoryName(p),create);
   if(create && !Directory.Exists(p))Directory.CreateDirectory(p);
   Pin(p,true);
  }
  void Visit(string p,int depth){
   Check(depth<=32);
   foreach(var e in Directory.EnumerateFileSystemEntries(p)){
    Check(Clean(e)==e && !String.Equals(Path.GetFileName(e),".git",StringComparison.OrdinalIgnoreCase) && !Path.GetFileName(e).StartsWith(".lx-hold-",StringComparison.OrdinalIgnoreCase));
    bool dir=Directory.Exists(e);
    Pin(e,dir);
    if(dir)Visit(e,depth+1);
    else files.Add(e.Substring(from.Length+1));
   }
  }
  public void Preview(string project,string folder,bool restore){
   Check(locked.Count==0);root=Clean(project);
   Check(root.Length>3 && new DriveInfo(Path.GetPathRoot(root)).DriveType==DriveType.Fixed);
   string home=Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
   foreach(string restricted in new string[]{home,Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory),Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments),Path.GetDirectoryName(home)})
    Check(!String.Equals(root,restricted,StringComparison.OrdinalIgnoreCase));
   foreach(string system in new string[]{Environment.GetFolderPath(Environment.SpecialFolder.Windows),Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86),Path.Combine(home,".dsh"),Path.Combine(home,".ssh"),Path.Combine(home,"AppData"),Environment.GetFolderPath(Environment.SpecialFolder.CommonApplicationData)})
    if(system.Length>0)Check(!(root+"\\").StartsWith(system+"\\",StringComparison.OrdinalIgnoreCase));
   Parents(root,false);
   string child=Clean(folder);
   Check(String.Equals(Path.GetDirectoryName(child),root,StringComparison.OrdinalIgnoreCase));
   Pin(child,true);
   if(restore){
    Guid id;
    Check(Path.GetFileName(child).StartsWith(".lx-hold-") && Guid.TryParseExact(Path.GetFileName(child).Substring(9),"N",out id));
    var items=Directory.GetFileSystemEntries(child);
    Check(items.Length==1);from=Clean(items[0]);Pin(from,true);
    to=Path.Combine(root,Path.GetFileName(from));
    Check(Directory.Exists(to));Pin(to,true);
   }else{
    from=child;basePath=Path.Combine(root,".lx-hold-"+Guid.NewGuid().ToString("N"));
    to=Path.Combine(basePath,Path.GetFileName(child));
   }
   string leaf=Path.GetFileName(from);
   Check(!leaf.StartsWith(".") && !leaf.Contains("~") && !String.Equals(from,home,StringComparison.OrdinalIgnoreCase));
   foreach(string segment in root.Substring(3).Split('\\'))
    Check(!segment.StartsWith(".") && !segment.Contains("~"));
   Visit(from,0);
   Check(files.Count!=0);
   foreach(string input in files){
    string dest=Path.Combine(to,input);
    Check(dest.Length<245 && !File.Exists(dest) && !Directory.Exists(dest));
   }
  }
  // Windows FILE_RENAME_INFO. ReplaceIfExists is always false. The source
  // stays open without delete/write sharing from preview through commit.
  static void Rename(SafeFileHandle h,string dest){
   var bytes=Encoding.Unicode.GetBytes(dest);
   int offset=IntPtr.Size*2,n=offset+4+bytes.Length+2;
   IntPtr b=Marshal.AllocHGlobal(n);
   try{
    Marshal.Copy(new byte[n],0,b,n);
    Marshal.WriteInt32(b,offset,bytes.Length);
    Marshal.Copy(bytes,0,IntPtr.Add(b,offset+4),bytes.Length);
    if(!SetFileInformationByHandle(h,3,b,(uint)n))throw new IOException("Move refused "+Marshal.GetLastWin32Error());
   }finally{Marshal.FreeHGlobal(b);}
  }
  public void Commit(){
   Check(locked.Count>0 && files.Count>0 && Moved==0);
   if(basePath!=null)Check(!Directory.Exists(basePath));
   foreach(string f in files)Parents(Path.GetDirectoryName(Path.Combine(to,f)),true);
   foreach(string f in files){
    string dest=Path.Combine(to,f);
    Rename(locked[Path.Combine(from,f)],dest);Moved++;
   }
  }
  static string Pick(string title,string start){
   using(var d=new FolderBrowserDialog()){
    d.Description=title;d.ShowNewFolderButton=false;
    if(start!=null)d.SelectedPath=start;
    return d.ShowDialog()==DialogResult.OK?d.SelectedPath:null;
   }
  }
  [STAThread]
  public static int Show(bool restore,bool zh){
   string title=restore?(zh?"还原文件":"Restore files"):(zh?"移入隔离区":"Quarantine files");
   string root=Pick(zh?"选择项目文件夹":"Choose the project folder",null);if(root==null)return 2;
   string folder=Pick(restore?(zh?"选择项目下的 .lx-hold- 文件夹":"Choose a .lx-hold- folder in this project"):(zh?"选择项目内的一个直接子文件夹":"Choose one direct child folder"),root);
   if(folder==null)return 2;
   using(var t=new Transfer()){
    try{
     t.Preview(root,folder,restore);
     using(var d=new Form()){
      d.Text=title;d.Width=760;d.Height=480;d.StartPosition=FormStartPosition.CenterScreen;
      var files=new ListBox{Dock=DockStyle.Fill,HorizontalScrollbar=true};
      files.Items.AddRange(t.Items);
      var heading=new TextBox{Dock=DockStyle.Top,ReadOnly=true,Multiline=true,Height=90,Text=t.from+"\r\n→ "+t.to+"\r\n"+t.Items.Length+(zh?" 个文件 · ":" files · ")+t.Bytes+" B"};
      var yes=new Button{Dock=DockStyle.Bottom,Height=40,Text=title,DialogResult=DialogResult.OK};
      var no=new Button{Dock=DockStyle.Bottom,Height=40,Text=zh?"取消":"Cancel",DialogResult=DialogResult.Cancel};
      d.Controls.Add(files);d.Controls.Add(heading);d.Controls.Add(yes);d.Controls.Add(no);d.CancelButton=no;
      if(d.ShowDialog()!=DialogResult.OK)return 2;
     }
     t.Commit();return 0;
    }catch{
     MessageBox.Show((zh?"已停止。检查目录、链接、占用或重名文件。已移动 ":"Stopped. Check paths, links, locks and name conflicts. Files moved: ")+t.Moved+"\n"+t.to,title);
     return 3;
    }
   }
  }
 }
}
