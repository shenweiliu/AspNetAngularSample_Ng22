using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Optimization;

namespace AspNet.Angular.Web.App_Start
{
    public class BundleConfig
    {
        public static void RegisterBundles(BundleCollection bundles)
        {
            //Separate bundles for adding attributes to script tags in the layout page.
            bundles.Add(new ScriptBundle("~/bundles/ngMain").Include(                
                "~/angular-dist/app/browser/main.js"
              ));
            
            bundles.Add(new ScriptBundle("~/bundles/ngCLI").Include(                            
                "~/angular-dist/app/browser/polyfills.js"
              ));
            
            bundles.Add(new StyleBundle("~/ngCLI/css").Include(
                "~/angular-dist/app/browser/styles.css"

            ));

            bundles.Add(new StyleBundle("~/Content/css/portal-style").Include(
                "~/Content/css/main.css",
                "~/Content/css/old-styles.css",
                "~/Content/css/dc-only.css",                
                "~/angular-content/src/assets/css/angular-site.css"
            ));
        }
    }
}