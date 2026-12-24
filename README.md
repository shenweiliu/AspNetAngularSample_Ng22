# AspNetAngularSample_Ng22
## ASP.NET MVC Areas Plugin and Angular for Visual Studio Projects - Phase 1: Upgraded to Angular 22 Eager

This is the upgraded version of original AspNetAngularSample project with Angular version 22 but still maintains zone-based change detection strateges. All components are set to ChangeDetectionStrategy.Eager. It's the transition phase to the final zone-less settings and all Signal and Angular API function-based coding approaches. 

### Prerequisites on Local Machine

1. Visual Studio 2022 or 2026.

2. [TypeScript 5.6 for Visual Studio]

3. [node.js](https://nodejs.org/en/): Recommended version 26.13.0.

4. Install the Angular CLI 22 by running the command on the Command Prompt:
 
    `npm install -g @angular/cli@22`

### Setting Up Projects

1. "CMD" to the directory *angular-content* of both AspNet.Angular.Mod and AspNet.Angular.Web projects, run the command to install the `node_modules` packages:

    `npm install`    

3. Open the solution, *AspNet.Angular.Mod.sln*, with the Visual Studio and rebuild it. NuGet packages will also automatically be downloaded. For any subsequent rebuild Visual Studio solution, you need to stop the *"AspNetAngularWebPool"* (described in list #8 of this section) and start it after the rebuild.

4. Open and edit the *CopyModToWeb.bat* file located in the *"{Your_Path}/AspNet_Angular_Mod/AspNet.Angular.Mod/"*. Replace the "{Your_Path}" with the path in which you set the sample application. 

5. Copy built and source code files from the AspNet.Angular.Mod project to AspNet.Angular.Web project by running the *CopyModToWeb.bat*. This copy/paste operation is also needed for every build and code change if any files or code pieces are updated in the AspNet.Angular.Mod project later.

6. Open the solution, AspNet.Angular.Web.sln, with the Visual Studio and rebuild it. NuGet packages will also automatically be downloaded. For any subsequent rebuild Visual Studio solution, you need to stop the *"AspNetAngularWebPool"* (described in list #8 of this section) and start it after the rebuild.

7. Open the *C:\Windows\System32\drivers\etc\hosts* with the Notepad and add this line and then save the file:

    `127.0.0.1  AspNetAngularWeb`

8. Run the **inetmgr** to open the local IIS Manager and perform these steps:

    - Add a new Application Pool with the name *"AspNetAngularWebPool"*, .NET CLR version *".NET CLR Version v4.0.30319"*, and Managed pipeline mode *"Integrated"*. 
    
    - Add a new website with the Site name *"AspNetAngularWeb"*, Application pool *"AspNetAngularWebPool"* (from the dropdown), Physical path *"{Your-loaction-for-AspNetAngularWeb-project}"*, IP address *"All Unassigned"* or *"127.0.0.1"*, and Host name *"AspNetAngularWeb"*. 

9. "CMD" to the *AspNet.Angular.Web/angular-content* directory, build the Angular CLI output files:

	For development environment:

    `ng build --configuration development`
   
    For non-development environments:

    `ng build --configuration production`

### Running Applications

If you run the application for debugging the AspNet.Angular.Mod project, you need to start the Visual Studio session with the *AspNet.Angular.Mod.sln*. Otherwise, you can start with the *AspNet.Angular.Web.sln*. Both AspNet.Angular.Web and AspNet.Angular.Mod projects use the same local IIS website with the "External Host" settings.


### Issues and Resolutions

This website application needs "Areas" folder, even empty, under the site root path. In some cases, the "Areas" empty folder may be auto removed during source code transfer. If you do not perform the step of copying Areas plugin files with creating "Areas" folder before building the main site project, the "HTTP Error 500.0 - Internal Server Error" could occur immediately after starting to run the application. Adding the "Areas" folder into the site root and rebuild the solution could resolve the issue. 

Especially during the initial setup, files copied from the Areas plugin project to the main web site Areas folder may sometimes not working. In this case, the "HTTP Error 500.0 - Internal Server Error" could also be rendered. You may try these steps:

    - In the Areas plugin project, do "Clean Solution" and then "Rebuild Solution".    
    - Re-run the *CopyModToWeb.bat* to copy and paste the Areas plugin files to main website.    
    - In the main website project, do "Clean Solution", and then "Rebuild Solution".    
    - If the issue still persists, in the main website project, delete the *bin* and *obj* folders, then rebuild the solution.
