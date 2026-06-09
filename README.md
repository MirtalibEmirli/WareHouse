# WareHouse

**Asp.Net Core 9 Warehouse & Inventory Management System**

An enterprise-grade warehouse and inventory management system built with ASP.NET Core 9, Razor Pages, Vue 3, and Syncfusion.

## Features

- 📦 **Inventory Management** — Products, stock tracking, warehouses
- 📊 **Sales & Purchases** — Orders, returns, reports  
- 📈 **Dashboards** — Real-time analytics and charts
- 🔐 **Security** — JWT authentication, role-based authorization
- 🌍 **Localization** — Multi-language support (Azerbaijani, English, Russian)
- 🎨 **Modern UI** — AdminLTE + Bootstrap + Syncfusion components
- 📱 **Responsive** — Mobile-friendly interface

## Tech Stack

- **Backend**: ASP.NET Core 9, Entity Framework Core
- **Frontend**: Razor Pages, Vue 3, Syncfusion EJ2
- **Database**: SQL Server
- **Authentication**: ASP.NET Core Identity, JWT
- **UI Framework**: Bootstrap 5, AdminLTE

## Getting Started

### Prerequisites

- .NET 9 SDK
- SQL Server (LocalDB or full version)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/MirtalibEmirli/WareHouse.git
   cd WareHouse
   ```

2. Update database connection in `Presentation/ASPNET/appsettings.json`

3. Apply migrations
   ```bash
   dotnet ef database update
   ```

4. Run the application
   ```bash
   dotnet run --project Presentation/ASPNET/ASPNET.csproj
   ```

5. Access the app at `http://localhost:5000`

### Default Credentials

- **Email**: admin@root.com
- **Password**: 123456

## Localization

The system supports:
- 🇦🇿 Azerbaijani (Default)
- 🇬🇧 English  
- 🇷🇺 Russian

Switch languages in the navbar (🌐 icon).

## Project Structure

```
.
├── Core/
│   ├── Application/      # Business logic & use cases
│   └── Domain/           # Domain models & entities
├── Infrastructure/       # Data access, external services
└── Presentation/ASPNET/  # Web UI (Razor Pages, Vue)
    └── FrontEnd/Pages/   # Localized pages
```

## Author

**Mirtal ib Emirli** — [GitHub](https://github.com/MirtalibEmirli)

Built with ❤️ using ASP.NET Core and modern web technologies.
