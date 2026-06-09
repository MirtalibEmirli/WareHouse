using System.Globalization;
using Microsoft.AspNetCore.Localization;
using Microsoft.Extensions.Options;

namespace ASPNET.FrontEnd;

public static class FrontEndConfiguration
{
    // Supported UI cultures. Azerbaijani is the default.
    // To add a new language later, add its culture here and a matching
    // Resources/SharedResource.{culture}.resx file + entries in i18n.js.
    public static readonly string[] SupportedCultures = new[] { "az-AZ", "en-US", "ru-RU" };
    public const string DefaultCulture = "az-AZ";

    public static IServiceCollection AddFrontEndServices(this IServiceCollection services)
    {
        // Localization: .resx resources live under /Resources
        services.AddLocalization(options => options.ResourcesPath = "Resources");

        services.AddRazorPages(options =>
        {
            options.RootDirectory = "/FrontEnd/Pages";
        })
        .AddViewLocalization()
        .AddDataAnnotationsLocalization();

        services.Configure<RequestLocalizationOptions>(options =>
        {
            var supported = SupportedCultures.Select(c => new CultureInfo(c)).ToList();

            options.DefaultRequestCulture = new RequestCulture(DefaultCulture);
            options.SupportedCultures = supported;
            options.SupportedUICultures = supported;

            // Order: cookie first (user choice), then Accept-Language header.
            options.RequestCultureProviders = new List<IRequestCultureProvider>
            {
                new CookieRequestCultureProvider(),
                new AcceptLanguageHeaderRequestCultureProvider()
            };
        });

        return services;
    }

    public static IEndpointRouteBuilder MapFrontEndRoutes(this IEndpointRouteBuilder endpoints)
    {
        endpoints.MapRazorPages()
            .WithStaticAssets();
        return endpoints;
    }

    public static IApplicationBuilder UseFrontEndLocalization(this IApplicationBuilder app)
    {
        var options = app.ApplicationServices.GetRequiredService<IOptions<RequestLocalizationOptions>>().Value;
        app.UseRequestLocalization(options);
        return app;
    }
}
